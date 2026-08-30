/* ============================================================
   INDEX — static knowledge dataset
   All content lives here. No network calls, no backend.
   ============================================================ */

const CATEGORIES = [
  {
    id: "science",
    label: "Science",
    tagline: "The mechanics of everything",
    icon: "atom"
  },
  {
    id: "technology",
    label: "Technology",
    tagline: "How we build the future",
    icon: "chip"
  },
  {
    id: "history",
    label: "History",
    tagline: "What actually happened",
    icon: "column"
  },
  {
    id: "psychology",
    label: "Psychology",
    tagline: "The mind, examined",
    icon: "brain"
  },
  {
    id: "nature",
    label: "Nature",
    tagline: "The living world",
    icon: "leaf"
  },
  {
    id: "culture",
    label: "Culture",
    tagline: "What we made of it",
    icon: "mask"
  }
];

/* Each article:
   id, category, title, teaser, readTime (min), content: [paragraphs],
   related: [article ids], tags: [strings], sources: [{name, publisher}]
*/
const ARTICLES = [
  // ---------------- SCIENCE ----------------
  {
    id: "octopus-three-hearts",
    category: "science",
    title: "An octopus runs on three hearts and blue blood",
    teaser: "Two hearts pump blood to the gills, a third pumps it to the rest of the body — and it briefly stops when the animal swims.",
    readTime: 3,
    featured: true,
    content: [
      "Most animals get by with one heart. An octopus carries three. Two small branchial hearts push blood through each of the two gills, while a third, systemic heart circulates the now oxygenated blood to the rest of the body.",
      "The blood itself is unusual too. Instead of the iron-based hemoglobin that turns human blood red, octopus blood uses a copper-based protein called hemocyanin to carry oxygen, which gives it a pale blue color when oxygenated. Hemocyanin is less efficient at transporting oxygen than hemoglobin, but it works better in the cold, low-oxygen water many octopuses live in.",
      "There's a catch to the three-heart system: the systemic heart largely stops beating when the octopus jets forward through the water, which is one reason octopuses tend to prefer crawling over swimming — it's less exhausting on the circulatory system."
    ],
    tags: ["marine biology", "anatomy", "cephalopods"],
    related: ["neutron-star-density", "wood-wide-web"],
    sources: [
      { name: "Cephalopod physiology overview", publisher: "Smithsonian Ocean", url: "https://ocean.si.edu" },
      { name: "Marine invertebrate circulatory systems", publisher: "MarineBio Conservation Society", url: "https://marinebio.org" }
    ]
  },
  {
    id: "venus-day-year",
    category: "science",
    title: "A day on Venus lasts longer than its year",
    teaser: "Venus rotates so slowly that it completes an orbit around the Sun before it finishes spinning once on its own axis.",
    readTime: 3,
    content: [
      "Venus takes about 243 Earth days to rotate once on its axis, but only about 225 Earth days to complete a full orbit around the Sun. That means, measured in Earth time, a single Venusian day is longer than a Venusian year.",
      "The rotation is also retrograde — Venus spins in the opposite direction to most planets in the solar system, including Earth. On Venus, the Sun would appear to rise in the west and set in the east, if its thick, permanently overcast atmosphere ever let sunlight through clearly enough to tell.",
      "Scientists don't have a settled explanation for the slow, backward spin. Leading hypotheses point to a colossal ancient impact, or to the drag of Venus's extremely dense atmosphere gradually acting like a brake on the planet's rotation over billions of years."
    ],
    tags: ["astronomy", "solar system", "planets"],
    related: ["neutron-star-density"],
    sources: [
      { name: "Venus fact sheet", publisher: "NASA Jet Propulsion Laboratory", url: "https://nasa.gov" }
    ]
  },
  {
    id: "neutron-star-density",
    category: "science",
    title: "A teaspoon of neutron star would outweigh a mountain",
    teaser: "Neutron stars pack more mass than the Sun into a sphere the size of a city, at densities that break everyday intuition.",
    readTime: 4,
    content: [
      "When a massive star runs out of fuel and collapses, its core can crush down into a neutron star: an object roughly the width of a city, typically 10 to 12 miles across, but containing more mass than our entire Sun.",
      "That extreme compression produces almost incomprehensible density. A single teaspoon of neutron star material would weigh on the order of a billion tons on Earth — comparable to a mountain squeezed into a sugar cube.",
      "The gravity at the surface is similarly extreme, roughly a hundred billion times stronger than Earth's. Some neutron stars, called pulsars, also spin hundreds of times per second and sweep beams of radiation across space like a lighthouse, which is how astronomers first detected them in 1967."
    ],
    tags: ["astrophysics", "stars", "gravity"],
    related: ["venus-day-year"],
    sources: [
      { name: "Neutron stars explained", publisher: "NASA Goddard Space Flight Center", url: "https://nasa.gov" },
      { name: "Pulsar discovery history", publisher: "Jodrell Bank Centre for Astrophysics", url: "https://www.jodrellbank.manchester.ac.uk" }
    ]
  },
  {
    id: "honey-never-spoils",
    category: "science",
    title: "Honey found in 3,000-year-old tombs is still edible",
    teaser: "Low moisture, high acidity and natural hydrogen peroxide make honey one of the few foods that essentially never goes bad.",
    readTime: 3,
    content: [
      "Archaeologists excavating ancient Egyptian tombs have repeatedly found sealed jars of honey that, chemically, are still edible thousands of years later. Honey's resistance to spoiling comes down to a combination of factors rather than any one trick.",
      "It is extremely low in moisture and highly acidic, which makes it a hostile environment for the bacteria and fungi that spoil most food. Bees also produce a small amount of hydrogen peroxide in honey through an enzyme they add to nectar, adding another layer of antimicrobial protection.",
      "The one real vulnerability is water. If honey absorbs moisture from the air, it becomes far more hospitable to fermentation, which is why keeping it sealed and dry — as those ancient jars happened to be — is the key to its longevity, not any special preservative."
    ],
    tags: ["chemistry", "food science", "archaeology"],
    related: ["oldest-recipes"],
    sources: [
      { name: "The chemistry of honey preservation", publisher: "American Chemical Society", url: "https://acs.org" }
    ]
  },
  {
    id: "dna-banana",
    category: "science",
    title: "You share roughly half your DNA with a banana",
    teaser: "Shared ancestry runs deeper than it looks — a large share of the genes that keep basic cells running are common across very distant species.",
    readTime: 3,
    content: [
      "Humans and bananas look nothing alike, but at the level of DNA, geneticists estimate that somewhere around half of human genes have a recognizable counterpart in the banana genome, depending on exactly how the comparison is drawn.",
      "That overlap isn't really about bananas specifically — it reflects how much of a genome is devoted to fundamental cellular machinery: how cells divide, repair DNA, produce energy and build proteins. Those processes evolved once, deep in the shared ancestry of nearly all life, and have been conserved ever since because they simply work.",
      "The more striking comparisons come from closer relatives: humans share the vast majority of their DNA with chimpanzees, and even more with each other — any two humans are typically more than 99.9% genetically identical."
    ],
    tags: ["genetics", "evolution", "biology"],
    related: ["wood-wide-web"],
    sources: [
      { name: "Comparative genomics primer", publisher: "National Human Genome Research Institute", url: "https://genome.gov" }
    ]
  },

  // ---------------- TECHNOLOGY ----------------
  {
    id: "first-computer-bug",
    category: "technology",
    title: "The first computer 'bug' was an actual moth",
    teaser: "In 1947, engineers working on the Harvard Mark II found a moth jamming a relay — and taped it into the logbook.",
    readTime: 3,
    featured: true,
    content: [
      "In September 1947, a team working on the Harvard Mark II computer traced a malfunction to a moth that had gotten trapped in one of the machine's electromechanical relays, physically interrupting the circuit.",
      "The team, which included computing pioneer Grace Hopper, taped the moth into the operations logbook with the note 'first actual case of bug being found.' The word 'bug' for a technical fault already existed in engineering slang before this — Thomas Edison used it in his notebooks decades earlier — but the Mark II moth is the most famous, literal example, and it's why the logbook page survives today as a computing artifact.",
      "The word 'debugging' followed naturally, and it's stuck as the standard term for finding and fixing software problems ever since, even though almost none of them involve actual insects."
    ],
    tags: ["computing history", "software", "grace hopper"],
    related: ["qwerty-keyboard", "first-hard-drive"],
    sources: [
      { name: "Harvard Mark II logbook", publisher: "Smithsonian National Museum of American History", url: "https://americanhistory.si.edu" }
    ]
  },
  {
    id: "qwerty-keyboard",
    category: "technology",
    title: "QWERTY was designed to slow typists down — sort of",
    teaser: "The layout most keyboards still use traces back to preventing mechanical typewriter arms from jamming, not to typing speed.",
    readTime: 3,
    content: [
      "The QWERTY layout, patented by Christopher Sholes in the 1870s, is widely explained as a solution to a mechanical problem: early typewriters used metal arms called typebars that could physically collide and jam if adjacent keys were struck in quick succession.",
      "By separating commonly paired letters, the arrangement reduced how often typebars clashed, at the cost of making some common letter combinations slower to type — the opposite goal of a layout optimized purely for speed.",
      "Historians note the full story is more complicated than 'designed to slow people down'; some of Sholes's design choices were also shaped by input from telegraph operators and early customers. But whatever the exact motivations, once QWERTY became the standard on typewriters and later computer keyboards, the enormous cost of retraining everyone kept it entrenched long after the original mechanical constraint disappeared."
    ],
    tags: ["computing history", "design", "typewriters"],
    related: ["first-computer-bug"],
    sources: [
      { name: "History of the QWERTY layout", publisher: "Smithsonian Magazine", url: "https://smithsonianmag.com" }
    ]
  },
  {
    id: "first-hard-drive",
    category: "technology",
    title: "The first 1-gigabyte hard drive weighed 550 pounds",
    teaser: "IBM's 1980 IBM 3380 stored a then-astonishing gigabyte, was the size of a large refrigerator, and cost around $40,000.",
    readTime: 3,
    content: [
      "In 1980, IBM introduced the IBM 3380, the first hard disk drive to store a full gigabyte of data. The unit weighed roughly 550 pounds, stood about the size of a large refrigerator, and leased for tens of thousands of dollars a year.",
      "For comparison, a single gigabyte today is a rounding error — a modern phone typically holds hundreds of times that much storage on a chip smaller than a fingernail.",
      "The gap illustrates just how fast storage technology compounded: magnetic platters gave way to smaller, denser drives, then to solid-state flash memory, each generation shrinking the physical space and cost needed to store the same amount of information by orders of magnitude."
    ],
    tags: ["computing history", "hardware", "storage"],
    related: ["first-computer-bug"],
    sources: [
      { name: "IBM 3380 direct access storage device", publisher: "IBM Corporate Archives", url: "https://ibm.com" }
    ]
  },
  {
    id: "word-robot-origin",
    category: "technology",
    title: "The word 'robot' comes from a 1920 Czech play",
    teaser: "Karel Čapek's R.U.R. introduced 'robot' to the world, derived from a Czech word for forced labor.",
    readTime: 2,
    content: [
      "The word 'robot' entered English and most other languages from Karel Čapek's 1920 play R.U.R. (Rossum's Universal Robots), which imagined artificial workers manufactured to labor on humanity's behalf.",
      "Čapek credited the actual coinage to his brother, the painter and writer Josef Čapek. The word derives from the Czech 'robota,' meaning forced labor or drudgery — a term historically tied to the work owed by serfs to feudal landlords.",
      "The play's plot, in which the artificial workers eventually rebel against their creators, set a template that has echoed through a century of robot and AI fiction since — long before anything resembling a modern robot actually existed."
    ],
    tags: ["etymology", "science fiction", "robotics"],
    related: ["first-computer-bug"],
    sources: [
      { name: "R.U.R. and the origin of 'robot'", publisher: "Encyclopaedia Britannica", url: "https://britannica.com" }
    ]
  },

  // ---------------- HISTORY ----------------
  {
    id: "cleopatra-moon-landing",
    category: "history",
    title: "Cleopatra lived closer to the Moon landing than to the pyramids",
    teaser: "The Great Pyramid of Giza was already ancient history by the time Cleopatra was born.",
    readTime: 3,
    featured: true,
    content: [
      "The Great Pyramid of Giza was completed around 2560 BCE. Cleopatra VII, the last active ruler of the Ptolemaic Kingdom of Egypt, was born in 69 BCE — roughly 2,500 years after the pyramid was built.",
      "The Apollo 11 Moon landing took place in 1969 CE, about 2,000 years after Cleopatra's death in 30 BCE. That puts Cleopatra chronologically closer to the Moon landing than to the construction of the pyramid she would have grown up seeing on the horizon.",
      "The comparison is a favorite among historians precisely because it upends the instinct to lump 'ancient Egypt' into a single distant era — Egyptian civilization spanned so many centuries that its own history dwarfs the distance between Cleopatra and us."
    ],
    tags: ["ancient egypt", "timelines", "cleopatra"],
    related: ["oxford-older-than-aztecs"],
    sources: [
      { name: "Ptolemaic Egypt chronology", publisher: "Encyclopaedia Britannica", url: "https://britannica.com" }
    ]
  },
  {
    id: "oxford-older-than-aztecs",
    category: "history",
    title: "Oxford University predates the Aztec Empire",
    teaser: "Teaching at Oxford was already underway by 1096 — more than a century before the Aztec Empire's founding in 1428.",
    readTime: 2,
    content: [
      "There's no exact founding date for the University of Oxford, but evidence shows that teaching was already happening there as early as 1096, making it one of the oldest universities in the world.",
      "The Aztec Empire, by contrast, is generally dated from the formation of the Triple Alliance in 1428 — meaning Oxford had already been operating for well over 300 years by the time the Aztec Empire came into being.",
      "It's a useful reminder that 'old' history and 'recent' history don't line up neatly across different regions of the world; institutions in one part of the globe were already centuries-old while entirely new civilizations were just beginning elsewhere."
    ],
    tags: ["medieval history", "education", "mesoamerica"],
    related: ["cleopatra-moon-landing"],
    sources: [
      { name: "A brief history of the University", publisher: "University of Oxford", url: "https://ox.ac.uk" }
    ]
  },
  {
    id: "great-fire-london-deaths",
    category: "history",
    title: "The Great Fire of London destroyed a city and killed almost no one",
    teaser: "The 1666 fire leveled roughly 13,000 houses but has only a handful of confirmed deaths in the historical record.",
    readTime: 3,
    content: [
      "The Great Fire of London burned for four days in September 1666, destroying an estimated 13,000 houses, dozens of churches, and most of the medieval City of London within its old Roman walls.",
      "Despite the scale of destruction, official records list only a small number of confirmed deaths. Historians generally treat that number as an undercount rather than the full picture — poor and working-class deaths were less likely to be formally recorded, and the intense heat of the fire may have left no identifiable remains for some victims.",
      "Even accounting for undercounting, the low confirmed toll relative to the physical destruction is usually attributed to the fire's slow spread, which gave most residents time to flee, and to London's population living in low, spread-out wooden housing rather than dense high-rises where escape would have been harder."
    ],
    tags: ["early modern europe", "london", "disasters"],
    related: ["oxford-older-than-aztecs"],
    sources: [
      { name: "The Great Fire of London, 1666", publisher: "Museum of London", url: "https://www.museumoflondon.org.uk" }
    ]
  },
  {
    id: "napoleon-height-myth",
    category: "history",
    title: "Napoleon wasn't actually short",
    teaser: "At around 5'6\" to 5'7\", Napoleon was roughly average height for a Frenchman of his era — the myth comes from a units mix-up and British cartoons.",
    readTime: 3,
    content: [
      "Napoleon Bonaparte's autopsy recorded his height in old French inches, a unit slightly longer than the English inch. Converted incorrectly into English measurements at the time, the figure came out shorter than his actual height, helping seed the idea that he was unusually small.",
      "In modern units, historians generally put Napoleon at around 5 feet 6 or 7 inches — close to average for a Frenchman of his generation, not notably short by the standards of his own time.",
      "The 'short Napoleon' image was also actively cultivated by British political cartoonists, most famously James Gillray, who drew him as a small, tantrum-prone figure ('Little Boney') as wartime propaganda. The caricature outlived the war by centuries and became more culturally durable than the historical record itself."
    ],
    tags: ["napoleon", "myths", "18th century"],
    related: ["great-fire-london-deaths"],
    sources: [
      { name: "Napoleon's height reconsidered", publisher: "BBC History Magazine", url: "https://historyextra.com" }
    ]
  },

  // ---------------- PSYCHOLOGY ----------------
  {
    id: "dunning-kruger",
    category: "psychology",
    title: "Why people who know the least can feel the most confident",
    teaser: "The Dunning-Kruger effect describes how a lack of skill in a domain can also impair the ability to recognize that lack of skill.",
    readTime: 4,
    featured: true,
    content: [
      "In 1999, psychologists David Dunning and Justin Kruger published a study showing that people who scored poorly on tests of logic, grammar and humor tended to significantly overestimate their own performance and ability, while high performers were often slightly more likely to underestimate theirs.",
      "The proposed explanation isn't simple overconfidence — it's that the same knowledge and skill required to perform well in a domain is often also required to accurately judge performance in that domain. Someone who doesn't understand the rules of grammar well enough to use them correctly also lacks the framework needed to recognize their own mistakes.",
      "The effect is frequently misquoted as 'stupid people think they're smart,' but the original research is narrower and more specific: it's about the gap between perceived and actual competence within a particular skill or knowledge domain, and it tends to shrink once people receive feedback or training in that domain."
    ],
    tags: ["cognitive bias", "self-assessment", "research"],
    related: ["confirmation-bias", "mere-exposure-effect"],
    sources: [
      { name: "Unskilled and unaware of it", publisher: "Journal of Personality and Social Psychology", url: "https://www.apa.org/pubs/journals/psp" }
    ]
  },
  {
    id: "mere-exposure-effect",
    category: "psychology",
    title: "Just seeing something repeatedly makes you like it more",
    teaser: "The mere exposure effect shows that familiarity alone — with no other information — can shift preference.",
    readTime: 3,
    content: [
      "Psychologist Robert Zajonc's research in the late 1960s demonstrated that people tend to develop a preference for things simply because they've encountered them before, even when they have no memory of the earlier exposure and no other reason to prefer one option over another.",
      "In his experiments, participants were shown unfamiliar shapes, characters or faces, some more frequently than others. Afterward, they rated the more frequently shown items as more likeable — despite having no factual basis to judge them on.",
      "The effect shows up constantly outside the lab: in advertising, in why familiar songs on the radio grow on people, and in social psychology research suggesting that repeated, low-stakes contact with someone tends to increase liking, all else being equal."
    ],
    tags: ["cognitive bias", "familiarity", "advertising"],
    related: ["dunning-kruger", "confirmation-bias"],
    sources: [
      { name: "Attitudinal effects of mere exposure", publisher: "Journal of Personality and Social Psychology", url: "https://www.apa.org/pubs/journals/psp" }
    ]
  },
  {
    id: "confirmation-bias",
    category: "psychology",
    title: "Your brain is built to defend what it already believes",
    teaser: "Confirmation bias makes people seek, favor and remember information that supports their existing views, and discount what doesn't.",
    readTime: 3,
    content: [
      "Confirmation bias is the well-documented tendency to search for, interpret and recall information in ways that confirm what a person already believes, while giving less weight to evidence that contradicts it.",
      "It shows up in small, everyday ways — reading news sources that already align with one's politics — and in more consequential settings, including how juries weigh evidence and how researchers can unconsciously design studies that are more likely to support their hypothesis.",
      "Psychologists generally view confirmation bias not as a flaw limited to closed-minded people, but as a byproduct of ordinary cognitive shortcuts everyone relies on to process information efficiently. Awareness of the bias helps, but doesn't eliminate it — structured techniques like actively seeking out disconfirming evidence tend to be more effective than willpower alone."
    ],
    tags: ["cognitive bias", "decision making", "reasoning"],
    related: ["dunning-kruger", "mere-exposure-effect"],
    sources: [
      { name: "Confirmation bias in decision making", publisher: "American Psychological Association", url: "https://www.apa.org" }
    ]
  },
  {
    id: "bystander-effect",
    category: "psychology",
    title: "Why a crowd can make people less likely to help",
    teaser: "The bystander effect describes how the presence of other witnesses can reduce any single person's likelihood of intervening.",
    readTime: 4,
    content: [
      "Social psychologists John Darley and Bibb Latané began studying the bystander effect in the late 1960s, proposing that the more witnesses present during an emergency, the less likely any individual one is to step in and help.",
      "Their leading explanation is 'diffusion of responsibility': when many people could act, each person feels less personally obligated to, partly assuming someone else will. A related factor is social cues — in an ambiguous situation, people often look to how others are reacting, and a crowd of hesitant bystanders can make an emergency look less urgent than it is.",
      "The research is often linked to the 1964 murder of Kitty Genovese in New York, which contemporary news reports framed as a case where dozens of neighbors heard the attack and did nothing. Later reporting found the original account exaggerated the number of witnesses and what they actually perceived, but the underlying psychological effect it inspired research into has since been replicated in many controlled studies independent of that case."
    ],
    tags: ["social psychology", "group behavior", "helping"],
    related: ["confirmation-bias"],
    sources: [
      { name: "Bystander intervention in emergencies", publisher: "Journal of Personality and Social Psychology", url: "https://www.apa.org/pubs/journals/psp" }
    ]
  },

  // ---------------- NATURE ----------------
  {
    id: "wood-wide-web",
    category: "nature",
    title: "Forests share resources through underground fungal networks",
    teaser: "Mycorrhizal fungi connect the root systems of separate trees, letting them exchange nutrients, sugars and warning signals.",
    readTime: 4,
    featured: true,
    content: [
      "Beneath most forest floors, thread-like fungal filaments called mycorrhizae link the roots of different trees into an interconnected network, often nicknamed the 'wood wide web.' The fungi colonize root tips and extend far beyond them, connecting trees — even different species — across the forest.",
      "In exchange for sugars produced by the tree through photosynthesis, the fungus helps the tree absorb water and soil nutrients like phosphorus and nitrogen more efficiently than the roots could alone. Research led by ecologist Suzanne Simard has shown that carbon and nutrients can also move between trees through these networks, with larger, older 'hub' trees sometimes supporting the growth of younger, shaded seedlings nearby.",
      "There's active scientific debate about how much of this is deliberate cooperation versus fungi and trees each independently pursuing their own interests, and about how strong these transfer effects are outside controlled experiments. But the existence of the physical network itself — fungal threads linking separate trees' root systems — is well established."
    ],
    tags: ["forestry", "fungi", "ecology"],
    related: ["dna-banana", "great-barrier-reef"],
    sources: [
      { name: "Mycorrhizal networks in forest ecosystems", publisher: "Nature", url: "https://www.nature.com" },
      { name: "Simard lab research on tree communication", publisher: "University of British Columbia Forestry", url: "https://forestry.ubc.ca" }
    ]
  },
  {
    id: "banana-berry-strawberry-not",
    category: "nature",
    title: "Botanically, a banana is a berry and a strawberry isn't",
    teaser: "Plant science defines 'berry' by how a fruit develops from a flower's ovary — and that definition scrambles the produce aisle.",
    readTime: 3,
    content: [
      "In botany, a true berry is a fleshy fruit produced from a single ovary, usually containing multiple seeds embedded directly in the flesh. By that definition, bananas, tomatoes, avocados, grapes and even watermelons all qualify as berries.",
      "Strawberries don't meet the definition. What we eat as a strawberry is technically an enlarged flower receptacle, and the actual fruits are the small seed-like specks on its surface, each one a separate tiny fruit called an achene.",
      "Raspberries and blackberries fall outside the botanical berry definition too — they're classified as 'aggregate fruits,' clusters of many small fruits from a single flower with multiple ovaries. Culinary and botanical classifications simply serve different purposes, so both usages remain correct in their own context."
    ],
    tags: ["botany", "fruit", "plant biology"],
    related: ["wood-wide-web"],
    sources: [
      { name: "Fruit classification in botany", publisher: "Royal Botanic Gardens, Kew", url: "https://www.kew.org" }
    ]
  },
  {
    id: "flamingo-flamboyance",
    category: "nature",
    title: "A group of flamingos is called a flamboyance",
    teaser: "English has a long tradition of oddly specific collective nouns for animals — 'flamboyance' is one of the more fitting ones.",
    readTime: 2,
    content: [
      "A gathering of flamingos is traditionally called a 'flamboyance,' one of many quirky collective nouns for animals that entered English usage, largely through medieval hunting terminology and later popular wordbooks.",
      "Flamingos are genuinely social birds, often gathering in colonies that can number in the thousands, both for feeding in shallow, mineral-rich lakes and for coordinated group courtship displays.",
      "Many of English's more colorful collective nouns — a 'murder' of crows, a 'parliament' of owls, a 'business' of ferrets — come from the same tradition and are more about linguistic flourish than strict biological classification, but 'flamboyance' has stuck around because it so obviously fits the bird."
    ],
    tags: ["ornithology", "language", "collective nouns"],
    related: ["great-barrier-reef"],
    sources: [
      { name: "Flamingo colony behavior", publisher: "World Wildlife Fund", url: "https://www.worldwildlife.org" }
    ]
  },
  {
    id: "great-barrier-reef",
    category: "nature",
    title: "The Great Barrier Reef is the largest living structure on Earth",
    teaser: "Built entirely by coral polyps over thousands of years, the reef stretches roughly 2,300 kilometers and is visible from space.",
    readTime: 3,
    content: [
      "The Great Barrier Reef, off the northeastern coast of Australia, stretches over roughly 2,300 kilometers and is made up of nearly 3,000 individual reefs and hundreds of islands, built up over thousands of years by colonies of tiny coral polyps depositing calcium carbonate skeletons.",
      "Because of its sheer scale, it's often described as the largest structure on Earth made by living organisms, and it's large enough to be visible from space with the naked eye.",
      "It's also under significant strain: rising ocean temperatures have triggered repeated mass coral bleaching events in recent decades, in which corals expel the symbiotic algae that give them color and much of their food supply, leaving them vulnerable to starvation and disease if warm conditions persist."
    ],
    tags: ["marine biology", "coral reefs", "australia"],
    related: ["octopus-three-hearts", "flamingo-flamboyance"],
    sources: [
      { name: "Great Barrier Reef facts", publisher: "Australian Institute of Marine Science", url: "https://www.aims.gov.au" }
    ]
  },
  {
    id: "sharks-older-than-trees",
    category: "nature",
    title: "Sharks are older than trees",
    teaser: "The shark lineage dates back over 400 million years — tens of millions of years before the first trees evolved.",
    readTime: 2,
    content: [
      "Sharks, or at least their earliest recognizable ancestors, appear in the fossil record starting around 400 to 450 million years ago. The earliest tree-like plants, by contrast, are generally dated to roughly 350 million years ago.",
      "That means sharks as a lineage predate trees by tens of millions of years, and have survived all five of Earth's major mass extinction events since, including the one that wiped out the non-avian dinosaurs.",
      "Sharks have changed remarkably little in overall body plan over that time, which is often cited as evidence of just how effective their basic design already was hundreds of millions of years before most familiar animal and plant groups existed at all."
    ],
    tags: ["paleontology", "marine biology", "evolution"],
    related: ["great-barrier-reef", "dna-banana"],
    sources: [
      { name: "Shark evolutionary history", publisher: "Florida Museum of Natural History", url: "https://www.floridamuseum.ufl.edu" }
    ]
  },

  // ---------------- CULTURE ----------------
  {
    id: "mona-lisa-eyebrows",
    category: "culture",
    title: "The Mona Lisa has no eyebrows",
    teaser: "Whether by fashion, fading paint, or a restoration mishap, Leonardo's famous portrait has never shown visible eyebrows.",
    readTime: 3,
    featured: true,
    content: [
      "Close inspection of the Mona Lisa, painted by Leonardo da Vinci in the early 1500s, shows no visible eyebrows or eyelashes on the sitter, a detail that has puzzled viewers for centuries.",
      "Several explanations circulate. One is fashion: in early 16th-century Florence, some aristocratic women plucked their eyebrows and even their hairlines as a beauty standard of the period, so a bare brow may simply reflect the style of the time.",
      "Another is more technical: some conservators argue that thin, delicate details like eyebrow hairs were among the most vulnerable parts of the painting to fade or be lost during past cleaning and restoration work over the centuries. Without a definitive record from Leonardo himself, both explanations remain plausible, and the mystery is part of what keeps art historians arguing about the painting today."
    ],
    tags: ["art history", "leonardo da vinci", "renaissance"],
    related: ["chess-origin-india"],
    sources: [
      { name: "Conservation notes on the Mona Lisa", publisher: "Musée du Louvre", url: "https://www.louvre.fr" }
    ]
  },
  {
    id: "chess-origin-india",
    category: "culture",
    title: "Chess began in India as a four-player war game",
    teaser: "Modern chess descends from chaturanga, a Gupta-era Indian game whose name means 'four divisions of the military.'",
    readTime: 3,
    content: [
      "Most historians trace the origins of chess to chaturanga, a strategy game played in the Gupta Empire in India around the 6th century CE. The name refers to the four traditional divisions of an ancient Indian army: infantry, cavalry, elephantry and chariotry — the ancestors of chess's pawns, knights, bishops and rooks.",
      "From India, the game spread west into Persia, where it was known as shatranj, and then into the Islamic world and medieval Europe, picking up new rules, piece names and regional variations along the way.",
      "The version played today — with the queen and bishop gaining their modern powers — largely stabilized in Europe around the late 15th century, making the 'new' powerful queen a relatively late addition to a game more than a thousand years older."
    ],
    tags: ["board games", "india", "medieval history"],
    related: ["mona-lisa-eyebrows", "oldest-recipes"],
    sources: [
      { name: "The history of chess", publisher: "English Chess Federation", url: "https://www.englishchess.org.uk" }
    ]
  },
  {
    id: "oldest-recipes",
    category: "culture",
    title: "The oldest known recipes are 4,000-year-old Mesopotamian clay tablets",
    teaser: "Cuneiform tablets from ancient Babylon record recipes for stews — the earliest written cooking instructions known to survive.",
    readTime: 3,
    content: [
      "A set of clay tablets from ancient Mesopotamia, written in cuneiform script and dated to around 1750 BCE, contain some of the oldest known written recipes in existence — mostly instructions for meat stews, seasoned with ingredients like onion, garlic and leeks.",
      "The tablets, held today at Yale University's Babylonian Collection, are notably terse by modern standards: they list ingredients and rough steps without measurements or cooking times, suggesting they were written for experienced cooks as reminders rather than as instructional guides for beginners.",
      "Even without exact quantities, food historians have used the tablets to reconstruct approximate versions of the dishes, giving a rare, direct window into what people in one of the earliest urban civilizations actually ate."
    ],
    tags: ["food history", "mesopotamia", "ancient civilizations"],
    related: ["honey-never-spoils", "chess-origin-india"],
    sources: [
      { name: "Yale Babylonian Collection culinary tablets", publisher: "Yale Peabody Museum", url: "https://peabody.yale.edu" }
    ]
  },
  {
    id: "ok-most-recognized-word",
    category: "culture",
    title: "'OK' may be the most widely recognized word on Earth",
    teaser: "Coined in 1830s American newspaper slang, 'OK' spread globally and is now understood far beyond English-speaking countries.",
    readTime: 2,
    content: [
      "'OK' is widely believed by linguists to have originated as a piece of 1830s American newspaper wordplay — a joking abbreviation of the deliberately misspelled 'oll korrect' ('all correct'), part of a fad for comic abbreviations in Boston newspapers of the era.",
      "It gained wider traction after being adopted as a slogan during Martin Van Buren's 1840 U.S. presidential campaign, where 'OK' doubled as a nickname referencing his hometown of Old Kinderhook.",
      "From there, its short, easy-to-pronounce sound helped it travel with American trade, media and military presence around the world, and it's now recognized and used, in some form, in a huge range of languages that otherwise share almost no vocabulary with English."
    ],
    tags: ["etymology", "linguistics", "language history"],
    related: ["chess-origin-india"],
    sources: [
      { name: "The surprising origin of OK", publisher: "Oxford University Press blog", url: "https://blog.oup.com" }
    ]
  }
];

/* Small set of curated "on this day" style extra teasers for the ticker, if wanted later */
const QUICK_FACTS = [
  "Bananas are berries — botanically speaking.",
  "A neutron star teaspoon would weigh about a billion tons.",
  "Oxford University predates the Aztec Empire.",
  "Octopuses have three hearts and blue blood.",
  "Sharks are older than trees.",
  "The word 'robot' comes from a Czech word for forced labor."
];
