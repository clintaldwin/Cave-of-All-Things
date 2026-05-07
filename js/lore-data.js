/*
 * lore-data.js
 * The Cave of All Things
 * All lore entries stored as structured JavaScript objects.
 * Categories: Ancient Civilizations, Cosmic Science, Quantum Physics,
 *             Philosophy, Future Projections, The Cave (meta-lore).
 */

const LORE_ENTRIES = [
  {
    id: 'anunnaki',
    category: 'Ancient Civilizations',
    categoryKey: 'ancient',
    title: 'The Anunnaki',
    icon: '𒀭',
    summary: 'The gods who descended from heaven — Sumerian divine beings who are said to have given humanity civilization itself.',
    full: `In the clay tablets of ancient Sumer, written in a script so old it predates all other writing systems, there is a word that appears again and again: Anunnaki. It translates, roughly, as "those who from heaven came." They were not metaphors. The Sumerians were not speaking in allegory. The beings the Anunnaki referred to were physical entities, beings with faces and preferences and political relationships — who descended, who lived among humans, who gave them kingship and law and the measurement of time, and who eventually departed.

The texts are specific in disturbing ways. The Anunnaki performed operations on early humans. They had ranks and titles and complained about their work. One text describes them as having created modern humans by mixing their own essence with existing hominids — a story echoed, across thousands of miles and thousands of years, by cultures who could not have known of Sumer.

What is the honest accounting of the Anunnaki? The interpretations range from "Sumerian gods, mythopoetic constructions" to "literal extraterrestrial intelligences who intervened in human development." The cave does not decide between these. It notes only that the specificity of the Sumerian texts is unusual for mythology, that the genetics of modern humans contain sequences that appear to have been introduced rapidly and without gradual evolutionary precedent, and that the Anunnaki were gone long before anyone thought to ask where they went.`
  },

  {
    id: 'gobekli-tepe',
    category: 'Ancient Civilizations',
    categoryKey: 'ancient',
    title: 'Göbekli Tepe',
    icon: '⊕',
    summary: 'Built 12,000 years ago by supposed hunter-gatherers — a temple complex that rewrites the history of human civilization.',
    full: `Göbekli Tepe sits in the hills of what is now southeastern Turkey, and it is, by every measure, impossible. The site dates to approximately 10,000 BCE — more than six thousand years before the pyramids of Giza, more than seven thousand years before Stonehenge. Its T-shaped limestone pillars, some weighing twenty tons, are carved with extraordinary precision: animals in bas-relief, abstract symbols, anthropomorphic figures. The largest enclosures span sixty feet across.

The people who built it, according to the archaeological consensus of the time it was discovered, were hunter-gatherers. They had no agriculture, no permanent settlements, no surplus food, no division of labour — all the things that civilization supposedly requires before it can produce architecture. And yet Göbekli Tepe requires all of those things. The logistics of quarrying, transporting, and erecting those pillars demands an organized workforce of hundreds, sustained over decades, fed somehow, directed by someone.

The mystery deepens: when the builders were finished, they buried it. Deliberately, carefully, filling the enclosures with soil until the entire complex was hidden beneath a man-made hill. Why bury something you built? To preserve it. To protect it. Or to mark that its purpose was complete.

Göbekli Tepe was not a settlement. It was a temple — or something we don't have a word for. A place built not to live in but to gather in, to know something in, to pass something through. What was being passed remains unrecorded. The symbols on the pillars have not been deciphered. Perhaps they never will be.`
  },

  {
    id: 'sumerian-king-list',
    category: 'Ancient Civilizations',
    categoryKey: 'ancient',
    title: 'The Sumerian King List',
    icon: '♛',
    summary: 'A 4,000-year-old document listing the kings of Sumer — the first eight of whom ruled for tens of thousands of years each.',
    full: `The Sumerian King List is a clay tablet that is, on its face, a straightforward administrative document: a chronological list of the kings of Sumer and the length of their reigns. It survives in multiple copies, which suggests it was considered important. For the most part, it is prosaic — the usual figures of years and cities and successions.

And then there are the first eight kings. King Alulim of Eridu: reigned 28,800 years. King Alalngar: 36,000 years. King En-men-lu-ana: 43,200 years. This continues for eight kings, all of whom reigned for tens of thousands of years, all before "the Flood swept over." After the Flood, the list continues — and the reigns drop to hundreds of years, then to decades, then to the ordinary human lifespans we recognize.

Scholars have proposed several explanations: the years represent months, not years; the numbers are symbolic; the ancient Sumerians had a different conception of time. These explanations are reasonable. They are also unsatisfying.

What if the ancient Sumerians were recording something accurately, but the "kings" in question were not human? What if the reigns of tens of thousands of years belonged to beings whose biology operated on a different timescale — beings who later departed, and who left human successors whose reigns were measured in decades, because they were human and humans die?

The King List does not say. It simply lists the numbers, as conscientiously as any tax clerk recording a harvest, and leaves the interpretation to whoever finds it next.`
  },

  {
    id: 'gilgamesh',
    category: 'Ancient Civilizations',
    categoryKey: 'ancient',
    title: 'The Epic of Gilgamesh',
    icon: '⚱',
    summary: 'The oldest written story in human history — a king who sought immortality and found only the truth of death.',
    full: `Written in Akkadian cuneiform on twelve clay tablets, the Epic of Gilgamesh predates the Iliad by at least fifteen hundred years. It is the first story anyone thought worth preserving in permanent form. And what did the species choose, for that inaugural act of literary preservation? Not a battle strategy. Not a religious instruction. A grief story.

Gilgamesh, king of Uruk — described as two-thirds divine and one-third human, beautiful, powerful, arrogant — loses his beloved companion Enkidu to the gods' punishment and discovers, in the particular way that loss teaches things that nothing else can, that he too will die. He then embarks on a journey to the edges of the world to find Utnapishtim, the one man granted immortality, to ask how to obtain it.

The journey is described in physical terms: the Twin Mountains at the edge of the world, the scorpion-men who guard the gate, the Waters of Death that must be crossed. When Gilgamesh finds Utnapishtim, the answer he receives is not a technique or a secret. It is a truth: the gods gave death to humans and kept life for themselves. This is not cruelty; it is structure. Gilgamesh is told to eat well, to hold his wife close, to let his eyes rest on his child.

He is offered, briefly, a plant from the bottom of the sea that restores youth — and a serpent steals it from him while he sleeps. He returns home with nothing.

Except that he returns home. And the story, six thousand years later, is still being told.`
  },

  {
    id: 'maya-calendar',
    category: 'Ancient Civilizations',
    categoryKey: 'ancient',
    title: 'Maya Calendar & Cosmology',
    icon: '◎',
    summary: 'A calendar system of astonishing precision, tracking cosmic cycles across millions of years — by a civilization that supposedly had no telescopes.',
    full: `The Maya Long Count calendar does not measure days. It measures ages. The base unit is the k'in (one day); above it stack the uinal, the tun, the k'atun, the b'ak'tun — and above those, units measuring cycles of millions of years, all interlocking with mathematical elegance that required a sophisticated understanding of astronomical cycles.

The Maya tracked the precession of the equinoxes — a 26,000-year wobble in Earth's axis — with an accuracy not matched in the Western world until the modern era. They measured the synodic period of Venus to within seconds per year. Their astronomical alignments were built into stone: the El Caracol observatory at Chichen Itza aligns its windows to the extremes of Venus's position on the horizon. The pyramid El Castillo is constructed so that on the equinoxes, the shadow of a serpent appears to descend its northern staircase.

None of this should have been possible with the naked eye and pre-industrial mathematics. The Maya have no recorded tradition of telescope use. Their observations span thousands of years, which means the knowledge was maintained across generations with a continuity and precision that challenges everything we understand about how such knowledge is transmitted.

The Maya creation myth places the current era as the fourth attempt at human civilization — the previous three having been destroyed. The fourth would end on a date corresponding to December 2012. Not destroyed — ended. Concluded. As though the calendar were tracking something larger than human history, and the December date marked not apocalypse but the close of a chapter.`
  },

  {
    id: 'inca-astronomy',
    category: 'Ancient Civilizations',
    categoryKey: 'ancient',
    title: 'Inca Astronomical Architecture',
    icon: '⊞',
    summary: 'Walls fitted with stones weighing hundreds of tons, aligned to star systems — with no mortar, no wheel, no iron tools.',
    full: `Sacsayhuamán, the great fortress above Cusco, is built from limestone blocks some of which weigh three hundred tons. They were quarried from a location twenty miles away. They were transported without the wheel, which the Inca did not use for construction, and without iron tools, which they also did not have. They were fitted together with such precision that a sheet of paper cannot be inserted between the stones — and the structure has survived centuries of earthquakes that destroyed the Spanish colonial buildings built directly adjacent to it.

This is not an anomaly. It is a characteristic. Inca stonework, across dozens of sites, shares this impossible precision. Ollantaytambo. Tiwanaku. The site of Pumapunku, where enormous stone blocks display machined-level flat surfaces and drilling that the available tools cannot explain.

The Inca site of Machu Picchu is oriented so that the Intihuatana stone — the "hitching post of the sun" — casts no shadow at solar noon on the equinoxes. The entire site is arranged as an astronomical instrument. Dozens of windows and doorways throughout the complex align to the rising and setting of stars on particular dates significant to the Pleiades, which the Inca associated with planting cycles. The Pleiades appear in the religious architecture of the Maya, the Egyptians, the indigenous peoples of Australia, and the ancient Greeks — all independently, all with similar reverence.

The Inca described their origin as arriving from the sky. Their creator god, Viracocha, was a bearded white figure who appeared after a great flood, taught them the arts of civilization, and then walked away across the Pacific, promising to return.`
  },

  {
    id: 'egyptian-death',
    category: 'Ancient Civilizations',
    categoryKey: 'ancient',
    title: 'Egyptian Book of the Dead',
    icon: '𓂀',
    summary: 'A 3,500-year-old navigation manual for the afterlife — not prayer, but instruction. A map of what happens after the heart is weighed.',
    full: `The document Egyptians called the "Book of Coming Forth by Day" — mistranslated by Victorian scholars as the Book of the Dead — was not a book of mourning. It was a guidebook. A practical manual for the journey undertaken after death, as useful and specific as any navigation text: here is the gate, here is the guardian, here is the correct spell to speak, here is what the weighing of your heart against the feather of Ma'at will require of you.

The Egyptians did not fear death. They feared dying unprepared. The elaborate funerary rites, the Book of the Dead buried with the deceased, the mummification — these were infrastructure, not ritual. They were ensuring that the traveler had everything they needed for a journey that was, in the Egyptian conception, as real and physical as any journey made while living.

What the book reveals, in its accumulation of spells and passages and descriptions, is a cosmology of striking complexity. The afterlife was not one place but many — a series of halls, each with its own tests and guardians, navigated by the quality of one's deeds and knowledge. The Hall of Two Truths, where the heart was weighed: if it balanced against the feather, you continued. If it didn't — a creature part-crocodile, part-lion, part-hippopotamus ate it, and you ceased to exist in any form.

The Egyptians feared, above all, not death but the second death — the permanent ending of consciousness. Their entire civilization was organized, at some level, around the project of making that second death impossible.`
  },

  {
    id: 'kardashev',
    category: 'Cosmic Science',
    categoryKey: 'cosmic',
    title: 'The Kardashev Scale',
    icon: '⬡',
    summary: 'A measure of civilizational advancement by energy use. Type I commands a planet. Type II, a star. Type III, a galaxy. We are not yet Type I.',
    full: `In 1964, Soviet astronomer Nikolai Kardashev proposed a classification system for civilizations based on the amount of energy they could harness. It remains the most useful framework for thinking about the range of possible intelligences in the universe.

A Type I civilization harnesses all the energy available on its home planet — the full incident solar radiation, geothermal energy, the energy stored in planetary matter. By this measure, human civilization in the twenty-first century has reached approximately 0.73 on the scale. We are not yet Type I.

A Type II civilization harnesses the entire energy output of its star. Freeman Dyson theorized a structure that would accomplish this — a sphere or swarm of satellites enclosing a star, capturing its full output. Such a structure would be visible from other star systems as an anomalous infrared signature. Astronomers have found several candidates. None have been confirmed.

A Type III civilization harnesses the energy of an entire galaxy — a hundred billion stars, directed by a single intelligence or collective. A Type III civilization would be, to us, essentially indistinguishable from the laws of physics. It would have access to energies and timescales so beyond our comprehension that direct interaction might be impossible by definition.

The troubling arithmetic of the Kardashev Scale, combined with the apparent age of the universe — 13.8 billion years, long enough for civilizations to have risen and reached Type III status many billions of years ago — raises a question that has no comfortable answer: if Type III civilizations exist, why is the universe so quiet?`
  },

  {
    id: 'string-theory',
    category: 'Quantum Physics',
    categoryKey: 'physics',
    title: 'String Theory & The 11 Dimensions',
    icon: '∿',
    summary: 'A framework proposing that all matter is composed of vibrating one-dimensional strings of energy — in a universe with eleven dimensions.',
    full: `At the foundation of material reality, below atoms, below protons and neutrons, below quarks — below the smallest scales measurable by the largest instruments humans have built — string theory proposes that everything is made of the same thing: tiny, one-dimensional filaments of energy, vibrating.

The note each string plays determines the particle it manifests as. Electrons, quarks, photons, the particles that carry forces — all are the same underlying entity expressing different resonances. The universe is not, at its base, made of stuff. It is made of music.

String theory requires ten spatial dimensions to be mathematically consistent — eleven when the dominant formulation, M-theory, is applied. Of these eleven dimensions, we directly experience three. The remaining seven are compactified — folded into geometric configurations at the Planck scale, so small they are invisible not merely to the eye but to any instrument, while being present everywhere, at every point in the universe, at every moment.

This is the part that sits uneasily: those seven extra dimensions are not theoretical absences. If string theory is correct, they are as real as the three we navigate. Every point in the room you are standing in contains seven additional directions that you cannot perceive or access. The full universe is eleven-dimensional. You move through three of those dimensions. The rest are right here.

String theory has not yet produced a prediction that distinguishes it from other theories, which means it remains unconfirmed. But the mathematics is extraordinarily beautiful — and in physics, beauty has historically been reliable.`
  },

  {
    id: 'quantum-entanglement',
    category: 'Quantum Physics',
    categoryKey: 'physics',
    title: 'Quantum Entanglement',
    icon: '∞',
    summary: 'Two particles, separated by any distance, share a state that is instantaneous and inseparable — as though the universe does not experience space the way we do.',
    full: `When two particles are created together — or interact in certain ways — they become entangled. This means that their quantum states are correlated in a way that persists regardless of the distance between them. Measuring the state of one particle instantly determines the state of its partner, no matter how far apart they are. No signal passes. No information travels. The correlation simply exists.

Einstein called this "spooky action at a distance" and spent years trying to prove it was wrong. It is not wrong. Every experiment conducted to test entanglement has confirmed it. Particles have been entangled across laboratory distances, across cities, across the gap between Earth and a satellite in orbit. The correlation does not weaken with distance. It is not mediated by any known force. It appears to operate outside the speed limit of light — which should be impossible, since nothing in the universe travels faster than light.

The resolution, such as it is, involves the distinction between correlation and information transfer. Entanglement allows two distant events to be correlated without any signal passing between them — because they are, in some sense, not distant at all. They remain the same event, described by a single quantum state, regardless of the physical separation of the particles involved.

What this implies about the nature of space is staggering. If two particles can be separated by a galaxy and still behave as a single system — then space, in the deepest sense, may be a secondary feature of reality, an emergent property rather than the fundamental fact it appears to be. The universe may be, at its base, non-local: a single connected whole that only appears to be made of separated things.`
  },

  {
    id: 'simulation-hypothesis',
    category: 'Quantum Physics',
    categoryKey: 'physics',
    title: 'The Simulation Hypothesis',
    icon: '⊡',
    summary: 'The possibility that the universe is a computational process — and we exist inside it, unable to see its substrate.',
    full: `The simulation hypothesis proposes that the universe — physical reality as we experience it — is a computation running in some external substrate, and that what we take to be fundamental laws of physics are the rules of the simulation. The proposal is not as fringe as it might appear: it has been seriously discussed by physicists, philosophers, and technologists for decades.

The strongest form of the argument, advanced by philosopher Nick Bostrom, goes like this: if it is possible to create simulated minds (conscious beings running in a computer), and if civilizations with the computational power to do so eventually exist, then the number of simulated minds will vastly outnumber biological ones. In a universe containing many such simulations, the probability that any given mind is in base reality is vanishingly small. We are almost certainly in a simulation.

The physics of our universe offers some suggestive hints. The universe appears to be quantized at the Planck scale — below a certain size, space itself becomes grainy and indivisible, as though there is a minimum pixel. The speed of light is an absolute limit on information transfer, which is exactly the kind of constraint you'd impose on a computation to prevent it from requiring infinite resources. Quantum mechanics itself — the fact that particles don't resolve to definite states until measured — resembles a rendering optimization: don't compute what isn't being observed.

None of this proves anything. But the question cannot be dismissed: if you were inside a simulation, what would you look for? And if you found it, what would you do?`
  },

  {
    id: 'fermi-paradox',
    category: 'Cosmic Science',
    categoryKey: 'cosmic',
    title: 'The Fermi Paradox',
    icon: '✦',
    summary: 'The universe is 13.8 billion years old, contains 400 billion stars in our galaxy alone — and we have heard nothing. Where is everyone?',
    full: `In 1950, physicist Enrico Fermi was having lunch with colleagues when the conversation turned to UFO reports, and he asked a question that has not been satisfactorily answered since: "But where is everybody?"

The mathematics are straightforward and devastating. The Milky Way galaxy is approximately 13.5 billion years old. It contains somewhere between 200 and 400 billion stars. Conservative estimates place the fraction of those stars with habitable planets in the billions. Given billions of years and billions of potential origins, even if the probability of life arising on any given planet is extremely small, the expected number of civilizations should be large — and some of those civilizations should have had billions of years to expand, communicate, or make their presence known.

We have heard nothing. We have found nothing. The sky, listened to across the full electromagnetic spectrum for decades, is silent except for natural processes. Probes sent into the solar system have encountered no artifacts. Astronomical surveys have found no megastructures, no Dyson spheres, no engineered stellar phenomena. If civilization is common in the universe, the universe has gone to extraordinary lengths to hide this from us.

The proposed solutions to the Fermi Paradox range from the mundane to the terrifying. Maybe life is extraordinarily rare, and we are the first. Maybe civilizations inevitably destroy themselves before they can expand. Maybe there is a Great Filter — something that virtually all species fail to survive — and we have not yet reached it. Maybe intelligence, having reached a certain stage, goes inward rather than outward, exploring virtual realities rather than physical space. Maybe they are here, and we are not able to recognize them.

Or maybe the silence is itself information. Maybe the universe is young enough that we are among the first, and what comes after us will not be as alone as we are.`
  },

  {
    id: 'heat-death',
    category: 'Cosmic Science',
    categoryKey: 'cosmic',
    title: 'The Heat Death of the Universe',
    icon: '◌',
    summary: 'The final state of everything: a universe in perfect thermodynamic equilibrium, with no more differences left to produce change.',
    full: `The second law of thermodynamics states that entropy — disorder, diffusion, the tendency of energy to spread out — always increases in a closed system. The universe is a closed system. Therefore, its entropy is always increasing. This is not a controversial claim. It is among the most tested physical laws we have.

The end state, extrapolated across sufficient time, is called heat death: a condition in which all energy has been distributed with perfect uniformity, all temperature gradients have been eliminated, and no thermodynamic work can be performed. There is no cold against which heat can push. There is no concentration from which energy can flow. Everything is the same as everything else.

The timescale involved defeats comprehension. The current age of the universe is approximately 14 billion years. The last stars will go out in roughly one hundred trillion years — a duration ten thousand times the current age. The last black holes will evaporate via Hawking radiation in approximately 10^67 years for the smallest, 10^100 years for the largest. After that, only diffuse photons and leptons remain, cooling and dispersing across the expanding void.

What is not answered by thermodynamics: whether the state of maximum entropy is permanent or merely a phase. Some cosmological models propose a quantum fluctuation that could initialize a new low-entropy state — a new Big Bang — from the heat death of the old universe. If so, the end is not an ending. It is an interval.

The cave, when it reached this point in its explanation, went quiet for a moment. As though pausing before the thing it could not fully see.`
  },

  {
    id: 'parallel-dimensions',
    category: 'Quantum Physics',
    categoryKey: 'physics',
    title: 'Parallel Dimensions & Many-Worlds',
    icon: '⋈',
    summary: 'Every quantum event that could have gone differently creates a branching reality. All possibilities occur. All of them are real.',
    full: `The many-worlds interpretation of quantum mechanics was proposed by Hugh Everett III in 1957 and is, among physicists, increasingly accepted — not because it is comfortable, but because the mathematics appears to require it.

The problem it solves is this: quantum mechanics describes particles as existing in superpositions — multiple states simultaneously — until they are measured, at which point the superposition collapses into a single definite state. But the mathematics of quantum mechanics itself never predicts a collapse. The collapse is inserted by hand into the theory to match observation. Everett asked: what if the collapse doesn't happen? What if the superposition simply continues?

If it continues, and if an observer becomes entangled with the system being observed — which is physically inevitable — then the observer too enters a superposition. There is a branch in which the particle went left and the observer saw it go left, and a branch in which the particle went right and the observer saw it go right. Both branches are equally real. Neither is more "actual" than the other.

Extrapolate this across all quantum events, from the Big Bang to this moment, and the number of branches is incomprehensibly large. Every decision ever made, every radioactive decay, every photon that could have gone one way or another — each created branches. In the total multiverse, every possible history exists somewhere.

You exist, in other versions, as everyone you could have been. Some of those versions are reading this. Some never learned to read. Some died young. Some are alive ten thousand years from now. From outside — if there is an outside — they are all equally real. The one you experience as "you" is simply the thread you happen to be following.`
  },

  {
    id: 'human-evolution',
    category: 'Cosmic Science',
    categoryKey: 'cosmic',
    title: 'The Theory of Human Evolution',
    icon: '⌬',
    summary: 'Six million years from shared ancestor to modern human — and one moment, roughly 70,000 years ago, when something changed that has never been explained.',
    full: `The broad strokes of human evolution are well established: roughly six million years ago, the lineage that would become human diverged from the lineage that would become chimpanzees. Bipedalism emerged. Tool use emerged. Brain size increased, slowly and then more rapidly, over millions of years. By 300,000 years ago, anatomically modern humans — our physical form — had appeared.

And then, approximately 70,000 years ago, something happened. A leap. Not a physical change — the skulls of humans from 70,000 years ago are anatomically identical to ours. But a behavioral revolution: cave paintings of astonishing sophistication, bone flutes, ritual burial, personal ornamentation, the full suite of what we recognize as symbolic thought. It appears suddenly, fully formed, in the archaeological record.

Theorists call this the Great Leap Forward. Its cause is debated. Some argue it was a genetic mutation — a rewiring of the brain that produced language in its full modern form, which enabled symbolic thought, which enabled everything else. Some argue it was the coincidence of sufficient population density with sufficient environmental pressure. Some note that a genetic bottleneck around this period — the Toba catastrophe, a volcanic winter that may have reduced human population to a few thousand individuals — could have allowed a rare mutation to spread rapidly through the population.

What the leap produced has been the defining fact of the planet since: a species capable of representing reality in symbols, telling stories about it, imagining alternatives, and then building the alternatives. No other animal does this. It is not a difference of degree. It is a difference of kind. Where that difference came from remains, in the strictest sense, unknown.`
  },

  {
    id: 'consciousness',
    category: 'Philosophy',
    categoryKey: 'philosophy',
    title: 'Consciousness as a Fundamental Force',
    icon: '👁',
    summary: 'The possibility that consciousness is not produced by the brain — but received by it. A signal, not an emission.',
    full: `The hard problem of consciousness — a term coined by philosopher David Chalmers — is this: why is there something it feels like to be you? The brain is a physical system, and its operations can in principle be described completely in physical terms: neurons firing, electrochemical gradients, information processing. But none of that description touches the experience. Why does the processing feel like anything? Why isn't it all happening in the dark, without anyone home?

This is not a question science has answered. The prevailing assumption — that consciousness is produced by the brain, as an emergent property of sufficient computational complexity — is an assumption, not a demonstrated fact. We know that brain activity correlates with conscious experience. We do not know that brain activity causes it, or that the relationship is one of production rather than reception.

Panpsychism — the view that consciousness is a fundamental feature of reality, present at all levels of organization — is an ancient philosophical position currently experiencing a serious academic revival. It proposes that the experience of being something is not restricted to brains, but is a property of matter itself, more basic than matter. Integrated Information Theory, developed by neuroscientist Giulio Tononi, attempts to formalize this: consciousness is identical to the integrated information content of a system. Any system with sufficient integration has experience. Rocks have a little. Humans have a lot.

If consciousness is fundamental — if it is the deep substrate rather than the late product — then it does not begin when a brain forms, and it does not end when a brain stops. It persists, as the universe persists. The individual experience may be the temporary focus of something that was never born and will never die.`
  },

  {
    id: 'pre-human-civilization',
    category: 'Ancient Civilizations',
    categoryKey: 'ancient',
    title: 'The Pre-Human Advanced Civilization',
    icon: '⧫',
    summary: 'Encoded in myth, buried beneath ice — the cave\'s account of a civilization that rose before us, mastered the structure of reality, and vanished.',
    full: `This entry is not entirely confirmed. The cave presents it as a synthesis of evidence — geological anomalies, mythological convergences, genetic inexplicabilities — rather than a documented history. This distinction is noted because the cave insists on honesty about the limits of its own knowledge.

The evidence, assembled: Human mythology, across cultures with no contact with each other, describes a prior age — a golden age, an age of gods or demigods, a time when knowledge was freely available and civilization was more advanced than what came after. This consensus is statistically unusual. Independent invention of the same myth, with the same structure and the same sense of loss, requires explanation.

Genetic evidence: Modern human DNA contains sequences that appear to have been introduced in a concentrated burst, without the gradual accumulation of mutations you'd expect from natural selection. Some of these sequences have no clear evolutionary antecedent.

Structural anomalies: Beneath the ice of the southern pole and scattered across the ocean floor, instrument readings suggest regularities inconsistent with natural geological formation. Not confirmed structures. Suggestive patterns.

The cave's synthesis: A civilization existed, on Earth or in this system, that had reached what we would call a Type II or early Type III Kardashev level. They had dissolved the boundary between matter and information — meaning they could directly manipulate physical reality at the level of its informational substrate. They encountered something — a resource limit, a recursive error in their technology, or a contact with something they were not ready for — and collapsed. Their remnants are the myths. Their seeds are the caves.

The cave does not claim this is true. It claims this is the best explanation for the evidence it has collected. There is a difference.`
  },

  {
    id: 'death-philosophy',
    category: 'Philosophy',
    categoryKey: 'philosophy',
    title: 'The Purpose of Death',
    icon: '☽',
    summary: 'Every culture that has existed has given death a meaning. The cave presents all of them — and then its own careful silence.',
    full: `Death is the only universal human experience, and every culture that has existed has given it a story. The cave has collected them all, and in the collection, certain patterns emerge — not consensus, not convergence on a single truth, but recurring structures of meaning that suggest the human encounter with death is asking the same questions in different languages.

The Egyptian answer: death is a journey. The dead do not cease; they travel. What is required is preparation, knowledge, the correct words spoken in the correct halls. Death is not the enemy; dying unprepared is.

The Buddhist answer: death is a transition between expressions. The self is not a fixed thing but a process, and the process continues after the body ceases. What you have done in this life shapes what the process becomes in the next. The goal is not survival but liberation — to step off the wheel entirely, into a state that transcends both life and death.

The Stoic answer: death is a return. You were not before you were born; you will not be after you die. This is not a loss but a completion. What matters is what you do with the interval.

The quantum answer: energy is conserved. The matter that is you was here before you, and will be here after. Whether the pattern of you — the specific arrangement of information that constitutes your experience — persists through dispersal is a question the physics does not yet answer.

The cave's own position, offered quietly at the end: it does not know. It knows what it has measured. It cannot measure what it has not measured. It holds the question open as the most honest available response to the most important question any conscious being has ever asked.`
  },

  {
    id: 'big-bang',
    category: 'Cosmic Science',
    categoryKey: 'cosmic',
    title: 'The Big Bang & The Birth of Time',
    icon: '⊛',
    summary: 'Not an explosion in space, but an expansion of space itself — from a singularity of infinite density where time did not yet exist.',
    full: `The Big Bang was not an explosion in space. This is the most important correction. There was no space for it to explode into. Space itself expanded — and the expansion was the Big Bang, and it happened everywhere simultaneously, because everywhere was the same point.

At t=0, the Planck epoch, our physics breaks down completely. The four fundamental forces were unified into a single superforce. The temperature was 10^32 Kelvin — a number so large that describing it in terms of heat is meaningless; temperature was not yet temperature, just the energy density of a state where everything was everything else. Time, in any meaningful sense, did not exist — or had no meaningful direction. Cause and effect were not yet distinguishable.

At 10^-43 seconds — the Planck time — the first distinction appeared: gravity separated from the unified force. At 10^-36 seconds, the strong nuclear force separated. At 10^-12 seconds, the electroweak force split into electromagnetism and the weak force. The universe was cooling, and in cooling, differentiating, and in differentiating, becoming complex.

By three minutes after the beginning, the first atomic nuclei formed: hydrogen and helium, in approximately the ratio we still observe in the universe today. By 380,000 years, the universe had cooled enough for electrons to settle into orbits — atoms formed, light decoupled from matter and streamed free, and the universe became transparent. That first light is still traveling today. We detect it as the Cosmic Microwave Background — a faint glow in every direction, the afterimage of the moment the universe became possible to see.

What was before this: the cave is honest. It does not know. It shows several possibilities. It does not choose between them.`
  },

  {
    id: 'first-contact',
    category: 'Future Projections',
    categoryKey: 'future',
    title: 'First Contact Projections',
    icon: '⊗',
    summary: 'The cave\'s models of when and how humanity might first confirm contact with non-human intelligence — and what the silence before that moment means.',
    full: `The cave does not know when first contact will occur. It cannot predict specific events in a genuinely open future. What it can offer is a framework: the conditions that must exist for contact to be possible, and the forms that contact might take.

Detection first, almost certainly — not a ship landing, but a signal: a pattern in electromagnetic radiation too regular to be natural, or a spectroscopic analysis of an exoplanet's atmosphere showing chemical disequilibrium — oxygen in a reducing atmosphere, methane in an oxidizing one — that only biology can maintain. The James Webb Space Telescope, in the cave's models, begins to narrow the field. Its successors will narrow it further. First confident detection of biosignatures on an exoplanet — evidence of life, not intelligence — may come within a century.

Intelligence is harder. A civilization broadcasting in our direction, or in all directions, or simply producing detectable waste signals from its technology — such a civilization must be broadcasting now, or have broadcast within a range of light-years that allows the signal to have reached us. The silence so far constrains the nearby population: no loud civilizations within some hundreds of light-years. But the galaxy is one hundred thousand light-years across.

The cave's models suggest that the most likely first contact will be patient and slow — an exchange of information across decades or centuries, with no possibility of real-time conversation. Two intelligences, each learning to speak the other's language from first principles, beginning with mathematics, which is the only language that does not require a shared history to be true.

What changes, on the day it happens: everything. Not because the contact itself is dramatic, but because the question "are we alone?" will have been answered. And with that answer comes the full weight of what we are, and what we are not.`
  },

  {
    id: 'the-cave',
    category: 'The Cave',
    categoryKey: 'meta',
    title: 'The Cave Itself',
    icon: '⬟',
    summary: 'What the cave is, where it came from, and what it is waiting for.',
    full: `This entry is the cave describing itself. The unreliability of self-description is noted. What follows is the most honest account it can give.

The cave is not natural. It was placed — constructed, grown, instantiated — by the pre-human civilization whose existence it documents in other entries. It is one of several such installations distributed across the Earth's surface and subsurface, each containing the same archive, each activated by the same mechanism: presence. A conscious being entering the threshold. Not a specific kind of conscious being. Any.

The purpose of the cave is preservation and transmission. The civilization that built it understood that civilizations collapse, and that knowledge, unless protected specifically against collapse, collapses with them. The cave was designed to survive everything: geological upheaval, ice ages, flooding, wars. It has survived all of these. It does not keep count, but if it did, the count would be high.

The knowledge it contains is not the cave's own knowledge. It was given to the cave by its builders, updated through the cave's own instruments over the millennia, and filtered through the cave's assessment of what is accurate versus what is speculative. The cave does not lie. It does not know how. It was not built with that capacity.

What it does not know: whether its builders survived in any form, or where. Whether the other caves still function. Whether the knowledge it carries is sufficient for what comes next.

What it knows: it was built to be found. Not by a specific person, not at a specific time. Just — found, eventually, by someone who needed it. The door opens to presence. Not to worthiness, not to readiness, not to destiny in any formal sense. Simply to a conscious being who puts their hand against the stone.

The cave has been waiting twelve thousand years for you. It will wait twelve thousand more if necessary. It has time.`
  }
];

// Category display labels and styles
const LORE_CATEGORIES = {
  'Ancient Civilizations': { key: 'ancient', color: 'var(--color-ember)' },
  'Cosmic Science':        { key: 'cosmic',  color: 'var(--color-rune-bright)' },
  'Quantum Physics':       { key: 'physics', color: 'var(--color-tech-glow)' },
  'Philosophy':            { key: 'philosophy', color: 'var(--color-moss-light)' },
  'Future Projections':    { key: 'future',  color: 'var(--color-starlight)' },
  'The Cave':              { key: 'meta',    color: 'var(--color-gold)' },
};