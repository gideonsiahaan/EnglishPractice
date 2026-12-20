window.EP = window.EP || {};

window.EP.levelsData = {
  beginner: {
    id: "beginner",
    unitNumber: 1,
    name: "Beginner",
    shortName: "Beginner",
    desc: "Greetings, Grammar Basics & Fundamental IT",
    minScore: 80,
    xp: 50,
    replayXp: 15,
    accentColor: "#58cc02"
  },
  intermediate: {
    id: "intermediate",
    unitNumber: 2,
    name: "Intermediate",
    shortName: "Intermediate",
    desc: "Tenses, Passive Voice, Conditionals & Logic",
    minScore: 80,
    xp: 75,
    replayXp: 15,
    accentColor: "#1cb0f6"
  },
  advanced: {
    id: "advanced",
    unitNumber: 3,
    name: "Advanced",
    shortName: "Advanced",
    desc: "Formal Structure, Inversions & Career English",
    minScore: 80,
    xp: 100,
    replayXp: 15,
    accentColor: "#a855f7"
  },
  expert: {
    id: "expert",
    unitNumber: 4,
    name: "Expert",
    shortName: "Expert",
    desc: "Complex Syntax, Subjunctives & Advanced Conditionals",
    minScore: 80,
    xp: 150,
    replayXp: 15,
    accentColor: "#f59e0b"
  },
  master: {
    id: "master",
    unitNumber: 5,
    name: "Master",
    shortName: "Master",
    desc: "TOEFL/IELTS Standard & Senior IT Vocabulary",
    minScore: 80,
    xp: 200,
    replayXp: 15,
    accentColor: "#f43f5e"
  }
};

window.EP.rankTiers = [
  { name: "Bronze", minXp: 0, color: "#cd7f32", badgeIcon: "🥉" },
  { name: "Silver", minXp: 100, color: "#cbd5e1", badgeIcon: "🥈" },
  { name: "Gold", minXp: 250, color: "#ffc800", badgeIcon: "🥇" },
  { name: "Platinum", minXp: 500, color: "#38bdf8", badgeIcon: "💎" },
  { name: "Diamond", minXp: 900, color: "#a855f7", badgeIcon: "💠" },
  { name: "Legend", minXp: 1400, color: "#f43f5e", badgeIcon: "👑" }
];

window.EP.getTierForXp = function (xp) {
  const numericXp = Number(xp) || 0;
  let current = window.EP.rankTiers[0];
  for (let i = 0; i < window.EP.rankTiers.length; i++) {
    if (numericXp >= window.EP.rankTiers[i].minXp) {
      current = window.EP.rankTiers[i];
    }
  }
  return current;
};

window.EP.getNextTierInfo = function (xp) {
  const numericXp = Number(xp) || 0;
  const tiers = window.EP.rankTiers;
  for (let i = 0; i < tiers.length; i++) {
    if (numericXp < tiers[i].minXp) {
      const prevMin = i > 0 ? tiers[i - 1].minXp : 0;
      const span = tiers[i].minXp - prevMin;
      const progress = Math.min(100, Math.max(0, Math.round(((numericXp - prevMin) / span) * 100)));
      return {
        current: i > 0 ? tiers[i - 1] : tiers[0],
        next: tiers[i],
        xpNeeded: tiers[i].minXp - numericXp,
        progress: progress
      };
    }
  }
  return {
    current: tiers[tiers.length - 1],
    next: null,
    xpNeeded: 0,
    progress: 100
  };
};

