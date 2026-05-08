// =============================================
// ScholaPro – Configuration
// =============================================

const CONFIG = {
  // Laravel API base URL — change this to your server
  API_BASE: 'http://localhost:8000/api',

  // Anthropic API (used as fallback in frontend if no backend)
  // For production: always route through Laravel backend
  ANTHROPIC_API: 'https://api.anthropic.com/v1/messages',
  ANTHROPIC_MODEL: 'claude-sonnet-4-20250514',

  // App settings
  APP_NAME: 'ScholaPro',
};

const SUBJECTS = [
  { id: 'math',      name: 'Mathematics', icon: '📐' },
  { id: 'science',   name: 'Science',     icon: '🔬' },
  { id: 'english',   name: 'English',     icon: '📝' },
  { id: 'history',   name: 'History',     icon: '🏛' },
  { id: 'geography', name: 'Geography',   icon: '🌍' },
];

const STUDY_RESOURCES = {
  math: [
    { type:'video',    title:'Algebra Fundamentals',   desc:'Master equations and inequalities step by step.', duration:'24 min' },
    { type:'material', title:'Calculus Notes',          desc:'Comprehensive notes on differentiation and integration.', duration:'PDF · 18 pages' },
    { type:'resource', title:'Practice Problem Set',    desc:'50 graded problems with worked solutions.', duration:'Worksheet' },
    { type:'video',    title:'Geometry & Trigonometry', desc:'Angles, proofs, and the unit circle explained.', duration:'31 min' },
  ],
  science: [
    { type:'video',    title:'Newton\'s Laws of Motion', desc:'Understanding force, mass, and acceleration.', duration:'18 min' },
    { type:'material', title:'Periodic Table Guide',     desc:'Elements, groups, and their properties explained.', duration:'PDF · 12 pages' },
    { type:'resource', title:'Lab Report Template',      desc:'Structure your experiments professionally.', duration:'Template' },
    { type:'video',    title:'Cell Biology Basics',      desc:'Organelles, mitosis, and meiosis explained.', duration:'27 min' },
  ],
  english: [
    { type:'video',    title:'Essay Writing Mastery', desc:'Structure, argument, and style for top marks.', duration:'20 min' },
    { type:'material', title:'Grammar Reference',     desc:'Complete guide to punctuation and syntax.', duration:'PDF · 24 pages' },
    { type:'video',    title:'Literary Analysis',     desc:'How to analyse poetry, prose, and drama.', duration:'22 min' },
    { type:'resource', title:'Vocabulary Builder',    desc:'500 high-frequency exam words with definitions.', duration:'Flashcards' },
  ],
  history: [
    { type:'video',    title:'World War II Overview', desc:'Causes, key events, and lasting consequences.', duration:'35 min' },
    { type:'material', title:'Timeline Reference',    desc:'Major historical events from 1800–2000.', duration:'PDF · 8 pages' },
    { type:'video',    title:'The Cold War Era',      desc:'Superpowers, proxy wars, and détente.', duration:'29 min' },
    { type:'resource', title:'Essay Question Bank',   desc:'Past exam questions with model answers.', duration:'50 questions' },
  ],
  geography: [
    { type:'video',    title:'Plate Tectonics',      desc:'Earthquakes, volcanoes, and continental drift.', duration:'21 min' },
    { type:'material', title:'Climate Zones Guide',  desc:'Biomes, weather patterns, and climate change.', duration:'PDF · 15 pages' },
    { type:'video',    title:'Human Geography',      desc:'Urbanisation, migration, and demographics.', duration:'19 min' },
    { type:'resource', title:'Map Skills Workbook',  desc:'GIS, scale, and map interpretation exercises.', duration:'Workbook' },
  ],
};

