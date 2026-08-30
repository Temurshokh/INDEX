/* ============================================================
   INDEX — p2p.js
   WebRTC 1-to-1 text chat via RTCDataChannel.
   Manual signaling: single-blob JSON+base64.
   No backend.

   Public API
   ──────────
   const chat = new P2PChat({ onStateChange, onMessage, onError });

   chat.createOffer()        → Promise<string>   offer code
   chat.acceptOffer(code)    → Promise<string>   answer code
   chat.acceptAnswer(code)   → Promise<void>
   chat.sendMessage(text)    → void
   chat.destroy()            → void

   States:
   idle → waiting → connecting → connected → disconnected
   ============================================================ */

"use strict";

(function (global) {

  /* ---- ICE configuration ---- */

  var ICE_CONFIG = {
    iceServers: [
      { urls: "stun:stun.l.google.com:19302" },
      { urls: "stun:stun1.l.google.com:19302" }
    ]
  };

  var CONNECT_TIMEOUT_MS = 30000;


  /* ---- Signaling helpers ---- */

  function encodeSignal(obj) {
    try {
      return btoa(
        unescape(
          encodeURIComponent(
            JSON.stringify(obj)
          )
        )
      );
    } catch (e) {
      return null;
    }
  }


  function decodeSignal(str) {
    try {
      return JSON.parse(
        decodeURIComponent(
          escape(
            atob(str.trim())
          )
        )
      );
    } catch (e) {
      return null;
    }
  }


  /* ---- Wait for ICE gathering ---- */

  function gatherICE(pc) {

    return new Promise(function (resolve) {

      var settled = false;

      function finish() {

        if (settled) return;

        if (pc.iceGatheringState === "complete") {

          settled = true;

          pc.removeEventListener(
            "icegatheringstatechange",
            onchange
          );

          resolve();
        }
      }

      function onchange() {
        finish();
      }


      if (pc.iceGatheringState === "complete") {
        resolve();
        return;
      }


      pc.addEventListener(
        "icegatheringstatechange",
        onchange
      );


      /* Safety fallback */

      setTimeout(function () {

        if (settled) return;

        settled = true;

        pc.removeEventListener(
          "icegatheringstatechange",
          onchange
        );

        resolve();

      }, 8000);

    });

  }


  /* ---- Timestamp ---- */

  function nowStr() {

    return new Date().toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });

  }


  /* ============================================================
     P2PChat
     ============================================================ */

  function P2PChat(callbacks) {

    this._cb = callbacks || {};

    this._pc = null;

    this._dc = null;

    this._state = "idle";

    this._connectTimer = null;

    /*
      Every new connection attempt gets a new generation.
      This prevents old WebRTC events from affecting
      a newer connection.
    */

    this._generation = 0;
  }


  /* ---- State ---- */

  P2PChat.prototype._setState = function (state) {

    if (this._state === state) {
      return;
    }

    this._state = state;

    if (this._cb.onStateChange) {
      this._cb.onStateChange(state);
    }

  };


  /* ---- Error ---- */

  P2PChat.prototype._error = function (msg) {

    if (this._cb.onError) {
      this._cb.onError(msg);
    }

  };


  /* ---- Connection timeout ---- */

  P2PChat.prototype._startConnectTimer = function () {

    var self = this;

    this._clearConnectTimer();

    this._connectTimer = setTimeout(function () {

      if (
        self._state === "connecting" ||
        self._state === "waiting"
      ) {

        self._setState("disconnected");

        self._error(
          "Connection timed out after 30 seconds. " +
          "Make sure both codes were copied in full and try again."
        );

      }

    }, CONNECT_TIMEOUT_MS);

  };


  P2PChat.prototype._clearConnectTimer = function () {

    if (this._connectTimer) {

      clearTimeout(this._connectTimer);

      this._connectTimer = null;
    }

  };


  /* ============================================================
     Create PeerConnection
     ============================================================ */

  P2PChat.prototype._setupPC = function () {

    var self = this;

    var generation = ++this._generation;


    /*
      Close previous connection if one exists.
    */

    if (this._pc) {

      try {
        this._pc.close();
      } catch (e) { }

    }


    var pc = new RTCPeerConnection(ICE_CONFIG);

    this._pc = pc;


    /* ----------------------------------------------------------
       connectionState
       ---------------------------------------------------------- */

    pc.onconnectionstatechange = function () {

      /*
        Ignore events from old connections.
      */

      if (
        generation !== self._generation ||
        pc !== self._pc
      ) {
        return;
      }


      var state = pc.connectionState;


      if (state === "connected") {

        self._clearConnectTimer();


        /*
          ICE being connected does not necessarily mean
          that the chat DataChannel is ready.

          DataChannel.onopen is the definitive signal.
        */

        if (
          self._dc &&
          self._dc.readyState === "open"
        ) {

          self._setState("connected");

        } else if (
          self._state === "connecting"
        ) {

          self._setState("connecting");
        }

      }


      else if (state === "failed") {

        self._clearConnectTimer();

        self._setState("disconnected");

        self._error(
          "WebRTC connection failed. " +
          "Make sure both codes were pasted correctly, then try again."
        );

      }


      else if (
        state === "disconnected" ||
        state === "closed"
      ) {

        self._clearConnectTimer();

        if (self._state !== "idle") {

          self._setState("disconnected");
        }

      }

    };


    /* ----------------------------------------------------------
       ICE connection fallback
       ---------------------------------------------------------- */

    pc.oniceconnectionstatechange = function () {

      if (
        generation !== self._generation ||
        pc !== self._pc
      ) {
        return;
      }


      var state = pc.iceConnectionState;


      if (
        state === "connected" ||
        state === "completed"
      ) {

        self._clearConnectTimer();


        /*
          Again, DataChannel must actually be open
          before we call the chat connected.
        */

        if (
          self._dc &&
          self._dc.readyState === "open"
        ) {

          self._setState("connected");
        }

      }


      else if (state === "failed") {

        self._clearConnectTimer();

        self._setState("disconnected");

        self._error(
          "ICE connection failed. " +
          "The two peers could not establish a direct connection."
        );

      }


      else if (
        state === "disconnected" ||
        state === "closed"
      ) {

        self._clearConnectTimer();

        if (self._state !== "idle") {

          self._setState("disconnected");
        }

      }

    };


    return pc;
  };


  /* ============================================================
     DataChannel
     ============================================================ */

  P2PChat.prototype._wireDataChannel = function (dc) {

    var self = this;

    this._dc = dc;


    /* ---- Open ---- */

    dc.onopen = function () {

      /*
        Ignore an old channel.
      */

      if (self._dc !== dc) {
        return;
      }


      self._clearConnectTimer();

      /*
        This is the definitive "chat is ready" event.
      */

      self._setState("connected");

    };


    /* ---- Close ---- */

    dc.onclose = function () {

      if (self._dc !== dc) {
        return;
      }


      if (self._state !== "idle") {

        self._setState("disconnected");
      }

    };


    /* ---- Error ---- */

    dc.onerror = function (e) {

      if (self._dc !== dc) {
        return;
      }


      self._error(
        "Data channel error: " +
        ((e && e.message) || String(e))
      );

    };


    /* ---- Incoming message ---- */

    dc.onmessage = function (e) {

      if (self._dc !== dc) {
        return;
      }


      if (self._cb.onMessage) {

        self._cb.onMessage({

          text: e.data,

          local: false,

          time: nowStr()

        });

      }

    };

  };


  /* ============================================================
     createOffer
     Peer A
     ============================================================ */

  P2PChat.prototype.createOffer = function () {

    var self = this;

    this._setState("waiting");


    var pc = this._setupPC();


    /*
      Peer A creates the DataChannel.
    */

    var dc = pc.createDataChannel(
      "index-chat",
      {
        ordered: true
      }
    );


    this._wireDataChannel(dc);


    return pc.createOffer()

      .then(function (offer) {

        return pc.setLocalDescription(offer);

      })


      .then(function () {

        return gatherICE(pc);

      })


      .then(function () {

        /*
          Store SDP in the offer code.
        */

        var code = encodeSignal({

          sdp: pc.localDescription.sdp,

          type: pc.localDescription.type

        });


        if (!code) {

          throw new Error(
            "Failed to encode offer"
          );

        }


        return code;

      })


      .catch(function (err) {

        self._setState("idle");

        self._error(
          "Failed to create offer: " +
          err.message
        );

        throw err;

      });

  };


  /* ============================================================
     acceptOffer
     Peer B
     ============================================================ */

  P2PChat.prototype.acceptOffer = function (offerCode) {

    var self = this;


    var blob = decodeSignal(offerCode);


    if (
      !blob ||
      !blob.sdp ||
      !blob.type
    ) {

      this._error(
        "Invalid offer code — make sure you copied the complete code."
      );

      return Promise.reject(
        new Error("Invalid offer code")
      );

    }


    this._setState("connecting");


    var pc = this._setupPC();


    /*
      Peer B receives Peer A's DataChannel.
    */

    pc.ondatachannel = function (event) {

      self._wireDataChannel(
        event.channel
      );

    };


    return pc

      .setRemoteDescription(
        new RTCSessionDescription({

          type: blob.type,

          sdp: blob.sdp

        })
      )


      .then(function () {

        return pc.createAnswer();

      })


      .then(function (answer) {

        return pc.setLocalDescription(answer);

      })


      .then(function () {

        return gatherICE(pc);

      })


      .then(function () {

        /*
          B waits for A to paste the answer
          and complete the handshake.
        */

        self._startConnectTimer();


        var code = encodeSignal({

          sdp: pc.localDescription.sdp,

          type: pc.localDescription.type

        });


        if (!code) {

          throw new Error(
            "Failed to encode answer"
          );

        }


        return code;

      })


      .catch(function (err) {

        self._setState("idle");

        self._error(
          "Failed to process offer: " +
          err.message
        );

        throw err;

      });

  };


  /* ============================================================
     acceptAnswer
     Peer A
     ============================================================ */

  P2PChat.prototype.acceptAnswer = function (answerCode) {

    var self = this;


    if (!this._pc) {

      this._error(
        "No active connection — create an offer first."
      );

      return Promise.reject(
        new Error("No peer connection")
      );

    }


    var blob = decodeSignal(answerCode);


    if (
      !blob ||
      !blob.sdp ||
      !blob.type
    ) {

      this._error(
        "Invalid answer code — make sure you copied the complete code."
      );

      return Promise.reject(
        new Error("Invalid answer code")
      );

    }


    this._setState("connecting");


    this._startConnectTimer();


    return this._pc

      .setRemoteDescription(
        new RTCSessionDescription({

          type: blob.type,

          sdp: blob.sdp

        })
      )


      .catch(function (err) {

        self._clearConnectTimer();

        self._setState("idle");

        self._error(
          "Failed to complete connection: " +
          err.message
        );

        throw err;

      });

  };


  /* ============================================================
     sendMessage
     ============================================================ */

  P2PChat.prototype.sendMessage = function (text) {

    if (
      !text ||
      !text.trim()
    ) {

      return;
    }


    text = text.trim();


    if (
      !this._dc ||
      this._dc.readyState !== "open"
    ) {

      this._error(
        "Not connected — cannot send message."
      );

      return;
    }


    try {

      this._dc.send(text);


      /*
        Add our own message to the UI.
      */

      if (this._cb.onMessage) {

        this._cb.onMessage({

          text: text,

          local: true,

          time: nowStr()

        });

      }

    }


    catch (e) {

      this._error(
        "Send failed: " +
        e.message
      );

    }

  };


  /* ============================================================
     destroy
     ============================================================ */

  P2PChat.prototype.destroy = function () {

    /*
      Invalidate all old event handlers.
    */

    this._generation++;


    this._clearConnectTimer();


    if (this._dc) {

      try {

        this._dc.close();

      } catch (e) { }

      this._dc = null;
    }


    if (this._pc) {

      try {

        this._pc.close();

      } catch (e) { }

      this._pc = null;
    }


    this._setState("idle");

  };


  /* ---- Expose ---- */

  global.P2PChat = P2PChat;


}(typeof window !== "undefined" ? window : this));