window.EP.questionsData = {
  beginner: [
    {
      type: "mcq",
      q: "Our company ___ internet services five years ago.",
      options: ["started", "starts", "has start", "starting"],
      answer: 0,
      hint: "Look at the past time marker 'five years ago'.",
      explain: "'Five years ago' refers to a specific finished time in the past, so use Simple Past (started)."
    },
    {
      type: "dialogue",
      speakerA: "Andi",
      speakerB: "Budi",
      lineA: "Do you enjoy working here?",
      lineB: "Yes, I ___.",
      options: ["am", "do", "did", "does"],
      answer: 1,
      hint: "Look at the auxiliary verb 'Do' in the question.",
      explain: "Questions with 'Do you...?' are answered with 'Yes, I do'."
    },
    {
      type: "blank",
      q: "Change the word in brackets to the past tense:\nYesterday, the operator (fix) ________ the local server crash.",
      answer: "fixed",
      hint: "Add -ed to make the regular past tense.",
      explain: "The regular past tense form of 'fix' is 'fixed'."
    },
    {
      type: "mcq",
      q: "He ___ computer engineering at the university right now.",
      options: ["studies", "is studying", "studied", "has studied"],
      answer: 1,
      hint: "'Right now' tells you the action is happening at this moment.",
      explain: "'Right now' indicates an ongoing action in the present (Present Continuous)."
    },
    {
      type: "blank",
      q: "Type the opposite of the word in brackets:\nLearning programming is not always (easy) ________; it requires practice.",
      answer: ["hard", "difficult", "challenging", "complicated"],
      hint: "Think of an antonym for 'easy' (starts with h or d).",
      explain: "The opposite of 'easy' is 'hard' or 'difficult'."
    },
    {
      type: "dialogue",
      speakerA: "Customer",
      speakerB: "Operator",
      lineA: "How much is the internet fee?",
      lineB: "It ___ ten thousand rupiahs per hour.",
      options: ["is", "are", "am", "was"],
      answer: 0,
      hint: "Use the 'to be' form for the singular pronoun 'It'.",
      explain: "'It' requires the singular present form of 'to be', which is 'is'."
    },
    {
      type: "mcq",
      q: "Which sentence is grammatically correct?",
      options: ["She like coding.", "She likes coding.", "She coding.", "She is like coding."],
      answer: 1,
      hint: "Check subject-verb agreement for 'She' in Simple Present.",
      explain: "A singular subject (She) in Simple Present requires verb + -s ('likes')."
    },
    {
      type: "blank",
      q: "Complete the following sentence:\nI have a computer. This is ________ computer.",
      answer: "my",
      hint: "Use the possessive adjective for 'I'.",
      explain: "The possessive adjective for 'I' is 'my'."
    },
    {
      type: "mcq",
      q: "We ___ a new database server last night.",
      options: ["install", "installed", "installing", "installs"],
      answer: 1,
      hint: "'Last night' refers to a finished past event.",
      explain: "'Last night' requires the Simple Past form 'installed'."
    },
    {
      type: "mcq",
      q: "The internet connection ___ very fast this morning.",
      options: ["is", "are", "was", "were"],
      answer: 2,
      hint: "Use the singular past form of 'to be'.",
      explain: "'This morning' refers to the past, and singular subjects use 'was'."
    },
    {
      type: "dialogue",
      speakerA: "Operator",
      speakerB: "User",
      lineA: "Where is your keyboard?",
      lineB: "I ___ it in my backpack yesterday.",
      options: ["put", "puts", "putting", "have put"],
      answer: 0,
      hint: "The past tense (V2) of 'put' is the same as its base form.",
      explain: "'Put' is an irregular verb whose past tense form remains 'put'."
    },
    {
      type: "blank",
      q: "Type the present singular negative form of 'do' (don't / doesn't):\nThis computer ________ work properly.",
      answer: ["doesn't", "does not"],
      hint: "Used for singular subjects like 'This computer'.",
      explain: "Singular third-person nouns use the negative auxiliary 'doesn't'."
    },
    {
      type: "mcq",
      q: "My brother ___ a new mouse for his PC yesterday.",
      options: ["buys", "buy", "bought", "buying"],
      answer: 2,
      hint: "Look for the irregular past tense of 'buy'.",
      explain: "'Yesterday' indicates a past action; the irregular V2 form of 'buy' is 'bought'."
    },
    {
      type: "blank",
      q: "Type the plural form of the word in brackets:\nThere are two (monitor) ________ on the desk.",
      answer: "monitors",
      hint: "Add '-s' at the end of the noun.",
      explain: "The plural form of a regular noun like 'monitor' is 'monitors'."
    },
    {
      type: "mcq",
      q: "She always ___ her emails every morning before starting work.",
      options: ["checking", "check", "checks", "checked"],
      answer: 2,
      hint: "'Always' and 'every morning' indicate a daily routine.",
      explain: "A singular subject 'She' in Simple Present requires verb + -s ('checks')."
    }
  ],
  intermediate: [
    {
      type: "match",
      q: "Match the following English words with their Indonesian meanings:",
      left: ["Recruitment", "Fluency", "Requirement"],
      right: ["Kelancaran", "Persyaratan", "Rekrutmen"],
      pairs: { Recruitment: "Rekrutmen", Fluency: "Kelancaran", Requirement: "Persyaratan" },
      hint: "Pair each noun with its closest Indonesian translation.",
      explain: "Recruitment = Rekrutmen, Fluency = Kelancaran, Requirement = Persyaratan."
    },
    {
      type: "order",
      q: "Arrange the words to form a correct Type 1 Conditional sentence:",
      words: ["hard", "will", "study", "If", "I", "succeed", "I"],
      correctOrder: ["If", "I", "study", "hard", "I", "will", "succeed"],
      hint: "Start with 'If', followed by Simple Present, then 'I will...'.",
      explain: "Type 1 Conditional structure: If + Simple Present, Subject + will + V1."
    },
    {
      type: "mcq",
      q: "If the network adapter crashes, the system ___ offline.",
      options: ["will go", "would go", "goes", "gone"],
      answer: 0,
      hint: "This is a Type 1 conditional sentence.",
      explain: "In Type 1 conditionals, the main clause uses 'will + V1' ('will go')."
    },
    {
      type: "dialogue",
      speakerA: "Asep",
      speakerB: "Fanny",
      lineA: "Have you finished the software design?",
      lineB: "No, I haven't. I ___ it since morning.",
      options: ["am fixing", "have been fixing", "fixed", "was fixing"],
      answer: 1,
      hint: "An action that started in the past and continues to the present.",
      explain: "'Since morning' indicates duration until now; use Present Perfect Continuous."
    },
    {
      type: "mcq",
      q: "The server room, ___ is located on the second floor, is very cold.",
      options: ["who", "which", "whose", "where"],
      answer: 1,
      hint: "Use the relative pronoun for things/objects.",
      explain: "The relative pronoun for things/objects in a non-defining clause is 'which'."
    },
    {
      type: "blank",
      q: "Complete the following passive voice sentence:\nThe database configuration ________ (update) by the network engineer tomorrow.",
      answer: ["will be updated", "is going to be updated"],
      hint: "Use Future Passive Voice (will be + V3).",
      explain: "Future passive structure uses 'will be + Verb 3' ('will be updated')."
    },
    {
      type: "mcq",
      q: "I look forward to ___ your computer application project next week.",
      options: ["see", "seeing", "saw", "seen"],
      answer: 1,
      hint: "'Look forward to' is followed by a gerund (-ing).",
      explain: "The expression 'look forward to' is always followed by a Gerund (Verb-ing)."
    },
    {
      type: "blank",
      q: "Type the correct conjunction (because / although):\nWe continued working ________ the internet speed was incredibly slow.",
      answer: "although",
      hint: "Choose the word meaning 'despite'.",
      explain: "'Although' is used to show contrast between two clauses."
    },
    {
      type: "order",
      q: "Arrange the following question correctly:",
      words: ["you", "Where", "router", "did", "this", "buy"],
      correctOrder: ["Where", "did", "you", "buy", "this", "router"],
      hint: "Follow WH-question order: WH-word + did + subject + V1.",
      explain: "Past simple WH-question format: Where + did + you + buy + this router."
    },
    {
      type: "mcq",
      q: "Choose the correct modal: You ___ back up your files daily to avoid data loss.",
      options: ["should", "might", "could", "would"],
      answer: 0,
      hint: "Which modal expresses strong advice or recommendation?",
      explain: "'Should' is used to give clear recommendations or advice."
    },
    {
      type: "mcq",
      q: "While the operator ___ the client PC, the power suddenly went out.",
      options: ["repairs", "is repairing", "was repairing", "repaired"],
      answer: 2,
      hint: "An ongoing past action interrupted by another event.",
      explain: "An action in progress in the past when another event occurred uses Past Continuous ('was repairing')."
    },
    {
      type: "blank",
      q: "Type the comparative conjunction (than / as):\nThe optical fiber speed is much faster ________ standard copper cables.",
      answer: "than",
      hint: "Used after comparative adjectives ending in -er.",
      explain: "Comparative adjectives like 'faster' are paired with 'than'."
    },
    {
      type: "mcq",
      q: "This is the computer laboratory ___ we learn network architecture.",
      options: ["which", "where", "when", "who"],
      answer: 1,
      hint: "Choose the relative adverb for a place.",
      explain: "Use 'where' when referring to a place where an action happens."
    },
    {
      type: "blank",
      q: "Complete with the correct preposition (since / for):\nHe has been managing this internet cafe ________ two years.",
      answer: "for",
      hint: "Used to express a duration of time.",
      explain: "'For' is used with a duration of time ('two years')."
    },
    {
      type: "mcq",
      q: "If I ___ more time, I would build a complete Use Case diagram.",
      options: ["have", "had", "will have", "have had"],
      answer: 1,
      hint: "Check the main clause: 'would build' indicates Type 2 Conditional.",
      explain: "Type 2 Conditional requires Simple Past (V2) in the if-clause ('had')."
    }
  ],
  advanced: [
    {
      type: "blank",
      q: "Type the correct noun:\nExcellent English proficiency offers advantages and accelerates your career ________.",
      answer: ["growth", "development", "opportunities", "path", "prospects"],
      hint: "Meaning: career development or growth.",
      explain: "'Growth' or 'development' naturally completes the phrase 'career ___'."
    },
    {
      type: "dialogue",
      speakerA: "Interviewer",
      speakerB: "Applicant",
      lineA: "Why should we hire you?",
      lineB: "If you hire me, I ___ document all system codes in English effortlessly.",
      options: ["can", "could", "would have", "might have"],
      answer: 0,
      hint: "This is a real Type 1 conditional clause.",
      explain: "Real-world conditions use the present modal ('can')."
    },
    {
      type: "mcq",
      q: "Identify the error in this sentence: 'The operators which work during the night shift monitor the server.'",
      options: ["which", "work", "during", "monitor"],
      answer: 0,
      hint: "Check the relative pronoun used for people.",
      explain: "Use 'who' instead of 'which' when referring to people ('The operators')."
    },
    {
      type: "blank",
      q: "Type the past participle of 'WRITE' for this perfect tense sentence:\nThe engineer has ________ the complete Use Case specification document.",
      answer: "written",
      hint: "Irregular Verb 3 form of 'write'.",
      explain: "The past participle (V3) of 'write' is 'written'."
    },
    {
      type: "mcq",
      q: "The manager demanded that the network crash ___ investigated immediately.",
      options: ["is", "was", "be", "been"],
      answer: 2,
      hint: "Subjunctive mood after verbs of demand.",
      explain: "Subjunctive mood ('demanded that...') requires the bare infinitive ('be')."
    },
    {
      type: "match",
      q: "Match these IT terms with their Indonesian meanings:",
      left: ["Troubleshoot", "Deploy", "Maintain"],
      right: ["Memelihara", "Melacak Masalah", "Meluncurkan"],
      pairs: { Troubleshoot: "Melacak Masalah", Deploy: "Meluncurkan", Maintain: "Memelihara" },
      hint: "Match each technical verb to its Indonesian equivalent.",
      explain: "Troubleshoot = Melacak Masalah, Deploy = Meluncurkan, Maintain = Memelihara."
    },
    {
      type: "blank",
      q: "Fill in with the correct preposition:\nComputer engineers must be capable ________ adapting to new technologies quickly.",
      answer: "of",
      hint: "Which preposition always follows 'capable'?",
      explain: "'Capable' is always paired with the preposition 'of'."
    },
    {
      type: "order",
      q: "Arrange the following formal sentence:",
      words: ["central", "recommend", "We", "upgrading", "the", "highly", "system"],
      correctOrder: ["We", "highly", "recommend", "upgrading", "the", "central", "system"],
      hint: "Start with 'We highly recommend...'.",
      explain: "Standard formal structure: Subject + adverb + verb + gerund object."
    },
    {
      type: "mcq",
      q: "By the time the manager arrived, the engineers ___ the network problem.",
      options: ["solve", "are solving", "had solved", "will solve"],
      answer: 2,
      hint: "An action completed before another past action.",
      explain: "An action completed before another past event uses Past Perfect ('had solved')."
    },
    {
      type: "mcq",
      q: "The candidate was rejected not because of technical weakness, but due to a lack of ___.",
      options: ["fluent", "fluency", "fluently", "more fluent"],
      answer: 1,
      hint: "A noun is needed after the preposition 'of'.",
      explain: "After 'a lack of', a noun is required ('fluency')."
    },
    {
      type: "blank",
      q: "Fill in the preposition that complements 'invest':\nCompanies are willing to invest ________ tech-savvy graduates with good English.",
      answer: "in",
      hint: "Which preposition pairs with 'invest'?",
      explain: "'Invest' is paired with the preposition 'in'."
    },
    {
      type: "mcq",
      q: "If I ___ known about the security breach, I would not have pushed the code.",
      options: ["have", "had", "was", "were"],
      answer: 1,
      hint: "Type 3 Conditional uses Past Perfect in the if-clause.",
      explain: "Type 3 Conditional uses 'had + V3' in the if-clause."
    },
    {
      type: "mcq",
      q: "Not until the system update was completed ___ back online.",
      options: ["the users came", "did the users come", "came the users", "the users did come"],
      answer: 1,
      hint: "Negative expressions at the start of a sentence trigger inversion.",
      explain: "Starting a sentence with 'Not until...' requires subject-auxiliary inversion ('did the users come')."
    },
    {
      type: "dialogue",
      speakerA: "Client",
      speakerB: "Developer",
      lineA: "Could you finish the prototype by Friday?",
      lineB: "I'll do my best, provided that all requirements ___ finalized today.",
      options: ["are", "were", "will be", "had been"],
      answer: 0,
      hint: "'Provided that' works like 'if' in a Type 1 conditional.",
      explain: "Conditional clauses with 'provided that' use Simple Present ('are') to talk about future conditions."
    },
    {
      type: "order",
      q: "Arrange the words to form a formal passive sentence:",
      words: ["be", "The", "report", "submitted", "should", "by", "Monday"],
      correctOrder: ["The", "report", "should", "be", "submitted", "by", "Monday"],
      hint: "Structure: Subject + modal + be + V3 + time phrase.",
      explain: "Modal passive voice follows the pattern: Subject + should + be + past participle."
    }
  ],
  expert: [
    {
      type: "mcq",
      q: "Rarely ___ such an elegant Use Case design in under an hour.",
      options: ["we see", "do we see", "we saw", "seeing we"],
      answer: 1,
      hint: "Negative adverbs at the beginning require inversion.",
      explain: "Sentences beginning with negative adverbs ('Rarely') require Inversion (Aux + Subject + Verb)."
    },
    {
      type: "blank",
      q: "Type the noun derived from 'RECRUIT' meaning the selection process:\nThe English test is an essential phase of the global company's ________.",
      answer: "recruitment",
      hint: "Add the suffix '-ment'.",
      explain: "The noun form of 'recruit' is 'recruitment'."
    },
    {
      type: "order",
      q: "Arrange this formal passive sentence:",
      words: ["reviewed", "The", "must", "be", "source", "thoroughly", "code"],
      correctOrder: ["The", "source", "code", "must", "be", "reviewed", "thoroughly"],
      hint: "Subject + modal + be + V3 + adverb.",
      explain: "Formal modal passive structure: Subject + must + be + V3 + adverb."
    },
    {
      type: "mcq",
      q: "Computer engineering candidates ___ possess both technical skill and bilingual agility stand out.",
      options: ["which", "whom", "who", "whose"],
      answer: 2,
      hint: "Relative pronoun as subject for people.",
      explain: "The relative pronoun as subject for people is 'who'."
    },
    {
      type: "blank",
      q: "Fill in the correct gerund verb form:\n________ (document) complex architectures in English requires massive practice.",
      answer: "documenting",
      hint: "Use the Verb-ing form as the subject.",
      explain: "When an action acts as the subject of a sentence, use the Gerund form ('Documenting')."
    },
    {
      type: "match",
      q: "Match these Design Patterns with their Indonesian descriptions:",
      left: ["Singleton", "Observer", "Factory", "Decorator"],
      right: ["Satu Instans", "Membungkus Objek", "Publikasi-Langganan", "Membuat Objek"],
      pairs: { Singleton: "Satu Instans", Observer: "Publikasi-Langganan", Factory: "Membuat Objek", Decorator: "Membungkus Objek" },
      hint: "Think about what each OOP design pattern does.",
      explain: "Singleton = Satu Instans, Observer = Publikasi-Langganan, Factory = Membuat Objek, Decorator = Membungkus Objek."
    },
    {
      type: "mcq",
      q: "He speaks about the legacy codebase as though he ___ written it himself.",
      options: ["has", "had", "have", "was"],
      answer: 1,
      hint: "'As though' for unreal past situations uses Past Perfect.",
      explain: "Using 'as though / as if' for unreal past situations is followed by Past Perfect ('had')."
    },
    {
      type: "dialogue",
      speakerA: "Admin",
      speakerB: "SysOp",
      lineA: "The primary node failed.",
      lineB: "It is imperative that the master node ___ restarted.",
      options: ["is", "was", "be", "has been"],
      answer: 2,
      hint: "Use the Subjunctive Mood after 'It is imperative that'.",
      explain: "The phrase 'It is imperative that' requires Subjunctive Mood (base verb 'be')."
    },
    {
      type: "blank",
      q: "Complete the sentence:\nThe newly developed software framework is prone ________ memory leaks if not handled correctly.",
      answer: "to",
      hint: "Fixed preposition for 'prone'.",
      explain: "'Prone' is always paired with the preposition 'to'."
    },
    {
      type: "mcq",
      q: "___ considering the edge cases, the algorithm performs exceptionally well.",
      options: ["Even", "Despite", "Albeit", "Notwithstanding"],
      answer: 1,
      hint: "Which preposition of contrast is followed by Verb-ing?",
      explain: "'Despite' can be followed directly by a Gerund ('considering') to express contrast."
    },
    {
      type: "order",
      q: "Arrange this Subjunctive suggestion sentence:",
      words: ["I", "suggest", "that", "he", "update", "the", "logs"],
      correctOrder: ["I", "suggest", "that", "he", "update", "the", "logs"],
      hint: "Suggest that + subject + bare verb.",
      explain: "Subjunctive 'suggest that' uses the bare verb ('update') without -s."
    },
    {
      type: "mcq",
      q: "___ you to encounter a fatal server error, please dump the memory trace immediately.",
      options: ["If", "Should", "Were", "Had"],
      answer: 2,
      hint: "Conditional Inversion Type 2: ___ + subject + to + V1.",
      explain: "Conditional Inversion Type 2 uses 'Were + Subject + to + Infinitive'."
    },
    {
      type: "dialogue",
      speakerA: "Lead",
      speakerB: "Engineer",
      lineA: "Will the refactoring process take long?",
      lineB: "No, by tomorrow morning we ___ finished it.",
      options: ["will", "would have", "will have", "have"],
      answer: 2,
      hint: "A future action that will already be complete by a specific time.",
      explain: "The time marker 'by tomorrow morning' uses Future Perfect ('will have + V3')."
    },
    {
      type: "blank",
      q: "Complete the sentence:\nHad I known about the security breach, I ________ have pushed the code to production.",
      answer: ["wouldn't", "would not"],
      hint: "Negative conditional form for Type 3.",
      explain: "The inversion of Conditional Type 3 uses 'would not have + V3'."
    },
    {
      type: "mcq",
      q: "Not only ___ the data center network, but they also stole the credentials.",
      options: ["they breached", "did they breach", "they breach", "do they breach"],
      answer: 1,
      hint: "Inversion is required after 'Not only' at the start of a sentence.",
      explain: "Starting with 'Not only' requires Auxiliary + Subject + Base Verb ('did they breach')."
    }
  ],
  master: [
    {
      type: "mcq",
      q: "If it rains tomorrow, we ___ the football match.",
      options: ["will cancel", "canceled", "would cancel", "cancel"],
      answer: 0,
      hint: "Type 1 conditional for a real future possibility.",
      explain: "Type 1 conditional follows: If + Simple Present, will + V1."
    },
    {
      type: "mcq",
      q: "She is the woman ___ helped me fix my car yesterday.",
      options: ["whom", "which", "who", "whose"],
      answer: 2,
      hint: "Relative pronoun for human subjects.",
      explain: "The relative pronoun for human subjects is 'who'."
    },
    {
      type: "mcq",
      q: "By the time you arrive at the station, the train ___.",
      options: ["will leave", "will have left", "left", "leaves"],
      answer: 1,
      hint: "Look at 'By the time + present'.",
      explain: "'By the time + present' requires Future Perfect ('will have left')."
    },
    {
      type: "mcq",
      q: "I am really looking forward to ___ you at the party.",
      options: ["see", "seeing", "seen", "saw"],
      answer: 1,
      hint: "'Looking forward to' takes a gerund.",
      explain: "'Looking forward to' is always followed by Verb-ing ('seeing')."
    },
    {
      type: "mcq",
      q: "He speaks English very fluently, ___ he?",
      options: ["doesn't", "isn't", "does", "is"],
      answer: 0,
      hint: "Match the question tag to 'speaks' (positive Simple Present).",
      explain: "The tag question for positive Simple Present 'speaks' is 'doesn't'."
    },
    {
      type: "blank",
      q: "Fill in the correct preposition:\nHe is responsible ________ maintaining the server.",
      answer: "for",
      hint: "The preposition that complements 'responsible'.",
      explain: "'Responsible' is always paired with 'for'."
    },
    {
      type: "order",
      q: "Arrange the following words into a complete sentence:",
      words: ["I", "have", "rebooted", "the", "system"],
      correctOrder: ["I", "have", "rebooted", "the", "system"],
      hint: "Present Perfect: Subject + have + V3 + Object.",
      explain: "Active Present Perfect structure: I have rebooted the system."
    },
    {
      type: "mcq",
      q: "The new software is ___ better than the previous version.",
      options: ["significant", "significantly", "significance", "more significant"],
      answer: 1,
      hint: "Use an adverb to modify the comparative 'better'.",
      explain: "The adverb 'significantly' modifies the comparative adjective 'better'."
    },
    {
      type: "dialogue",
      speakerA: "Manager",
      speakerB: "Staff",
      lineA: "Did you finish the report?",
      lineB: "No, I ___ working on it.",
      options: ["am still", "still am", "have still", "was still"],
      answer: 0,
      hint: "Word order: to be + adverb + V-ing.",
      explain: "The natural word order is 'am still working'."
    },
    {
      type: "match",
      q: "Match the English words with their Indonesian meanings:",
      left: ["Abundant", "Obsolete", "Crucial", "Flawless"],
      right: ["Usang", "Sempurna", "Melimpah", "Sangat Penting"],
      pairs: { Abundant: "Melimpah", Obsolete: "Usang", Crucial: "Sangat Penting", Flawless: "Sempurna" },
      hint: "Match each advanced adjective with its Indonesian meaning.",
      explain: "Abundant = Melimpah, Obsolete = Usang, Crucial = Sangat Penting, Flawless = Sempurna."
    },
    {
      type: "blank",
      q: "Type the antonym of 'INCREASE':\nThe company plans to ________ its server budget next year.",
      answer: ["decrease", "reduce", "lower"],
      hint: "Meaning 'to make smaller or less'.",
      explain: "Common antonyms for 'increase' are 'decrease', 'reduce', or 'lower'."
    },
    {
      type: "mcq",
      q: "Scarcely ___ the office when the phone rang.",
      options: ["I had entered", "did I enter", "had I entered", "I entered"],
      answer: 2,
      hint: "Negative inversion with 'Scarcely... when'.",
      explain: "Sentences starting with 'Scarcely' invert 'had' before the subject ('had I entered')."
    },
    {
      type: "order",
      q: "Arrange the following conditional inversion sentence:",
      words: ["Should", "you", "need", "assistance", "contact", "me"],
      correctOrder: ["Should", "you", "need", "assistance", "contact", "me"],
      hint: "Start with 'Should you need...'.",
      explain: "'Should you need assistance' is the formal inversion of 'If you need assistance'."
    },
    {
      type: "mcq",
      q: "I'd rather you ___ the code directly on the production server.",
      options: ["didn't change", "don't change", "haven't changed", "won't change"],
      answer: 0,
      hint: "'Would rather + subject' uses Simple Past for present/future preference.",
      explain: "The pattern 'would rather + subject' requires the Simple Past form ('didn't change')."
    },
    {
      type: "blank",
      q: "Complete the following sentence:\nThe migration project was completed ahead ________ schedule.",
      answer: "of",
      hint: "Preposition paired with 'ahead'.",
      explain: "The fixed expression for 'earlier than planned' is 'ahead of schedule'."
    }
  ]
};