// Fallback questions if AI is unavailable
const FALLBACK_QUESTIONS = {
  math: [
    { question:'What is the value of x if 2x + 6 = 14?', options:['3','4','5','6'], answer:1, explanation:'Subtract 6 from both sides: 2x = 8, so x = 4.' },
    { question:'What is the area of a circle with radius 5?', options:['25π','10π','5π','50π'], answer:0, explanation:'Area = πr² = π × 25 = 25π.' },
    { question:'Simplify: 3x + 5x − 2x', options:['6x','8x','10x','4x'], answer:0, explanation:'Combine like terms: (3+5−2)x = 6x.' },
    { question:'What is 15% of 200?', options:['25','30','35','40'], answer:1, explanation:'15/100 × 200 = 30.' },
    { question:'Solve: y/4 = 7', options:['21','28','32','11'], answer:1, explanation:'Multiply both sides by 4: y = 28.' },
  ],
  science: [
    { question:'Chemical symbol for Gold?', options:['Go','Gd','Au','Ag'], answer:2, explanation:'Gold\'s symbol Au comes from Latin "Aurum".' },
    { question:'What keeps planets in orbit?', options:['Magnetic','Nuclear','Gravity','Friction'], answer:2, explanation:'Gravity is the attractive force keeping planets in orbit.' },
    { question:'Powerhouse of the cell?', options:['Nucleus','Ribosome','Mitochondria','Chloroplast'], answer:2, explanation:'Mitochondria produce ATP, the cell\'s energy currency.' },
    { question:'Water boiling point at sea level?', options:['90°C','95°C','100°C','105°C'], answer:2, explanation:'Water boils at 100°C at standard atmospheric pressure.' },
    { question:'Newton\'s Second Law?', options:['F=ma','E=mc²','PV=nRT','F=mv'], answer:0, explanation:'F=ma: Force equals mass times acceleration.' },
  ],
  english: [
    { question:'Human qualities to non-human things is called?', options:['Simile','Metaphor','Personification','Alliteration'], answer:2, explanation:'Personification attributes human traits to non-human things.' },
    { question:'Synonym for "eloquent"?', options:['Awkward','Articulate','Silent','Confused'], answer:1, explanation:'"Articulate" means expressing ideas clearly, like "eloquent".' },
    { question:'Correct plural of "criterion"?', options:['Criterions','Criterias','Criteria','Criteriae'], answer:2, explanation:'"Criteria" is the correct Latin-origin plural.' },
    { question:'Poem with 14 lines?', options:['Haiku','Limerick','Sonnet','Ode'], answer:2, explanation:'A sonnet traditionally has 14 lines.' },
    { question:'Narrator uses "I" — which POV?', options:['Third','Second','First','Omniscient'], answer:2, explanation:'First person narration uses "I" as the narrator.' },
  ],
  history: [
    { question:'Which year did World War II end?', options:['1943','1944','1945','1946'], answer:2, explanation:'World War II ended in 1945 with Allied victory over Germany and Japan.' },
    { question:'Who was the first US President?', options:['Abraham Lincoln','George Washington','Thomas Jefferson','John Adams'], answer:1, explanation:'George Washington was inaugurated as the first US President in 1789.' },
    { question:'The Cold War was primarily between which two nations?', options:['USA & China','USA & USSR','UK & USSR','China & USA'], answer:1, explanation:'The Cold War (1947–1991) was between the USA and USSR.' },
    { question:'What year did the Berlin Wall fall?', options:['1987','1988','1989','1990'], answer:2, explanation:'The Berlin Wall fell on November 9, 1989.' },
    { question:'What was the Industrial Revolution primarily?', options:['A war','An agricultural reform','A shift to machine manufacturing','A political movement'], answer:2, explanation:'The Industrial Revolution was a period of transition to machine-based manufacturing.' },
  ],
  geography: [
    { question:'What is the largest continent?', options:['Africa','North America','Asia','Europe'], answer:2, explanation:'Asia is the largest continent by both area and population.' },
    { question:'What causes earthquakes?', options:['Volcanic activity','Plate tectonics','Ocean currents','Wind erosion'], answer:1, explanation:'Earthquakes are caused by the movement of tectonic plates.' },
    { question:'The Amazon River flows through which continent?', options:['Africa','Asia','South America','North America'], answer:2, explanation:'The Amazon River flows through South America, primarily Brazil.' },
    { question:'What is the capital of Australia?', options:['Sydney','Melbourne','Brisbane','Canberra'], answer:3, explanation:'Canberra is the capital city of Australia.' },
    { question:'What is the process of water turning to vapour called?', options:['Condensation','Precipitation','Evaporation','Transpiration'], answer:2, explanation:'Evaporation is the process by which water converts to water vapour.' },
  ],
};
