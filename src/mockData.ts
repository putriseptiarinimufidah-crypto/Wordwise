import {
  Lesson,
  StudentProfile,
  WordBankEntry,
  SpellingTask,
  WritingSubmission,
  DailyMissionTheme,
  DigraphBlendingChallenge,
  PodcastEpisode,
  ExternalBookItem,
  StorybookPage,
  DialogueScenario,
  GrammarTopic,
  DifficultyTier,
  LearnerTrack,
} from './types';
import {
  CURRICULUM_SESSIONS,
  EVERYDAY_WORD_BANK,
  EVERYDAY_SPELLING_TASKS,
} from './curriculumVocab';
import {
  buildSpellingTaskFromWordEntry,
  upgradeLegacySpellingTask,
} from './utils/spellingHelpers';
import { analyzeGoalDeterministic } from './utils/goalAnalyzer';
import {
  STUDENT_MODULE_BOOKS,
  INDONESIAN_WORD_TRANSLATIONS,
  SPORTS_PICTURE_FLASHCARDS,
  DASHER_UNIT5_SPORTS_WORDS,
  DASHER_UNIT5_SPORTS_SPELLING_TASKS,
  LESSON_DASHER_UNIT5_SPORTS,
  DASHER_UNIT5_SPORTS_DIALOGUE,
} from './data/studentModuleBooks';
import {
  READING_HUB_SOURCES,
  INITIAL_READING_HUB_PASSAGES,
} from './data/readingHubCatalog';
import parkPicnicImg from './assets/images/storybook_park_picnic_1796099969291.jpg';
import oceanDolphinImg from './assets/images/storybook_ocean_dolphin_1796099969209.jpg';
import waterfallForestImg from './assets/images/storybook_waterfall_forest_1796099970829.jpg';
import pondFrogImg from './assets/images/storybook_pond_frog_1796099970001.jpg';

export {
  CURRICULUM_SESSIONS,
  STUDENT_MODULE_BOOKS,
  INDONESIAN_WORD_TRANSLATIONS,
  SPORTS_PICTURE_FLASHCARDS,
  READING_HUB_SOURCES,
  INITIAL_READING_HUB_PASSAGES,
};

export const LESSON_101: Lesson = {
  id: 'lesson-101',
  title: "Nayyira's Weekend at the Park",
  level: 'Elementary (CEFR A1-A2)',
  targetWords: ['usually', 'beautiful', 'adventure', 'together', 'laughed'],
  theme: 'Places',
  targetTrack: 'retrieval-writer',
  ageGroups: ['7-11', '11-13'],
  coverImage: parkPicnicImg,
  description:
    'Join Nayyira and her family on a sunny day at the park. Listen to the natural dialogue, inspect vocabulary with real definitions, and test your ears with progressive continuation spelling.',
  duration: 14,
  pages: [
    {
      pageNumber: 1,
      sceneTitle: 'Page 1 · Morning Plans with Family',
      caption: 'Every weekend begins with warm family routines.',
      imageUrl: parkPicnicImg,
      sceneGradient: 'from-emerald-100 via-lime-50 to-amber-50',
      duration: 4.5,
      syncedWords: [
        { id: 1, text: 'I', time: 0.2, end: 0.5 },
        { id: 2, text: 'usually', time: 0.6, end: 1.3, ipa: '/ˈjuː.ʒu.ə.li/', pos: 'adverb', meaning: 'Normally; most of the time; in the regular course of events.', example: 'I usually read books before sleep.', commonMistake: 'usuallly (double L at end)', theme: 'Emotions & Actions' },
        { id: 3, text: 'spend', time: 1.4, end: 1.8, ipa: '/spend/', pos: 'verb', meaning: 'To pass time or use energy in a specific place or activity.', example: 'We spend time cooking dinner together.', theme: 'Emotions & Actions' },
        { id: 4, text: 'my', time: 1.9, end: 2.1 },
        { id: 5, text: 'weekends', time: 2.2, end: 2.9, ipa: '/ˈwiːk.endz/', pos: 'noun', meaning: 'Saturday and Sunday, the days when people do not go to work or school.', example: 'Weekends are great for playing outside.', theme: 'Places' },
        { id: 6, text: 'with', time: 3.0, end: 3.2 },
        { id: 7, text: 'my', time: 3.3, end: 3.5 },
        { id: 8, text: 'family.', time: 3.6, end: 4.3, ipa: '/ˈfæm.əl.i/', pos: 'noun', meaning: 'A group of individuals related by blood, marriage, or adoption living together.', example: 'My family loves weekend picnics.', theme: 'Family & Friends' },
      ],
    },
    {
      pageNumber: 2,
      sceneTitle: 'Page 2 · Arriving at the Sunny Park',
      caption: 'Green oak trees and wildflowers welcomed everyone.',
      imageUrl: parkPicnicImg,
      sceneGradient: 'from-green-100 via-emerald-50 to-sky-50',
      duration: 4.8,
      syncedWords: [
        { id: 9, text: 'Last', time: 0.2, end: 0.6 },
        { id: 10, text: 'Saturday,', time: 0.7, end: 1.4, ipa: '/ˈsæt.ə.deɪ/', pos: 'noun', meaning: 'The day of the week between Friday and Sunday.', theme: 'Places' },
        { id: 11, text: 'we', time: 1.5, end: 1.7 },
        { id: 12, text: 'went', time: 1.8, end: 2.2, ipa: '/went/', pos: 'verb (past)', meaning: "Moved from one place to another; the past tense form of 'go'.", example: 'Yesterday we went to the zoo.', theme: 'Emotions & Actions' },
        { id: 13, text: 'to', time: 2.3, end: 2.5 },
        { id: 14, text: 'a', time: 2.6, end: 2.7 },
        { id: 15, text: 'beautiful', time: 2.8, end: 3.6, ipa: '/ˈbjuː.tɪ.fəl/', pos: 'adjective', meaning: 'Possessing qualities that give great pleasure or delight to see.', example: 'The flowers look beautiful in spring.', commonMistake: 'beautifull (extra L at end)', theme: 'Nature' },
        { id: 16, text: 'park.', time: 3.7, end: 4.3, ipa: '/pɑːrk/', pos: 'noun', meaning: 'A large public green area with grass and trees used for recreation.', example: 'Children run around the park.', theme: 'Places' },
      ],
    },
    {
      pageNumber: 3,
      sceneTitle: 'Page 3 · Soccer & Laughter Together',
      caption: 'Team games filled the whole afternoon with joy.',
      imageUrl: parkPicnicImg,
      sceneGradient: 'from-amber-100 via-yellow-50 to-emerald-50',
      duration: 5.0,
      syncedWords: [
        { id: 17, text: 'We', time: 0.2, end: 0.4 },
        { id: 18, text: 'played', time: 0.5, end: 1.0, ipa: '/pleɪd/', pos: 'verb (past)', meaning: 'Engaged in an activity for enjoyment and recreation rather than work.', example: 'The puppies played with a ball.', theme: 'Emotions & Actions' },
        { id: 19, text: 'games', time: 1.1, end: 1.5, ipa: '/ɡeɪmz/', pos: 'noun', meaning: 'Activities or sports with rules played for fun or competition.', theme: 'Emotions & Actions' },
        { id: 20, text: 'together', time: 1.6, end: 2.3, ipa: '/təˈɡeð.ər/', pos: 'adverb', meaning: 'With each other, in close company, or as a united group.', example: 'We sing songs together.', theme: 'Family & Friends' },
        { id: 21, text: 'and', time: 2.4, end: 2.6 },
        { id: 22, text: 'laughed', time: 2.7, end: 3.4, ipa: '/lɑːft/', pos: 'verb (past)', meaning: 'Made spontaneous sounds and movements of the face and body expressing amusement.', example: 'Everyone laughed at the funny joke.', commonMistake: 'laft (spelling strictly by sound)', theme: 'Emotions & Actions' },
        { id: 23, text: 'all', time: 3.5, end: 3.7 },
        { id: 24, text: 'afternoon.', time: 3.8, end: 4.7, ipa: '/ˌɑːf.tərˈnuːn/', pos: 'noun', meaning: 'The time from noon until evening.', theme: 'Places' },
      ],
    },
  ],
  syncedWords: [
    { id: 1, text: "I", time: 0.2, end: 0.5 },
    { id: 2, text: "usually", time: 0.6, end: 1.3, ipa: "/ˈjuː.ʒu.ə.li/", pos: "adverb", meaning: "Normally; most of the time; in the regular course of events.", example: "I usually read books before sleep.", commonMistake: "usuallly (double L at end)", theme: "Emotions & Actions" },
    { id: 3, text: "spend", time: 1.4, end: 1.8, ipa: "/spend/", pos: "verb", meaning: "To pass time or use energy in a specific place or activity.", example: "We spend time cooking dinner together.", theme: "Emotions & Actions" },
    { id: 4, text: "my", time: 1.9, end: 2.1 },
    { id: 5, text: "weekends", time: 2.2, end: 2.9, ipa: "/ˈwiːk.endz/", pos: "noun", meaning: "Saturday and Sunday, the days when people do not go to work or school.", example: "Weekends are great for playing outside.", theme: "Places" },
    { id: 6, text: "with", time: 3.0, end: 3.2 },
    { id: 7, text: "my", time: 3.3, end: 3.5 },
    { id: 8, text: "family.", time: 3.6, end: 4.3, ipa: "/ˈfæm.əl.i/", pos: "noun", meaning: "A group of individuals related by blood, marriage, or adoption living together.", example: "My family loves weekend picnics.", theme: "Family & Friends" },
    { id: 9, text: "Last", time: 4.8, end: 5.2 },
    { id: 10, text: "Saturday,", time: 5.3, end: 6.0, ipa: "/ˈsæt.ə.deɪ/", pos: "noun", meaning: "The day of the week between Friday and Sunday.", theme: "Places" },
    { id: 11, text: "we", time: 6.1, end: 6.3 },
    { id: 12, text: "went", time: 6.4, end: 6.8, ipa: "/went/", pos: "verb (past)", meaning: "Moved from one place to another; the past tense form of 'go'.", example: "Yesterday we went to the zoo.", theme: "Emotions & Actions" },
    { id: 13, text: "to", time: 6.9, end: 7.1 },
    { id: 14, text: "a", time: 7.2, end: 7.3 },
    { id: 15, text: "beautiful", time: 7.4, end: 8.2, ipa: "/ˈbjuː.tɪ.fəl/", pos: "adjective", meaning: "Possessing qualities that give great pleasure or delight to see.", example: "The flowers look beautiful in spring.", commonMistake: "beautifull (extra L at end)", theme: "Nature" },
    { id: 16, text: "park.", time: 8.3, end: 8.9, ipa: "/pɑːrk/", pos: "noun", meaning: "A large public green area with grass and trees used for recreation.", example: "Children run around the park.", theme: "Places" },
    { id: 17, text: "We", time: 9.3, end: 9.5 },
    { id: 18, text: "played", time: 9.6, end: 10.1, ipa: "/pleɪd/", pos: "verb (past)", meaning: "Engaged in an activity for enjoyment and recreation rather than work.", example: "The puppies played with a ball.", theme: "Emotions & Actions" },
    { id: 19, text: "games", time: 10.2, end: 10.6, ipa: "/ɡeɪmz/", pos: "noun", meaning: "Activities or sports with rules played for fun or competition.", theme: "Emotions & Actions" },
    { id: 20, text: "together", time: 10.7, end: 11.4, ipa: "/təˈɡeð.ər/", pos: "adverb", meaning: "With each other, in close company, or as a united group.", example: "We sing songs together.", theme: "Family & Friends" },
    { id: 21, text: "and", time: 11.5, end: 11.7 },
    { id: 22, text: "laughed", time: 11.8, end: 12.5, ipa: "/lɑːft/", pos: "verb (past)", meaning: "Made spontaneous sounds and movements of the face and body expressing amusement.", example: "Everyone laughed at the funny joke.", commonMistake: "laft (spelling strictly by sound)", theme: "Emotions & Actions" },
    { id: 23, text: "all", time: 12.6, end: 12.8 },
    { id: 24, text: "afternoon.", time: 12.9, end: 13.8, ipa: "/ˌɑːf.tərˈnuːn/", pos: "noun", meaning: "The time from noon until evening.", theme: "Places" }
  ],
  quiz: [
    {
      id: 'q1',
      question: "When does Nayyira usually spend time with her family?",
      options: ["On busy school days", "On weekends", "Only in the morning", "On holidays only"],
      correct: 1,
      hint: "Check sentence 1: 'I usually spend my weekends with my family.'"
    },
    {
      id: 'q2',
      question: "What did Nayyira's family do at the park?",
      options: ["They slept under a big tree", "They played games together and laughed", "They bought ice cream only", "They did homework"],
      correct: 1,
      hint: "Look at the key verbs 'played' and 'laughed'!"
    },
    {
      id: 'q3',
      question: "Which word describes how the park looked?",
      options: ["Dark and noisy", "Beautiful", "Crowded", "Empty"],
      correct: 1,
      hint: "Notice the adjective right before 'park'!"
    }
  ],
  audioSpellingFlow: [
    {
      stepNumber: 1,
      type: 'single-word',
      title: 'Level 1: Single Word Hearing',
      instruction: 'Listen to the audio clip. Type the single missing target word from the story.',
      givenPrefix: 'Last Saturday we went to a',
      targetAudioText: 'beautiful',
      expectedInput: 'beautiful',
      explanation: "Remember: 'beautiful' ends with suffix '-ful' (only one L), and has 'eau' together."
    },
    {
      stepNumber: 2,
      type: 'two-words',
      title: 'Level 2: Two Word Continuation',
      instruction: 'Listen to the audio. Continue the phrase by typing the next 2 words you hear.',
      givenPrefix: 'We played games',
      targetAudioText: 'together and',
      expectedInput: 'together and',
      explanation: "Listen closely for the link: 'together' (TO-GET-HER) and 'and'."
    },
    {
      stepNumber: 3,
      type: 'continuation-sentence',
      title: 'Level 3: Full Sentence Continuation Challenge',
      instruction: 'Listen to the audio. Complete the whole remaining ending of the sentence!',
      givenPrefix: 'We played games together and',
      targetAudioText: 'laughed all afternoon',
      expectedInput: 'laughed all afternoon',
      explanation: "'laughed' uses -gh- for the /f/ sound, and 'afternoon' has double 'o'!"
    }
  ],
  comprehensionQuestions: [
    {
      id: 'lq_101_1',
      prompt: 'Who are the main characters enjoying this weekend outing?',
      type: 'choice',
      options: [
        'Nayyira and her family',
        'Two ocean dolphins and a crab',
        'City Mouse and Country Mouse',
        'A zookeeper and an elephant',
      ],
      correctAnswer: 'Nayyira and her family',
      hint: 'Check Page 1: "spend my weekends with my family."',
      explanation: 'Nayyira explains right at the start that she loves spending weekends with her family.',
    },
    {
      id: 'lq_101_2',
      prompt: 'Why did everyone laugh all afternoon at the park?',
      type: 'choice',
      options: [
        'They played games together in the sunny park',
        'A sudden thunderstorm soaked their picnic blanket',
        'They forgot to bring any water or snacks',
        'A cheetah ran across the playground',
      ],
      correctAnswer: 'They played games together in the sunny park',
      hint: 'Look at what the family did together in Page 2.',
      explanation: 'On Page 2, the family played games together under the bright sunshine.',
    },
    {
      id: 'lq_101_3',
      prompt: 'Where did the family gather to relax and play?',
      type: 'choice',
      options: [
        'At a busy indoor shopping mall',
        'In a beautiful green park',
        'On a snowy mountain trail',
        'Inside a quiet library',
      ],
      correctAnswer: 'In a beautiful green park',
      hint: 'Check the place word in Page 1 and Page 2.',
      explanation: 'They relaxed and played in a beautiful park full of fresh air and sunlight.',
    },
  ]
};

export const LESSON_102: Lesson = {
  id: 'lesson-102',
  title: 'Wildlife Safari: Dolphins & Savanna Creatures',
  level: 'Elementary (CEFR A1-A2)',
  targetWords: ['dolphin', 'cheetah', 'squirrel', 'butterfly', 'sparkling'],
  theme: 'Animals',
  targetTrack: 'retrieval-writer',
  ageGroups: ['7-11', '11-13'],
  coverImage: oceanDolphinImg,
  description:
    'Embark on an exciting animal adventure! Discover leaping dolphins in the ocean and swift cheetahs on the savanna, with full word-by-word audio and phonetic spelling checks.',
  duration: 15,
  pages: [
    {
      pageNumber: 1,
      sceneTitle: 'Page 1 · Leaping Over Sparkling Waves',
      caption: 'A friendly dolphin greets the sailboat in golden sunlight.',
      imageUrl: oceanDolphinImg,
      sceneGradient: 'from-sky-100 via-cyan-50 to-amber-50',
      duration: 5.4,
      syncedWords: [
        { id: 1, text: 'The', time: 0.2, end: 0.4 },
        { id: 2, text: 'friendly', time: 0.5, end: 1.1, ipa: '/ˈfrend.li/', pos: 'adjective', meaning: 'Behaving in a kind, welcoming, or pleasant way toward others.', example: 'The friendly guide waved to us.', theme: 'Family & Friends' },
        { id: 3, text: 'dolphin', time: 1.2, end: 1.9, ipa: '/ˈdɒl.fɪn/', pos: 'noun', meaning: 'A highly intelligent marine mammal that breathes air, known for cheerful chirps and energetic leaps.', example: 'A dolphin swam beside our boat.', commonMistake: 'dolfin (ph makes the /f/ sound)', theme: 'Animals' },
        { id: 4, text: 'leaped', time: 2.0, end: 2.5, ipa: '/liːpt/', pos: 'verb (past)', meaning: 'Jumped high or sprang through the air with energy.', example: 'The deer leaped gracefully over the stream.', theme: 'Emotions & Actions' },
        { id: 5, text: 'high', time: 2.6, end: 2.9, ipa: '/haɪ/', pos: 'adverb', meaning: 'At or to a great vertical distance above the ground or water surface.', example: 'Eagles fly high above the valley.', theme: 'Nature' },
        { id: 6, text: 'out', time: 3.0, end: 3.2 },
        { id: 7, text: 'of', time: 3.3, end: 3.4 },
        { id: 8, text: 'the', time: 3.5, end: 3.6 },
        { id: 9, text: 'sparkling', time: 3.7, end: 4.4, ipa: '/ˈspɑː.klɪŋ/', pos: 'adjective', meaning: 'Shining brightly with flashes of light; glittering.', example: 'The sparkling morning dew covered the grass.', theme: 'Nature' },
        { id: 10, text: 'ocean.', time: 4.5, end: 5.2, ipa: '/ˈəʊ.ʃən/', pos: 'noun', meaning: "The vast body of salt water that covers most of the Earth's surface.", example: 'Blue whales migrate across the wide ocean.', theme: 'Places' },
      ],
    },
    {
      pageNumber: 2,
      sceneTitle: 'Page 2 · Across the Grassy Savanna',
      caption: 'A swift cheetah sprints across open golden plains.',
      imageUrl: oceanDolphinImg,
      sceneGradient: 'from-amber-100 via-yellow-50 to-lime-50',
      duration: 6.8,
      syncedWords: [
        { id: 11, text: 'Nearby', time: 0.2, end: 0.8, ipa: '/ˌnɪəˈbaɪ/', pos: 'adverb', meaning: 'Close in distance; not far away.', example: 'There is a fresh bakery nearby.', theme: 'Places' },
        { id: 12, text: 'on', time: 0.9, end: 1.1 },
        { id: 13, text: 'the', time: 1.2, end: 1.3 },
        { id: 14, text: 'savanna,', time: 1.4, end: 2.2, ipa: '/səˈvæn.ə/', pos: 'noun', meaning: 'A rolling tropical grassland with scattered trees, home to wild animals.', example: 'Elephants walk across the warm savanna.', theme: 'Places' },
        { id: 15, text: 'a', time: 2.3, end: 2.4 },
        { id: 16, text: 'fast', time: 2.5, end: 2.9, ipa: '/fɑːst/', pos: 'adjective', meaning: 'Capable of moving at high speed; swift.', example: 'Cheetahs are very fast runners.', theme: 'Emotions & Actions' },
        { id: 17, text: 'cheetah', time: 3.0, end: 3.7, ipa: '/ˈtʃiː.tə/', pos: 'noun', meaning: 'A large tawny-colored spotted cat of Africa that is the fastest land animal.', example: 'The cheetah rested under an acacia tree.', commonMistake: 'cheeta (ends with h: C-H-E-E-T-A-H)', theme: 'Animals' },
        { id: 18, text: 'sprinted', time: 3.8, end: 4.4, ipa: '/ˈsprɪn.tɪd/', pos: 'verb (past)', meaning: 'Ran at full maximum speed over a short distance.', example: 'Leo sprinted to score the winning goal.', theme: 'Emotions & Actions' },
        { id: 19, text: 'across', time: 4.5, end: 4.9 },
        { id: 20, text: 'the', time: 5.0, end: 5.1 },
        { id: 21, text: 'grassy', time: 5.2, end: 5.7, ipa: '/ˈɡrɑː.si/', pos: 'adjective', meaning: 'Covered with green lawn or wild grass.', example: 'We sat on the soft grassy bank.', theme: 'Nature' },
        { id: 22, text: 'plains.', time: 5.8, end: 6.4, ipa: '/pleɪnz/', pos: 'noun', meaning: 'Wide open areas of level flat land.', example: 'Bison grazed peacefully across the vast plains.', theme: 'Places' },
      ],
    },
    {
      pageNumber: 3,
      sceneTitle: 'Page 3 · Squirrels & Bright Butterflies',
      caption: 'Small forest creatures fluttered around the treetops.',
      imageUrl: waterfallForestImg,
      sceneGradient: 'from-teal-100 via-emerald-50 to-amber-50',
      duration: 3.8,
      syncedWords: [
        { id: 23, text: 'We', time: 0.2, end: 0.4 },
        { id: 24, text: 'saw', time: 0.5, end: 0.8, ipa: '/sɔː/', pos: 'verb (past)', meaning: "Past tense of 'see'; noticed or observed with the eyes.", example: 'Yesterday we saw a shooting star.', theme: 'Emotions & Actions' },
        { id: 25, text: 'squirrels', time: 0.9, end: 1.5, ipa: '/ˈskwɪr.əlz/', pos: 'noun', meaning: 'Small tree-dwelling rodents with bushy tails that bury acorns.', example: 'Two squirrels climbed up the tall pine tree.', commonMistake: 'squirel (double r: S-Q-U-I-R-R-E-L)', theme: 'Animals' },
        { id: 26, text: 'and', time: 1.6, end: 1.7 },
        { id: 27, text: 'colorful', time: 1.8, end: 2.4, ipa: '/ˈkʌl.ə.fəl/', pos: 'adjective', meaning: 'Having many bright, vivid, or cheerful colors.', example: 'The garden was filled with colorful blossoms.', theme: 'Nature' },
        { id: 28, text: 'butterflies.', time: 2.5, end: 3.4, ipa: '/ˈbʌt.ə.flaɪz/', pos: 'noun', meaning: 'Winged insects that develop from caterpillars and drink nectar from flowers.', example: 'Bright butterflies fluttered above the daisies.', theme: 'Animals' },
      ],
    },
  ],
  syncedWords: [
    { id: 1, text: "The", time: 0.2, end: 0.4 },
    { id: 2, text: "friendly", time: 0.5, end: 1.1, ipa: "/ˈfrend.li/", pos: "adjective", meaning: "Behaving in a kind, welcoming, or pleasant way toward others.", example: "The friendly guide waved to us.", theme: "Family & Friends" },
    { id: 3, text: "dolphin", time: 1.2, end: 1.9, ipa: "/ˈdɒl.fɪn/", pos: "noun", meaning: "A highly intelligent marine mammal that breathes air, known for cheerful chirps and energetic leaps.", example: "A dolphin swam beside our boat.", commonMistake: "dolfin (ph makes the /f/ sound)", theme: "Animals" },
    { id: 4, text: "leaped", time: 2.0, end: 2.5, ipa: "/liːpt/", pos: "verb (past)", meaning: "Jumped high or sprang through the air with energy.", example: "The deer leaped gracefully over the stream.", theme: "Emotions & Actions" },
    { id: 5, text: "high", time: 2.6, end: 2.9, ipa: "/haɪ/", pos: "adverb", meaning: "At or to a great vertical distance above the ground or water surface.", example: "Eagles fly high above the valley.", theme: "Nature" },
    { id: 6, text: "out", time: 3.0, end: 3.2 },
    { id: 7, text: "of", time: 3.3, end: 3.4 },
    { id: 8, text: "the", time: 3.5, end: 3.6 },
    { id: 9, text: "sparkling", time: 3.7, end: 4.4, ipa: "/ˈspɑː.klɪŋ/", pos: "adjective", meaning: "Shining brightly with flashes of light; glittering.", example: "The sparkling morning dew covered the grass.", theme: "Nature" },
    { id: 10, text: "ocean.", time: 4.5, end: 5.2, ipa: "/ˈəʊ.ʃən/", pos: "noun", meaning: "The vast body of salt water that covers most of the Earth's surface.", example: "Blue whales migrate across the wide ocean.", theme: "Places" },
    { id: 11, text: "Nearby", time: 5.6, end: 6.2, ipa: "/ˌnɪəˈbaɪ/", pos: "adverb", meaning: "Close in distance; not far away.", example: "There is a fresh bakery nearby.", theme: "Places" },
    { id: 12, text: "on", time: 6.3, end: 6.5 },
    { id: 13, text: "the", time: 6.6, end: 6.7 },
    { id: 14, text: "savanna,", time: 6.8, end: 7.6, ipa: "/səˈvæn.ə/", pos: "noun", meaning: "A rolling tropical grassland with scattered trees, home to wild animals.", example: "Elephants walk across the warm savanna.", theme: "Places" },
    { id: 15, text: "a", time: 7.7, end: 7.8 },
    { id: 16, text: "fast", time: 7.9, end: 8.3, ipa: "/fɑːst/", pos: "adjective", meaning: "Capable of moving at high speed; swift.", example: "Cheetahs are very fast runners.", theme: "Emotions & Actions" },
    { id: 17, text: "cheetah", time: 8.4, end: 9.1, ipa: "/ˈtʃiː.tə/", pos: "noun", meaning: "A large tawny-colored spotted cat of Africa that is the fastest land animal.", example: "The cheetah rested under an acacia tree.", commonMistake: "cheeta (ends with h: C-H-E-E-T-A-H)", theme: "Animals" },
    { id: 18, text: "sprinted", time: 9.2, end: 9.8, ipa: "/ˈsprɪn.tɪd/", pos: "verb (past)", meaning: "Ran at full maximum speed over a short distance.", example: "Leo sprinted to score the winning goal.", theme: "Emotions & Actions" },
    { id: 19, text: "across", time: 9.9, end: 10.3 },
    { id: 20, text: "the", time: 10.4, end: 10.5 },
    { id: 21, text: "grassy", time: 10.6, end: 11.1, ipa: "/ˈɡrɑː.si/", pos: "adjective", meaning: "Covered with green lawn or wild grass.", example: "We sat on the soft grassy bank.", theme: "Nature" },
    { id: 22, text: "plains.", time: 11.2, end: 11.8, ipa: "/pleɪnz/", pos: "noun", meaning: "Wide open areas of level flat land.", example: "Bison grazed peacefully across the vast plains.", theme: "Places" },
    { id: 23, text: "We", time: 12.2, end: 12.4 },
    { id: 24, text: "saw", time: 12.5, end: 12.8, ipa: "/sɔː/", pos: "verb (past)", meaning: "Past tense of 'see'; noticed or observed with the eyes.", example: "Yesterday we saw a shooting star.", theme: "Emotions & Actions" },
    { id: 25, text: "squirrels", time: 12.9, end: 13.5, ipa: "/ˈskwɪr.əlz/", pos: "noun", meaning: "Small tree-dwelling rodents with bushy tails that bury acorns.", example: "Two squirrels climbed up the tall pine tree.", commonMistake: "squirel (double r: S-Q-U-I-R-R-E-L)", theme: "Animals" },
    { id: 26, text: "and", time: 13.6, end: 13.7 },
    { id: 27, text: "colorful", time: 13.8, end: 14.4, ipa: "/ˈkʌl.ə.fəl/", pos: "adjective", meaning: "Having many bright, vivid, or cheerful colors.", example: "The garden was filled with colorful blossoms.", theme: "Nature" },
    { id: 28, text: "butterflies.", time: 14.5, end: 15.3, ipa: "/ˈbʌt.ə.flaɪz/", pos: "noun", meaning: "Winged insects that develop from caterpillars and drink nectar from flowers.", example: "Bright butterflies fluttered above the daisies.", theme: "Animals" }
  ],
  quiz: [
    {
      id: 'q_anim_1',
      question: "What did the friendly dolphin do in the sparkling ocean?",
      options: ["It rested on a rock", "It leaped high out of the water", "It swam backwards quietly", "It built a shelter"],
      correct: 1,
      hint: "Listen to the opening sentence: 'The friendly dolphin leaped high...'"
    },
    {
      id: 'q_anim_2',
      question: "Which fast animal sprinted across the savanna?",
      options: ["A slow turtle", "A playful rabbit", "A fast cheetah", "A little puppy"],
      correct: 2,
      hint: "Check sentence two: 'a fast cheetah sprinted across the grassy plains.'"
    },
    {
      id: 'q_anim_3',
      question: "Which phonics rule applies to the word 'dolphin'?",
      options: ["The digraph 'ph' makes the /f/ sound", "It has four silent vowels", "It ends in double 'L'", "The 'd' is silent"],
      correct: 0,
      hint: "Notice 'ph' inside dol-phin sounds like /f/!"
    }
  ],
  audioSpellingFlow: [
    {
      stepNumber: 1,
      type: 'single-word',
      title: 'Level 1: Single Word Hearing',
      instruction: 'Listen to the audio clip. Type the marine animal word you hear.',
      givenPrefix: 'The friendly',
      targetAudioText: 'dolphin',
      expectedInput: 'dolphin',
      explanation: "'dolphin' uses the digraph 'ph' for the /f/ sound: D-O-L-P-H-I-N."
    },
    {
      stepNumber: 2,
      type: 'two-words',
      title: 'Level 2: Two Word Continuation',
      instruction: 'Listen to the audio clip. Type the next 2 words describing the swift savanna cat.',
      givenPrefix: 'Nearby on the savanna, a fast',
      targetAudioText: 'cheetah sprinted',
      expectedInput: 'cheetah sprinted',
      explanation: "'cheetah' starts with 'ch' and ends with 'h', and 'sprinted' is in the past tense with '-ed'."
    },
    {
      stepNumber: 3,
      type: 'continuation-sentence',
      title: 'Level 3: Full Sentence Continuation Challenge',
      instruction: 'Listen to the audio. Complete the whole continuation phrase describing the ocean!',
      givenPrefix: 'The friendly dolphin leaped high out of the',
      targetAudioText: 'sparkling ocean',
      expectedInput: 'sparkling ocean',
      explanation: "'sparkling' has '-ing', and 'ocean' is spelled O-C-E-A-N!"
    }
  ],
  comprehensionQuestions: [
    {
      id: 'lq_102_1',
      prompt: 'What did the friendly dolphin do over the sparkling ocean?',
      type: 'choice',
      options: [
        'It leaped high out of the water',
        'It hid beneath a sandy coral cave',
        'It chased a cheetah along the beach',
        'It slept quietly beside a pine tree',
      ],
      correctAnswer: 'It leaped high out of the water',
      hint: 'Check Page 1: "The friendly dolphin leaped high..."',
      explanation: 'Page 1 describes the friendly dolphin leaping high out of the sparkling ocean.',
    },
    {
      id: 'lq_102_2',
      prompt: 'Where did the fast cheetah sprint in Page 2?',
      type: 'choice',
      options: [
        'Through a rocky mountain tunnel',
        'Across the grassy savanna plains',
        'Around a noisy city square',
        'Down a frozen winter river',
      ],
      correctAnswer: 'Across the grassy savanna plains',
      hint: 'Look for where the cheetah ran on Page 2.',
      explanation: 'On the savanna, the fast cheetah sprinted across the grassy plains.',
    },
    {
      id: 'lq_102_3',
      prompt: 'Which two smaller creatures appeared in Page 3?',
      type: 'choice',
      options: [
        'Penguins and sea turtles',
        'Squirrels and colorful butterflies',
        'Frogs and noisy crickets',
        'Owls and desert foxes',
      ],
      correctAnswer: 'Squirrels and colorful butterflies',
      hint: 'Read the final sentence of the story.',
      explanation: 'Page 3 finishes with squirrels and colorful butterflies.',
    },
  ]
};

export const LESSON_103: Lesson = {
  id: 'lesson-103',
  title: 'Forces of Nature: Waterfalls & Storms',
  level: 'Elementary (CEFR A1-A2)',
  targetWords: ['waterfall', 'thunderstorm', 'beautiful', 'cliff', 'powerful'],
  theme: 'Nature',
  targetTrack: 'retrieval-writer',
  ageGroups: ['7-11', '11-13', '14-17'],
  coverImage: waterfallForestImg,
  description:
    'Experience the raw power and beauty of weather! Listen to rushing waterfalls and roaring thunderstorms, and build descriptive compound words.',
  duration: 15,
  pages: [
    {
      pageNumber: 1,
      sceneTitle: 'Page 1 · Down the Rocky Cliff',
      caption: 'Silver water cascaded over mossy forest stones.',
      imageUrl: waterfallForestImg,
      sceneGradient: 'from-emerald-100 via-teal-50 to-sky-50',
      duration: 5.0,
      syncedWords: [
        { id: 1, text: 'A', time: 0.2, end: 0.4 },
        { id: 2, text: 'powerful', time: 0.5, end: 1.1, ipa: '/ˈpaʊə.fəl/', pos: 'adjective', meaning: 'Having great strength, energy, or force.', example: 'The powerful engine pulled the heavy cargo.', theme: 'Nature' },
        { id: 3, text: 'waterfall', time: 1.2, end: 2.0, ipa: '/ˈwɔː.tə.fɔːl/', pos: 'noun', meaning: 'A stream or river that falls from a high place over a rock drop.', example: 'Mist from the waterfall soaked our jackets.', theme: 'Nature', commonMistake: 'waterfal (compound word ends in double L: fall)' },
        { id: 4, text: 'rushed', time: 2.1, end: 2.6, ipa: '/rʌʃt/', pos: 'verb (past)', meaning: 'Moved with rapid speed and roaring force.', example: 'Water rushed down the stone channel.', theme: 'Emotions & Actions' },
        { id: 5, text: 'down', time: 2.7, end: 2.9 },
        { id: 6, text: 'the', time: 3.0, end: 3.1 },
        { id: 7, text: 'rocky', time: 3.2, end: 3.7, ipa: '/ˈrɒk.i/', pos: 'adjective', meaning: 'Consisting of or full of solid stones and rugged rocks.', example: 'The hikers climbed the steep rocky trail.', theme: 'Nature' },
        { id: 8, text: 'cliff.', time: 3.8, end: 4.5, ipa: '/klɪf/', pos: 'noun', meaning: 'A very steep, vertical rock face or ledge.', example: 'Seagulls nested safely along the tall cliff.', theme: 'Places' },
      ],
    },
    {
      pageNumber: 2,
      sceneTitle: 'Page 2 · Gathering Storm Clouds',
      caption: 'Cool mist rose as distant thunder rumbled overhead.',
      imageUrl: waterfallForestImg,
      sceneGradient: 'from-slate-200 via-sky-100 to-teal-50',
      duration: 6.5,
      syncedWords: [
        { id: 9, text: 'Soon,', time: 0.2, end: 0.7, ipa: '/suːn/', pos: 'adverb', meaning: 'In or after a short time; before long.', example: 'Soon, dinner will be ready on the table.', theme: 'Emotions & Actions' },
        { id: 10, text: 'dark', time: 0.8, end: 1.2, ipa: '/dɑːk/', pos: 'adjective', meaning: 'With little or no light; deep in shade.', example: 'The night sky grew dark.', theme: 'Nature' },
        { id: 11, text: 'clouds', time: 1.3, end: 1.8, ipa: '/klaʊdz/', pos: 'noun', meaning: 'White or grey masses of condensed water vapor floating in the atmosphere.', example: 'Rain clouds rolled over the mountain.', theme: 'Nature' },
        { id: 12, text: 'gathered', time: 1.9, end: 2.5, ipa: '/ˈɡæð.əd/', pos: 'verb (past)', meaning: 'Came together in one area to form a group or mass.', example: 'The students gathered around the teacher.', theme: 'Emotions & Actions' },
        { id: 13, text: 'and', time: 2.6, end: 2.8 },
        { id: 14, text: 'a', time: 2.9, end: 3.0 },
        { id: 15, text: 'loud', time: 3.1, end: 3.5, ipa: '/laʊd/', pos: 'adjective', meaning: 'Producing much noise; easily heard from far away.', example: 'A loud siren sounded in the street.', theme: 'Emotions & Actions' },
        { id: 16, text: 'thunderstorm', time: 3.6, end: 4.5, ipa: '/ˈθʌn.də.stɔːm/', pos: 'noun', meaning: 'A storm characterized by the presence of lightning and thunder.', example: 'The thunderstorm lit up the dark evening sky.', theme: 'Nature' },
        { id: 17, text: 'rolled', time: 4.6, end: 5.1, ipa: '/rəʊld/', pos: 'verb (past)', meaning: 'Moved along smoothly or echoed with rumbling vibration.', example: 'Thunder rolled across the open valley.', theme: 'Nature' },
        { id: 18, text: 'across', time: 5.2, end: 5.6 },
        { id: 19, text: 'the', time: 5.7, end: 5.8 },
        { id: 20, text: 'sky.', time: 5.9, end: 6.4, ipa: '/skaɪ/', pos: 'noun', meaning: 'The region of the atmosphere visible from Earth.', example: 'Birds flew into the sunset sky.', theme: 'Nature' },
      ],
    },
    {
      pageNumber: 3,
      sceneTitle: 'Page 3 · Fresh Mist in the Forest',
      caption: 'After the shower, every pine needle sparkled fresh and clean.',
      imageUrl: waterfallForestImg,
      sceneGradient: 'from-lime-100 via-emerald-50 to-teal-50',
      duration: 4.6,
      syncedWords: [
        { id: 21, text: 'The', time: 0.2, end: 0.4 },
        { id: 22, text: 'cool', time: 0.5, end: 0.9, ipa: '/kuːl/', pos: 'adjective', meaning: 'Of or at a pleasantly low temperature.', example: 'A cool breeze refreshed our faces.', theme: 'Nature' },
        { id: 23, text: 'mist', time: 1.0, end: 1.4, ipa: '/mɪst/', pos: 'noun', meaning: 'A cloud of tiny water droplets suspended in the atmosphere at or near the ground.', example: 'Morning mist hovered over the quiet lake.', theme: 'Nature' },
        { id: 24, text: 'made', time: 1.5, end: 1.8 },
        { id: 25, text: 'the', time: 1.9, end: 2.0 },
        { id: 26, text: 'forest', time: 2.1, end: 2.6, ipa: '/ˈfɒr.ɪst/', pos: 'noun', meaning: 'A large area dominated by trees and dense underbrush.', example: 'Deer roam quietly in the evergreen forest.', theme: 'Places' },
        { id: 27, text: 'look', time: 2.7, end: 2.9 },
        { id: 28, text: 'fresh', time: 3.0, end: 3.4, ipa: '/freʃ/', pos: 'adjective', meaning: 'Pleasantly clean, cool, and crisp.', example: 'The air felt crisp and fresh after the shower.', theme: 'Nature' },
        { id: 29, text: 'and', time: 3.5, end: 3.6 },
        { id: 30, text: 'beautiful.', time: 3.7, end: 4.5, ipa: '/ˈbjuː.tɪ.fəl/', pos: 'adjective', meaning: 'Delighting the senses or the mind; very attractive.', example: 'The green hills looked beautiful in the sun.', theme: 'Nature' },
      ],
    },
  ],
  syncedWords: [
    { id: 1, text: "A", time: 0.2, end: 0.4 },
    { id: 2, text: "powerful", time: 0.5, end: 1.1, ipa: "/ˈpaʊə.fəl/", pos: "adjective", meaning: "Having great strength, energy, or force.", example: "The powerful engine pulled the heavy cargo.", theme: "Nature" },
    { id: 3, text: "waterfall", time: 1.2, end: 2.0, ipa: "/ˈwɔː.tə.fɔːl/", pos: "noun", meaning: "A stream or river that falls from a high place over a rock drop.", example: "Mist from the waterfall soaked our jackets.", theme: "Nature", commonMistake: "waterfal (compound word ends in double L: fall)" },
    { id: 4, text: "rushed", time: 2.1, end: 2.6, ipa: "/rʌʃt/", pos: "verb (past)", meaning: "Moved with rapid speed and roaring force.", example: "Water rushed down the stone channel.", theme: "Emotions & Actions" },
    { id: 5, text: "down", time: 2.7, end: 2.9 },
    { id: 6, text: "the", time: 3.0, end: 3.1 },
    { id: 7, text: "rocky", time: 3.2, end: 3.7, ipa: "/ˈrɒk.i/", pos: "adjective", meaning: "Consisting of or full of solid stones and rugged rocks.", example: "The hikers climbed the steep rocky trail.", theme: "Nature" },
    { id: 8, text: "cliff.", time: 3.8, end: 4.5, ipa: "/klɪf/", pos: "noun", meaning: "A very steep, vertical rock face or ledge.", example: "Seagulls nested safely along the tall cliff.", theme: "Places" },
    { id: 9, text: "Soon,", time: 5.0, end: 5.5, ipa: "/suːn/", pos: "adverb", meaning: "In or after a short time; before long.", example: "Soon, dinner will be ready on the table.", theme: "Emotions & Actions" },
    { id: 10, text: "dark", time: 5.6, end: 6.0, ipa: "/dɑːk/", pos: "adjective", meaning: "With little or no light; deep in shade.", example: "The night sky grew dark.", theme: "Nature" },
    { id: 11, text: "clouds", time: 6.1, end: 6.6, ipa: "/klaʊdz/", pos: "noun", meaning: "White or grey masses of condensed water vapor floating in the atmosphere.", example: "Rain clouds rolled over the mountain.", theme: "Nature" },
    { id: 12, text: "gathered", time: 6.7, end: 7.3, ipa: "/ˈɡæð.əd/", pos: "verb (past)", meaning: "Came together in one area to form a group or mass.", example: "The students gathered around the teacher.", theme: "Emotions & Actions" },
    { id: 13, text: "and", time: 7.4, end: 7.6 },
    { id: 14, text: "a", time: 7.7, end: 7.8 },
    { id: 15, text: "loud", time: 7.9, end: 8.3, ipa: "/laʊd/", pos: "adjective", meaning: "Producing much noise; easily heard from far away.", example: "A loud siren sounded in the street.", theme: "Emotions & Actions" },
    { id: 16, text: "thunderstorm", time: 8.4, end: 9.3, ipa: "/ˈθʌn.də.stɔːm/", pos: "noun", meaning: "A storm characterized by the presence of lightning and thunder.", example: "The thunderstorm lit up the dark evening sky.", theme: "Nature" },
    { id: 17, text: "rolled", time: 9.4, end: 9.9, ipa: "/rəʊld/", pos: "verb (past)", meaning: "Moved along smoothly or echoed with rumbling vibration.", example: "Thunder rolled across the open valley.", theme: "Nature" },
    { id: 18, text: "across", time: 10.0, end: 10.4 },
    { id: 19, text: "the", time: 10.5, end: 10.6 },
    { id: 20, text: "sky.", time: 10.7, end: 11.3, ipa: "/skaɪ/", pos: "noun", meaning: "The region of the atmosphere visible from Earth.", example: "Birds flew into the sunset sky.", theme: "Nature" },
    { id: 21, text: "The", time: 11.8, end: 12.0 },
    { id: 22, text: "cool", time: 12.1, end: 12.5, ipa: "/kuːl/", pos: "adjective", meaning: "Of or at a pleasantly low temperature.", example: "A cool breeze refreshed our faces.", theme: "Nature" },
    { id: 23, text: "mist", time: 12.6, end: 13.0, ipa: "/mɪst/", pos: "noun", meaning: "A cloud of tiny water droplets suspended in the atmosphere at or near the ground.", example: "Morning mist hovered over the quiet lake.", theme: "Nature" },
    { id: 24, text: "made", time: 13.1, end: 13.4 },
    { id: 25, text: "the", time: 13.5, end: 13.6 },
    { id: 26, text: "forest", time: 13.7, end: 14.2, ipa: "/ˈfɒr.ɪst/", pos: "noun", meaning: "A large area dominated by trees and dense underbrush.", example: "Deer roam quietly in the evergreen forest.", theme: "Places" },
    { id: 27, text: "look", time: 14.3, end: 14.5 },
    { id: 28, text: "fresh", time: 14.6, end: 15.0, ipa: "/freʃ/", pos: "adjective", meaning: "Pleasantly clean, cool, and crisp.", example: "The air felt crisp and fresh after the shower.", theme: "Nature" },
    { id: 29, text: "and", time: 15.1, end: 15.2 },
    { id: 30, text: "beautiful.", time: 15.3, end: 16.1, ipa: "/ˈbjuː.tɪ.fəl/", pos: "adjective", meaning: "Delighting the senses or the mind; very attractive.", example: "The green hills looked beautiful in the sun.", theme: "Nature" }
  ],
  quiz: [
    {
      id: 'q_nat_1',
      question: "Where did the powerful waterfall rush down?",
      options: ["Down a sandy beach", "Down the rocky cliff", "Across a highway", "Into a swimming pool"],
      correct: 1,
      hint: "Listen to the start: 'A powerful waterfall rushed down the rocky cliff...'"
    },
    {
      id: 'q_nat_2',
      question: "What kind of weather rolled across the sky when dark clouds gathered?",
      options: ["A dry heatwave", "A gentle snow flurry", "A loud thunderstorm", "A calm fog"],
      correct: 2,
      hint: "Check: 'and a loud thunderstorm rolled across the sky.'"
    },
    {
      id: 'q_nat_3',
      question: "What compound word combines 'thunder' and 'storm'?",
      options: ["Raindrop", "Thunderstorm", "Cloudburst", "Lightning"],
      correct: 1,
      hint: "Two base words joined together without spaces: thunder + storm = thunderstorm!"
    }
  ],
  audioSpellingFlow: [
    {
      stepNumber: 1,
      type: 'single-word',
      title: 'Level 1: Single Word Hearing',
      instruction: 'Listen to the audio clip. Type the compound nature word you hear.',
      givenPrefix: 'A powerful',
      targetAudioText: 'waterfall',
      expectedInput: 'waterfall',
      explanation: "'waterfall' is a compound word: water + fall (double 'l' in fall)!"
    },
    {
      stepNumber: 2,
      type: 'two-words',
      title: 'Level 2: Two Word Continuation',
      instruction: 'Listen to the audio. Type the next 2 words describing what rolled across the sky.',
      givenPrefix: 'Dark clouds gathered and a loud',
      targetAudioText: 'thunderstorm rolled',
      expectedInput: 'thunderstorm rolled',
      explanation: "'thunderstorm' has 'th' and 'storm', followed by the past verb 'rolled'."
    },
    {
      stepNumber: 3,
      type: 'continuation-sentence',
      title: 'Level 3: Full Sentence Continuation Challenge',
      instruction: 'Listen to the audio. Complete the ending continuation sentence describing the forest!',
      givenPrefix: 'The cool mist made the forest look',
      targetAudioText: 'fresh and beautiful',
      expectedInput: 'fresh and beautiful',
      explanation: "'fresh' ends with /sh/ and 'beautiful' has 'eau' and ends with '-ful' (single l)!"
    }
  ],
  comprehensionQuestions: [
    {
      id: 'lq_103_1',
      prompt: 'Where did the powerful waterfall rush in Page 1?',
      type: 'choice',
      options: [
        'Down the rocky cliff',
        'Across a paved city bridge',
        'Into a warm desert pond',
        'Through a glass greenhouse',
      ],
      correctAnswer: 'Down the rocky cliff',
      hint: 'Check the first scene: "rushed down the rocky cliff."',
      explanation: 'The powerful waterfall rushed down the steep rocky cliff.',
    },
    {
      id: 'lq_103_2',
      prompt: 'What happened right after dark clouds gathered in the sky?',
      type: 'choice',
      options: [
        'Gentle snow covered the pine trees',
        'A loud thunderstorm rolled across the sky',
        'Everyone went swimming in the lake',
        'The waterfall froze completely solid',
      ],
      correctAnswer: 'A loud thunderstorm rolled across the sky',
      hint: 'Look at Page 2 when the sky grew dark.',
      explanation: 'Dark clouds gathered and a loud thunderstorm rolled overhead.',
    },
    {
      id: 'lq_103_3',
      prompt: 'How did the cool mist make the forest look at the end?',
      type: 'choice',
      options: [
        'Dry and dusty',
        'Fresh and beautiful',
        'Crowded and loud',
        'Flat and empty',
      ],
      correctAnswer: 'Fresh and beautiful',
      hint: 'Check the last two adjectives on Page 3.',
      explanation: 'After the storm, the cool mist made the forest look fresh and beautiful.',
    },
  ]
};

export const LESSON_104: Lesson = {
  id: 'lesson-104',
  title: 'Character Feelings: Courage & Laughter',
  level: 'Elementary (CEFR A1-A2)',
  targetWords: ['courageous', 'laughed', 'together', 'joy', 'nervous'],
  theme: 'Emotions & Actions',
  targetTrack: 'retrieval-writer',
  ageGroups: ['7-11', '11-13', '14-17'],
  coverImage: parkPicnicImg,
  description:
    'Discover how friendship and teamwork conquer fear! Follow a brave team facing a challenge, explore feelings vocabulary, and master silent letters and irregular verbs.',
  duration: 15,
  pages: [
    {
      pageNumber: 1,
      sceneTitle: 'Page 1 · Butterflies Before Kickoff',
      caption: 'Even strong teams feel nervous before a big match.',
      imageUrl: parkPicnicImg,
      sceneGradient: 'from-violet-100 via-amber-50 to-emerald-50',
      duration: 5.0,
      syncedWords: [
        { id: 1, text: 'When', time: 0.2, end: 0.5 },
        { id: 2, text: 'our', time: 0.6, end: 0.8 },
        { id: 3, text: 'team', time: 0.9, end: 1.3, ipa: '/tiːm/', pos: 'noun', meaning: 'A group of people working together toward a common goal or in a sports game.', example: 'Our soccer team practiced after school.', theme: 'Family & Friends' },
        { id: 4, text: 'felt', time: 1.4, end: 1.8, ipa: '/felt/', pos: 'verb (past)', meaning: "Experienced an emotion or sensation; past tense of 'feel'.", example: 'Zara felt proud of her drawing.', theme: 'Emotions & Actions' },
        { id: 5, text: 'nervous', time: 1.9, end: 2.6, ipa: '/ˈnɜː.vəs/', pos: 'adjective', meaning: 'Easily agitated, alarmed, or anxious before an important event.', example: 'I was nervous before reciting my poem on stage.', theme: 'Emotions & Actions' },
        { id: 6, text: 'before', time: 2.7, end: 3.1 },
        { id: 7, text: 'the', time: 3.2, end: 3.3 },
        { id: 8, text: 'big', time: 3.4, end: 3.7 },
        { id: 9, text: 'game,', time: 3.8, end: 4.4, ipa: '/ɡeɪm/', pos: 'noun', meaning: 'A contest with rules where participants strive to win.', example: 'We played a basketball game.', theme: 'Emotions & Actions' },
      ],
    },
    {
      pageNumber: 2,
      sceneTitle: 'Page 2 · A Courageous Smile',
      caption: 'Kind encouragement turns worry into calm bravery.',
      imageUrl: parkPicnicImg,
      sceneGradient: 'from-amber-100 via-orange-50 to-lime-50',
      duration: 4.0,
      syncedWords: [
        { id: 10, text: 'our', time: 0.2, end: 0.5 },
        { id: 11, text: 'courageous', time: 0.6, end: 1.5, ipa: '/kəˈreɪ.dʒəs/', pos: 'adjective', meaning: 'Possessing bravery; not deterred by danger, fear, or hardship.', example: 'The courageous firefighter saved the family puppy.', commonMistake: "couragous (keep the 'e' before 'ous' to keep the soft 'g' sound)", theme: 'Emotions & Actions' },
        { id: 12, text: 'coach', time: 1.6, end: 2.1, ipa: '/kəʊtʃ/', pos: 'noun', meaning: 'An instructor or trainer in sports or performing arts.', example: 'The coach taught us how to pass the ball.', theme: 'Family & Friends' },
        { id: 13, text: 'smiled', time: 2.2, end: 2.7, ipa: '/smaɪld/', pos: 'verb (past)', meaning: "Formed one's features into a pleased or friendly expression.", example: 'Grandma smiled when we arrived.', theme: 'Emotions & Actions' },
        { id: 14, text: 'warmly.', time: 2.8, end: 3.5, ipa: '/ˈwɔːm.li/', pos: 'adverb', meaning: 'In a kind, friendly, and affectionate manner.', example: 'She welcomed the new student warmly.', theme: 'Emotions & Actions' },
      ],
    },
    {
      pageNumber: 3,
      sceneTitle: 'Page 3 · Teamwork & Immense Joy',
      caption: 'Cheering together made victory unforgettable.',
      imageUrl: parkPicnicImg,
      sceneGradient: 'from-emerald-100 via-teal-50 to-yellow-50',
      duration: 7.4,
      syncedWords: [
        { id: 15, text: 'We', time: 0.2, end: 0.4 },
        { id: 16, text: 'worked', time: 0.5, end: 1.0, ipa: '/wɜːkt/', pos: 'verb (past)', meaning: 'Engaged in physical or mental activity to achieve a purpose.', example: 'We worked on our science project.', theme: 'Emotions & Actions' },
        { id: 17, text: 'together,', time: 1.1, end: 1.8, ipa: '/təˈɡeð.ər/', pos: 'adverb', meaning: 'With each other; in close cooperation or fellowship.', example: 'Birds flock together in the sky.', theme: 'Family & Friends' },
        { id: 18, text: 'cheered', time: 1.9, end: 2.5, ipa: '/tʃɪəd/', pos: 'verb (past)', meaning: 'Shouted for joy or in praise and encouragement.', example: 'The crowd cheered when the runner crossed the finish line.', theme: 'Emotions & Actions' },
        { id: 19, text: 'each', time: 2.6, end: 2.8 },
        { id: 20, text: 'other', time: 2.9, end: 3.2 },
        { id: 21, text: 'on,', time: 3.3, end: 3.6 },
        { id: 22, text: 'and', time: 3.7, end: 3.9 },
        { id: 23, text: 'laughed', time: 4.0, end: 4.7, ipa: '/lɑːft/', pos: 'verb (past)', meaning: 'Made spontaneous sounds of amusement, joy, and mirth.', example: 'The children laughed at the puppet show.', commonMistake: 'laft (-gh- makes the /f/ sound)', theme: 'Emotions & Actions' },
        { id: 24, text: 'with', time: 4.8, end: 5.0 },
        { id: 25, text: 'immense', time: 5.1, end: 5.7, ipa: '/ɪˈmens/', pos: 'adjective', meaning: 'Extremely large or great, especially in scale or degree.', example: 'Winning gave us immense happiness.', theme: 'Emotions & Actions' },
        { id: 26, text: 'joy', time: 5.8, end: 6.2, ipa: '/dʒɔɪ/', pos: 'noun', meaning: 'A feeling of great pleasure and happiness.', example: 'Tears of joy streamed down her cheeks.', theme: 'Emotions & Actions' },
        { id: 27, text: 'after', time: 6.3, end: 6.5 },
        { id: 28, text: 'winning.', time: 6.6, end: 7.3, ipa: '/ˈwɪn.ɪŋ/', pos: 'verb (gerund)', meaning: 'Gaining victory in a competition or contest.', example: 'Winning the trophy was unforgettable.', theme: 'Emotions & Actions' },
      ],
    },
  ],
  syncedWords: [
    { id: 1, text: "When", time: 0.2, end: 0.5 },
    { id: 2, text: "our", time: 0.6, end: 0.8 },
    { id: 3, text: "team", time: 0.9, end: 1.3, ipa: "/tiːm/", pos: "noun", meaning: "A group of people working together toward a common goal or in a sports game.", example: "Our soccer team practiced after school.", theme: "Family & Friends" },
    { id: 4, text: "felt", time: 1.4, end: 1.8, ipa: "/felt/", pos: "verb (past)", meaning: "Experienced an emotion or sensation; past tense of 'feel'.", example: "Zara felt proud of her drawing.", theme: "Emotions & Actions" },
    { id: 5, text: "nervous", time: 1.9, end: 2.6, ipa: "/ˈnɜː.vəs/", pos: "adjective", meaning: "Easily agitated, alarmed, or anxious before an important event.", example: "I was nervous before reciting my poem on stage.", theme: "Emotions & Actions" },
    { id: 6, text: "before", time: 2.7, end: 3.1 },
    { id: 7, text: "the", time: 3.2, end: 3.3 },
    { id: 8, text: "big", time: 3.4, end: 3.7 },
    { id: 9, text: "game,", time: 3.8, end: 4.4, ipa: "/ɡeɪm/", pos: "noun", meaning: "A contest with rules where participants strive to win.", example: "We played a basketball game.", theme: "Emotions & Actions" },
    { id: 10, text: "our", time: 4.8, end: 5.0 },
    { id: 11, text: "courageous", time: 5.1, end: 6.0, ipa: "/kəˈreɪ.dʒəs/", pos: "adjective", meaning: "Possessing bravery; not deterred by danger, fear, or hardship.", example: "The courageous firefighter saved the family puppy.", commonMistake: "couragous (keep the 'e' before 'ous' to keep the soft 'g' sound)", theme: "Emotions & Actions" },
    { id: 12, text: "coach", time: 6.1, end: 6.6, ipa: "/kəʊtʃ/", pos: "noun", meaning: "An instructor or trainer in sports or performing arts.", example: "The coach taught us how to pass the ball.", theme: "Family & Friends" },
    { id: 13, text: "smiled", time: 6.7, end: 7.2, ipa: "/smaɪld/", pos: "verb (past)", meaning: "Formed one's features into a pleased or friendly expression.", example: "Grandma smiled when we arrived.", theme: "Emotions & Actions" },
    { id: 14, text: "warmly.", time: 7.3, end: 8.0, ipa: "/ˈwɔːm.li/", pos: "adverb", meaning: "In a kind, friendly, and affectionate manner.", example: "She welcomed the new student warmly.", theme: "Emotions & Actions" },
    { id: 15, text: "We", time: 8.4, end: 8.6 },
    { id: 16, text: "worked", time: 8.7, end: 9.2, ipa: "/wɜːkt/", pos: "verb (past)", meaning: "Engaged in physical or mental activity to achieve a purpose.", example: "We worked on our science project.", theme: "Emotions & Actions" },
    { id: 17, text: "together,", time: 9.3, end: 10.0, ipa: "/təˈɡeð.ər/", pos: "adverb", meaning: "With each other; in close cooperation or fellowship.", example: "Birds flock together in the sky.", theme: "Family & Friends" },
    { id: 18, text: "cheered", time: 10.1, end: 10.7, ipa: "/tʃɪəd/", pos: "verb (past)", meaning: "Shouted for joy or in praise and encouragement.", example: "The crowd cheered when the runner crossed the finish line.", theme: "Emotions & Actions" },
    { id: 19, text: "each", time: 10.8, end: 11.0 },
    { id: 20, text: "other", time: 11.1, end: 11.4 },
    { id: 21, text: "on,", time: 11.5, end: 11.8 },
    { id: 22, text: "and", time: 11.9, end: 12.1 },
    { id: 23, text: "laughed", time: 12.2, end: 12.9, ipa: "/lɑːft/", pos: "verb (past)", meaning: "Made spontaneous sounds of amusement, joy, and mirth.", example: "The children laughed at the puppet show.", commonMistake: "laft (-gh- makes the /f/ sound)", theme: "Emotions & Actions" },
    { id: 24, text: "with", time: 13.0, end: 13.2 },
    { id: 25, text: "immense", time: 13.3, end: 13.9, ipa: "/ɪˈmens/", pos: "adjective", meaning: "Extremely large or great, especially in scale or degree.", example: "Winning gave us immense happiness.", theme: "Emotions & Actions" },
    { id: 26, text: "joy", time: 14.0, end: 14.4, ipa: "/dʒɔɪ/", pos: "noun", meaning: "A feeling of great pleasure and happiness.", example: "Tears of joy streamed down her cheeks.", theme: "Emotions & Actions" },
    { id: 27, text: "after", time: 14.5, end: 14.7 },
    { id: 28, text: "winning.", time: 14.8, end: 15.6, ipa: "/ˈwɪn.ɪŋ/", pos: "verb (gerund)", meaning: "Gaining victory in a competition or contest.", example: "Winning the trophy was unforgettable.", theme: "Emotions & Actions" }
  ],
  quiz: [
    {
      id: 'q_emot_1',
      question: "How did the team feel before the big championship game?",
      options: ["Sleepy and tired", "Nervous", "Angry", "Bored"],
      correct: 1,
      hint: "Listen to the opening line: 'When our team felt nervous before the big game...'"
    },
    {
      id: 'q_emot_2',
      question: "What did the courageous coach do to encourage them?",
      options: ["Yelled loudly", "Smiled warmly", "Left the room", "Canceled the match"],
      correct: 1,
      hint: "Look for the coach's reaction: 'our courageous coach smiled warmly.'"
    },
    {
      id: 'q_emot_3',
      question: "Why is 'courageous' spelled with an 'e' before '-ous'?",
      options: ["To keep the soft 'g' sound /dʒ/ in courage", "Because all words have an 'e'", "It is a silent mistake", "It represents double letters"],
      correct: 0,
      hint: "Without the 'e', 'g' would sound hard like in 'gum'. The 'e' keeps it soft like 'gem'!"
    }
  ],
  audioSpellingFlow: [
    {
      stepNumber: 1,
      type: 'single-word',
      title: 'Level 1: Single Word Hearing',
      instruction: 'Listen to the audio clip. Type the bravery adjective you hear.',
      givenPrefix: 'Our coach was brave and',
      targetAudioText: 'courageous',
      expectedInput: 'courageous',
      explanation: "'courageous' has C-O-U-R-A-G-E-O-U-S. Remember the 'e' before 'ous'!"
    },
    {
      stepNumber: 2,
      type: 'two-words',
      title: 'Level 2: Two Word Continuation',
      instruction: 'Listen to the audio. Type the next 2 words describing how the teammates supported each other.',
      givenPrefix: 'We worked together and',
      targetAudioText: 'cheered each',
      expectedInput: 'cheered each',
      explanation: "'cheered' has double 'e' with past tense '-ed', and 'each' starts with 'ea'!"
    },
    {
      stepNumber: 3,
      type: 'continuation-sentence',
      title: 'Level 3: Full Sentence Continuation Challenge',
      instruction: 'Listen to the audio. Complete the whole ending continuation expressing happy celebration!',
      givenPrefix: 'We cheered each other on and',
      targetAudioText: 'laughed with immense joy',
      expectedInput: 'laughed with immense joy',
      explanation: "'laughed' uses -gh- for the /f/ sound, and 'immense' has double 'm'!"
    }
  ],
  comprehensionQuestions: [
    {
      id: 'lq_104_1',
      prompt: 'How did the team feel right before the big game began?',
      type: 'choice',
      options: [
        'They felt nervous',
        'They felt bored and sleepy',
        'They felt angry at the referee',
        'They felt ready to quit early',
      ],
      correctAnswer: 'They felt nervous',
      hint: 'Read Page 1: "When our team felt..."',
      explanation: 'It is normal to feel nervous before a big game, just like this team did.',
    },
    {
      id: 'lq_104_2',
      prompt: 'How did the courageous coach help calm the players down?',
      type: 'choice',
      options: [
        'By smiling warmly at the team',
        'By canceling the practice session',
        'By shouting from the bleachers',
        'By sending everyone home early',
      ],
      correctAnswer: 'By smiling warmly at the team',
      hint: 'Look at Page 2 to see the coach’s reaction.',
      explanation: 'Their courageous coach smiled warmly, turning nervous feelings into confidence.',
    },
    {
      id: 'lq_104_3',
      prompt: 'What helped the team win and laugh with immense joy?',
      type: 'choice',
      options: [
        'Working together and cheering each other on',
        'Playing alone without passing the ball',
        'Waiting silently until the final whistle',
        'Skipping warm-ups before kickoff',
      ],
      correctAnswer: 'Working together and cheering each other on',
      hint: 'Check Page 3 for how the teammates acted.',
      explanation: 'They worked together, cheered each other on, and celebrated with immense joy.',
    },
  ]
};

export const LESSON_DASHER_01: Lesson = {
  id: 'lesson-dasher-01',
  title: "Dasher's Pond & Frog Boat",
  level: 'Early Reader Phonics (Pre-A1)',
  targetWords: ['frog', 'green', 'blue', 'ship', 'swim', 'clap'],
  theme: 'Animals',
  targetTrack: 'phonics-starter',
  ageGroups: ['3-7', '7-11'],
  coverImage: pondFrogImg,
  description:
    'Read and sound out crisp blends (fr-, gr-, bl-, sw-, cl-) and the /sh/ digraph with a friendly green frog and a blue toy ship!',
  duration: 11,
  pages: [
    {
      pageNumber: 1,
      sceneTitle: 'Page 1 · A Green Frog on a Pad',
      caption: 'Spot the /fr/ and /gr/ blends as you listen.',
      imageUrl: pondFrogImg,
      sceneGradient: 'from-lime-100 via-emerald-50 to-sky-50',
      duration: 4.0,
      syncedWords: [
        { id: 1, text: 'A', time: 0.2, end: 0.4 },
        { id: 2, text: 'green', time: 0.5, end: 1.0, ipa: '/ɡriːn/', pos: 'adjective', meaning: 'The bright color of fresh grass and lily pads.', example: 'The green leaf floated on the pond.', commonMistake: 'gren (vowel team ee makes long /e/)', theme: 'Nature' },
        { id: 3, text: 'frog', time: 1.1, end: 1.6, ipa: '/frɒɡ/', pos: 'noun', meaning: 'A small jumping pond animal with smooth skin and strong back legs.', example: 'The little frog hopped onto a pad.', commonMistake: 'fog (keep the fr- blend together)', theme: 'Animals' },
        { id: 4, text: 'sat', time: 1.7, end: 2.1, ipa: '/sæt/', pos: 'verb (past)', meaning: 'Rested in one spot.', example: 'He sat on a soft mat.', theme: 'Action Verbs' },
        { id: 5, text: 'by', time: 2.2, end: 2.4 },
        { id: 6, text: 'the', time: 2.5, end: 2.7 },
        { id: 7, text: 'calm', time: 2.8, end: 3.3 },
        { id: 8, text: 'pond.', time: 3.4, end: 3.9, ipa: '/pɒnd/', pos: 'noun', meaning: 'A small body of still fresh water surrounded by grass.', example: 'Ducks swim in the sunny pond.', theme: 'Nature' },
      ],
    },
    {
      pageNumber: 2,
      sceneTitle: 'Page 2 · A Blue Ship Sails By',
      caption: 'Hear the /bl/ blend and the /sh/ digraph in ship.',
      imageUrl: pondFrogImg,
      sceneGradient: 'from-sky-100 via-blue-50 to-emerald-50',
      duration: 3.8,
      syncedWords: [
        { id: 9, text: 'A', time: 0.2, end: 0.4 },
        { id: 10, text: 'blue', time: 0.5, end: 1.0, ipa: '/bluː/', pos: 'adjective', meaning: 'The color of a bright sunny daytime sky.', example: 'She drew a blue boat.', commonMistake: 'blu (remember silent e after u)', theme: 'Nature' },
        { id: 11, text: 'ship', time: 1.1, end: 1.7, ipa: '/ʃɪp/', pos: 'noun', meaning: 'A boat or large vessel that sails across water.', example: 'The toy ship sailed smoothly.', commonMistake: 'sip (sh makes the quiet /sh/ sound)', theme: 'Places & Transportation' },
        { id: 12, text: 'slid', time: 1.8, end: 2.3, ipa: '/slɪd/', pos: 'verb (past)', meaning: 'Moved smoothly across water or ice.', example: 'The boat slid past the reeds.', theme: 'Action Verbs' },
        { id: 13, text: 'past', time: 2.4, end: 2.8 },
        { id: 14, text: 'the', time: 2.9, end: 3.1 },
        { id: 15, text: 'reeds.', time: 3.2, end: 3.7, ipa: '/riːdz/', pos: 'noun', meaning: 'Tall green grasses growing along the edge of water.', example: 'Dragonflies rest on tall reeds.', theme: 'Nature' },
      ],
    },
    {
      pageNumber: 3,
      sceneTitle: 'Page 3 · Splash, Swim & Clap!',
      caption: 'Join in with /sw/ and /cl/ action words.',
      imageUrl: pondFrogImg,
      sceneGradient: 'from-amber-100 via-lime-50 to-teal-50',
      duration: 3.8,
      syncedWords: [
        { id: 16, text: 'Watch', time: 0.2, end: 0.6 },
        { id: 17, text: 'the', time: 0.7, end: 0.9 },
        { id: 18, text: 'fish', time: 1.0, end: 1.5, ipa: '/fɪʃ/', pos: 'noun', meaning: 'A water creature with fins and scales that swims.', example: 'Two tiny fish swam below.', theme: 'Animals' },
        { id: 19, text: 'swim', time: 1.6, end: 2.1, ipa: '/swɪm/', pos: 'verb', meaning: 'To move smoothly through water using arms, legs, or fins.', example: 'Ducks love to swim in cool water.', theme: 'Action Verbs' },
        { id: 20, text: 'while', time: 2.2, end: 2.5 },
        { id: 21, text: 'we', time: 2.6, end: 2.8 },
        { id: 22, text: 'clap!', time: 2.9, end: 3.5, ipa: '/klæp/', pos: 'verb', meaning: 'To strike your hands together cheerfully.', example: 'We clap when the frog jumps!', theme: 'Action Verbs' },
      ],
    },
  ],
  syncedWords: [
    { id: 1, text: 'A', time: 0.2, end: 0.4 },
    { id: 2, text: 'green', time: 0.5, end: 1.0, ipa: '/ɡriːn/', pos: 'adjective', meaning: 'The bright color of fresh grass and lily pads.', example: 'The green leaf floated on the pond.', theme: 'Nature' },
    { id: 3, text: 'frog', time: 1.1, end: 1.6, ipa: '/frɒɡ/', pos: 'noun', meaning: 'A small jumping pond animal with smooth skin.', example: 'The little frog hopped onto a pad.', theme: 'Animals' },
    { id: 4, text: 'sat', time: 1.7, end: 2.1 },
    { id: 5, text: 'by', time: 2.2, end: 2.4 },
    { id: 6, text: 'the', time: 2.5, end: 2.7 },
    { id: 7, text: 'pond.', time: 2.8, end: 3.4 },
    { id: 8, text: 'A', time: 3.7, end: 3.9 },
    { id: 9, text: 'blue', time: 4.0, end: 4.5, ipa: '/bluː/', pos: 'adjective', meaning: 'The color of a clear sunny sky.', example: 'She drew a blue boat.', theme: 'Nature' },
    { id: 10, text: 'ship', time: 4.6, end: 5.2, ipa: '/ʃɪp/', pos: 'noun', meaning: 'A boat or large vessel that sails across water.', example: 'The toy ship sailed smoothly.', theme: 'Places' },
    { id: 11, text: 'slid', time: 5.3, end: 5.8 },
    { id: 12, text: 'past.', time: 5.9, end: 6.5 },
    { id: 13, text: 'Watch', time: 6.8, end: 7.2 },
    { id: 14, text: 'the', time: 7.3, end: 7.5 },
    { id: 15, text: 'fish', time: 7.6, end: 8.1, ipa: '/fɪʃ/', pos: 'noun', meaning: 'A water creature with fins.', theme: 'Animals' },
    { id: 16, text: 'swim', time: 8.2, end: 8.8, ipa: '/swɪm/', pos: 'verb', meaning: 'To move through water.', theme: 'Action Verbs' },
    { id: 17, text: 'while', time: 8.9, end: 9.3 },
    { id: 18, text: 'we', time: 9.4, end: 9.6 },
    { id: 19, text: 'clap!', time: 9.7, end: 10.4, ipa: '/klæp/', pos: 'verb', meaning: 'To hit hands together.', theme: 'Action Verbs' },
  ],
  quiz: [
    {
      id: 'q_dasher_1',
      question: 'Where did the green frog sit?',
      options: ['Inside a tall tree', 'By the calm pond', 'On a city bus', 'Under a bed'],
      correct: 1,
      hint: 'Check Page 1: "A green frog sat by the calm pond."',
    },
    {
      id: 'q_dasher_2',
      question: 'What color was the ship?',
      options: ['Red', 'Yellow', 'Blue', 'Brown'],
      correct: 2,
      hint: 'Listen for the /bl/ blend word before ship!',
    },
  ],
  audioSpellingFlow: [
    {
      stepNumber: 1,
      type: 'single-word',
      title: 'Step 1: Listen for /fr/ Blend',
      instruction: 'Hear the /fr/ pond word and type it.',
      givenPrefix: 'A green',
      targetAudioText: 'frog',
      expectedInput: 'frog',
      explanation: 'frog starts with F-R (/fr/) followed by -og!',
    },
    {
      stepNumber: 2,
      type: 'two-words',
      title: 'Step 2: Blend + Digraph Pair',
      instruction: 'Type the color and boat words you hear.',
      givenPrefix: 'Then came a',
      targetAudioText: 'blue ship',
      expectedInput: 'blue ship',
      explanation: 'blue starts with bl- and ship starts with sh-!',
    },
    {
      stepNumber: 3,
      type: 'continuation-sentence',
      title: 'Step 3: Action Ending',
      instruction: 'Type the ending words from Page 3.',
      givenPrefix: 'Watch the fish',
      targetAudioText: 'swim while we clap',
      expectedInput: 'swim while we clap',
      explanation: 'sw- in swim and cl- in clap!',
    },
  ],
  comprehensionQuestions: [
    {
      id: 'lq_dasher1_1',
      prompt: 'Where was the little green frog sitting in Page 1?',
      type: 'choice',
      options: [
        'By the calm pond',
        'Inside a red school bus',
        'On top of a snowy hill',
        'Under a kitchen table',
      ],
      correctAnswer: 'By the calm pond',
      hint: 'Listen to Page 1 again: "A green frog sat..."',
      explanation: 'The green frog rested quietly right beside the calm pond.',
    },
    {
      id: 'lq_dasher1_2',
      prompt: 'What sailed smoothly past the tall green reeds?',
      type: 'choice',
      options: [
        'A blue toy ship',
        'A yellow train',
        'A flying kite',
        'A giant turtle',
      ],
      correctAnswer: 'A blue toy ship',
      hint: 'Check Page 2 for the /bl/ color and /sh/ boat word.',
      explanation: 'A blue ship slid smoothly past the tall reeds.',
    },
    {
      id: 'lq_dasher1_3',
      prompt: 'What do we do while watching the little fish swim?',
      type: 'choice',
      options: [
        'We clap cheerfully',
        'We whisper and hide',
        'We pack up our bags',
        'We climb a tall fence',
      ],
      correctAnswer: 'We clap cheerfully',
      hint: 'Check the very last word on Page 3!',
      explanation: 'The story ends with "Watch the fish swim while we clap!"',
    },
  ],
};

export const LESSON_DASHER_02: Lesson = {
  id: 'lesson-dasher-02',
  title: "Dasher's Tree & Play Day",
  level: 'Early Reader Phonics (Pre-A1)',
  targetWords: ['tree', 'play', 'jump', 'spot', 'grass'],
  theme: 'Places',
  targetTrack: 'phonics-starter',
  ageGroups: ['3-7', '7-11'],
  coverImage: parkPicnicImg,
  description:
    'Practice /tr/, /pl/, /sp/, and /gr/ blends with big picture scenes and sound-by-sound clues.',
  duration: 10,
  pages: [
    {
      pageNumber: 1,
      sceneTitle: 'Page 1 · Under the Tall Tree',
      caption: 'Look for the tr- blend and double ee vowel team.',
      imageUrl: parkPicnicImg,
      sceneGradient: 'from-green-100 via-emerald-50 to-amber-50',
      duration: 4.2,
      syncedWords: [
        { id: 1, text: 'We', time: 0.2, end: 0.5 },
        { id: 2, text: 'meet', time: 0.6, end: 1.1, ipa: '/miːt/', pos: 'verb', meaning: 'To come together in one place.', example: 'Friends meet at the gate.', theme: 'Action Verbs' },
        { id: 3, text: 'by', time: 1.2, end: 1.4 },
        { id: 4, text: 'the', time: 1.5, end: 1.7 },
        { id: 5, text: 'big', time: 1.8, end: 2.2 },
        { id: 6, text: 'green', time: 2.3, end: 2.8, ipa: '/ɡriːn/', pos: 'adjective', meaning: 'The color of leaves and grass.', theme: 'Nature' },
        { id: 7, text: 'tree.', time: 2.9, end: 3.6, ipa: '/triː/', pos: 'noun', meaning: 'A tall wooden plant with branches and leaves.', example: 'Birds sing in the oak tree.', theme: 'Nature' },
      ],
    },
    {
      pageNumber: 2,
      sceneTitle: 'Page 2 · Time to Play & Jump',
      caption: 'Spot pl- in play and -mp in jump!',
      imageUrl: parkPicnicImg,
      sceneGradient: 'from-yellow-100 via-amber-50 to-lime-50',
      duration: 4.4,
      syncedWords: [
        { id: 8, text: 'We', time: 0.2, end: 0.5 },
        { id: 9, text: 'love', time: 0.6, end: 1.0 },
        { id: 10, text: 'to', time: 1.1, end: 1.3 },
        { id: 11, text: 'play', time: 1.4, end: 1.9, ipa: '/pleɪ/', pos: 'verb', meaning: 'To do fun games with friends.', example: 'Kids play tag on the grass.', theme: 'Action Verbs' },
        { id: 12, text: 'and', time: 2.0, end: 2.3 },
        { id: 13, text: 'jump', time: 2.4, end: 2.9, ipa: '/dʒʌmp/', pos: 'verb', meaning: 'To hop up off the ground with both feet.', example: 'Can you jump over the rope?', theme: 'Action Verbs' },
        { id: 14, text: 'on', time: 3.0, end: 3.2 },
        { id: 15, text: 'our', time: 3.3, end: 3.6 },
        { id: 16, text: 'spot.', time: 3.7, end: 4.2, ipa: '/spɒt/', pos: 'noun', meaning: 'A round mark or a favorite place to sit.', example: 'This sunny grass is our favorite spot.', theme: 'Places' },
      ],
    },
  ],
  syncedWords: [
    { id: 1, text: 'We', time: 0.2, end: 0.5 },
    { id: 2, text: 'meet', time: 0.6, end: 1.1, ipa: '/miːt/', pos: 'verb', meaning: 'To come together.', theme: 'Action Verbs' },
    { id: 3, text: 'by', time: 1.2, end: 1.4 },
    { id: 4, text: 'the', time: 1.5, end: 1.7 },
    { id: 5, text: 'big', time: 1.8, end: 2.2 },
    { id: 6, text: 'green', time: 2.3, end: 2.8, ipa: '/ɡriːn/', pos: 'adjective', meaning: 'The color of leaves.', theme: 'Nature' },
    { id: 7, text: 'tree.', time: 2.9, end: 3.6, ipa: '/triː/', pos: 'noun', meaning: 'A tall wooden plant.', theme: 'Nature' },
    { id: 8, text: 'We', time: 4.0, end: 4.3 },
    { id: 9, text: 'love', time: 4.4, end: 4.8 },
    { id: 10, text: 'to', time: 4.9, end: 5.1 },
    { id: 11, text: 'play', time: 5.2, end: 5.8, ipa: '/pleɪ/', pos: 'verb', meaning: 'To have fun with games.', theme: 'Action Verbs' },
    { id: 12, text: 'and', time: 5.9, end: 6.2 },
    { id: 13, text: 'jump', time: 6.3, end: 6.9, ipa: '/dʒʌmp/', pos: 'verb', meaning: 'To hop off the ground.', theme: 'Action Verbs' },
    { id: 14, text: 'on', time: 7.0, end: 7.3 },
    { id: 15, text: 'our', time: 7.4, end: 7.7 },
    { id: 16, text: 'spot.', time: 7.8, end: 8.5, ipa: '/spɒt/', pos: 'noun', meaning: 'A sunny place.', theme: 'Places' },
  ],
  quiz: [
    {
      id: 'q_dasher_2_1',
      question: 'Where do the friends meet?',
      options: ['By the big green tree', 'Inside a dark cave', 'On a mountain peak', 'At the airport'],
      correct: 0,
      hint: 'Check Page 1!',
    },
  ],
  audioSpellingFlow: [
    {
      stepNumber: 1,
      type: 'single-word',
      title: 'Step 1: TR + EE Vowel Team',
      instruction: 'Type the tall plant word you hear.',
      givenPrefix: 'We meet by the big green',
      targetAudioText: 'tree',
      expectedInput: 'tree',
      explanation: 't-r blend plus double e: tree!',
    },
    {
      stepNumber: 2,
      type: 'two-words',
      title: 'Step 2: Action Verbs',
      instruction: 'Type both fun action words.',
      givenPrefix: 'We love to',
      targetAudioText: 'play and',
      expectedInput: 'play and',
      explanation: 'pl- + -ay makes play!',
    },
    {
      stepNumber: 3,
      type: 'continuation-sentence',
      title: 'Step 3: Finish the Page',
      instruction: 'Complete the last three words.',
      givenPrefix: 'We love to play and jump',
      targetAudioText: 'on our spot',
      expectedInput: 'on our spot',
      explanation: 'spot starts with the sp- blend!',
    },
  ],
  comprehensionQuestions: [
    {
      id: 'lq_dasher2_1',
      prompt: 'Where do the friends meet at the beginning of the day?',
      type: 'choice',
      options: [
        'By the big green tree',
        'At a noisy train station',
        'Inside a dark movie theater',
        'Beside a rocky ocean cliff',
      ],
      correctAnswer: 'By the big green tree',
      hint: 'Check Page 1 for the meeting spot.',
      explanation: 'On Page 1, the friends meet right by the big green tree.',
    },
    {
      id: 'lq_dasher2_2',
      prompt: 'Which two action words describe what the friends love to do?',
      type: 'choice',
      options: [
        'Play and jump',
        'Sleep and snore',
        'Wait and worry',
        'Hide and whisper',
      ],
      correctAnswer: 'Play and jump',
      hint: 'Look at Page 2: "We love to..."',
      explanation: 'They love to play and jump together on their sunny spot!',
    },
    {
      id: 'lq_dasher2_3',
      prompt: 'Which word in Page 2 starts with the /sp/ blend?',
      type: 'choice',
      options: ['spot', 'tree', 'love', 'green'],
      correctAnswer: 'spot',
      hint: 'Look at the final word of Page 2.',
      explanation: '"spot" starts with s-p (/sp/) and means their favorite place to play.',
    },
  ],
};

export const LESSON_ADULT_01: Lesson = {
  id: 'lesson-adult-01',
  title: 'Clear Argument: Building Resilient Cities',
  level: 'Upper-Intermediate / IELTS (CEFR B2-C1)',
  targetWords: ['resilient', 'mitigate', 'coherent', 'collaborate', 'inevitable'],
  theme: 'School & Learning',
  targetTrack: 'retrieval-writer',
  ageGroups: ['14-17', '18+'],
  coverImage: waterfallForestImg,
  description:
    'Explore academic precision, strong collocations, and formal linking language designed for high school essays, college writing, and IELTS Task 2.',
  duration: 12,
  pages: [
    {
      pageNumber: 1,
      sceneTitle: 'Page 1 · Urban Planning & Resilience',
      caption: 'Notice formal collocations such as "mitigate risks" and "coherent strategy".',
      imageUrl: waterfallForestImg,
      sceneGradient: 'from-emerald-100 via-teal-50 to-slate-100',
      duration: 6.2,
      syncedWords: [
        { id: 1, text: 'Modern', time: 0.2, end: 0.6 },
        { id: 2, text: 'cities', time: 0.7, end: 1.1 },
        { id: 3, text: 'must', time: 1.2, end: 1.5 },
        { id: 4, text: 'collaborate', time: 1.6, end: 2.3, ipa: '/kəˈlæb.ə.reɪt/', pos: 'verb', meaning: 'To work jointly with others toward a shared goal.', example: 'Engineers and residents collaborate on green transit.', commonMistake: 'colaborate (keep double l: co-ll-aborate)', theme: 'School & Learning' },
        { id: 5, text: 'to', time: 2.4, end: 2.5 },
        { id: 6, text: 'build', time: 2.6, end: 2.9 },
        { id: 7, text: 'resilient', time: 3.0, end: 3.7, ipa: '/rɪˈzɪl.i.ənt/', pos: 'adjective', meaning: 'Able to recover quickly from difficult conditions or unexpected shocks.', example: 'Resilient communities adapt smoothly to climate shifts.', commonMistake: 'resiliant (ends with -ent, not -ant)', theme: 'School & Learning' },
        { id: 8, text: 'neighborhoods', time: 3.8, end: 4.6 },
        { id: 9, text: 'and', time: 4.7, end: 4.9 },
        { id: 10, text: 'mitigate', time: 5.0, end: 5.6, ipa: '/ˈmɪt.ɪ.ɡeɪt/', pos: 'verb', meaning: 'To make something harmful, severe, or painful less intense.', example: 'Coastal parks help mitigate urban flooding.', theme: 'School & Learning' },
        { id: 11, text: 'risks.', time: 5.7, end: 6.1 },
      ],
    },
    {
      pageNumber: 2,
      sceneTitle: 'Page 2 · Coherent Long-Term Action',
      caption: 'Strong conclusions pair clear claims with inevitable real-world trade-offs.',
      imageUrl: parkPicnicImg,
      sceneGradient: 'from-sky-100 via-emerald-50 to-amber-50',
      duration: 5.5,
      syncedWords: [
        { id: 12, text: 'A', time: 0.2, end: 0.4 },
        { id: 13, text: 'coherent', time: 0.5, end: 1.2, ipa: '/kəʊˈhɪə.rənt/', pos: 'adjective', meaning: 'Logical, consistent, and clearly organized so ideas connect smoothly.', example: 'She presented a coherent policy proposal.', commonMistake: 'coherant (ends in -ent)', theme: 'School & Learning' },
        { id: 14, text: 'plan', time: 1.3, end: 1.7 },
        { id: 15, text: 'treats', time: 1.8, end: 2.2 },
        { id: 16, text: 'change', time: 2.3, end: 2.8 },
        { id: 17, text: 'as', time: 2.9, end: 3.1 },
        { id: 18, text: 'inevitable', time: 3.2, end: 4.0, ipa: '/ɪˈnev.ɪ.tə.bəl/', pos: 'adjective', meaning: 'Certain to happen and impossible to avoid.', example: 'Rapid urban growth is inevitable in coastal hubs.', commonMistake: 'inevitible (uses -able at the end)', theme: 'School & Learning' },
        { id: 19, text: 'yet', time: 4.1, end: 4.4 },
        { id: 20, text: 'manageable.', time: 4.5, end: 5.4 },
      ],
    },
  ],
  syncedWords: [
    { id: 1, text: 'Modern', time: 0.2, end: 0.6 },
    { id: 2, text: 'cities', time: 0.7, end: 1.1 },
    { id: 3, text: 'must', time: 1.2, end: 1.5 },
    { id: 4, text: 'collaborate', time: 1.6, end: 2.3, ipa: '/kəˈlæb.ə.reɪt/', pos: 'verb', meaning: 'To work jointly with others toward a shared goal.', example: 'Engineers and residents collaborate on green transit.', commonMistake: 'colaborate (double l)', theme: 'School & Learning' },
    { id: 5, text: 'to', time: 2.4, end: 2.5 },
    { id: 6, text: 'build', time: 2.6, end: 2.9 },
    { id: 7, text: 'resilient', time: 3.0, end: 3.7, ipa: '/rɪˈzɪl.i.ənt/', pos: 'adjective', meaning: 'Able to recover quickly from difficulties.', example: 'Resilient communities adapt smoothly.', commonMistake: 'resiliant (ends with -ent)', theme: 'School & Learning' },
    { id: 8, text: 'neighborhoods', time: 3.8, end: 4.6 },
    { id: 9, text: 'and', time: 4.7, end: 4.9 },
    { id: 10, text: 'mitigate', time: 5.0, end: 5.6, ipa: '/ˈmɪt.ɪ.ɡeɪt/', pos: 'verb', meaning: 'To make something harmful less severe.', example: 'Coastal parks help mitigate flooding.', theme: 'School & Learning' },
    { id: 11, text: 'risks.', time: 5.7, end: 6.1 },
  ],
  quiz: [
    {
      id: 'q_adult_1',
      question: 'Which verb pairs naturally with "urban flooding risks" to mean making them less severe?',
      options: ['mitigate', 'exaggerate', 'ignore', 'duplicate'],
      correct: 0,
      hint: 'Check Page 1: "mitigate risks" is a high-value academic collocation.',
    },
    {
      id: 'q_adult_2',
      question: 'Which spelling is accurate?',
      options: ['resiliant', 'resilient', 'resilent', 'resilliant'],
      correct: 1,
      hint: 'One L, ends with -ient.',
    },
  ],
  audioSpellingFlow: [
    {
      stepNumber: 1,
      type: 'single-word',
      title: 'Level 1: Precision Verb',
      instruction: 'Listen and type the academic verb meaning "reduce the severity of".',
      givenPrefix: 'Green parks help',
      targetAudioText: 'mitigate',
      expectedInput: 'mitigate',
      explanation: 'M-I-T-I-G-A-T-E — often paired with "risks", "impact", or "damage".',
    },
    {
      stepNumber: 2,
      type: 'two-words',
      title: 'Level 2: Academic Collocation',
      instruction: 'Listen and type the adjective + noun collocation.',
      givenPrefix: 'Leaders presented a',
      targetAudioText: 'coherent plan',
      expectedInput: 'coherent plan',
      explanation: 'coherent ends in -ent (c-o-h-e-r-e-n-t).',
    },
  ],
  comprehensionQuestions: [
    {
      id: 'lq_adult1_1',
      prompt: 'Why must modern cities collaborate according to Page 1?',
      type: 'choice',
      options: [
        'To build resilient neighborhoods and mitigate risks',
        'To replace all parks with shopping malls',
        'To avoid making any long-term urban plans',
        'To prevent citizens from using public transit',
      ],
      correctAnswer: 'To build resilient neighborhoods and mitigate risks',
      hint: 'Read Page 1 closely for the two core goals.',
      explanation: 'Collaboration helps cities stay resilient and reduce (mitigate) urban risks.',
    },
    {
      id: 'lq_adult1_2',
      prompt: 'How does a coherent urban plan view future change?',
      type: 'choice',
      options: [
        'As inevitable yet manageable',
        'As impossible to measure or prepare for',
        'As something that only affects rural villages',
        'As a temporary issue that solves itself',
      ],
      correctAnswer: 'As inevitable yet manageable',
      hint: 'Check the closing phrase on Page 2.',
      explanation: 'Page 2 notes that a coherent plan treats change as inevitable yet manageable.',
    },
    {
      id: 'lq_adult1_3',
      prompt: 'In academic writing, which verb collocates naturally with "risks"?',
      type: 'choice',
      options: ['mitigate', 'celebrate', 'whisper', 'decorate'],
      correctAnswer: 'mitigate',
      hint: 'Check Page 1: "...and _____ risks."',
      explanation: '"mitigate risks" is a precise formal collocation meaning to lessen harm or severity.',
    },
  ],
};

export const LESSON_STORYBERRIES_01: Lesson = {
  id: 'lesson-storyberries-01',
  title: 'Best Friends · Storyberries Illustrated Reader',
  level: 'Early & Elementary (Pre-A1–A1)',
  targetWords: ['friendly', 'together', 'happy', 'smile', 'share'],
  theme: 'Family & Friends',
  targetTrack: 'all',
  ageGroups: ['3-7', '7-11'],
  coverImage: pondFrogImg,
  sourceLabel: 'Storyberries Curated Classic',
  externalStoryUrl:
    'https://www.storyberries.com/bedtime-stories-for-kids-best-friends-storybooks-online/',
  description:
    'A heartwarming picture-book adaptation inspired by Storyberries about kindness, listening, and sharing afternoon adventures together.',
  duration: 13,
  pages: [
    {
      pageNumber: 1,
      sceneTitle: 'Page 1 · Meeting by the Sunny Oak',
      caption: 'Two friendly pals greet each other with warm smiles.',
      imageUrl: parkPicnicImg,
      sceneGradient: 'from-emerald-100 via-lime-50 to-amber-50',
      duration: 6.2,
      syncedWords: [
        { id: 1, text: 'Every', time: 0.2, end: 0.6 },
        { id: 2, text: 'sunny', time: 0.7, end: 1.2, ipa: '/ˈsʌn.i/', pos: 'adjective', meaning: 'Bright with warm sunshine from a clear sky.', example: 'We ate lunch on a sunny bench.', theme: 'Weather & Nature' },
        { id: 3, text: 'morning,', time: 1.3, end: 1.9, ipa: '/ˈmɔːr.nɪŋ/', pos: 'noun', meaning: 'The early part of the day before noon.', theme: 'Daily Routines' },
        { id: 4, text: 'two', time: 2.0, end: 2.3 },
        { id: 5, text: 'friendly', time: 2.4, end: 3.1, ipa: '/ˈfrend.li/', pos: 'adjective', meaning: 'Kind, welcoming, and pleasant to others.', example: 'A friendly neighbor waved hello.', commonMistake: 'freindly (remember i before e in friend)', theme: 'People & Relationships' },
        { id: 6, text: 'pals', time: 3.2, end: 3.7, ipa: '/pælz/', pos: 'noun', meaning: 'Close friends who enjoy spending time together.', theme: 'Family & Friends' },
        { id: 7, text: 'share', time: 3.8, end: 4.4, ipa: '/ʃer/', pos: 'verb', meaning: 'To enjoy, divide, or give part of something with someone else.', example: 'Good friends share snacks and stories.', theme: 'Action Verbs' },
        { id: 8, text: 'a', time: 4.5, end: 4.7 },
        { id: 9, text: 'warm', time: 4.8, end: 5.3 },
        { id: 10, text: 'smile.', time: 5.4, end: 6.0, ipa: '/smaɪl/', pos: 'noun', meaning: 'A happy expression made by turning up the corners of your mouth.', theme: 'Feelings & Emotions' },
      ],
    },
    {
      pageNumber: 2,
      sceneTitle: 'Page 2 · Exploring & Laughing Together',
      caption: 'Even small pond adventures feel special with a kind companion.',
      imageUrl: pondFrogImg,
      sceneGradient: 'from-sky-100 via-emerald-50 to-amber-50',
      duration: 6.6,
      syncedWords: [
        { id: 11, text: 'They', time: 0.2, end: 0.5 },
        { id: 12, text: 'explore', time: 0.6, end: 1.2, ipa: '/ɪkˈsplɔːr/', pos: 'verb', meaning: 'To travel through or look closely at a new place to learn about it.', example: 'We explore nature trails on weekends.', theme: 'Action Verbs' },
        { id: 13, text: 'the', time: 1.3, end: 1.5 },
        { id: 14, text: 'quiet', time: 1.6, end: 2.1 },
        { id: 15, text: 'pond', time: 2.2, end: 2.7, ipa: '/pɑːnd/', pos: 'noun', meaning: 'A small body of still water surrounded by grass and trees.', theme: 'Weather & Nature' },
        { id: 16, text: 'together', time: 2.8, end: 3.5, ipa: '/təˈɡeð.ɚ/', pos: 'adverb', meaning: 'With each other in close company.', example: 'We read picture books together.', theme: 'Family & Friends' },
        { id: 17, text: 'and', time: 3.6, end: 3.8 },
        { id: 18, text: 'feel', time: 3.9, end: 4.4 },
        { id: 19, text: 'calm', time: 4.5, end: 5.1, ipa: '/kɑːm/', pos: 'adjective', meaning: 'Peaceful, relaxed, and gentle without worry.', theme: 'Feelings & Emotions' },
        { id: 20, text: 'and', time: 5.2, end: 5.4 },
        { id: 21, text: 'happy.', time: 5.5, end: 6.3, ipa: '/ˈhæp.i/', pos: 'adjective', meaning: 'Feeling or showing gladness and joy.', theme: 'Feelings & Emotions' },
      ],
    },
  ],
  syncedWords: [
    { id: 1, text: 'Every', time: 0.2, end: 0.6 },
    { id: 2, text: 'sunny', time: 0.7, end: 1.2 },
    { id: 3, text: 'morning,', time: 1.3, end: 1.9 },
    { id: 4, text: 'two', time: 2.0, end: 2.3 },
    { id: 5, text: 'friendly', time: 2.4, end: 3.1, ipa: '/ˈfrend.li/', pos: 'adjective', meaning: 'Kind, welcoming, and pleasant to others.' },
    { id: 6, text: 'pals', time: 3.2, end: 3.7 },
    { id: 7, text: 'share', time: 3.8, end: 4.4, ipa: '/ʃer/', pos: 'verb', meaning: 'To enjoy or divide something kindly with someone else.' },
    { id: 8, text: 'a', time: 4.5, end: 4.7 },
    { id: 9, text: 'warm', time: 4.8, end: 5.3 },
    { id: 10, text: 'smile.', time: 5.4, end: 6.0, ipa: '/smaɪl/', pos: 'noun', meaning: 'A happy expression on your face.' },
    { id: 11, text: 'They', time: 6.4, end: 6.7 },
    { id: 12, text: 'explore', time: 6.8, end: 7.4 },
    { id: 13, text: 'the', time: 7.5, end: 7.7 },
    { id: 14, text: 'quiet', time: 7.8, end: 8.3 },
    { id: 15, text: 'pond', time: 8.4, end: 8.9 },
    { id: 16, text: 'together', time: 9.0, end: 9.7, ipa: '/təˈɡeð.ɚ/', pos: 'adverb', meaning: 'With each other as companions.' },
    { id: 17, text: 'and', time: 9.8, end: 10.0 },
    { id: 18, text: 'feel', time: 10.1, end: 10.6 },
    { id: 19, text: 'calm', time: 10.7, end: 11.3 },
    { id: 20, text: 'and', time: 11.4, end: 11.6 },
    { id: 21, text: 'happy.', time: 11.7, end: 12.5, ipa: '/ˈhæp.i/', pos: 'adjective', meaning: 'Full of gladness and cheer.' },
  ],
  quiz: [
    {
      id: 'q_sb_1',
      question: 'What do the two friendly pals share every sunny morning?',
      options: ['A loud alarm', 'A warm smile', 'A heavy umbrella', 'A rainy cloud'],
      correct: 1,
      hint: 'Check Page 1: "share a warm smile."',
    },
    {
      id: 'q_sb_2',
      question: 'How do they feel when exploring the pond together?',
      options: ['Calm and happy', 'Cold and lost', 'Sleepy and bored', 'Loud and rushed'],
      correct: 0,
      hint: 'Read the final two words on Page 2!',
    },
  ],
  audioSpellingFlow: [
    {
      stepNumber: 1,
      type: 'single-word',
      title: 'Level 1: Kindness Word',
      instruction: 'Listen and type the welcoming adjective.',
      givenPrefix: 'Two',
      targetAudioText: 'friendly',
      expectedInput: 'friendly',
      explanation: 'Start with friend (F-R-I-E-N-D) + -ly.',
    },
    {
      stepNumber: 2,
      type: 'two-words',
      title: 'Level 2: Storyberries Ending',
      instruction: 'Listen and type the final two feeling words.',
      givenPrefix: 'They explore the pond together and feel',
      targetAudioText: 'calm and happy',
      expectedInput: 'calm and happy',
      explanation: 'Remember silent L in calm and double p in happy!',
    },
  ],
  comprehensionQuestions: [
    {
      id: 'lq_sb1_1',
      prompt: 'What do the two friendly pals share every sunny morning?',
      type: 'choice',
      options: [
        'A warm smile',
        'A heavy raincoat',
        'A noisy alarm clock',
        'A tall wooden ladder',
      ],
      correctAnswer: 'A warm smile',
      hint: 'Check Page 1: "two friendly pals share..."',
      explanation: 'They greet each sunny morning by sharing a warm smile.',
    },
    {
      id: 'lq_sb1_2',
      prompt: 'What peaceful place do the pals explore together on Page 2?',
      type: 'choice',
      options: [
        'The quiet pond',
        'A crowded airport',
        'A dusty attic',
        'A busy highway',
      ],
      correctAnswer: 'The quiet pond',
      hint: 'Look at the opening line of Page 2.',
      explanation: 'They explore the quiet pond together in nature.',
    },
    {
      id: 'lq_sb1_3',
      prompt: 'How do the friends feel while exploring together?',
      type: 'choice',
      options: [
        'Calm and happy',
        'Nervous and rushed',
        'Cold and worried',
        'Sleepy and grumpy',
      ],
      correctAnswer: 'Calm and happy',
      hint: 'Check the last two adjectives on Page 2.',
      explanation: 'Spending time together makes them feel calm and happy.',
    },
  ],
};

export const LESSON_CATALOG: Record<string, Lesson> = {
  'lesson-101': LESSON_101,
  'lesson-102': LESSON_102,
  'lesson-103': LESSON_103,
  'lesson-104': LESSON_104,
  'lesson-storyberries-01': LESSON_STORYBERRIES_01,
  'lesson-dasher-01': LESSON_DASHER_01,
  'lesson-dasher-02': LESSON_DASHER_02,
  'lesson-dasher-unit5-sports': LESSON_DASHER_UNIT5_SPORTS,
  'lesson-adult-01': LESSON_ADULT_01,
};

export const INITIAL_LESSON: Lesson = LESSON_101;

// Rich initial Word Bank classified by 10 everyday thematic sessions + Grammar Power Words
export const INITIAL_WORD_BANK: WordBankEntry[] = EVERYDAY_WORD_BANK;

// Curated Phonics-Starter Word Bank for Dasher (visual/blends/digraphs/action starter words)
export const DASHER_PHONICS_WORD_BANK: WordBankEntry[] = [
  {
    id: 'wb_dash_frog',
    word: 'frog',
    ipa: '/frɒɡ/',
    ipaUS: '/frɑːɡ/',
    ipaUK: '/frɒɡ/',
    pos: 'noun',
    meaning: 'A small green animal that jumps and lives near ponds.',
    example: 'The green frog hopped onto a wide lily pad.',
    theme: 'Animals',
    ageGroups: ['3-7', '7-11'],
    status: 'Learning',
    encounters: 2,
    accuracy: '75%',
    errorNote: 'Start with the /fr/ blend (f-r) + -og.',
    usVsUkNote: 'US uses a more open /ɑː/, while UK rounds the vowel /ɒ/.',
    dateAdded: 'Today',
  },
  {
    id: 'wb_dash_ship',
    word: 'ship',
    ipa: '/ʃɪp/',
    ipaUS: '/ʃɪp/',
    ipaUK: '/ʃɪp/',
    pos: 'noun',
    meaning: 'A boat or large vessel that sails over water.',
    example: 'A blue ship sailed across the quiet pond.',
    theme: 'Places & Transportation',
    status: 'Learning',
    encounters: 2,
    accuracy: '70%',
    errorNote: 'Digraph S-H makes the quiet /sh/ sound (not just s).',
    usVsUkNote: 'Clear crisp /ʃ/ + short /ɪ/ in both US and UK.',
    dateAdded: 'Today',
  },
  {
    id: 'wb_dash_blue',
    word: 'blue',
    ipa: '/bluː/',
    ipaUS: '/bluː/',
    ipaUK: '/bluː/',
    pos: 'adjective',
    meaning: 'The bright color of a clear daytime sky or ocean.',
    example: 'Look at the blue sailboat gliding on the water.',
    theme: 'Weather & Nature',
    status: 'Learning',
    encounters: 3,
    accuracy: '80%',
    errorNote: 'Starts with /bl/ blend and ends in -ue.',
    dateAdded: 'Today',
  },
  {
    id: 'wb_dash_green',
    word: 'green',
    ipa: '/ɡriːn/',
    ipaUS: '/ɡriːn/',
    ipaUK: '/ɡriːn/',
    pos: 'adjective',
    meaning: 'The color of fresh grass, leaves, and frogs.',
    example: 'Soft green grass grows beside the park path.',
    theme: 'Weather & Nature',
    status: 'Learning',
    encounters: 2,
    accuracy: '70%',
    errorNote: 'Double EE vowel team makes the long /ee/ sound + /gr/ blend.',
    dateAdded: 'Today',
  },
  {
    id: 'wb_dash_tree',
    word: 'tree',
    ipa: '/triː/',
    ipaUS: '/triː/',
    ipaUK: '/triː/',
    pos: 'noun',
    meaning: 'A tall woody plant with a trunk, branches, and green leaves.',
    example: 'We sat in the cool shade under a tall oak tree.',
    theme: 'Weather & Nature',
    status: 'Practiced',
    encounters: 3,
    accuracy: '85%',
    errorNote: 'Starts with /tr/ blend and ends with double EE.',
    dateAdded: 'Today',
  },
  {
    id: 'wb_dash_swim',
    word: 'swim',
    ipa: '/swɪm/',
    ipaUS: '/swɪm/',
    ipaUK: '/swɪm/',
    pos: 'verb',
    meaning: 'To move smoothly through water using your arms, legs, or fins.',
    example: 'Little silver fish swim around the lily pads.',
    theme: 'Action Verbs',
    status: 'Learning',
    encounters: 2,
    accuracy: '75%',
    errorNote: 'Starts with S-W blend + short i.',
    dateAdded: 'Today',
  },
  {
    id: 'wb_dash_clap',
    word: 'clap',
    ipa: '/klæp/',
    ipaUS: '/klæp/',
    ipaUK: '/klæp/',
    pos: 'verb',
    meaning: 'To strike your open palms together to cheer or keep rhythm.',
    example: 'We clap our hands when the frog leaps high!',
    theme: 'Action Verbs',
    status: 'Practiced',
    encounters: 3,
    accuracy: '85%',
    errorNote: 'Starts with C-L blend (/cl/) + short a.',
    dateAdded: 'Today',
  },
  {
    id: 'wb_dash_play',
    word: 'play',
    ipa: '/pleɪ/',
    ipaUS: '/pleɪ/',
    ipaUK: '/pleɪ/',
    pos: 'verb',
    meaning: 'To enjoy games, toys, or outdoor fun with friends.',
    example: 'After reading, we go outside to play tag.',
    theme: 'Action Verbs',
    status: 'Learning',
    encounters: 3,
    accuracy: '80%',
    errorNote: 'Starts with /pl/ blend and ends with vowel team A-Y.',
    dateAdded: 'Today',
  },
  {
    id: 'wb_dash_chin',
    word: 'chin',
    ipa: '/tʃɪn/',
    ipaUS: '/tʃɪn/',
    ipaUK: '/tʃɪn/',
    pos: 'noun',
    meaning: 'The lower rounded front part of your face below your mouth.',
    example: 'Dasher rested his chin on his hands while thinking.',
    theme: 'Health & Body',
    status: 'New Words',
    encounters: 1,
    accuracy: '70%',
    errorNote: 'Starts with digraph C-H (/ch/ like chair).',
    dateAdded: 'Today',
  },
  {
    id: 'wb_dash_drum',
    word: 'drum',
    ipa: '/drʌm/',
    ipaUS: '/drʌm/',
    ipaUK: '/drʌm/',
    pos: 'noun',
    meaning: 'A round musical instrument you tap with sticks or hands to make a beat.',
    example: 'He tapped a happy rhythm on his red drum.',
    theme: 'Hobbies & Activities',
    status: 'New Words',
    encounters: 1,
    accuracy: '75%',
    errorNote: 'Starts with D-R blend (/dr/) + short u.',
    dateAdded: 'Today',
  },
  {
    id: 'wb_dash_crab',
    word: 'crab',
    ipa: '/kræb/',
    ipaUS: '/kræb/',
    ipaUK: '/kræb/',
    pos: 'noun',
    meaning: 'A sea creature with a hard shell and two front pincers that walks sideways.',
    example: 'A tiny orange crab walked across the warm beach sand.',
    theme: 'Animals',
    status: 'New Words',
    encounters: 1,
    accuracy: '70%',
    errorNote: 'Starts with C-R blend (/cr/) + -ab.',
    dateAdded: 'Today',
  },
  {
    id: 'wb_dash_spot',
    word: 'spot',
    ipa: '/spɒt/',
    ipaUS: '/spɑːt/',
    ipaUK: '/spɒt/',
    pos: 'noun',
    meaning: 'A small round mark or a special favorite place.',
    example: 'This sunny grass is our favorite picnic spot.',
    theme: 'Places',
    status: 'Learning',
    encounters: 2,
    accuracy: '75%',
    errorNote: 'Starts with S-P blend (/sp/) + short o.',
    dateAdded: 'Today',
  },
  {
    id: 'wb_dash_jump',
    word: 'jump',
    ipa: '/dʒʌmp/',
    ipaUS: '/dʒʌmp/',
    ipaUK: '/dʒʌmp/',
    pos: 'verb',
    meaning: 'To push up off the ground into the air with both feet.',
    example: 'Can you jump as high as a spotted frog?',
    theme: 'Action Verbs',
    status: 'Practiced',
    encounters: 3,
    accuracy: '88%',
    errorNote: 'Ends with -MP blend: j-u-m-p.',
    dateAdded: 'Today',
  },
  {
    id: 'wb_dash_ring',
    word: 'ring',
    ipa: '/rɪŋ/',
    ipaUS: '/rɪŋ/',
    ipaUK: '/rɪŋ/',
    pos: 'verb',
    meaning: 'To make a clear chiming bell sound.',
    example: 'Listen for the school bell to ring at nine.',
    theme: 'School & Learning',
    status: 'New Words',
    encounters: 1,
    accuracy: '75%',
    errorNote: 'Ends with nasal digraph N-G (/ng/).',
    dateAdded: 'Today',
  },
  {
    id: 'wb_dash_star',
    word: 'star',
    ipa: '/stɑːr/',
    ipaUS: '/stɑːr/',
    ipaUK: '/stɑː/',
    pos: 'noun',
    meaning: 'A bright twinkling point of light shining in the night sky.',
    example: 'Look at the bright silver star shining above the trees.',
    theme: 'Weather & Nature',
    status: 'New Words',
    encounters: 1,
    accuracy: '80%',
    errorNote: 'Starts with S-T blend and has r-controlled -AR.',
    dateAdded: 'Today',
  },
  {
    id: 'wb_dash_read',
    word: 'read',
    ipa: '/riːd/',
    ipaUS: '/riːd/',
    ipaUK: '/riːd/',
    pos: 'verb',
    meaning: 'To look at written words and understand the story they tell.',
    example: 'Dasher likes to read picture books about pond frogs.',
    theme: 'School & Learning',
    status: 'Learning',
    encounters: 2,
    accuracy: '80%',
    errorNote: 'Vowel team E-A makes the long /ee/ sound in read.',
    ageGroups: ['3-7', '7-11'],
    dateAdded: 'Today',
  },
];

// Academic, Teen & Adult (IELTS / TOEFL / College / Work) Word Bank with collocations & nuance notes
export const ADVANCED_ADULT_WORD_BANK: WordBankEntry[] = [
  {
    id: 'wb_adv_articulate',
    word: 'articulate',
    ipa: '/ɑːrˈtɪk.jə.lət/',
    ipaUS: '/ɑːrˈtɪk.jə.leɪt/',
    ipaUK: '/ɑːˈtɪk.jə.leɪt/',
    pos: 'verb / adjective',
    meaning: 'To express complex ideas clearly, fluently, and persuasively in speech or writing.',
    example: 'Strong candidates articulate their reasoning with concrete evidence.',
    theme: 'School & Learning',
    grammarCategory: 'Verbs',
    status: 'Learning',
    encounters: 2,
    accuracy: '78%',
    errorNote: 'Keep the -ulate ending (a-r-t-i-c-u-l-a-t-e).',
    usVsUkNote: 'Pronounced with rhotic /ɑːr/ in US English vs long /ɑː/ in UK English.',
    writingTip: 'Great upgrade for "say clearly" in IELTS Speaking Part 3 or interviews.',
    collocations: ['articulate a vision', 'clearly articulate', 'articulate speaker'],
    nuanceNote: 'As an adjective, ends in /-lət/; as a verb ("to explain clearly"), ends in /-leɪt/.',
    ageGroups: ['14-17', '18+'],
    dateAdded: 'Today',
  },
  {
    id: 'wb_adv_resilient',
    word: 'resilient',
    ipa: '/rɪˈzɪl.i.ənt/',
    ipaUS: '/rɪˈzɪl.i.ənt/',
    ipaUK: '/rɪˈzɪl.i.ənt/',
    pos: 'adjective',
    meaning: 'Able to withstand or recover quickly from setbacks, pressure, or rapid change.',
    example: 'Resilient supply chains keep essential goods moving during storms.',
    theme: 'Feelings & Emotions',
    grammarCategory: 'Adjectives',
    status: 'Learning',
    encounters: 2,
    accuracy: '74%',
    errorNote: 'Single L and ends with -ient (not "resiliant" or "resilliant").',
    writingTip: 'Pairs naturally with systems, economies, learners, and communities.',
    collocations: ['resilient economy', 'mentally resilient', 'build resilience'],
    nuanceNote: 'Implies bouncing back stronger rather than merely surviving.',
    ageGroups: ['14-17', '18+'],
    dateAdded: 'Today',
  },
  {
    id: 'wb_adv_coherent',
    word: 'coherent',
    ipa: '/koʊˈhɪr.ənt/',
    ipaUS: '/koʊˈhɪr.ənt/',
    ipaUK: '/kəʊˈhɪə.rənt/',
    pos: 'adjective',
    meaning: 'Unified, logical, and easy to follow because every idea connects smoothly.',
    example: 'A coherent essay links each topic sentence directly back to the thesis.',
    theme: 'School & Learning',
    grammarCategory: 'Adjectives',
    status: 'Learning',
    encounters: 2,
    accuracy: '72%',
    errorNote: 'Ends in -ent (c-o-h-e-r-e-n-t), matching noun "coherence".',
    writingTip: 'Coherence and Cohesion is one of the 4 official IELTS Writing scoring criteria.',
    collocations: ['coherent argument', 'coherent strategy', 'logically coherent'],
    nuanceNote: 'Distinct from "cohesive": coherent means the logic makes sense overall; cohesive means sentences stick together smoothly.',
    ageGroups: ['14-17', '18+'],
    dateAdded: 'Today',
  },
  {
    id: 'wb_adv_mitigate',
    word: 'mitigate',
    ipa: '/ˈmɪt.ɪ.ɡeɪt/',
    ipaUS: '/ˈmɪt.ə.ɡeɪt/',
    ipaUK: '/ˈmɪt.ɪ.ɡeɪt/',
    pos: 'verb',
    meaning: 'To make a problem, risk, or harmful impact less severe or painful.',
    example: 'Expanding urban tree cover helps mitigate extreme summer heat.',
    theme: 'Weather & Nature',
    grammarCategory: 'Verbs',
    status: 'New Words',
    encounters: 1,
    accuracy: '70%',
    errorNote: 'Watch the middle -i- (m-i-t-i-g-a-t-e, not "mitagate").',
    writingTip: 'High-precision verb for problem-solution essays.',
    collocations: ['mitigate risks', 'mitigate the impact', 'mitigate climate effects'],
    nuanceNote: 'More formal than "reduce" — specifically used with negative outcomes (risk, damage, harm).',
    ageGroups: ['14-17', '18+'],
    dateAdded: 'Today',
  },
  {
    id: 'wb_adv_meticulous',
    word: 'meticulous',
    ipa: '/məˈtɪk.jə.ləs/',
    ipaUS: '/məˈtɪk.jə.ləs/',
    ipaUK: '/məˈtɪk.jə.ləs/',
    pos: 'adjective',
    meaning: 'Showing great attention to detail; extremely careful and thorough.',
    example: 'Meticulous proofreading caught three subtle punctuation slips.',
    theme: 'School & Learning',
    grammarCategory: 'Adjectives',
    status: 'New Words',
    encounters: 1,
    accuracy: '70%',
    errorNote: 'Ends in -ulous (m-e-t-i-c-u-l-o-u-s).',
    writingTip: 'Use when praising careful research, design, or editing.',
    collocations: ['meticulous attention', 'meticulous research', 'meticulously planned'],
    nuanceNote: 'Usually positive (unlike "nitpicky" or "fussy").',
    ageGroups: ['14-17', '18+'],
    dateAdded: 'Today',
  },
  {
    id: 'wb_adv_collaborate',
    word: 'collaborate',
    ipa: '/kəˈlæb.ə.reɪt/',
    ipaUS: '/kəˈlæb.ə.reɪt/',
    ipaUK: '/kəˈlæb.ə.reɪt/',
    pos: 'verb',
    meaning: 'To work jointly with another person or team on a shared project.',
    example: 'Designers and engineers collaborate closely before launching a feature.',
    theme: 'People & Relationships',
    grammarCategory: 'Verbs',
    status: 'Practiced',
    encounters: 3,
    accuracy: '85%',
    errorNote: 'Double L in co-ll-ab-o-rate; single B.',
    writingTip: 'Pair with preposition "with" (people) or "on" (a project).',
    collocations: ['collaborate with', 'collaborate on a project', 'close collaboration'],
    nuanceNote: 'More purposeful and equal than merely "work together".',
    ageGroups: ['14-17', '18+'],
    dateAdded: 'Today',
  },
  {
    id: 'wb_adv_inevitable',
    word: 'inevitable',
    ipa: '/ɪnˈev.ɪ.tə.bəl/',
    ipaUS: '/ɪˈnev.ə.t̬ə.bəl/',
    ipaUK: '/ɪˈnev.ɪ.tə.bəl/',
    pos: 'adjective',
    meaning: 'Certain to happen; unavoidable regardless of planning.',
    example: 'Making occasional mistakes is an inevitable part of language mastery.',
    theme: 'Grammar Power Words',
    grammarCategory: 'Adjectives',
    status: 'Learning',
    encounters: 2,
    accuracy: '76%',
    errorNote: 'Ends in -able (not -ible): in-ev-it-able.',
    writingTip: 'Useful for balanced concession sentences in formal arguments.',
    collocations: ['inevitable consequence', 'almost inevitable', 'inevitably lead to'],
    nuanceNote: 'Neutral/objective, whereas "doomed" carries a negative emotional tone.',
    ageGroups: ['14-17', '18+'],
    dateAdded: 'Today',
  },
  {
    id: 'wb_adv_ambiguous',
    word: 'ambiguous',
    ipa: '/æmˈbɪɡ.ju.əs/',
    ipaUS: '/æmˈbɪɡ.ju.əs/',
    ipaUK: '/æmˈbɪɡ.ju.əs/',
    pos: 'adjective',
    meaning: 'Open to more than one interpretation; unclear or imprecise in meaning.',
    example: 'Ambiguous instructions often cause delays across remote teams.',
    theme: 'Daily Expressions',
    grammarCategory: 'Adjectives',
    status: 'New Words',
    encounters: 1,
    accuracy: '68%',
    errorNote: 'Ends in -uous (a-m-b-i-g-u-o-u-s).',
    writingTip: 'Strong contrast word when arguing for clearer guidelines.',
    collocations: ['ambiguous wording', 'remain ambiguous', 'moral ambiguity'],
    nuanceNote: 'Means "two possible meanings" (from Latin ambi-), not simply "vague" (lacking detail).',
    ageGroups: ['14-17', '18+'],
    dateAdded: 'Today',
  },
];

// Curated Daily Missions with diverse educational themes
export const DAILY_MISSIONS: DailyMissionTheme[] = [
  {
    id: 'mission_places',
    title: "Places Explorer: Nayyira's Park Recount",
    themeName: 'Places',
    icon: '🏞️',
    color: 'from-blue-600 to-indigo-700',
    missionStory:
      'Explore outdoor locations, learn how to spell words like beautiful and park, and write about an unforgettable place you visited.',
    listeningLessonId: 'lesson-101',
    targetVocab: ['beautiful', 'park', 'weekends', 'usually'],
    grammarFocus: 'Past tense of irregular verbs (went, saw, played)'
  },
  {
    id: 'mission_animals',
    title: 'Wildlife Safari: Dolphins & Savanna Creatures',
    themeName: 'Animals',
    icon: '🐬',
    color: 'from-teal-600 to-emerald-700',
    missionStory:
      'Listen to marine biologists discover playful dolphins, solve spelling puzzles with tricky sounds like "ph", and draft animal descriptions.',
    listeningLessonId: 'lesson-102',
    targetVocab: ['dolphin', 'cheetah', 'squirrel', 'butterfly'],
    grammarFocus: 'Action verbs and third-person singular descriptors'
  },
  {
    id: 'mission_nature',
    title: 'Forces of Nature: Waterfalls & Storms',
    themeName: 'Nature',
    icon: '⚡',
    color: 'from-amber-500 to-orange-600',
    missionStory:
      'Discover dynamic weather patterns and natural wonders, master compound words, and write vivid descriptive sentences.',
    listeningLessonId: 'lesson-103',
    targetVocab: ['waterfall', 'thunderstorm', 'beautiful', 'lightning'],
    grammarFocus: 'Sensory adjectives and sound words (onomatopoeia)'
  },
  {
    id: 'mission_emotions',
    title: 'Character Feelings: Courage & Laughter',
    themeName: 'Emotions & Actions',
    icon: '😄',
    color: 'from-purple-600 to-pink-600',
    missionStory:
      'Investigate human emotions and heroic actions, practice spelling words with secret letter digraphs like "-gh-", and revise dialogue.',
    listeningLessonId: 'lesson-104',
    targetVocab: ['laughed', 'courageous', 'together', 'cheerful'],
    grammarFocus: 'Adverbs of frequency (usually, always, sometimes)'
  }
];

export const INITIAL_SPELLING_TASKS: SpellingTask[] = EVERYDAY_SPELLING_TASKS.map((t) =>
  upgradeLegacySpellingTask(t, 'retrieval-writer')
);

// Curated Podcasts & Dictation Sources (Studio audio + verified YouTube/Web listening resources)
export const INITIAL_PODCASTS: PodcastEpisode[] = [
  {
    id: 'pod_park_stories',
    title: 'Weekend Park Diaries: Past Verbs & Vivid Details',
    host: 'Ms. Maya & Studio Storyteller',
    durationSec: 28,
    durationLabel: '0:28',
    theme: 'Places',
    targetTrack: 'retrieval-writer',
    ageGroups: ['7-11', '11-13'],
    sourceName: 'WordWise Studio + Daily Dictation',
    sourceUrl: 'https://dailydictation.com/',
    mediaType: 'web-dictation',
    coverImage: parkPicnicImg,
    description:
      'Listen closely to how Nayyira retells her sunny Saturday using irregular past verbs and complete the dictation check.',
    transcript:
      'Welcome back to Story Radio! Last Saturday, my family went to a beautiful neighborhood park. We usually bring fresh sandwiches and bright soccer balls. My little brother laughed loudly when our puppy jumped over the picnic blanket. Remember, strong writers say went instead of goed, and spell beautiful with just one L at the end!',
    targetWords: ['usually', 'beautiful', 'went', 'laughed', 'together'],
    spotterPrompt: 'Tap each target word below as soon as you hear it in the broadcast!',
    dictationPrompt: 'Listen closely and type the key sentence from the broadcast:',
    dictationTargetText: 'Last Saturday, my family went to a beautiful neighborhood park.',
  },
  {
    id: 'pod_frog_pond',
    title: 'Splash at the Pond: /fr/, /sh/ & /bl/ Sounds',
    host: 'Coach Leo Phonics Club',
    durationSec: 24,
    durationLabel: '0:24',
    theme: 'Animals',
    targetTrack: 'phonics-starter',
    ageGroups: ['3-7', '7-11'],
    sourceName: 'WordWise Phonics Studio',
    mediaType: 'studio',
    coverImage: pondFrogImg,
    description:
      'Tune in to a short pond adventure packed with crisp consonant blends, digraph words, and a starter dictation check.',
    transcript:
      'Good morning, Phonics Explorers! Today we are listening by a sunny green pond. A friendly frog sits on a wide pad and watches a blue ship sail past the reeds. Soon two tiny silver fish swim underneath, and the whole class starts to clap! Can you spot frog, green, blue, ship, swim, and clap?',
    targetWords: ['frog', 'green', 'blue', 'ship', 'swim', 'clap'],
    spotterPrompt: 'Listen for the blend & digraph words and tap them to collect +10 XP!',
    dictationPrompt: 'Listen and type the short pond sentence carefully:',
    dictationTargetText: 'A friendly frog watches a blue ship sail past.',
  },
  {
    id: 'pod_bbc_easy_dolphins',
    title: 'Octopuses or Dolphins? Conversational Listening',
    host: 'BBC Learning English (Real Easy English)',
    durationSec: 26,
    durationLabel: '6:00',
    theme: 'Animals',
    targetTrack: 'all',
    ageGroups: ['7-11', '11-13', '14-17'],
    sourceName: 'BBC Learning English (YouTube)',
    sourceUrl: 'https://www.youtube.com/watch?v=LMtpF7ZQqGA',
    mediaType: 'youtube',
    coverImage: oceanDolphinImg,
    description:
      'Follow a friendly natural conversation comparing dolphins and octopuses, then practice spotting key words and typing the dictation clip.',
    transcript:
      'Hello, listeners! Today we ask an ocean question: do you prefer playful dolphins or clever octopuses? Dolphins leap high above sparkling waves and travel in friendly pods. Even though people hear an f sound in dolphin, remember to spell it with p-h!',
    targetWords: ['dolphin', 'sparkling', 'friendly', 'ocean', 'travel'],
    spotterPrompt: 'Catch each marine word while listening to the human voices!',
    dictationPrompt: 'Listen and transcribe this ocean sentence accurately:',
    dictationTargetText: 'Dolphins leap high above sparkling waves in friendly pods.',
  },
  {
    id: 'pod_silent_letters',
    title: 'Detective Desk: Secret Letters (PH & GH)',
    host: 'Ms. Maya & WordWise Radio',
    durationSec: 26,
    durationLabel: '0:26',
    theme: 'Animals',
    targetTrack: 'retrieval-writer',
    ageGroups: ['7-11', '11-13', '14-17'],
    sourceName: 'Daily Dictation Practice',
    sourceUrl: 'https://dailydictation.com/',
    mediaType: 'web-dictation',
    coverImage: waterfallForestImg,
    description:
      'Solve two classic English spelling mysteries (dolphin with ph, laughed with gh) with audio + interactive dictation.',
    transcript:
      'Hello, Word Detectives! Some English words hide clever consonant teams. Listen to the ocean word dolphin. Even though you hear the f sound in the middle, we spell it with P-H! And when someone tells a funny joke, everyone laughed with G-H instead of F.',
    targetWords: ['dolphin', 'laughed', 'friend', 'waterfall'],
    spotterPrompt: 'Catch each mystery-spelling word as you hear Ms. Maya say it!',
    dictationPrompt: 'Type the exact detective sentence you hear:',
    dictationTargetText: 'Everyone laughed loudly beside the sparkling forest waterfall.',
  },
  {
    id: 'pod_bbc_6min_deepsea',
    title: 'Discoveries of the Deep Sea · 6 Minute English',
    host: 'BBC Learning English',
    durationSec: 28,
    durationLabel: '6:00',
    theme: 'School & Learning',
    targetTrack: 'retrieval-writer',
    ageGroups: ['14-17', '18+'],
    sourceName: 'BBC 6 Minute English (YouTube & Web)',
    sourceUrl: 'https://www.youtube.com/watch?v=bLkvQrqkVCI',
    mediaType: 'youtube',
    coverImage: oceanDolphinImg,
    description:
      'Explore BBC 6 Minute English marine-science vocabulary (vast, abundant, ecosystem) with in-app dictation precision.',
    transcript:
      'Welcome to this BBC-inspired science briefing. Beneath the vast ocean surface lies an abundant ecosystem rarely seen by sunlight. Marine researchers collaborate carefully to mitigate environmental risks and document coherent findings across every deep expedition.',
    targetWords: ['collaborate', 'mitigate', 'coherent', 'abundant', 'vast'],
    spotterPrompt: 'Spot each academic or science vocabulary word in the briefing!',
    dictationPrompt: 'Listen carefully and transcribe this IELTS-level sentence:',
    dictationTargetText: 'Marine researchers collaborate carefully to mitigate environmental risks.',
  },
  {
    id: 'pod_bbc_web_briefing',
    title: 'Health & Skin Vocabulary · 6 Minute English Archive',
    host: 'BBC Learning English',
    durationSec: 26,
    durationLabel: '6:00',
    theme: 'Health & Body',
    targetTrack: 'retrieval-writer',
    ageGroups: ['14-17', '18+'],
    sourceName: 'BBC Learning English Hub',
    sourceUrl: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english',
    mediaType: 'web-dictation',
    coverImage: waterfallForestImg,
    description:
      'Practice upper-intermediate British & American listening precision paired with live website study and in-app dictation.',
    transcript:
      'In modern workplace and academic English, precision matters. When a complex problem feels inevitable, resilient teams take meticulous notes, avoid ambiguous wording, and verify every detail before publishing their report.',
    targetWords: ['inevitable', 'resilient', 'meticulous', 'ambiguous', 'verify'],
    spotterPrompt: 'Tap each Band 7.5+ vocabulary word as soon as you hear it!',
    dictationPrompt: 'Listen and type the full academic sentence word for word:',
    dictationTargetText: 'Resilient teams take meticulous notes and avoid ambiguous wording.',
  },
];

export {
  CURATED_CEFR_YOUTUBE_CHANNELS,
  INITIAL_VIDEOS,
} from './data/youtubeStoryCatalog';

// Curated Storyberries & Web Reading Bookshelf (Every item includes in-app readable Storyberries chapters + verified 200-OK external links)
export const INITIAL_EXTERNAL_BOOKS: ExternalBookItem[] = [
  {
    id: 'ext_sb_best_friends',
    title: 'Best Friends (Storyberries Picture Book)',
    sourceName: 'Storyberries',
    isStoryberries: true,
    author: 'Storyberries Editorial',
    readingTime: '5 min read',
    url: 'https://www.storyberries.com/bedtime-stories-for-kids-best-friends-storybooks-online/',
    coverImage: pondFrogImg,
    targetTrack: 'phonics-starter',
    ageGroups: ['3-7', '7-11'],
    targetWords: ['friendly', 'share', 'smile', 'together', 'happy'],
    companionStoryPages: [
      {
        chapterTitle: 'Chapter 1 · Kind Mornings',
        text: 'Every sunny morning, two friendly pals meet under the tall green tree. Even before playing, they always share a warm smile and listen closely to each other.',
      },
      {
        chapterTitle: 'Chapter 2 · Pond Adventures',
        text: 'Walking beside the quiet pond together makes ordinary afternoons feel magical, calm, and happy.',
      },
    ],
    postReadingPrompt: 'Write one friendly thing you like to share with a friend using "share" or "together".',
    description: 'Illustrated Storyberries book celebrating gentle friendship, listening, and everyday kindness vocabulary.',
  },
  {
    id: 'ext_sb_puppy_paris',
    title: 'A Puppy Lost in Paris (Storyberries)',
    sourceName: 'Storyberries',
    isStoryberries: true,
    author: 'Jade Maitre · Storyberries',
    readingTime: '5 min read',
    url: 'https://www.storyberries.com/bedtime-stories-a-puppy-lost-in-paris-by-jade-maitre-short-stories-for-kids/',
    coverImage: parkPicnicImg,
    targetTrack: 'retrieval-writer',
    ageGroups: ['7-11', '11-13'],
    targetWords: ['curious', 'beautiful', 'wandered', 'neighbor', 'laughed'],
    companionStoryPages: [
      {
        chapterTitle: 'Chapter 1 · A Curious Nose',
        text: 'One crisp afternoon, a curious little puppy wandered past a cozy bakery along a beautiful cobblestone street. Delicious smells drifted through the open window.',
      },
      {
        chapterTitle: 'Chapter 2 · Kind Neighbors Help',
        text: 'A kind neighbor recognized the puppy collar and guided him safely home, where everyone laughed with relief and joy!',
      },
    ],
    postReadingPrompt: 'Summarize how the neighbor helped the puppy in 2 sentences using "beautiful" or "laughed".',
    description: 'Charming Storyberries short tale following a brave little pup exploring cobblestone streets and kind neighborhoods.',
  },
  {
    id: 'ext_sb_giants_list',
    title: "The Giant's Shopping List (Storyberries)",
    sourceName: 'Storyberries',
    isStoryberries: true,
    author: 'Storyberries 5-Min Stories',
    readingTime: '5 min read',
    url: 'https://www.storyberries.com/bedtime-stories-the-giants-shopping-list-free-kids-books/',
    coverImage: waterfallForestImg,
    targetTrack: 'all',
    ageGroups: ['3-7', '7-11', '11-13'],
    targetWords: ['giant', 'tomato', 'carry', 'basket', 'helpful'],
    companionStoryPages: [
      {
        chapterTitle: 'Chapter 1 · An Enormous Errand',
        text: 'A gentle giant carefully tucked a tiny paper list into his pocket before walking to the market. He needed bright red tomatoes, warm loaves of bread, and sweet apples.',
      },
      {
        chapterTitle: 'Chapter 2 · Big Hands, Kind Heart',
        text: 'When a villager dropped a heavy basket, the helpful giant lifted it gently and walked home whistling cheerfully.',
      },
    ],
    postReadingPrompt: 'List three healthy foods from your kitchen and write one sentence with "helpful" or "tomato".',
    description: 'Playful Storyberries illustrated comedy teaching everyday food nouns, polite actions, and -ful adjectives.',
  },
  {
    id: 'ext_book_unite_frog',
    title: 'Pond Friends & Hopping Frogs (Read-Aloud)',
    sourceName: 'Unite for Literacy',
    url: 'https://www.uniteforliteracy.com/',
    coverImage: pondFrogImg,
    targetTrack: 'phonics-starter',
    ageGroups: ['3-7', '7-11'],
    targetWords: ['frog', 'green', 'swim', 'pond', 'jump'],
    companionStoryPages: [
      {
        chapterTitle: 'Scene 1 · At the Lily Pad',
        text: 'A bright green frog rests quietly on a wide lily pad. Splash! With one strong jump, he dives into the cool blue pond.',
      },
    ],
    postReadingPrompt: 'Which action word from the pond book can you use in a sentence? (e.g., jump, swim)',
    description: 'Picture-supported early-reader library with clear narration and simple high-frequency words.',
  },
  {
    id: 'ext_sb_collection_all',
    title: 'Storyberries 5-Minute Illustrated Library & BBC Reading',
    sourceName: 'Storyberries & BBC',
    isStoryberries: true,
    author: 'Curated Multi-Age Shelf',
    readingTime: '5–10 min',
    url: 'https://www.storyberries.com/category/5-min-stories/',
    coverImage: oceanDolphinImg,
    targetTrack: 'retrieval-writer',
    ageGroups: ['14-17', '18+'],
    targetWords: ['coherent', 'narrative', 'meticulous', 'resilient', 'inevitable'],
    companionStoryPages: [
      {
        chapterTitle: 'Reading Craft · Analyzing Short Stories',
        text: 'Even short five-minute stories demonstrate coherent pacing, vivid verbs, and resilient characters facing inevitable choices.',
      },
    ],
    postReadingPrompt: 'Draft a 3-sentence summary or opinion claim using one precision word ("coherent" or "resilient").',
    description: 'Browse hundreds of illustrated short stories on Storyberries for quick daily reading fluency and style study.',
  },
];

const NAYYIRA_GOAL =
  'Nayyira speaks fluently and has strong oral comprehension, but struggles with word retrieval and spelling when writing';
const DASHER_GOAL =
  'Dasher 5 (Ages 3–7): Sports vocabulary (football, basketball, swimming, cycling), action verbs, consonant blends (fr, bl, sw), digraphs (sh, ch), and Can you...? dialogue';
const MIA_GOAL =
  '5-year-old beginner learning basic phonics and everyday picture vocabulary';
const ALEX_GOAL =
  'Adult preparing for IELTS writing and vocabulary precision';
const LEO_GOAL =
  '9-year-old strengthening reading fluency, third-person verb agreement, and accurate punctuation';
const ZARA_GOAL =
  '12-year-old expanding descriptive vocabulary, connectors, and multi-paragraph fluency';

// Pre-configured Multi-Age, Multi-Goal Learner Roster (3-6, 7-10, 11-13, 18+ Adult)
export const INITIAL_STUDENTS_ROSTER: StudentProfile[] = [
  {
    id: 'std_nayyira',
    name: 'Nayyira Al-Mansoor',
    age: 11,
    ageGroup: '11-13',
    grade: 'Grade 6 (Middle School)',
    avatar: '👧🏽',
    track: 'retrieval-writer',
    customGoalNote: NAYYIRA_GOAL,
    learningStyle: 'balanced',
    focusProfile: analyzeGoalDeterministic('11-13', NAYYIRA_GOAL, 'balanced'),
    xp: 940,
    streakDays: 4,
    level: 'Level 4 Explorer',
    learningLevel: 'Middle School (CEFR A2–B1)',
    bestSkill: 'Expressive oral storytelling & listening comprehension',
    improvementArea: 'Word retrieval & full-word spelling during writing',
    goal: 'Bridge strong spoken fluency into accurate word retrieval and silent-letter spelling in 5-sentence stories',
    strengths: [
      'Speaks fluently with strong oral comprehension and vivid ideas',
      'Enthusiastic engagement with narrative and personal recount prompts',
      'Quick phonetic decoding during audio-assisted reading',
    ],
    challenges: [
      "Overregularization of irregular past-tense verbs (e.g. writes 'goed' instead of 'went')",
      "Phonetic spelling pitfalls on silent-letter digraphs (e.g. writes 'laft' for 'laughed')",
      "Subject-verb agreement with plural copulas (e.g. writes 'we was' instead of 'we were')",
    ],
    stats: {
      listeningComp: 88,
      readingFluency: 76,
      spellingAccuracy: 64,
      grammarMastery: 68,
      writingFluency: 72,
      independenceRate: 65,
    },
    frequentSpellingErrors: [
      { word: 'laughed', studentWrote: 'laft', rule: '-gh- makes the /f/ sound in laughter words', occurrences: 4 },
      { word: 'beautiful', studentWrote: 'beutiful', rule: 'Remember: B-E-A-U-tiful (three vowels together)', occurrences: 3 },
      { word: 'went', studentWrote: 'goed', rule: 'Irregular verb: go becomes went in the past', occurrences: 5 },
      { word: 'friend', studentWrote: 'freind', rule: 'Rule: i before e except after c', occurrences: 2 },
    ],
  },
  {
    id: 'std_dasher',
    name: 'Dasher Rivera',
    age: 6,
    ageGroup: '3-7',
    grade: 'Dasher 5 (Ages 3–7)',
    avatar: '🦁',
    track: 'phonics-starter',
    customGoalNote: DASHER_GOAL,
    learningStyle: 'interactive',
    focusProfile: analyzeGoalDeterministic('3-7', DASHER_GOAL, 'interactive'),
    xp: 520,
    streakDays: 3,
    level: 'Dasher 5 · Unit 5: Sports',
    learningLevel: 'Dasher Series (Ages 3–7 · Pre-A1 / A1)',
    bestSkill: 'Sounding out short words & matching picture clues',
    improvementArea: 'Consonant blends (fr, bl, sw), digraphs (sh, ch), and ee/ea vowel teams',
    goal: 'Build 20 blend and digraph words confidently using audio, pictures, and letter tiles',
    strengths: [
      'Enjoys picture storybooks and interactive tile assembly games',
      'Eagerly echoes audio sounds and animal/action words',
    ],
    challenges: [
      "Drops the second letter in beginning blends (e.g. writes 'fog' instead of 'frog')",
      "Confuses single 's' with /sh/ digraph (e.g. writes 'sip' instead of 'ship')",
      "Writes single vowel for double-vowel teams (e.g. 'gren' instead of 'green')",
    ],
    stats: {
      listeningComp: 82,
      readingFluency: 66,
      spellingAccuracy: 62,
      grammarMastery: 60,
      writingFluency: 58,
      independenceRate: 64,
    },
    frequentSpellingErrors: [
      { word: 'ship', studentWrote: 'sip', rule: 'Use digraph sh- for the quiet /sh/ sound', occurrences: 3 },
      { word: 'frog', studentWrote: 'fog', rule: 'Keep both letters in beginning blend fr-', occurrences: 3 },
      { word: 'green', studentWrote: 'gren', rule: 'Double ee makes the long /e/ sound', occurrences: 2 },
      { word: 'blue', studentWrote: 'blu', rule: 'End color word blue with silent e after u', occurrences: 2 },
    ],
  },
  {
    id: 'std_mia',
    name: 'Mia Lin',
    age: 5,
    ageGroup: '3-7',
    grade: 'Pre-K / Kindergarten',
    avatar: '🐰',
    track: 'phonics-starter',
    customGoalNote: MIA_GOAL,
    learningStyle: 'visual',
    focusProfile: analyzeGoalDeterministic('3-7', MIA_GOAL, 'visual'),
    xp: 310,
    streakDays: 2,
    level: 'Level 1 Early Explorer',
    learningLevel: 'Early Learner (Pre-Reader)',
    bestSkill: 'Recognizing animals, colors & listening to read-aloud pictures',
    improvementArea: 'Beginning letter sounds and matching 3–4 letter picture words',
    goal: 'Recognize 15 picture vocabulary words and sound out first blends with audio cues',
    strengths: [
      'Delighted by illustrated storybooks and animal sound clues',
      'Strong visual memory for picture-to-word cards',
    ],
    challenges: [
      'Still learning to connect spoken first sounds to written letters',
    ],
    stats: {
      listeningComp: 80,
      readingFluency: 52,
      spellingAccuracy: 54,
      grammarMastery: 50,
      writingFluency: 48,
      independenceRate: 58,
    },
    frequentSpellingErrors: [
      { word: 'frog', studentWrote: 'fog', rule: 'Hear both /f/ and /r/ at the start of frog', occurrences: 2 },
      { word: 'clap', studentWrote: 'cap', rule: 'Keep c and l together for /cl/ in clap', occurrences: 1 },
    ],
  },
  {
    id: 'std_alex',
    name: 'Alex Morgan',
    age: 24,
    ageGroup: '18+',
    grade: 'Adult Learner (IELTS / Fluency)',
    avatar: '🎓',
    track: 'retrieval-writer',
    customGoalNote: ALEX_GOAL,
    learningStyle: 'balanced',
    focusProfile: analyzeGoalDeterministic('18+', ALEX_GOAL, 'balanced'),
    xp: 1280,
    streakDays: 7,
    level: 'Level 6 Academic & IELTS',
    learningLevel: 'Upper-Intermediate / Advanced (CEFR B2–C1)',
    bestSkill: 'Conversational fluency & global comprehension',
    improvementArea: 'Academic collocations, register nuance & formal spelling precision',
    goal: 'Replace vague words with Band 7.5+ academic collocations and eliminate -ent/-able suffix slips in essays',
    strengths: [
      'Reads news and briefings fluently with strong gist comprehension',
      'Consistent daily study streak across vocabulary and writing modules',
    ],
    challenges: [
      'Mixes -ent and -ant / -able endings in formal words (e.g., "resiliant" instead of "resilient")',
      'Defaults to informal phrases ("make smaller") instead of collocations ("mitigate risks")',
    ],
    stats: {
      listeningComp: 91,
      readingFluency: 88,
      spellingAccuracy: 79,
      grammarMastery: 82,
      writingFluency: 77,
      independenceRate: 84,
    },
    frequentSpellingErrors: [
      { word: 'resilient', studentWrote: 'resiliant', rule: 'Ends in -ient (single l), not -iant', occurrences: 2 },
      { word: 'collaborate', studentWrote: 'colaborate', rule: 'Keep double l in co-ll-aborate', occurrences: 2 },
    ],
  },
  {
    id: 'std_leo',
    name: 'Leo Martinez',
    age: 9,
    ageGroup: '7-11',
    grade: 'Grade 4 (Room 4-B)',
    avatar: '👦🏼',
    track: 'retrieval-writer',
    customGoalNote: LEO_GOAL,
    learningStyle: 'balanced',
    focusProfile: analyzeGoalDeterministic('7-11', LEO_GOAL, 'balanced'),
    xp: 820,
    streakDays: 3,
    level: 'Level 3 Reader',
    learningLevel: 'Elementary (CEFR A2 Standard)',
    bestSkill: 'Reading comprehension & animal vocabulary',
    improvementArea: 'Third-person singular -s agreement and punctuation',
    goal: 'Accurately apply -s/-es on present verbs and punctuate all sentences with periods',
    strengths: [
      'Very strong reading comprehension on non-fiction topics',
      'Great curiosity for science and nature vocabulary',
    ],
    challenges: [
      "Omits third-person singular '-s' (e.g., writes 'He run fast')",
      'Runs sentences together without capital letters and periods',
    ],
    stats: {
      listeningComp: 84,
      readingFluency: 80,
      spellingAccuracy: 76,
      grammarMastery: 65,
      writingFluency: 70,
      independenceRate: 72,
    },
    frequentSpellingErrors: [
      { word: 'runs', studentWrote: 'run', rule: 'Third person singular takes -s in present', occurrences: 3 },
      { word: 'island', studentWrote: 'iland', rule: 'Silent s in island', occurrences: 2 },
    ],
  },
  {
    id: 'std_zara',
    name: 'Zara Chen',
    age: 12,
    ageGroup: '11-13',
    grade: 'Grade 7 (Room 7-A)',
    avatar: '👧🏻',
    track: 'retrieval-writer',
    customGoalNote: ZARA_GOAL,
    learningStyle: 'visual',
    focusProfile: analyzeGoalDeterministic('11-13', ZARA_GOAL, 'visual'),
    xp: 1150,
    streakDays: 6,
    level: 'Level 5 Champion',
    learningLevel: 'Pre-Intermediate (CEFR B1)',
    bestSkill: 'Spelling accuracy and compound words',
    improvementArea: 'Paragraph cohesion and descriptive expansion',
    goal: 'Use transition words (furthermore, however, finally) to expand paragraphs',
    strengths: [
      'Exceptional spelling accuracy across challenging prefixes and suffixes',
      'High reading speed and expressive diction',
    ],
    challenges: [
      'Writes brief, concise answers that need descriptive expansion',
    ],
    stats: {
      listeningComp: 94,
      readingFluency: 90,
      spellingAccuracy: 88,
      grammarMastery: 86,
      writingFluency: 80,
      independenceRate: 85,
    },
    frequentSpellingErrors: [
      { word: 'courageous', studentWrote: 'couragous', rule: 'Keep e before -ous for soft g', occurrences: 2 },
    ],
  },
];

export const INITIAL_SUBMISSION: WritingSubmission = {
  id: 'sub_101',
  studentId: 'std_nayyira',
  studentName: 'Nayyira Al-Mansoor',
  title: "Nayyira's Weekend Adventure at the Park",
  submittedAt: 'Today, 10:14 AM',
  text: 'last Sunday I goed to the park with my family. it was a beautifull sunny day. we played soccer and we was very happy! my brother laft when my dog jumped high.',
  wordCount: 33,
  status: 'Pending',
  teacherGrade: 'Satisfactory +',
  teacherNote:
    "Nayyira, I love how lively and joyful your story is! You did a fantastic job with your soccer details. Let's practice our irregular past verbs ('went') and capitalize the first word of every sentence.",
  detectedIssues: [
    {
      id: 'sub_err_cap1',
      type: 'capitalization',
      token: 'last',
      startIndex: 0,
      endIndex: 4,
      category: 'Sentence Capitalization',
      title: 'First Word Capitalization',
      studentHint: "Look at the very first word: 'last'. Every English sentence must begin with an uppercase letter!",
      teacherAnalysis: 'Orthographic mechanics: omission of initial sentence capitalization.',
      suggestedCorrection: 'Last',
      rule: 'Always capitalize the first letter of a sentence.'
    },
    {
      id: 'sub_err_1',
      type: 'verb',
      token: 'goed',
      startIndex: 14,
      endIndex: 18,
      category: 'Morphology (Past Tense Overregularization)',
      title: 'Irregular Past Action Verb',
      studentHint:
        "Let's investigate this verb! You wrote 'goed'. The action happened last Sunday. What does the irregular verb 'go' turn into?",
      teacherAnalysis:
        "Morphological overregularization: child applies regular '-ed' suffix to irregular verb 'go'. CEFR A1 difficulty.",
      suggestedCorrection: 'went',
      rule: 'Irregular verbs change form in the past (go -> went).'
    },
    {
      id: 'sub_err_cap2',
      type: 'capitalization',
      token: 'it',
      startIndex: 53,
      endIndex: 55,
      category: 'Sentence Capitalization',
      title: 'Capitalize After a Period',
      studentHint: "After a period (.), your new thought begins with a capital letter! Change 'it' to 'It'.",
      teacherAnalysis: 'Punctuation & capitalization coordination error.',
      suggestedCorrection: 'It',
      rule: 'Start a new sentence after a period with a capital letter.'
    },
    {
      id: 'sub_err_2',
      type: 'spelling',
      token: 'beautifull',
      startIndex: 62,
      endIndex: 72,
      category: 'Orthography (Suffix Rule)',
      title: "Suffix '-ful' Rule",
      studentHint:
        "Look at the ending of 'beautifull'. The suffix '-ful' only ever has ONE letter 'L' when added to adjectives (like cheerful, wonderful, beautiful). Try taking one 'l' away!",
      teacherAnalysis:
        "Orthographic suffix error: Double 'll' used instead of single 'l' in suffix '-ful'. High-frequency pattern.",
      suggestedCorrection: 'beautiful',
      rule: 'Suffix -ful has only one L.'
    },
    {
      id: 'sub_err_cap3',
      type: 'capitalization',
      token: 'we',
      startIndex: 85,
      endIndex: 87,
      category: 'Sentence Capitalization',
      title: 'Capitalize Sentence Starter',
      studentHint: "Start this new sentence with a capital 'W' in 'We'.",
      teacherAnalysis: 'Mechanics: Sentence beginning capitalization.',
      suggestedCorrection: 'We',
      rule: 'Capitalize the first letter of each sentence.'
    },
    {
      id: 'sub_err_3',
      type: 'grammar',
      token: 'we was',
      startIndex: 106,
      endIndex: 112,
      category: 'Syntax (Subject-Verb Agreement)',
      title: 'Subject-Verb Plural Agreement',
      studentHint:
        "Team check! You used 'we' (more than one person). For multiple people in the past, do we say 'we was' or 'we were'?",
      teacherAnalysis:
        "Plural pronoun subject paired with singular past copula 'was'. Syntactic agreement breakdown.",
      suggestedCorrection: 'we were',
      rule: 'Plural subjects use were (we were).'
    },
    {
      id: 'sub_err_cap4',
      type: 'capitalization',
      token: 'my',
      startIndex: 132,
      endIndex: 134,
      category: 'Sentence Capitalization',
      title: 'Capitalize Sentence Starter',
      studentHint: "After the exclamation mark (!), capitalize 'my' to 'My'.",
      teacherAnalysis: 'Mechanics: capitalization after terminal punctuation.',
      suggestedCorrection: 'My',
      rule: 'Capitalize the first letter after exclamation marks.'
    },
    {
      id: 'sub_err_4',
      type: 'spelling',
      token: 'laft',
      startIndex: 143,
      endIndex: 147,
      category: 'Phonics & Digraphs',
      title: "Secret Letters in 'laugh'",
      studentHint:
        "It sounds like 'laft', but English spelling loves secret letters! The word 'laugh' uses 'gh' to make the /f/ sound, and ends in '-ed' for past tense.",
      teacherAnalysis:
        "Phonetic spelling approximation (/læft/). Omission of 'augh' digraph. Needs targeted etymological visual reinforcement.",
      suggestedCorrection: 'laughed',
      rule: '-gh- can make an /f/ sound in words like laugh and cough.'
    }
  ]
};

export const DASHER_INITIAL_SUBMISSION: WritingSubmission = {
  id: 'sub_dasher_101',
  studentId: 'std_dasher',
  studentName: 'Dasher Rivera',
  title: "Dasher's Pond Frog Sentence",
  submittedAt: 'Today, 9:40 AM',
  text: 'i see a green frog by a blue ship. we clap and swim in the pond.',
  wordCount: 16,
  status: 'Pending',
  teacherGrade: 'Proficient (Phonics Starter)',
  teacherNote:
    'Great blends in frog, green, blue, and clap, Dasher! Remember to start "I" and new sentences with a capital letter.',
  detectedIssues: [
    {
      id: 'dash_cap_1',
      type: 'capitalization',
      token: 'i',
      startIndex: 0,
      endIndex: 1,
      category: 'Capitalization',
      title: 'Capitalize Pronoun "I"',
      studentHint: 'When writing about yourself, always use a capital letter "I"!',
      teacherAnalysis: 'Lowercase first-person singular pronoun at sentence start.',
      suggestedCorrection: 'I',
      rule: 'Always capitalize the word I.',
    },
  ],
};

export const ALEX_INITIAL_SUBMISSION: WritingSubmission = {
  id: 'sub_alex_101',
  studentId: 'std_alex',
  studentName: 'Alex Morgan',
  title: 'IELTS Essay Practice: Resilient Urban Transport',
  submittedAt: 'Today, 8:45 AM',
  text: 'Modern cities need to collaborate to make resiliant transit networks. A clear plan can mitigate traffic risks, even though change is inevitible.',
  wordCount: 23,
  status: 'Pending',
  teacherGrade: 'Band 7.0 Emerging',
  teacherNote:
    'Strong academic tone and collocations ("mitigate traffic risks", "collaborate"), Alex! Watch the -ient spelling in "resilient" and -able in "inevitable".',
  detectedIssues: [
    {
      id: 'alex_resiliant',
      type: 'spelling',
      token: 'resiliant',
      startIndex: 42,
      endIndex: 51,
      category: 'Suffix Precision',
      title: '-ient Suffix Check',
      studentHint: 'Adjective "resilient" ends with -ient (single L), matching "resilience".',
      teacherAnalysis: 'Common vowel confusion (-iant vs -ient) in academic vocabulary.',
      suggestedCorrection: 'resilient',
      rule: 'Spell resilient with -i-e-n-t.',
    },
    {
      id: 'alex_inevitible',
      type: 'spelling',
      token: 'inevitible',
      startIndex: 127,
      endIndex: 137,
      category: 'Suffix Precision',
      title: '-able Ending Check',
      studentHint: '"inevitable" takes -able rather than -ible at the end.',
      teacherAnalysis: 'Overgeneralization of -ible suffix.',
      suggestedCorrection: 'inevitable',
      rule: 'Spell inevitable with -a-b-l-e.',
    },
  ],
};

const CORE_SPORTS_FLASHCARD_WORDS = new Set([
  'football',
  'basketball',
  'running',
  'cycling',
  'swimming',
]);

function mergeWordEntriesPreferringRicher(
  existing: WordBankEntry,
  incoming: WordBankEntry
): WordBankEntry {
  const mergedSessions = Array.from(
    new Set([...(existing.sessions || []), ...(incoming.sessions || [])])
  );
  return {
    ...incoming,
    ...existing,
    ipaUS: existing.ipaUS || incoming.ipaUS || existing.ipa || incoming.ipa,
    ipaUK: existing.ipaUK || incoming.ipaUK,
    usVsUkNote: existing.usVsUkNote || incoming.usVsUkNote,
    meaningId: existing.meaningId || incoming.meaningId,
    shortMeaning: existing.shortMeaning || incoming.shortMeaning,
    imageUrl: existing.imageUrl || incoming.imageUrl,
    moduleBookId: existing.moduleBookId || incoming.moduleBookId,
    moduleUnit: existing.moduleUnit || incoming.moduleUnit,
    collocations:
      existing.collocations && existing.collocations.length > 0
        ? existing.collocations
        : incoming.collocations,
    nuanceNote: existing.nuanceNote || incoming.nuanceNote,
    writingTip: existing.writingTip || incoming.writingTip,
    dialogue:
      existing.dialogue && existing.dialogue.length > 0
        ? existing.dialogue
        : incoming.dialogue,
    sessions: mergedSessions.length > 0 ? mergedSessions : undefined,
    legacyTheme: existing.legacyTheme || incoming.legacyTheme,
    grammarCategory: existing.grammarCategory || incoming.grammarCategory,
  };
}

function buildDeduplicatedOpenWordBank(sources: WordBankEntry[][]): WordBankEntry[] {
  const byKey = new Map<string, WordBankEntry>();
  for (const list of sources) {
    for (const entry of list) {
      const key = entry.word.toLowerCase().trim();
      if (!key) continue;
      const prev = byKey.get(key);
      byKey.set(key, prev ? mergeWordEntriesPreferringRicher(prev, entry) : entry);
    }
  }
  return Array.from(byKey.values());
}

export function enrichWordBankEntry(entry: WordBankEntry): WordBankEntry {
  const key = entry.word.toLowerCase().trim();
  const tr = INDONESIAN_WORD_TRANSLATIONS[key];
  const pictureUrl = entry.imageUrl || SPORTS_PICTURE_FLASHCARDS[key];
  const needsSportsSession =
    CORE_SPORTS_FLASHCARD_WORDS.has(key) &&
    !(entry.sessions || []).includes('Dasher 5 · Unit 5: Sports');

  if (!tr && !pictureUrl && !needsSportsSession) return entry;

  return {
    ...entry,
    meaningId: entry.meaningId || tr?.meaningId,
    shortMeaning: entry.shortMeaning || tr?.shortMeaning,
    imageUrl: pictureUrl,
    sessions: needsSportsSession
      ? Array.from(new Set([...(entry.sessions || []), 'Dasher 5 · Unit 5: Sports']))
      : entry.sessions,
  };
}

export const OPEN_UNIFIED_WORD_BANK: WordBankEntry[] = buildDeduplicatedOpenWordBank([
  DASHER_UNIT5_SPORTS_WORDS,
  EVERYDAY_WORD_BANK,
  DASHER_PHONICS_WORD_BANK,
  ADVANCED_ADULT_WORD_BANK,
]).map(enrichWordBankEntry);

export function mergeOpenWordBankForStudent(
  existing: WordBankEntry[],
  studentId: string
): WordBankEntry[] {
  const enrichedExisting = existing.map(enrichWordBankEntry);
  const seen = new Set(enrichedExisting.map((w) => w.word.toLowerCase().trim()));
  const missing = OPEN_UNIFIED_WORD_BANK.filter(
    (w) => !seen.has(w.word.toLowerCase().trim())
  ).map((w) => enrichWordBankEntry({ ...w, id: `${w.id}_${studentId}` }));
  return missing.length > 0 ? [...enrichedExisting, ...missing] : enrichedExisting;
}

export function mergeOpenSpellingTasksForStudent(
  existing: SpellingTask[],
  wordBank: WordBankEntry[],
  track: LearnerTrack,
  difficultyTier: DifficultyTier = 'intermediate',
  studentId: string = 'open'
): SpellingTask[] {
  const seen = new Set(existing.map((t) => t.word.toUpperCase().trim()));
  const additions: SpellingTask[] = [];
  for (const entry of wordBank) {
    const upper = entry.word
      .toUpperCase()
      .replace(/[^A-Z\s]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!upper || upper.replace(/\s+/g, '').length < 2 || seen.has(upper)) continue;
    seen.add(upper);
    const task = buildSpellingTaskFromWordEntry(entry, track, difficultyTier);
    additions.push({ ...task, id: `${task.id}_${studentId}` });
  }
  return additions.length > 0 ? [...existing, ...additions] : existing;
}

export function createInitialWordBankByStudent(
  students: StudentProfile[] = INITIAL_STUDENTS_ROSTER
): Record<string, WordBankEntry[]> {
  const map: Record<string, WordBankEntry[]> = {};
  for (const s of students) {
    const tier = s.focusProfile?.difficultyTier;
    let orderedSources: WordBankEntry[][];
    if (tier === 'advanced' || s.ageGroup === '14-17' || s.ageGroup === '18+') {
      orderedSources = [
        ADVANCED_ADULT_WORD_BANK,
        EVERYDAY_WORD_BANK,
        DASHER_UNIT5_SPORTS_WORDS,
        DASHER_PHONICS_WORD_BANK,
      ];
    } else if (tier === 'early' || s.track === 'phonics-starter') {
      orderedSources = [
        DASHER_UNIT5_SPORTS_WORDS,
        DASHER_PHONICS_WORD_BANK,
        EVERYDAY_WORD_BANK,
        ADVANCED_ADULT_WORD_BANK,
      ];
    } else {
      orderedSources = [
        EVERYDAY_WORD_BANK,
        DASHER_UNIT5_SPORTS_WORDS,
        DASHER_PHONICS_WORD_BANK,
        ADVANCED_ADULT_WORD_BANK,
      ];
    }
    map[s.id] = buildDeduplicatedOpenWordBank(orderedSources).map((w) =>
      enrichWordBankEntry({
        ...w,
        id: `${w.id}_${s.id}`,
      })
    );
  }
  return map;
}

export function createInitialSpellingTasksByStudent(
  students: StudentProfile[] = INITIAL_STUDENTS_ROSTER,
  wordBankByStudent?: Record<string, WordBankEntry[]>
): Record<string, SpellingTask[]> {
  const banks = wordBankByStudent || createInitialWordBankByStudent(students);
  const map: Record<string, SpellingTask[]> = {};
  for (const s of students) {
    const tier: DifficultyTier =
      s.focusProfile?.difficultyTier ||
      (s.ageGroup === '3-7'
        ? 'early'
        : s.ageGroup === '14-17' || s.ageGroup === '18+'
        ? 'advanced'
        : s.ageGroup === '11-13'
        ? 'intermediate'
        : 'elementary');
    const track: LearnerTrack = s.track;
    const bank = banks[s.id] || OPEN_UNIFIED_WORD_BANK;
    const dasherSportsTasks = DASHER_UNIT5_SPORTS_SPELLING_TASKS.map((t) => ({
      ...t,
      id: `${t.id}_${s.id}`,
    }));
    const curatedEveryday = EVERYDAY_SPELLING_TASKS.map((t) => ({
      ...upgradeLegacySpellingTask(t, track, tier),
      id: `${t.id}_${s.id}`,
    }));

    // Order curated starter words naturally for the learner while keeping the full open pool available
    if (tier === 'early' || track === 'phonics-starter') {
      const generated = mergeOpenSpellingTasksForStudent(dasherSportsTasks, bank, track, tier, s.id);
      map[s.id] = mergeOpenSpellingTasksForStudent(generated, bank, track, tier, s.id);
    } else {
      const withEveryday = mergeOpenSpellingTasksForStudent(curatedEveryday, bank, track, tier, s.id);
      map[s.id] = mergeOpenSpellingTasksForStudent(withEveryday, dasherSportsTasks as unknown as WordBankEntry[], track, tier, s.id);
    }
  }
  return map;
}

export function createInitialLessonsByStudent(
  students: StudentProfile[] = INITIAL_STUDENTS_ROSTER
): Record<string, Record<string, Lesson>> {
  const map: Record<string, Record<string, Lesson>> = {};
  for (const s of students) {
    map[s.id] = { ...LESSON_CATALOG };
  }
  return map;
}

export function createInitialSubmissionsByStudent(
  students: StudentProfile[] = INITIAL_STUDENTS_ROSTER
): Record<string, WritingSubmission> {
  const map: Record<string, WritingSubmission> = {};
  for (const s of students) {
    if (s.id === 'std_nayyira') {
      map[s.id] = { ...INITIAL_SUBMISSION };
    } else if (s.id === 'std_dasher') {
      map[s.id] = { ...DASHER_INITIAL_SUBMISSION };
    } else if (s.id === 'std_alex') {
      map[s.id] = { ...ALEX_INITIAL_SUBMISSION };
    } else if (s.ageGroup === '3-7' || s.focusProfile?.difficultyTier === 'early') {
      map[s.id] = {
        id: `sub_${s.id}`,
        studentId: s.id,
        studentName: s.name,
        title: `${s.name.split(' ')[0]}'s Picture Sentence`,
        submittedAt: 'Today, 9:20 AM',
        text: 'the green frog can jump by the blue pond.',
        wordCount: 9,
        status: 'Reviewed',
        teacherGrade: 'Proficient (Early Learner)',
        teacherNote: `Lovely picture sentence, ${s.name.split(' ')[0]}! Remember to start "The" with a big capital letter.`,
        detectedIssues: [
          {
            id: `err_cap_${s.id}`,
            type: 'capitalization',
            token: 'the',
            startIndex: 0,
            endIndex: 3,
            category: 'Capitalization',
            title: 'Start With Capital Letter',
            studentHint: 'Begin your sentence with a capital "The".',
            teacherAnalysis: 'Early sentence-initial capitalization practice.',
            suggestedCorrection: 'The',
            rule: 'Capitalize the first word of a sentence.',
          },
        ],
      };
    } else if (s.ageGroup === '14-17' || s.ageGroup === '18+' || s.focusProfile?.difficultyTier === 'advanced') {
      map[s.id] = {
        id: `sub_${s.id}`,
        studentId: s.id,
        studentName: s.name,
        title: `${s.name.split(' ')[0]}'s Academic Writing Draft`,
        submittedAt: 'Today, 10:00 AM',
        text: 'Cities must collaborate to build resiliant public services and mitigate daily congestion.',
        wordCount: 12,
        status: 'Pending',
        teacherGrade: 'Upper-Intermediate',
        teacherNote: `Strong vocabulary choices, ${s.name.split(' ')[0]}! Double-check the -ient ending on resilient.`,
        detectedIssues: [],
      };
    } else {
      map[s.id] = {
        id: `sub_${s.id}`,
        studentId: s.id,
        studentName: s.name,
        title: `${s.name.split(' ')[0]}'s Story Draft`,
        submittedAt: 'Today, 10:00 AM',
        text:
          s.track === 'phonics-starter'
            ? 'We see a green tree and play together on the grass.'
            : 'Last weekend I went to the park with my friends. We played games together and laughed.',
        wordCount: 15,
        status: 'Reviewed',
        teacherGrade: 'Proficient',
        teacherNote: `Nice clear writing, ${s.name.split(' ')[0]}! Keep practicing your target focus words.`,
        detectedIssues: [],
      };
    }
  }
  return map;
}

export function createInitialMissionsByStudent(
  students: StudentProfile[] = INITIAL_STUDENTS_ROSTER
): Record<string, DailyMissionTheme> {
  const map: Record<string, DailyMissionTheme> = {};
  for (const s of students) {
    map[s.id] = s.track === 'phonics-starter' ? DAILY_MISSIONS[1] : DAILY_MISSIONS[0];
  }
  return map;
}

export const SAMPLE_DIGRAPH_CHALLENGES: DigraphBlendingChallenge[] = [
  {
    id: 'blend_bl_blue',
    type: 'blending',
    targetSound: 'bl',
    soundCategory: 'L-Blend (BEL like in blue)',
    targetWord: 'blue',
    phonemes: ['bl', 'ue'],
    phonicsInstruction: 'Listen to the blended phonemes. What color word do they create?',
    sentenceContext: 'The warm sky above us was bright _____ and clear.',
    hint: 'Starts with the /bl/ sound like in block and blanket.'
  },
  {
    id: 'blend_cl_clap',
    type: 'blending',
    targetSound: 'cl',
    soundCategory: 'L-Blend (KEL like in clap)',
    targetWord: 'clap',
    phonemes: ['cl', 'a', 'p'],
    phonicsInstruction: 'Listen to the blended phonemes: /kl/ - /æ/ - /p/. Write the word!',
    sentenceContext: 'The audience started to _____ happily after the performance.',
    hint: 'Starts with /cl/ like in club and cloud.'
  },
  {
    id: 'blend_fl_flag',
    type: 'blending',
    targetSound: 'fl',
    soundCategory: 'L-Blend (FEL like in fly)',
    targetWord: 'flag',
    phonemes: ['fl', 'a', 'g'],
    phonicsInstruction: 'Listen to the blended sounds: /fl/ - /æ/ - /ɡ/. Write the word!',
    sentenceContext: 'The colorful national _____ waved proudly in the breeze.',
    hint: 'Starts with /fl/ like in flame and fly.'
  },
  {
    id: 'blend_gl_glad',
    type: 'blending',
    targetSound: 'gl',
    soundCategory: 'L-Blend (GEL like in glad)',
    targetWord: 'glad',
    phonemes: ['gl', 'a', 'd'],
    phonicsInstruction: 'Listen to the blended sounds: /ɡl/ - /æ/ - /d/. Write the word!',
    sentenceContext: 'I was so _____ to see my best friend at school.',
    hint: 'Starts with /gl/ like in globe and glass.'
  },
  {
    id: 'blend_pl_play',
    type: 'blending',
    targetSound: 'pl',
    soundCategory: 'L-Blend (PEL like in play)',
    targetWord: 'play',
    phonemes: ['pl', 'ay'],
    phonicsInstruction: 'Listen to the blended sounds: /pl/ - /eɪ/. Write the word!',
    sentenceContext: 'After homework, we went outside to _____ soccer.',
    hint: 'Starts with /pl/ like in plan and plate.'
  },
  {
    id: 'blend_br_brown',
    type: 'blending',
    targetSound: 'br',
    soundCategory: 'R-Blend (BER like in brown)',
    targetWord: 'brown',
    phonemes: ['br', 'ow', 'n'],
    phonicsInstruction: 'Listen to the blended sounds: /br/ - /aʊ/ - /n/. Write the word!',
    sentenceContext: 'The little puppy has warm, chocolate _____ fur.',
    hint: 'Starts with /br/ like in broke and broom.'
  },
  {
    id: 'blend_cr_crab',
    type: 'blending',
    targetSound: 'cr',
    soundCategory: 'R-Blend (KER like in crow)',
    targetWord: 'crab',
    phonemes: ['cr', 'a', 'b'],
    phonicsInstruction: 'Listen to the blended sounds: /kr/ - /æ/ - /b/. Write the word!',
    sentenceContext: 'We saw a tiny red _____ scuttling across the wet sand.',
    hint: 'Starts with /cr/ like in crash and crown.'
  },
  {
    id: 'blend_dr_drum',
    type: 'blending',
    targetSound: 'dr',
    soundCategory: 'R-Blend (DER like in draw)',
    targetWord: 'drum',
    phonemes: ['dr', 'u', 'm'],
    phonicsInstruction: 'Listen to the blended sounds: /dr/ - /ʌ/ - /m/. Write the word!',
    sentenceContext: 'The musician tapped a rhythm on the loud marching _____.',
    hint: 'Starts with /dr/ like in drop and dress.'
  },
  {
    id: 'blend_fr_frog',
    type: 'blending',
    targetSound: 'fr',
    soundCategory: 'R-Blend (FER like in fry)',
    targetWord: 'frog',
    phonemes: ['fr', 'o', 'g'],
    phonicsInstruction: 'Listen to the blended sounds: /fr/ - /ɒ/ - /ɡ/. Write the word!',
    sentenceContext: 'A spotted green _____ leaped from the lily pad into the pond.',
    hint: 'Starts with /fr/ like in fresh and fruit.'
  },
  {
    id: 'blend_gr_green',
    type: 'blending',
    targetSound: 'gr',
    soundCategory: 'R-Blend (GER like in grow)',
    targetWord: 'green',
    phonemes: ['gr', 'ee', 'n'],
    phonicsInstruction: 'Listen to the blended sounds: /ɡr/ - /iː/ - /n/. Write the word!',
    sentenceContext: 'The park lawn was covered in soft, lush _____ grass.',
    hint: 'Starts with /gr/ like in grass and grape.'
  },
  {
    id: 'blend_pr_pray',
    type: 'blending',
    targetSound: 'pr',
    soundCategory: 'R-Blend (PER like in pray)',
    targetWord: 'pray',
    phonemes: ['pr', 'ay'],
    phonicsInstruction: 'Listen to the blended sounds: /pr/ - /eɪ/. Write the word!',
    sentenceContext: 'Before dinner, our family holds hands to _____ together.',
    hint: 'Starts with /pr/ like in prize, proud, and print.'
  },
  {
    id: 'blend_tr_tree',
    type: 'blending',
    targetSound: 'tr',
    soundCategory: 'R-Blend (TER like in tree)',
    targetWord: 'tree',
    phonemes: ['tr', 'ee'],
    phonicsInstruction: 'Listen to the blended sounds: /tr/ - /iː/. Write the word!',
    sentenceContext: 'A tall green oak _____ gave us cool shade in the park.',
    hint: 'Starts with /tr/ like in train, truck, and treat.'
  },
  {
    id: 'blend_sk_sky',
    type: 'blending',
    targetSound: 'sk',
    soundCategory: 'S-Blend (SK like in sky)',
    targetWord: 'sky',
    phonemes: ['sk', 'y'],
    phonicsInstruction: 'Listen to the blended sounds: /sk/ - /aɪ/. Write the word!',
    sentenceContext: 'White fluffy clouds drifted peacefully across the blue _____.',
    hint: 'Starts with /sk/ like in skin and skate.'
  },
  {
    id: 'blend_sl_slip',
    type: 'blending',
    targetSound: 'sl',
    soundCategory: 'S-Blend (SL like in slip)',
    targetWord: 'slip',
    phonemes: ['sl', 'i', 'p'],
    phonicsInstruction: 'Listen to the blended sounds: /sl/ - /ɪ/ - /p/. Write the word!',
    sentenceContext: 'Be careful on the wet ice so you do not _____ and fall.',
    hint: 'Starts with /sl/ like in slide and slam.'
  },
  {
    id: 'blend_sp_spot',
    type: 'blending',
    targetSound: 'sp',
    soundCategory: 'S-Blend (SP like in spot)',
    targetWord: 'spot',
    phonemes: ['sp', 'o', 't'],
    phonicsInstruction: 'Listen to the blended sounds: /sp/ - /ɒ/ - /t/. Write the word!',
    sentenceContext: 'Our dalmatian dog has a black _____ right over one eye.',
    hint: 'Starts with /sp/ like in spoon and speak.'
  },
  {
    id: 'blend_st_stop',
    type: 'blending',
    targetSound: 'st',
    soundCategory: 'S-Blend (ST like in stop)',
    targetWord: 'stop',
    phonemes: ['st', 'o', 'p'],
    phonicsInstruction: 'Listen to the blended sounds: /st/ - /ɒ/ - /p/. Write the word!',
    sentenceContext: 'Cars must come to a complete _____ at the red traffic sign.',
    hint: 'Starts with /st/ like in stay and star.'
  },
  {
    id: 'blend_sw_swim',
    type: 'blending',
    targetSound: 'sw',
    soundCategory: 'S-Blend (SW like in swing)',
    targetWord: 'swim',
    phonemes: ['sw', 'i', 'm'],
    phonicsInstruction: 'Listen to the blended sounds: /sw/ - /ɪ/ - /m/. Write the word!',
    sentenceContext: 'On hot summer afternoons, the kids love to _____ in the pool.',
    hint: 'Starts with /sw/ like in sweet and swing.'
  },
  {
    id: 'blend_spr_spring',
    type: 'blending',
    targetSound: 'spr',
    soundCategory: '3-Letter Blend (SPR like in spring)',
    targetWord: 'spring',
    phonemes: ['spr', 'i', 'ng'],
    phonicsInstruction: 'Listen to the 3-letter blend: /spr/ - /ɪ/ - /ŋ/. Write the word!',
    sentenceContext: 'Bright flowers bloom when winter turns into _____.',
    hint: 'Starts with 3 blended letters /spr/ like in spray and sprout.'
  },
  {
    id: 'blend_scr_scrap',
    type: 'blending',
    targetSound: 'scr',
    soundCategory: '3-Letter Blend (SCR like in scrap)',
    targetWord: 'scrap',
    phonemes: ['scr', 'a', 'p'],
    phonicsInstruction: 'Listen to the 3-letter blend: /skr/ - /æ/ - /p/. Write the word!',
    sentenceContext: 'I wrote a quick note on a small _____ of paper.',
    hint: 'Starts with /scr/ like in screen, scream, and scratch.'
  },
  {
    id: 'blend_str_string',
    type: 'blending',
    targetSound: 'str',
    soundCategory: '3-Letter Blend (STR like in string)',
    targetWord: 'string',
    phonemes: ['str', 'i', 'ng'],
    phonicsInstruction: 'Listen to the 3-letter blend: /str/ - /ɪ/ - /ŋ/. Write the word!',
    sentenceContext: 'We flew the colorful kite with a very long spool of _____.',
    hint: 'Starts with /str/ like in street and strong.'
  },
  {
    id: 'digraph_ch_chin',
    type: 'digraph',
    targetSound: 'ch',
    soundCategory: 'Consonant Digraph (chin and ouch)',
    targetWord: 'chin',
    phonemes: ['ch', 'i', 'n'],
    phonicsInstruction: 'Listen to the digraph blend: /tʃ/ - /ɪ/ - /n/. Write the word!',
    sentenceContext: 'He rested his hand thoughtfully under his _____.',
    hint: 'Starts with /ch/ like in chair and check.'
  },
  {
    id: 'digraph_sh_ship',
    type: 'digraph',
    targetSound: 'sh',
    soundCategory: 'Consonant Digraph (ship and push)',
    targetWord: 'ship',
    phonemes: ['sh', 'i', 'p'],
    phonicsInstruction: 'Listen to the digraph blend: /ʃ/ - /ɪ/ - /p/. Write the word!',
    sentenceContext: 'The large sailing _____ sailed across the deep blue sea.',
    hint: 'Starts with /sh/ like in shell and shark.'
  },
  {
    id: 'digraph_th_thing',
    type: 'digraph',
    targetSound: 'th',
    soundCategory: 'Consonant Digraph (thing)',
    targetWord: 'thing',
    phonemes: ['th', 'i', 'ng'],
    phonicsInstruction: 'Listen to the digraph blend: /θ/ - /ɪ/ - /ŋ/. Write the word!',
    sentenceContext: 'Sharing with friends is always the kindest _____ to do.',
    hint: 'Starts with /th/ like in think and thumb.'
  },
  {
    id: 'digraph_wh_when',
    type: 'digraph',
    targetSound: 'wh',
    soundCategory: 'Consonant Digraph (when)',
    targetWord: 'when',
    phonemes: ['wh', 'e', 'n'],
    phonicsInstruction: 'Listen to the question word blend: /w/ - /e/ - /n/. Write the word!',
    sentenceContext: 'Do you know _____ the school bus will arrive?',
    hint: 'Starts with /wh/ like in whip and wheel.'
  },
  {
    id: 'digraph_ng_ring',
    type: 'digraph',
    targetSound: 'ng',
    soundCategory: 'Nasal Digraph (ring)',
    targetWord: 'ring',
    phonemes: ['r', 'i', 'ng'],
    phonicsInstruction: 'Listen to the nasal digraph blend: /r/ - /ɪ/ - /ŋ/. Write the word!',
    sentenceContext: 'The loud school bell began to _____ at nine o\'clock.',
    hint: 'Ends with the nasal sound /ng/ like in sing and king.'
  },
  {
    id: 'digraph_nk_rink',
    type: 'digraph',
    targetSound: 'nk',
    soundCategory: 'Nasal Blend (rink)',
    targetWord: 'rink',
    phonemes: ['r', 'i', 'nk'],
    phonicsInstruction: 'Listen to the nasal blend: /r/ - /ɪ/ - /ŋk/. Write the word!',
    sentenceContext: 'We put on our skates and glided onto the smooth ice _____.',
    hint: 'Ends with /nk/ like in sink and pink.'
  }
];

// Dedicated Conversational Dialogues for the Dialogues Module
export const DIALOGUE_SCENARIOS: DialogueScenario[] = [
  DASHER_UNIT5_SPORTS_DIALOGUE,
  {
    id: 'dlg_morning_greeting',
    title: 'Sunny Morning Greeting at School',
    category: 'Everyday Conversation',
    setting: 'Classroom Door · Ages 3–10',
    ageGroups: ['3-7', '7-11'],
    targetTrack: 'phonics-starter',
    goalTip: 'Notice warm rising greetings and polite "Thank you" responses.',
    lines: [
      {
        speaker: 'Ms. Maya',
        text: 'Good morning, Dasher! How are you feeling today?',
        phrasingNote: 'Friendly rising tone on "today?" invites a cheerful answer.',
      },
      {
        speaker: 'Dasher',
        text: 'Good morning, Ms. Maya! I feel happy and ready to read.',
        phrasingNote: '"ready to + verb" expresses enthusiasm cleanly.',
      },
      {
        speaker: 'Ms. Maya',
        text: 'Wonderful! Let us grab a green storybook and sit together.',
        phrasingNote: '"Let us" (or "Let\'s") is a warm invitation phrase.',
      },
    ],
    targetWords: ['morning', 'happy', 'together', 'friendly'],
    replyCheck: {
      prompt: 'Reply politely to Ms. Maya using "ready" or "happy":',
      givenStart: 'Good morning, Ms. Maya! I am',
      expectedAnswer: 'ready to read',
      hint: 'Complete with: ready to read',
    },
  },
  {
    id: 'dlg_park_present_ing',
    title: 'What Is Everyone Doing at the Park?',
    category: 'Live Actions (-ing)',
    setting: 'Neighborhood Park Bench · Ages 7–13',
    ageGroups: ['7-11', '11-13'],
    targetTrack: 'all',
    goalTip: 'Use am / is / are + verb-ing when describing live moments around you.',
    lines: [
      {
        speaker: 'Nayyira',
        text: 'Look over there! Why is everyone clapping so loudly?',
        phrasingNote: 'Double the "p" in clapping when writing!',
      },
      {
        speaker: 'Leo',
        text: 'The kids are kicking the ball and our coach is cheering.',
        phrasingNote: 'Plural "kids" uses "are"; singular "coach" uses "is".',
      },
      {
        speaker: 'Nayyira',
        text: 'And look at the puppy—it is running straight toward the fountain!',
        phrasingNote: 'Double the "n" in running (run -> running).',
      },
    ],
    targetWords: ['clapping', 'running', 'kicking', 'together'],
    replyCheck: {
      prompt: 'Describe the puppy right now using Present Continuous:',
      givenStart: 'The playful puppy',
      expectedAnswer: 'is running',
      hint: 'Use "is" + run with double n + -ing.',
    },
  },
  {
    id: 'dlg_weekend_recount',
    title: 'Telling a Friend About Last Weekend',
    category: 'Spoken-to-Written Past',
    setting: 'Library Study Table · Ages 11–13',
    ageGroups: ['7-11', '11-13'],
    targetTrack: 'retrieval-writer',
    goalTip: 'Match spoken past stories cleanly when writing ("went", "laughed", "beautiful").',
    lines: [
      {
        speaker: 'Zara',
        text: 'How was your Saturday, Nayyira? Did you stay home?',
        phrasingNote: 'Notice "Did you stay..." already carries past tense in "Did".',
      },
      {
        speaker: 'Nayyira',
        text: 'No, my family went to a beautiful park and played games together.',
        phrasingNote: 'Say "went" (never "goed") and spell beautiful with one L.',
      },
      {
        speaker: 'Zara',
        text: 'That sounds wonderful! I bet everyone laughed all afternoon.',
        phrasingNote: '"laughed" uses -gh- for the /f/ sound.',
      },
    ],
    targetWords: ['went', 'beautiful', 'laughed', 'together'],
    replyCheck: {
      prompt: 'Complete the past sentence accurately (no "goed"!):',
      givenStart: 'Last Saturday my family',
      expectedAnswer: 'went to the park',
      hint: 'Use irregular past verb "went" + "to the park".',
    },
  },
  {
    id: 'dlg_library_help',
    title: 'Asking Politely at the Library Desk',
    category: 'Polite Requests',
    setting: 'City Library · Ages 7–17',
    ageGroups: ['7-11', '11-13', '14-17'],
    targetTrack: 'all',
    goalTip: '"Could you help me..." sounds softer and more polite than a direct command.',
    lines: [
      {
        speaker: 'Sam',
        text: 'Excuse me, could you help me find a book about ocean dolphins?',
        phrasingNote: '"Excuse me, could you..." is an ideal polite opener.',
      },
      {
        speaker: 'Librarian',
        text: 'Of course! Science and nature books are on the second shelf to your left.',
        phrasingNote: '"Of course!" signals warm willingness to help.',
      },
      {
        speaker: 'Sam',
        text: 'Thank you very much! I appreciate your help.',
        phrasingNote: 'Two words: "Thank you" (never joined together).',
      },
    ],
    targetWords: ['dolphin', 'nature', 'thank you', 'neighbor'],
    replyCheck: {
      prompt: 'Type the polite request phrase Sam used:',
      givenStart: 'Excuse me,',
      expectedAnswer: 'could you help me',
      hint: 'Four words: could you help me',
    },
  },
  {
    id: 'dlg_ielts_meeting',
    title: 'Team Strategy & IELTS Opinion Discussion',
    category: 'Academic & Workplace',
    setting: 'Project Briefing · Ages 14–18+',
    ageGroups: ['14-17', '18+'],
    targetTrack: 'retrieval-writer',
    goalTip: 'Use structured opinion openers ("In my opinion", "mitigate risks") for formal clarity.',
    lines: [
      {
        speaker: 'Alex',
        text: 'In my opinion, our teams need to collaborate earlier to mitigate delays.',
        phrasingNote: 'Strong Band 7+ pairing: "collaborate" + "mitigate delays".',
      },
      {
        speaker: 'Dr. Clara',
        text: 'I agree. A coherent schedule avoids ambiguous deadlines from day one.',
        phrasingNote: 'Contrast "coherent" (clear structure) with "ambiguous" (unclear).',
      },
      {
        speaker: 'Alex',
        text: 'For example, we can share a meticulous checklist every Monday morning.',
        phrasingNote: 'Put a crisp pause/comma after "For example".',
      },
    ],
    targetWords: ['collaborate', 'mitigate', 'coherent', 'meticulous'],
    replyCheck: {
      prompt: 'Complete the formal academic collocation:',
      givenStart: 'Early planning helps teams',
      expectedAnswer: 'mitigate risks',
      hint: 'Two words: verb for reducing severity + "risks".',
    },
  },
];

// Unified Grammar Hub (All 13 essential topics starting with Present Continuous as flagship)
// Every topic includes concise "How to Use This" bullets, full pattern formulas (Positive/Negative/Question/Variant),
// warm US teacher-tone explanation, and 5-6 exam-style mixed practice questions
export const GRAMMAR_HUB_TOPICS: GrammarTopic[] = [
  {
    id: 'present-continuous',
    title: 'Present Continuous',
    shortLabel: 'Present Continuous',
    badge: 'Flagship · Right Now',
    category: 'Verb Tenses',
    level: 'All Levels (A1–B2)',
    ageGroups: ['3-7', '7-11', '11-13', '14-17', '18+'],
    isFlagship: true,
    howToUseBullets: [
      'Use am / is / are + verb-ing for actions happening right at this moment.',
      'Use it for temporary projects happening around today ("I am reading a great book this week").',
      'Watch spelling rules: drop silent -e (write → writing) and double short-vowel endings (run → running).',
    ],
    spokenSummary:
      'Think of Present Continuous as your live camera lens for English! Whenever an action is happening right now, or temporarily around this week, pair am, is, or are with an i-n-g verb like clapping, sitting, or writing. Just watch two quick spelling moves: drop a silent e before i-n-g, as in writing, and double a single final consonant after one short vowel, like running or clapping.',
    formula: 'Subject + am / is / are + Verb-ing',
    formulas: [
      { label: 'Positive (+)', pattern: 'Subject + am / is / are + Verb-ing', example: 'She is writing a story.' },
      { label: 'Negative (−)', pattern: 'Subject + am / is / are + not + Verb-ing', example: 'They aren’t sleeping right now.' },
      { label: 'Question (?)', pattern: 'Am / Is / Are + Subject + Verb-ing?', example: 'Are you practicing your words?' },
      { label: 'Short Answer', pattern: 'Yes, I am. / No, he isn’t.', example: 'Yes, she is.' },
    ],
    examples: [
      { sentence: 'The children are clapping loudly after the song.', highlight: 'are clapping', note: 'Double p after short vowel a' },
      { sentence: 'Nayyira is writing a story about a friendly dolphin.', highlight: 'is writing', note: 'Drop silent e before -ing' },
      { sentence: 'I am sitting quietly by the sunny window.', highlight: 'am sitting', note: 'Double t in sit → sitting' },
    ],
    commonMistake: {
      wrong: 'Look! The puppy runing across the park.',
      right: 'Look! The puppy is running across the park.',
      why: 'Include helper "is" and double the "n" in run → running.',
    },
    practice: [
      {
        id: 'pc_q1',
        type: 'choice',
        prompt: 'Look at the stage! Everyone _____ happily right now.',
        options: ['are clapping', 'is clapping', 'clap', 'clapping'],
        correctAnswer: 'is clapping',
        explanation: '"Everyone" takes singular "is", and "clap" doubles the final p → clapping.',
      },
      {
        id: 'pc_q2',
        type: 'fill',
        prompt: 'Type the correct -ing form of "write": She is _____ a letter.',
        correctAnswer: 'writing',
        explanation: 'Drop the silent -e from "write" before adding -ing (single t: writing).',
      },
      {
        id: 'pc_q3',
        type: 'choice',
        prompt: 'Which question is grammatically accurate?',
        options: [
          'Are the dolphins leaping right now?',
          'Do the dolphins leaping right now?',
          'Is the dolphins leaping right now?',
          'The dolphins are leap right now?',
        ],
        correctAnswer: 'Are the dolphins leaping right now?',
        explanation: 'Use "Are" before plural "the dolphins" + verb-ing.',
      },
      {
        id: 'pc_q4',
        type: 'fill',
        prompt: 'Complete the negative form: Quiet please—the baby is _____ sleeping yet. (one word)',
        correctAnswer: 'not',
        acceptableAnswers: ['not'],
        explanation: 'Place "not" right after "am / is / are": is not sleeping.',
      },
      {
        id: 'pc_q5',
        type: 'choice',
        prompt: 'Why are your shoes muddy? Because I _____ in the garden all morning.',
        options: ['am digging', 'dig', 'digging', 'was dig'],
        correctAnswer: 'am digging',
        explanation: 'Double the final g in dig → digging, paired with "am".',
      },
    ],
  },
  {
    id: 'simple-present',
    title: 'Simple Present',
    shortLabel: 'Simple Present',
    badge: 'Habits & Facts',
    category: 'Verb Tenses',
    level: 'A1–B1',
    ageGroups: ['3-7', '7-11', '11-13', '14-17', '18+'],
    howToUseBullets: [
      'Use base verbs for daily habits, routines, schedules, and timeless facts.',
      'Add -s or -es when the subject is he, she, it, or one singular noun.',
      'Use do / does + base verb for questions and don’t / doesn’t + base verb for negatives.',
    ],
    spokenSummary:
      'Simple Present is the tense for daily routines, schedules, and truths that stay steady—like brushing your teeth every morning or water freezing at zero degrees. Keep the base verb for I, you, we, and they, and remember that friendly s or e-s ending whenever your subject is he, she, or it.',
    formula: 'I/You/We/They + Verb  |  He/She/It + Verb-s/-es',
    formulas: [
      { label: 'Positive (+)', pattern: 'I/You/We/They + Verb  |  He/She/It + Verb-s/-es', example: 'She drinks cool water every morning.' },
      { label: 'Negative (−)', pattern: 'Subject + don’t / doesn’t + Base Verb', example: 'He doesn’t skip breakfast.' },
      { label: 'Question (?)', pattern: 'Do / Does + Subject + Base Verb?', example: 'Does Leo walk to school?' },
      { label: 'Be-Verb Form', pattern: 'Subject + am / is / are (+ not)', example: 'The park is open daily.' },
    ],
    examples: [
      { sentence: 'I usually walk to school with my neighbor.', highlight: 'walk', note: 'Regular daily routine' },
      { sentence: 'She drinks cool water after morning exercise.', highlight: 'drinks', note: 'Third-person singular takes -s' },
      { sentence: 'Does your family visit the park every Saturday?', highlight: 'Does ... visit', note: 'Does + base verb (no extra -s)' },
    ],
    commonMistake: {
      wrong: 'My brother jog every morning and don’t stretch.',
      right: 'My brother jogs every morning and doesn’t stretch.',
      why: 'Single subject "My brother" needs -s on positive verbs and "doesn’t" for negatives.',
    },
    practice: [
      {
        id: 'sp_q1',
        type: 'choice',
        prompt: 'Every morning, Leo _____ fresh fruit for breakfast.',
        options: ['eat', 'eats', 'eating', 'eated'],
        correctAnswer: 'eats',
        explanation: '"Leo" is singular (he), so add -s: eats.',
      },
      {
        id: 'sp_q2',
        type: 'fill',
        prompt: 'Complete with the right verb: We usually _____ (play) soccer together.',
        correctAnswer: 'play',
        explanation: 'Plural "we" keeps the clean base verb "play".',
      },
      {
        id: 'sp_q3',
        type: 'choice',
        prompt: '_____ Maya practice piano after dinner?',
        options: ['Does', 'Do', 'Is', 'Are'],
        correctAnswer: 'Does',
        explanation: 'Singular "Maya" + action verb "practice" needs helper "Does".',
      },
      {
        id: 'sp_q4',
        type: 'fill',
        prompt: 'Type the negative helper: Our dog _____ bark at squirrels. (use does + not contraction or two words)',
        correctAnswer: "doesn't",
        acceptableAnswers: ['does not', "doesn't"],
        explanation: 'Singular "Our dog" takes "doesn’t" (or "does not") before base verb "bark".',
      },
      {
        id: 'sp_q5',
        type: 'choice',
        prompt: 'Water always _____ at 100 degrees Celsius.',
        options: ['boils', 'boil', 'is boil', 'boiling'],
        correctAnswer: 'boils',
        explanation: 'Uncountable singular noun "Water" + timeless scientific fact takes -s: boils.',
      },
    ],
  },
  {
    id: 'simple-past',
    title: 'Simple Past',
    shortLabel: 'Simple Past',
    badge: 'Finished Past',
    category: 'Verb Tenses',
    level: 'A1–B1',
    ageGroups: ['7-11', '11-13', '14-17', '18+'],
    howToUseBullets: [
      'Use Simple Past for finished events at a clear past time (yesterday, last Saturday, in 2020).',
      'Regular verbs add -ed (laughed, played), while irregular verbs change form (go → went, see → saw).',
      'In questions and negatives, use did / didn’t + the plain base verb!',
    ],
    spokenSummary:
      'Use Simple Past whenever an action is completely finished in the past—yesterday, last weekend, or five minutes ago. Regular verbs simply add e-d, while irregular verbs change form like go becoming went or see becoming saw. And here is the golden rule for questions and negatives: once you use did or didn’t, snap the main verb right back to its base form.',
    formula: 'Subject + Verb-ed / Irregular Past',
    formulas: [
      { label: 'Positive (+)', pattern: 'Subject + Verb-ed (or Irregular Past)', example: 'We went to a sunny park.' },
      { label: 'Negative (−)', pattern: 'Subject + didn’t + Base Verb', example: 'We didn’t forget our hats.' },
      { label: 'Question (?)', pattern: 'Did + Subject + Base Verb?', example: 'Did you see the dolphin leap?' },
      { label: 'Be-Verb Past', pattern: 'Subject + was / were (+ not)', example: 'The forest was fresh and cool.' },
    ],
    examples: [
      { sentence: 'Last Saturday, we went to a beautiful green park.', highlight: 'went', note: 'Irregular past of go (never "goed")' },
      { sentence: 'Everyone laughed when the puppy leaped high.', highlight: 'laughed', note: 'Regular -ed ending; keep -gh-' },
      { sentence: 'Did you hear the thunderstorm yesterday evening?', highlight: 'Did ... hear', note: 'Did + base verb "hear"' },
    ],
    commonMistake: {
      wrong: 'Yesterday I goed to the park and didn’t saw my friends.',
      right: 'Yesterday I went to the park and didn’t see my friends.',
      why: 'Use irregular "went" in positive statements, and base verb "see" after "didn’t".',
    },
    practice: [
      {
        id: 'past_q1',
        type: 'choice',
        prompt: 'Last Sunday, Nayyira _____ to the park with her family.',
        options: ['goed', 'went', 'going', 'goes'],
        correctAnswer: 'went',
        explanation: '"go" is irregular, so the past tense is "went".',
      },
      {
        id: 'past_q2',
        type: 'fill',
        prompt: 'Type the past tense of "see": We _____ two dolphins leap!',
        correctAnswer: 'saw',
        explanation: 'The irregular past tense of "see" is "saw".',
      },
      {
        id: 'past_q3',
        type: 'choice',
        prompt: 'Did Dasher _____ the blue toy ship by the reeds?',
        options: ['spot', 'spotted', 'spots', 'spotting'],
        correctAnswer: 'spot',
        explanation: 'Helper "Did" already carries the past tense, so use base verb "spot".',
      },
      {
        id: 'past_q4',
        type: 'fill',
        prompt: 'Type the past tense of "laugh": Everyone _____ at the silly frog.',
        correctAnswer: 'laughed',
        explanation: 'Regular verb "laugh" adds -ed → laughed.',
      },
      {
        id: 'past_q5',
        type: 'choice',
        prompt: 'We _____ tired after playing games all afternoon.',
        options: ['were', 'was', 'did', 'are'],
        correctAnswer: 'were',
        explanation: 'Plural "We" uses "were" in Simple Past.',
      },
    ],
  },
  {
    id: 'past-continuous',
    title: 'Past Continuous',
    shortLabel: 'Past Continuous',
    badge: 'Background Story',
    category: 'Verb Tenses',
    level: 'A2–B2',
    ageGroups: ['7-11', '11-13', '14-17', '18+'],
    howToUseBullets: [
      'Use was / were + verb-ing to describe an action already in progress at a past moment.',
      'Pair it with Simple Past (when + past verb) to show a background scene interrupted by a sudden event.',
      'Use while + Past Continuous when two actions were happening at the same time.',
    ],
    spokenSummary:
      'Think of Past Continuous as painting the moving background of a story! Use was or were plus verb-i-n-g for what was already happening—like "We were playing soccer when dark clouds rolled in." Remember: singular subjects take was, while we, you, and they always take were.',
    formula: 'Subject + was / were + Verb-ing',
    formulas: [
      { label: 'Positive (+)', pattern: 'I/He/She/It + was + V-ing  |  We/You/They + were + V-ing', example: 'The waterfall was rushing fast.' },
      { label: 'Negative (−)', pattern: 'Subject + wasn’t / weren’t + Verb-ing', example: 'They weren’t watching TV.' },
      { label: 'Question (?)', pattern: 'Was / Were + Subject + Verb-ing?', example: 'Were you reading at 8 PM?' },
      { label: 'Story Interrupt', pattern: 'was/were + V-ing + when + Past Simple', example: 'We were walking when rain started.' },
    ],
    examples: [
      { sentence: 'We were playing soccer when dark clouds gathered.', highlight: 'were playing', note: 'Plural "we" takes "were", not "was"' },
      { sentence: 'The waterfall was rushing down the cliff all afternoon.', highlight: 'was rushing', note: 'Ongoing scene in the past' },
      { sentence: 'While Leo was sketching, his sister was practicing violin.', highlight: 'was sketching ... was practicing', note: 'Two parallel past actions' },
    ],
    commonMistake: {
      wrong: 'We was walking along the park path when it starts raining.',
      right: 'We were walking along the park path when it started raining.',
      why: '"We" always pairs with "were", and the interrupting event uses Simple Past ("started").',
    },
    practice: [
      {
        id: 'pastc_q1',
        type: 'choice',
        prompt: 'When the bell rang, the students _____ quietly.',
        options: ['was reading', 'were reading', 'is reading', 'readed'],
        correctAnswer: 'were reading',
        explanation: '"The students" is plural, so use "were reading".',
      },
      {
        id: 'pastc_q2',
        type: 'fill',
        prompt: 'Fill in "was" or "were": Our puppy _____ barking joyfully.',
        correctAnswer: 'was',
        explanation: 'Singular "Our puppy" takes "was".',
      },
      {
        id: 'pastc_q3',
        type: 'choice',
        prompt: 'I was baking muffins when my friend _____ at the door.',
        options: ['knocked', 'was knocking', 'knocks', 'knocking'],
        correctAnswer: 'knocked',
        explanation: 'The shorter interrupting event uses Simple Past: knocked.',
      },
      {
        id: 'pastc_q4',
        type: 'fill',
        prompt: 'Complete the question: _____ you listening to the podcast at 7 PM?',
        correctAnswer: 'Were',
        explanation: 'Subject "you" always takes "Were" in Past Continuous questions.',
      },
      {
        id: 'pastc_q5',
        type: 'choice',
        prompt: 'They _____ paying attention, so they missed the clue.',
        options: ["weren't", "wasn't", "didn't", "aren't"],
        correctAnswer: "weren't",
        explanation: 'Before -ing ("paying") with plural "They", use "weren’t".',
      },
    ],
  },
  {
    id: 'present-perfect',
    title: 'Present Perfect',
    shortLabel: 'Present Perfect',
    badge: 'Experience & Impact',
    category: 'Verb Tenses',
    level: 'B1–C1',
    ageGroups: ['11-13', '14-17', '18+'],
    howToUseBullets: [
      'Use have / has + past participle for life experiences without naming a specific finished past date.',
      'Use it for actions starting in the past that continue or matter right now (with for, since, already, yet).',
      'Never pair Present Perfect with finished time words like yesterday or last year—use Simple Past for those.',
    ],
    spokenSummary:
      'Present Perfect builds a bridge between the past and right now! Pair have or has with a past participle—like eaten, seen, or practiced—when an experience happened at an unstated time, or when it still connects to the present. Just watch out: never combine have or has with a finished past word like yesterday.',
    formula: 'Subject + have / has + Past Participle',
    formulas: [
      { label: 'Positive (+)', pattern: 'I/You/We/They + have + V3  |  He/She/It + has + V3', example: 'She has read three books.' },
      { label: 'Negative (−)', pattern: 'Subject + haven’t / hasn’t + V3 (+ yet)', example: 'I haven’t finished yet.' },
      { label: 'Question (?)', pattern: 'Have / Has + Subject + (ever) + V3?', example: 'Have you ever seen a whale?' },
      { label: 'Duration', pattern: 'have/has + V3 + for (length) / since (start point)', example: 'We have lived here since 2022.' },
    ],
    examples: [
      { sentence: 'I have practiced twenty new Action Verbs this week.', highlight: 'have practiced', note: 'Time period "this week" is still open' },
      { sentence: 'Alex has already reviewed his essay checklist.', highlight: 'has already reviewed', note: 'Completed action with present result' },
      { sentence: 'Have they ever visited the coastal nature reserve?', highlight: 'Have ... visited', note: 'Life experience question with "ever"' },
    ],
    commonMistake: {
      wrong: 'I have went to the science museum yesterday.',
      right: 'I went to the science museum yesterday. / I have been to the museum.',
      why: 'Specific finished time ("yesterday") requires Simple Past ("went"), not have/has; also past participle of go is "gone/been".',
    },
    practice: [
      {
        id: 'pp_q1',
        type: 'choice',
        prompt: 'She _____ three illustrated Storyberries books so far.',
        options: ['has read', 'have read', 'was read', 'has reading'],
        correctAnswer: 'has read',
        explanation: 'Singular "She" uses "has" + past participle "read".',
      },
      {
        id: 'pp_q2',
        type: 'fill',
        prompt: 'Fill in "have" or "has": We _____ learned many new words!',
        correctAnswer: 'have',
        explanation: 'Plural subject "We" uses "have".',
      },
      {
        id: 'pp_q3',
        type: 'choice',
        prompt: 'Dasher has practiced phonics here _____ six months.',
        options: ['for', 'since', 'ago', 'during'],
        correctAnswer: 'for',
        explanation: 'Use "for" before a length of time ("six months"), and "since" before a starting point.',
      },
      {
        id: 'pp_q4',
        type: 'fill',
        prompt: 'Type the past participle of "write": Have you _____ your story ending yet?',
        correctAnswer: 'written',
        explanation: 'Irregular verb: write → wrote → written.',
      },
      {
        id: 'pp_q5',
        type: 'choice',
        prompt: 'Which sentence is completely accurate?',
        options: [
          'They have already packed their picnic basket.',
          'They have already packed their basket yesterday.',
          'She have seen that movie twice.',
          'Has you finished your homework?',
        ],
        correctAnswer: 'They have already packed their picnic basket.',
        explanation: 'Already pairs cleanly with have + past participle when no finished past time is stated.',
      },
    ],
  },
  {
    id: 'past-perfect',
    title: 'Past Perfect',
    shortLabel: 'Past Perfect',
    badge: 'Before Another Past',
    category: 'Verb Tenses',
    level: 'B1–C2',
    ageGroups: ['11-13', '14-17', '18+'],
    howToUseBullets: [
      'Use had + past participle to show which past event happened FIRST before another past action.',
      'Pair it clearly with Simple Past for the second (later) event ("By the time we arrived, the show had started").',
      'Works for every subject—I, you, he, she, it, we, and they all use "had".',
    ],
    spokenSummary:
      'Whenever you tell a story about two events in the past and want to make it crystal clear which one happened earlier, reach for Past Perfect: had plus the past participle. For example, "When we reached the pond, the little frog had already hopped onto the lily pad." Every single subject uses had!',
    formula: 'Subject + had + Past Participle (earlier past)',
    formulas: [
      { label: 'Positive (+)', pattern: 'Subject + had + Past Participle (V3)', example: 'She had studied the map before leaving.' },
      { label: 'Negative (−)', pattern: 'Subject + hadn’t + Past Participle', example: 'He hadn’t heard that word before.' },
      { label: 'Question (?)', pattern: 'Had + Subject + Past Participle?', example: 'Had they left before the rain began?' },
      { label: 'Timeline Pair', pattern: 'Simple Past (later) + after / because + had + V3 (earlier)', example: 'We smiled because we had practiced well.' },
    ],
    examples: [
      { sentence: 'By the time we reached the beach, the dolphin had disappeared.', highlight: 'had disappeared', note: 'Happened earlier than "reached"' },
      { sentence: 'Nayyira felt calm because she had reviewed her spelling notes.', highlight: 'had reviewed', note: 'Earlier cause in the past' },
      { sentence: 'Had the train already departed when you arrived at the station?', highlight: 'Had ... departed', note: 'Invert Had + subject for questions' },
    ],
    commonMistake: {
      wrong: 'When we got to the picnic, everyone ate all the sandwiches already.',
      right: 'When we got to the picnic, everyone had eaten all the sandwiches already.',
      why: 'Use "had eaten" to clarify eating happened before arriving.',
    },
    practice: [
      {
        id: 'pperf_q1',
        type: 'choice',
        prompt: 'By the time the storm arrived, the campers _____ their tent.',
        options: ['had pitched', 'have pitched', 'were pitch', 'had pitching'],
        correctAnswer: 'had pitched',
        explanation: 'Setting up the tent happened earlier than the storm arriving → had + V3.',
      },
      {
        id: 'pperf_q2',
        type: 'fill',
        prompt: 'Complete with one helper word: She _____ never seen snow before her trip north.',
        correctAnswer: 'had',
        explanation: 'Before a past trip, use "had" + never + past participle.',
      },
      {
        id: 'pperf_q3',
        type: 'choice',
        prompt: 'He felt relieved because he _____ all his spelling errors.',
        options: ['had corrected', 'has corrected', 'corrects', 'was correct'],
        correctAnswer: 'had corrected',
        explanation: 'Correcting happened earlier than feeling relieved in the past.',
      },
      {
        id: 'pperf_q4',
        type: 'fill',
        prompt: 'Type the past participle of "go": When I called, Maya had already _____ home.',
        correctAnswer: 'gone',
        explanation: 'Use past participle "gone" after "had": had already gone.',
      },
      {
        id: 'pperf_q5',
        type: 'choice',
        prompt: '_____ you saved your document before the computer restarted?',
        options: ['Had', 'Did', 'Were', 'Have'],
        correctAnswer: 'Had',
        explanation: 'Invert "Had" before "you" with past participle "saved".',
      },
    ],
  },
  {
    id: 'future-forms',
    title: 'Future (Going To / Will)',
    shortLabel: 'Future Forms',
    badge: 'Plans & Promises',
    category: 'Verb Tenses',
    level: 'A2–B2',
    ageGroups: ['7-11', '11-13', '14-17', '18+'],
    howToUseBullets: [
      'Use am/is/are + going to for plans already decided before speaking ("We are going to visit the zoo tomorrow").',
      'Use will for quick spontaneous decisions, helpful offers, promises, and general predictions.',
      'Always keep the main verb in its clean base form after both "will" and "going to".',
    ],
    spokenSummary:
      'English gives you two clean ways to talk about the future! Choose going to when you already made the plan ahead of time, like "I am going to write three paragraphs tonight." Choose will when you decide right on the spot, make a warm promise, or predict something—and always follow will with a clean base verb.',
    formula: 'will + Base Verb  |  am/is/are + going to + Base Verb',
    formulas: [
      { label: 'Will (+)', pattern: 'Subject + will + Base Verb', example: 'I will help you carry those books.' },
      { label: 'Will (− / ?)', pattern: 'Subject + won’t + Verb  |  Will + Subject + Verb?', example: 'Will she join us? / She won’t be late.' },
      { label: 'Going To (+)', pattern: 'Subject + am/is/are + going to + Base Verb', example: 'We are going to visit a waterfall.' },
      { label: 'Going To (− / ?)', pattern: 'am/is/are + not + going to + V  |  Am/Is/Are + S + going to + V?', example: 'Are you going to practice tonight?' },
    ],
    examples: [
      { sentence: 'I am going to write three paragraphs tonight.', highlight: 'am going to write', note: 'Pre-decided study plan' },
      { sentence: 'Don’t worry—I will help you carry those heavy books.', highlight: 'will help', note: 'Quick helpful offer' },
      { sentence: 'They won’t forget their umbrellas if dark clouds gather.', highlight: "won't forget", note: 'Negative of will is won’t' },
    ],
    commonMistake: {
      wrong: 'She will goes to the library after lunch.',
      right: 'She will go to the library after lunch.',
      why: 'Always follow "will" with the pure base verb (no -s or -ed).',
    },
    practice: [
      {
        id: 'fut_q1',
        type: 'choice',
        prompt: 'That bag looks heavy! Wait—I _____ hold the door for you.',
        options: ['will', 'am go to', 'going to', 'wills'],
        correctAnswer: 'will',
        explanation: 'Spontaneous helpful offer made right now → "will".',
      },
      {
        id: 'fut_q2',
        type: 'fill',
        prompt: 'Complete with one word: Next week we are _____ to visit a waterfall.',
        correctAnswer: 'going',
        explanation: '"are going to" expresses a planned trip.',
      },
      {
        id: 'fut_q3',
        type: 'choice',
        prompt: 'Which negative future sentence is accurate?',
        options: [
          "Don't worry, I won't drop the glass.",
          "Don't worry, I won't drops the glass.",
          "Don't worry, I amn't going to drop.",
          "Don't worry, I not will drop it.",
        ],
        correctAnswer: "Don't worry, I won't drop the glass.",
        explanation: 'Use won’t (= will not) + base verb "drop".',
      },
      {
        id: 'fut_q4',
        type: 'fill',
        prompt: 'Complete the question: _____ they arrive on time tomorrow morning?',
        correctAnswer: 'Will',
        explanation: 'Start future predictions/questions with "Will".',
      },
      {
        id: 'fut_q5',
        type: 'choice',
        prompt: 'Look at those dark gray clouds! It is _____ rain soon.',
        options: ['going to', 'will to', 'go to', 'going'],
        correctAnswer: 'going to',
        explanation: 'Present visual evidence (dark clouds) pairs naturally with "is going to".',
      },
    ],
  },
  {
    id: 'zero-conditional',
    title: 'Zero Conditional (Facts & Habits)',
    shortLabel: 'Zero Conditional',
    badge: 'Always True',
    category: 'Connectors & Clauses',
    level: 'A2–B1',
    ageGroups: ['7-11', '11-13', '14-17', '18+'],
    howToUseBullets: [
      'Use Zero Conditional for scientific facts, rules, and habits that ALWAYS produce the same result.',
      'Both the "if / when" condition and the result use Simple Present.',
      'Put a comma when the "if" clause comes first; skip the comma when "if" sits in the middle.',
    ],
    spokenSummary:
      'Zero Conditional is your rule-and-science conditional! Whenever one thing always causes another—every single time—put Simple Present in both halves. For example: "If you heat ice, it melts," or "If students read aloud daily, their fluency improves."',
    formula: 'If / When + Simple Present, Simple Present',
    formulas: [
      { label: 'If-First', pattern: 'If + Subject + Present Simple, Subject + Present Simple', example: 'If you heat ice, it melts.' },
      { label: 'Result-First', pattern: 'Subject + Present Simple + if + Subject + Present Simple', example: 'Ice melts if you heat it.' },
      { label: 'Negative', pattern: 'If + don’t/doesn’t + V, ... don’t/doesn’t + V', example: 'If plants don’t get water, they dry out.' },
      { label: 'When Swap', pattern: 'When + Present Simple, Present Simple', example: 'When the bell rings, class begins.' },
    ],
    examples: [
      { sentence: 'If students read aloud daily, their fluency improves.', highlight: 'read ... improves', note: 'Always true habit/result' },
      { sentence: 'If you mix blue and yellow paint, you get green.', highlight: 'mix ... get', note: 'General scientific/art fact' },
      { sentence: 'Frogs jump into the pond if they hear loud footsteps.', highlight: 'jump ... hear', note: 'No comma when if is in the middle' },
    ],
    commonMistake: {
      wrong: 'If you will freeze water, it turns into ice.',
      right: 'If you freeze water, it turns into ice.',
      why: 'Zero Conditional describes what is always true—keep both verbs in Simple Present.',
    },
    practice: [
      {
        id: 'zc_q1',
        type: 'choice',
        prompt: 'If you drop an apple from a high branch, it _____ down.',
        options: ['falls', 'will fell', 'fell', 'falling'],
        correctAnswer: 'falls',
        explanation: 'Gravity is an always-true scientific fact → Simple Present "falls".',
      },
      {
        id: 'zc_q2',
        type: 'fill',
        prompt: 'Complete the Zero Conditional fact: If plants _____ (get) sunlight, they grow.',
        correctAnswer: 'get',
        explanation: 'Plural "plants" takes base Simple Present "get".',
      },
      {
        id: 'zc_q3',
        type: 'choice',
        prompt: 'When water reaches 0 degrees Celsius, it _____.',
        options: ['freezes', 'froze', 'is freeze', 'would freeze'],
        correctAnswer: 'freezes',
        explanation: 'Singular "it" takes -s: freezes.',
      },
      {
        id: 'zc_q4',
        type: 'fill',
        prompt: 'Type the missing verb: If she _____ (drink) warm milk at night, she sleeps better.',
        correctAnswer: 'drinks',
        explanation: 'Singular "she" takes -s in Simple Present: drinks.',
      },
      {
        id: 'zc_q5',
        type: 'choice',
        prompt: 'Which sentence is punctuated accurately?',
        options: [
          'If you press play, the story begins.',
          'If you press play the story begins.',
          'The story begins, if you press play.',
          'If you will press play, the story begins.',
        ],
        correctAnswer: 'If you press play, the story begins.',
        explanation: 'Put a comma after an opening "If" clause, and keep both verbs in Simple Present.',
      },
    ],
  },
  {
    id: 'first-conditional',
    title: 'First Conditional (Real Future)',
    shortLabel: '1st Conditional',
    badge: 'Likely Future',
    category: 'Connectors & Clauses',
    level: 'A2–B2',
    ageGroups: ['7-11', '11-13', '14-17', '18+'],
    howToUseBullets: [
      'Use First Conditional for real, likely situations in the future ("If it rains tomorrow, we will stay inside").',
      'Put Simple Present inside the "if" clause, and will / won’t / can / should + base verb in the result.',
      'Never put "will" directly after "if" in standard conditional sentences.',
    ],
    spokenSummary:
      'Use First Conditional when talking about real future possibilities! Put Simple Present inside the if-part—never will—and save will or won’t for the result clause. Listen to how smooth that sounds: "If we practice dictation today, we will spell with greater confidence tomorrow."',
    formula: 'If + Simple Present, ... will / won’t + Base Verb',
    formulas: [
      { label: 'Positive (+)', pattern: 'If + Present Simple, Subject + will + Base Verb', example: 'If it rains, we will read inside.' },
      { label: 'Negative (−)', pattern: 'If + don’t/doesn’t + V, Subject + won’t + V', example: 'If you don’t hurry, you’ll miss the bus.' },
      { label: 'Question (?)', pattern: 'What will + Subject + Base Verb + if + Present?', example: 'What will you do if it snows?' },
      { label: 'Modal Variant', pattern: 'If + Present Simple, Subject + can / might / should + V', example: 'If you finish early, you can play.' },
    ],
    examples: [
      { sentence: 'If we practice dictation daily, we will spell with greater confidence.', highlight: 'practice ... will spell', note: 'Present in if-clause; will in result' },
      { sentence: 'She will join the reading club if she finishes her essay early.', highlight: 'will join ... finishes', note: 'Result first, no comma needed' },
      { sentence: 'If Dasher doesn’t rush, he can blend every digraph clearly.', highlight: "doesn't rush ... can blend", note: 'Modal "can" works in result clause' },
    ],
    commonMistake: {
      wrong: 'If it will rain tomorrow, we will stay inside.',
      right: 'If it rains tomorrow, we will stay inside.',
      why: 'Keep "will" out of the "if" clause—use Simple Present ("rains") after "If".',
    },
    practice: [
      {
        id: 'c1_q1',
        type: 'choice',
        prompt: 'If you _____ this dialogue twice, you will notice the intonation.',
        options: ['play', 'will play', 'played', 'playing'],
        correctAnswer: 'play',
        explanation: 'First conditional uses Simple Present inside the "if" clause.',
      },
      {
        id: 'c1_q2',
        type: 'fill',
        prompt: 'Complete the result: If teams collaborate well, projects _____ succeed.',
        correctAnswer: 'will',
        explanation: 'Use "will" before the base verb in the First Conditional result.',
      },
      {
        id: 'c1_q3',
        type: 'choice',
        prompt: 'If Mia _____ early tomorrow, we will walk through the forest.',
        options: ['wakes up', 'will wake up', 'woke up', 'waking up'],
        correctAnswer: 'wakes up',
        explanation: 'Singular "Mia" takes Simple Present "wakes up" in the if-clause.',
      },
      {
        id: 'c1_q4',
        type: 'fill',
        prompt: 'Type the negative contraction: If we don’t water the garden, the flowers _____ bloom.',
        correctAnswer: "won't",
        acceptableAnswers: ['will not', "won't"],
        explanation: 'Use won’t (will not) + base verb "bloom" for the future result.',
      },
      {
        id: 'c1_q5',
        type: 'choice',
        prompt: 'What _____ if the ferry is delayed by fog?',
        options: ['will we do', 'do we will', 'did we do', 'would we will'],
        correctAnswer: 'will we do',
        explanation: 'First Conditional questions invert "will + subject + base verb".',
      },
    ],
  },
  {
    id: 'second-conditional',
    title: 'Second Conditional (Imaginary Now)',
    shortLabel: '2nd Conditional',
    badge: 'Unreal / Dreams',
    category: 'Connectors & Clauses',
    level: 'B1–C1',
    ageGroups: ['11-13', '14-17', '18+'],
    howToUseBullets: [
      'Use Second Conditional for imaginary, unlikely, or impossible situations right now or in the future.',
      'Put Simple Past inside the "if" clause, and would / could / might + base verb in the result.',
      'For the verb "be", formal and exam English prefers "were" for all subjects ("If I were you...").',
    ],
    spokenSummary:
      'Now let’s step into imagination with the Second Conditional! Use it for dreams, polite advice, or "what if" situations that aren’t real right now. Put Simple Past inside the if-clause—and use "were" instead of "was" in phrases like "If I were you"—then pair it with would or could plus a base verb.',
    formula: 'If + Simple Past (or were), ... would / could + Base Verb',
    formulas: [
      { label: 'Positive (+)', pattern: 'If + Past Simple, Subject + would + Base Verb', example: 'If I had wings, I would fly over cliffs.' },
      { label: 'If I Were', pattern: 'If + Subject + were ..., Subject + would + Base Verb', example: 'If I were you, I would read it aloud.' },
      { label: 'Negative (−)', pattern: 'If + didn’t + V, Subject + wouldn’t + Base Verb', example: 'If it didn’t rain so much, we wouldn’t stay inside.' },
      { label: 'Question (?)', pattern: 'What would + Subject + Base Verb + if + Past Simple?', example: 'What would you write if you met a dolphin?' },
    ],
    examples: [
      { sentence: 'If I had a sailboat, I would explore the blue ocean.', highlight: 'had ... would explore', note: 'Imaginary situation right now' },
      { sentence: 'If I were you, I would check every double letter carefully.', highlight: 'were ... would check', note: 'Classic advice with "If I were you"' },
      { sentence: 'Cities could mitigate floods faster if planners planted more trees.', highlight: 'could mitigate ... planted', note: '"could" expresses imaginary ability' },
    ],
    commonMistake: {
      wrong: 'If I would have more time, I will learn three languages.',
      right: 'If I had more time, I would learn three languages.',
      why: 'Never put "would" in the "if" clause—use Past Simple ("had") after "if", and "would" in the result.',
    },
    practice: [
      {
        id: 'c2_q1',
        type: 'choice',
        prompt: 'If I _____ a million dollars, I would build a community library.',
        options: ['had', 'have', 'would have', 'having'],
        correctAnswer: 'had',
        explanation: 'Second Conditional uses Simple Past ("had") inside the imaginary "if" clause.',
      },
      {
        id: 'c2_q2',
        type: 'fill',
        prompt: 'Complete the formal advice: If I _____ you, I would practice five words before sleep.',
        correctAnswer: 'were',
        explanation: 'In Second Conditional advice, use "were" for all subjects: If I were you.',
      },
      {
        id: 'c2_q3',
        type: 'choice',
        prompt: 'If dogs could talk, what _____ say first?',
        options: ['would they', 'will they', 'did they', 'they would'],
        correctAnswer: 'would they',
        explanation: 'In questions, invert "would + subject" in the result clause.',
      },
      {
        id: 'c2_q4',
        type: 'fill',
        prompt: 'Complete the result: If everyone collaborated kindly, the neighborhood _____ feel warmer.',
        correctAnswer: 'would',
        acceptableAnswers: ['would', 'could', 'might'],
        explanation: 'Use "would" (or "could"/"might") + base verb in the Second Conditional result.',
      },
      {
        id: 'c2_q5',
        type: 'choice',
        prompt: 'Which sentence expresses an unreal / imaginary present situation?',
        options: [
          "If he didn't live so far away, we would visit every day.",
          "If he doesn't live far away, we will visit every day.",
          "If he won't live far away, we visit every day.",
          "If he hadn't lived far away, we visit every day.",
        ],
        correctAnswer: "If he didn't live so far away, we would visit every day.",
        explanation: "didn't live (Past Simple) + would visit (would + base verb).",
      },
    ],
  },
  {
    id: 'third-conditional',
    title: 'Third Conditional (Past Regrets)',
    shortLabel: '3rd Conditional',
    badge: 'Unreal Past',
    category: 'Connectors & Clauses',
    level: 'B2–C2',
    ageGroups: ['14-17', '18+'],
    howToUseBullets: [
      'Use Third Conditional to imagine how an already-finished past event could have turned out differently.',
      'Put Past Perfect (had + past participle) inside the "if" clause, and would/could have + past participle in the result.',
      'Never use "would have" inside the "if" clause itself.',
    ],
    spokenSummary:
      'The Third Conditional is our time-machine conditional for looking back at the past! Because the moment is already over, we use Past Perfect—had plus past participle—inside the if-clause, and would have plus past participle in the result. For example: "If we had left five minutes earlier, we would have caught the ferry."',
    formula: 'If + had + Past Participle, ... would / could have + Past Participle',
    formulas: [
      { label: 'Positive (+)', pattern: 'If + had + V3, Subject + would have + V3', example: 'If she had studied, she would have passed.' },
      { label: 'Negative (−)', pattern: 'If + hadn’t + V3, Subject + wouldn’t have + V3', example: 'If it hadn’t rained, we wouldn’t have stayed in.' },
      { label: 'Question (?)', pattern: 'What would + S + have + V3 + if + had + V3?', example: 'What would you have done if you had seen it?' },
      { label: 'Could / Might', pattern: 'If + had + V3, S + could / might have + V3', example: 'We could have finished if we had started earlier.' },
    ],
    examples: [
      { sentence: 'If we had left earlier, we would have caught the morning train.', highlight: 'had left ... would have caught', note: 'Imagining a different finished past' },
      { sentence: 'If he hadn’t checked his spelling, he would have missed two errors.', highlight: "hadn't checked ... would have missed", note: 'Negative past condition' },
      { sentence: 'The team might have won if the storm hadn’t stopped the match.', highlight: "might have won ... hadn't stopped", note: '"might have" shows a past possibility' },
    ],
    commonMistake: {
      wrong: 'If I would have known about the quiz, I would have studied.',
      right: 'If I had known about the quiz, I would have studied.',
      why: 'Use "had + past participle" inside the "if" clause—keep "would have" only in the result clause.',
    },
    practice: [
      {
        id: 'c3_q1',
        type: 'choice',
        prompt: 'If Nayyira _____ an umbrella, she would not have gotten wet.',
        options: ['had brought', 'would bring', 'has brought', 'brought'],
        correctAnswer: 'had brought',
        explanation: 'Third Conditional uses Past Perfect ("had brought") in the "if" clause.',
      },
      {
        id: 'c3_q2',
        type: 'fill',
        prompt: 'Complete with one word: If they had practiced more, they _____ have won the trophy.',
        correctAnswer: 'would',
        acceptableAnswers: ['would', 'could', 'might'],
        explanation: 'Result clause uses would / could / might + have + past participle.',
      },
      {
        id: 'c3_q3',
        type: 'choice',
        prompt: 'If I hadn’t lost my keys, I would have _____ home on time.',
        options: ['arrived', 'arrive', 'arriving', 'arrives'],
        correctAnswer: 'arrived',
        explanation: 'Follow "would have" with the past participle: arrived.',
      },
      {
        id: 'c3_q4',
        type: 'fill',
        prompt: 'Fix the verb: If we had _____ (see) the sign, we would have turned left.',
        correctAnswer: 'seen',
        explanation: 'Use past participle "seen" after "had": had seen.',
      },
      {
        id: 'c3_q5',
        type: 'choice',
        prompt: 'Which sentence is a grammatically accurate Third Conditional?',
        options: [
          'If he had listened closely, he would have heard the clue.',
          'If he would have listened closely, he heard the clue.',
          'If he listened closely, he would have heard the clue.',
          'If he had listened closely, he will have heard the clue.',
        ],
        correctAnswer: 'If he had listened closely, he would have heard the clue.',
        explanation: 'had + V3 in the if-clause pairs with would have + V3 in the result.',
      },
    ],
  },
  {
    id: 'articles-nouns',
    title: 'Articles & Nouns (a, an, the)',
    shortLabel: 'Articles & Nouns',
    badge: 'Clarity & Precision',
    category: 'Nouns & Modifiers',
    level: 'A1–B2',
    ageGroups: ['3-7', '7-11', '11-13', '14-17', '18+'],
    howToUseBullets: [
      'Use a before consonant sounds (a frog, a university) and an before vowel sounds (an astronaut, an hour).',
      'Use the when both speaker and listener know the exact specific thing.',
      'Never use a/an before plural nouns or uncountable nouns like water, advice, or music.',
    ],
    spokenSummary:
      'Listen to the first sound of a noun when choosing a or an! Use a before consonant sounds like a frog or a helpful book, and use an before vowel sounds like an eagle or an honest hour. Use the when pointing to one specific noun that both you and your listener already recognize.',
    formula: 'a + consonant sound  |  an + vowel sound  |  the + specific noun',
    formulas: [
      { label: 'Indefinite (a)', pattern: 'a + consonant sound (singular countable)', example: 'a friendly dolphin / a university' },
      { label: 'Indefinite (an)', pattern: 'an + vowel sound (singular countable)', example: 'an astronaut / an hour' },
      { label: 'Definite (the)', pattern: 'the + specific / known / unique noun', example: 'the sparkling ocean / the sun' },
      { label: 'Zero Article (Ø)', pattern: 'No article for general plurals & uncountables', example: 'Dolphins are smart. / Drink water.' },
    ],
    examples: [
      { sentence: 'I take a shower every morning after jogging.', highlight: 'a shower', note: 'Keep the article in "take a shower"' },
      { sentence: 'An astronaut floated calmly beside the space station.', highlight: 'An astronaut', note: '"astronaut" begins with a vowel sound' },
      { sentence: 'Fresh water is essential for resilient cities.', highlight: 'Fresh water', note: 'No "a" before uncountable nouns' },
    ],
    commonMistake: {
      wrong: 'After soccer practice, I take shower and drink a water.',
      right: 'After soccer practice, I take a shower and drink water.',
      why: 'Singular countable "shower" needs "a"; uncountable "water" takes no "a".',
    },
    practice: [
      {
        id: 'art_q1',
        type: 'choice',
        prompt: 'Look up! _____ eagle is soaring above the cliff.',
        options: ['A', 'An', 'Two', 'None'],
        correctAnswer: 'An',
        explanation: '"eagle" starts with a vowel sound /iː/, so use "An".',
      },
      {
        id: 'art_q2',
        type: 'fill',
        prompt: 'Fill the missing article: Remember to take _____ bath before bed.',
        correctAnswer: 'a',
        explanation: '"bath" starts with consonant /b/, so say "take a bath".',
      },
      {
        id: 'art_q3',
        type: 'choice',
        prompt: 'Wait just _____ hour before the storm clears!',
        options: ['an', 'a', 'the a', 'any'],
        correctAnswer: 'an',
        explanation: 'The "h" in "hour" is silent, so it starts with a vowel sound → an hour.',
      },
      {
        id: 'art_q4',
        type: 'fill',
        prompt: 'Complete with one article: _____ moon looked silver above the quiet pond.',
        correctAnswer: 'The',
        explanation: 'There is one unique moon in our sky, so use "The".',
      },
      {
        id: 'art_q5',
        type: 'choice',
        prompt: 'Which sentence uses articles accurately?',
        options: [
          'Ms. Maya gave us helpful advice about writing.',
          'Ms. Maya gave us an helpful advice about writing.',
          'Ms. Maya gave us a advices about writing.',
          'Ms. Maya gave us the an advice.',
        ],
        correctAnswer: 'Ms. Maya gave us helpful advice about writing.',
        explanation: '"advice" is uncountable—never add a/an or plural -s.',
      },
    ],
  },
  {
    id: 'pronouns-possessives',
    title: 'Pronouns & Possessives',
    shortLabel: 'Pronouns & Possessives',
    badge: 'Ownership & Reference',
    category: 'Nouns & Modifiers',
    level: 'A1–B1',
    ageGroups: ['3-7', '7-11', '11-13', '14-17', '18+'],
    howToUseBullets: [
      'Use subject pronouns (I, he, she, we, they) before verbs and object pronouns (me, him, her, us, them) after verbs or prepositions.',
      'Use possessive determiners before nouns (my, your, its, their) and standalone possessives without nouns (mine, yours, theirs).',
      'Never add an apostrophe to possessive pronouns: its, yours, ours, theirs ("it’s" always means "it is").',
    ],
    spokenSummary:
      'Think of pronouns by their job in the sentence! Subject pronouns like I, she, and they lead the action before the verb, while object pronouns like me, her, and them receive the action after a verb or a preposition like to or with. And remember the biggest trap in English: possessive i-t-s has NO apostrophe, because i-t-apostrophe-s always means it is.',
    formula: 'Subject (I/she/they) → Verb → Object (me/her/them)  |  Possessive: my/mine, its, their/theirs',
    formulas: [
      { label: 'Subject Pronouns', pattern: 'I, you, he, she, it, we, they (+ Verb)', example: 'She and I read together.' },
      { label: 'Object Pronouns', pattern: '(Verb / Preposition +) me, you, him, her, it, us, them', example: 'Ms. Maya gave it to her and me.' },
      { label: 'Possessive + Noun', pattern: 'my, your, his, her, its, our, their + Noun', example: 'The puppy wagged its tail.' },
      { label: 'Standalone Possessive', pattern: 'mine, yours, his, hers, ours, theirs (NO apostrophe)', example: 'That green notebook is theirs.' },
    ],
    examples: [
      { sentence: 'The green frog blinked its bright eyes beside the pond.', highlight: 'its bright eyes', note: 'Possessive "its" has NO apostrophe' },
      { sentence: 'Ms. Maya handed the picture storybook to her and me.', highlight: 'to her and me', note: 'Object pronouns after preposition "to"' },
      { sentence: 'That yellow backpack is yours, and this green one is mine.', highlight: 'yours ... mine', note: 'Standalone possessives without nouns' },
    ],
    commonMistake: {
      wrong: 'The playful puppy wagged it’s fluffy tail at Leo and I.',
      right: 'The playful puppy wagged its fluffy tail at Leo and me.',
      why: 'Use "its" (no apostrophe) for ownership, and object pronoun "me" after preposition "at".',
    },
    practice: [
      {
        id: 'pron_q1',
        type: 'choice',
        prompt: 'Look at that dolphin—_____ fin gleamed in the sunlight!',
        options: ['its', "it's", 'its’', 'they'],
        correctAnswer: 'its',
        explanation: 'Ownership by the dolphin uses "its" with no apostrophe.',
      },
      {
        id: 'pron_q2',
        type: 'fill',
        prompt: 'Choose "I" or "me": Coach Leo gave spelling badges to Dasher and _____.',
        correctAnswer: 'me',
        explanation: 'After a preposition ("to"), always use the object pronoun "me".',
      },
      {
        id: 'pron_q3',
        type: 'choice',
        prompt: 'Are these flashcards yours or _____?',
        options: ['theirs', "their's", 'them', 'their'],
        correctAnswer: 'theirs',
        explanation: 'Standalone possessive pronoun "theirs" needs no noun and no apostrophe.',
      },
      {
        id: 'pron_q4',
        type: 'fill',
        prompt: 'Choose "she" or "her": Nayyira and _____ practiced the dialogue together.',
        correctAnswer: 'she',
        explanation: 'Before the verb "practiced", use subject pronoun "she".',
      },
      {
        id: 'pron_q5',
        type: 'choice',
        prompt: '_____ raining outside, so let’s keep our boots by the door.',
        options: ["It's", 'Its', 'Its’', 'Their'],
        correctAnswer: "It's",
        explanation: 'Short for "It is raining" → use the contraction "It’s".',
      },
    ],
  },
  {
    id: 'adjectives-adverbs',
    title: 'Adjectives & Adverbs',
    shortLabel: 'Adjectives & Adverbs',
    badge: 'Vivid Description',
    category: 'Nouns & Modifiers',
    level: 'A1–B2',
    ageGroups: ['7-11', '11-13', '14-17', '18+'],
    howToUseBullets: [
      'Adjectives describe nouns and people ("a courageous explorer", "a quiet room") and stay the same for plural nouns.',
      'Adverbs describe verbs, adjectives, or frequency ("spoke calmly", "usually read", "ran quickly").',
      'Watch irregular pairs: adjective "good" describes nouns, while adverb "well" describes how an action happens.',
    ],
    spokenSummary:
      'Think of adjectives and adverbs as two different paintbrushes! Adjectives describe nouns—telling us what a person, animal, or place is like, such as a quiet room or a brave coach. Adverbs describe actions, showing how, when, or how often something happens—often ending in l-y like quietly or usually.',
    formula: 'Adjective + Noun (beautiful song)  |  Verb + Adverb (sang beautifully)',
    formulas: [
      { label: 'Adjective Job', pattern: 'Adjective + Noun  |  Be/Feel/Look + Adjective', example: 'The quiet audience felt calm.' },
      { label: 'Manner Adverb', pattern: 'Action Verb + Adverb (-ly / irregular: well, fast)', example: 'Everyone clapped joyfully.' },
      { label: 'Frequency Adverb', pattern: 'Subject + always/usually/often + Main Verb', example: 'We usually practice at 4 PM.' },
      { label: 'Comparatives', pattern: '-er / more + Adj/Adv + than  |  -est / most', example: 'Cheetahs run faster than lions.' },
    ],
    examples: [
      { sentence: 'The quiet audience listened quietly until the final note.', highlight: 'quiet ... quietly', note: '"quiet" describes audience; "quietly" describes listened' },
      { sentence: 'We usually practice five spelling words after dinner.', highlight: 'usually', note: 'Frequency adverb goes before main verb' },
      { sentence: 'She writes clearly and reads really well aloud.', highlight: 'clearly ... well', note: 'Use "well" (not "good") after action verbs' },
    ],
    commonMistake: {
      wrong: 'Everyone clapped joyful and sang really good.',
      right: 'Everyone clapped joyfully and sang really well.',
      why: 'Use adverbs ("joyfully", "well") to modify action verbs ("clapped", "sang").',
    },
    practice: [
      {
        id: 'adj_q1',
        type: 'choice',
        prompt: 'Nayyira explained her story idea _____ so the whole table understood.',
        options: ['clear', 'clearly', 'clearness', 'clearing'],
        correctAnswer: 'clearly',
        explanation: '"explained" is an action verb, so modify it with the adverb "clearly".',
      },
      {
        id: 'adj_q2',
        type: 'fill',
        prompt: 'Turn "quick" into an adverb: The dolphin swam _____ through the waves.',
        correctAnswer: 'quickly',
        explanation: 'Add -ly to describe how the dolphin swam: quickly.',
      },
      {
        id: 'adj_q3',
        type: 'choice',
        prompt: 'Our team played very _____ in the second half.',
        options: ['well', 'good', 'goodly', 'betterly'],
        correctAnswer: 'well',
        explanation: 'Modify the action verb "played" with the irregular adverb "well".',
      },
      {
        id: 'adj_q4',
        type: 'fill',
        prompt: 'Turn "happy" into an adverb: The puppy wagged its tail _____.',
        correctAnswer: 'happily',
        explanation: 'Change final -y to -i before adding -ly: happily.',
      },
      {
        id: 'adj_q5',
        type: 'choice',
        prompt: 'The hot soup smelled _____ across the cozy kitchen.',
        options: ['delicious', 'deliciously', 'delicacy', 'more deliciously'],
        correctAnswer: 'delicious',
        explanation: 'Linking sense verbs (smell, taste, look, feel) pair with adjectives ("delicious").',
      },
    ],
  },
  {
    id: 'prepositions-time-place',
    title: 'Prepositions (in, on, at)',
    shortLabel: 'Prepositions',
    badge: 'Time & Place',
    category: 'Nouns & Modifiers',
    level: 'A1–B2',
    ageGroups: ['7-11', '11-13', '14-17', '18+'],
    howToUseBullets: [
      'Think big-to-small: IN for wide spaces/months/years, ON for surfaces/days/dates, AT for exact spots/clock times.',
      'Always double-check fixed phrases ("at night", "in the morning", "on weekends" US / "at the weekend" UK).',
      'Use "for" + length of time ("for two hours") vs. "during" + noun event ("during the thunderstorm").',
    ],
    spokenSummary:
      'Think of in, on, and at like zooming a camera lens from wide to sharp! Use in for big containers, cities, months, and years; use on for flat surfaces, streets, and specific days like Saturday; and use at for exact spots or clock times like at 4:30 PM.',
    formula: 'IN (months/rooms)  ·  ON (days/surfaces)  ·  AT (clock time/exact point)',
    formulas: [
      { label: 'Time: IN / ON / AT', pattern: 'in (years/months/morning) · on (days/dates) · at (clock time/night)', example: 'at 4:30 PM on Saturday morning' },
      { label: 'Place: IN / ON / AT', pattern: 'in (enclosed space/city) · on (surface) · at (exact address/point)', example: 'on a lily pad in the park' },
      { label: 'Movement', pattern: 'into (inside) · onto (surface) · across (side to side)', example: 'leaped into the ocean' },
      { label: 'Time Span', pattern: 'for + duration · since + start time · until + endpoint', example: 'laughed for twenty minutes' },
    ],
    examples: [
      { sentence: 'I usually practice spelling at 4:30 PM on Saturdays.', highlight: 'at 4:30 PM on Saturdays', note: 'at + exact time; on + day' },
      { sentence: 'Two dolphins leaped gracefully in the sparkling ocean.', highlight: 'in the sparkling ocean', note: 'Contained inside a wide space' },
      { sentence: 'We stayed cozy indoors during the loud thunderstorm.', highlight: 'during the loud thunderstorm', note: 'during + noun event' },
    ],
    commonMistake: {
      wrong: 'We played soccer in Saturday morning and went home on night.',
      right: 'We played soccer on Saturday morning and went home at night.',
      why: 'Named days ("Saturday morning") take "on"; the fixed phrase is "at night".',
    },
    practice: [
      {
        id: 'prep_q1',
        type: 'choice',
        prompt: 'Our reading club starts _____ nine o’clock.',
        options: ['in', 'on', 'at', 'by'],
        correctAnswer: 'at',
        explanation: 'Exact clock times take "at".',
      },
      {
        id: 'prep_q2',
        type: 'fill',
        prompt: 'Complete: The frog sat _____ a green lily pad.',
        correctAnswer: 'on',
        explanation: 'Resting on top of a surface takes "on".',
      },
      {
        id: 'prep_q3',
        type: 'choice',
        prompt: 'My cousin’s birthday celebration is _____ July 14th.',
        options: ['on', 'in', 'at', 'to'],
        correctAnswer: 'on',
        explanation: 'Specific calendar dates always take "on".',
      },
      {
        id: 'prep_q4',
        type: 'fill',
        prompt: 'Fill in "in", "on", or "at": Many owls hunt quietly _____ night.',
        correctAnswer: 'at',
        explanation: 'Always say "in the morning / afternoon / evening", but "at night".',
      },
      {
        id: 'prep_q5',
        type: 'choice',
        prompt: 'Fresh flowers bloom across the meadow _____ spring.',
        options: ['in', 'on', 'at', 'until'],
        correctAnswer: 'in',
        explanation: 'Seasons, months, and years use "in".',
      },
    ],
  },
  {
    id: 'modals-can-should-must',
    title: 'Modals (can, should, must)',
    shortLabel: 'Modals',
    badge: 'Ability & Advice',
    category: 'Modals & Questions',
    level: 'A1–B2',
    ageGroups: ['3-7', '7-11', '11-13', '14-17', '18+'],
    howToUseBullets: [
      'Use can/could for ability and polite requests, should for helpful advice, must/have to for strong necessity, and may/might for possibility.',
      'Never add -s, -ed, or "to" directly after a modal ("She can swim", never "She can to swims").',
      'Watch negative meanings: "mustn’t" means forbidden, while "don’t have to" means not necessary.',
    ],
    spokenSummary:
      'Modal verbs—like can, could, should, must, and might—are the easiest helpers in English because they never change form! Whether you ask "Can you kick the football?" or say "She can swim fast," never add an s to a modal, and keep the main verb in its clean base form right after it with no "to" in between.',
    formula: 'Subject + Modal (can/could/should/must/might) + Base Verb',
    formulas: [
      { label: 'Positive (+)', pattern: 'Subject + can / should / must / might + Base Verb', example: 'Kuku can kick the football.' },
      { label: 'Negative (−)', pattern: 'Subject + can’t / shouldn’t / mustn’t + Base Verb', example: 'You shouldn’t skip your warm-up.' },
      { label: 'Question (?)', pattern: 'Can / Could / Should + Subject + Base Verb?', example: 'Can you play basketball? Yes, I can.' },
      { label: 'Obligation Contrast', pattern: 'mustn’t (forbidden) vs. don’t/doesn’t have to (optional)', example: 'You don’t have to rush.' },
    ],
    examples: [
      { sentence: 'Can you kick the football? Yes, I can!', highlight: 'Can you kick', note: 'Dasher 5 Unit 5 Sports modal question & answer' },
      { sentence: 'Could you help me find the dolphin storybook?', highlight: 'Could you help', note: 'Polite modal question' },
      { sentence: 'Teams must collaborate early to mitigate delays.', highlight: 'must collaborate', note: 'Base verb right after "must"' },
      { sentence: 'You don’t have to memorize everything tonight—just review five cards.', highlight: "don't have to memorize", note: 'Optional, not forbidden' },
    ],
    commonMistake: {
      wrong: 'He musts to finishes his homework before dinner.',
      right: 'He must finish his homework before dinner.',
      why: 'Never add -s to a modal, never put "to" after must/can/should, and keep the base verb clean.',
    },
    practice: [
      {
        id: 'mod_q1',
        type: 'choice',
        prompt: 'You look tired—you _____ drink some fresh water and rest.',
        options: ['should', 'shoulds', 'should to', 'musts'],
        correctAnswer: 'should',
        explanation: '"should" gives warm friendly advice and takes no extra endings.',
      },
      {
        id: 'mod_q2',
        type: 'fill',
        prompt: 'Complete politely: _____ you speak a little slower, please?',
        correctAnswer: 'Could',
        acceptableAnswers: ['Could', 'Can', 'Would'],
        explanation: '"Could you..." is polite and natural in any setting.',
      },
      {
        id: 'mod_q3',
        type: 'choice',
        prompt: 'Today is a holiday, so students _____ wake up at 6 AM.',
        options: ["don't have to", "mustn't", "can't to", "shouldn't to"],
        correctAnswer: "don't have to",
        explanation: '"don’t have to" means it is not necessary (optional).',
      },
      {
        id: 'mod_q4',
        type: 'fill',
        prompt: 'Fix the verb: Little frogs can _____ (jumps) high over the pond reeds.',
        correctAnswer: 'jump',
        explanation: 'Always follow "can" with the clean base verb "jump".',
      },
      {
        id: 'mod_q5',
        type: 'choice',
        prompt: 'Take an umbrella just in case—it _____ rain later this afternoon.',
        options: ['might', 'mights', 'might to', 'musts'],
        correctAnswer: 'might',
        explanation: 'Use "might" + base verb for uncertain possibility.',
      },
    ],
  },
  {
    id: 'passive-voice',
    title: 'Passive Voice (be + Past Participle)',
    shortLabel: 'Passive Voice',
    badge: 'Process & Focus',
    category: 'Modals & Questions',
    level: 'B1–C2',
    ageGroups: ['11-13', '14-17', '18+'],
    howToUseBullets: [
      'Use Passive Voice when the receiver/result is more important than who did the action, or when the doer is unknown.',
      'Build it in ANY tense with the matching form of "be" + Past Participle (is built, was written, will be shared).',
      'Add "by + person/agent" only when naming the doer adds helpful meaning.',
    ],
    spokenSummary:
      'In normal active sentences, the doer leads the sentence. In the Passive Voice, we flip the spotlight onto what received the action! Just combine the matching tense of "be"—like is, are, was, were, or will be—with a past participle like written, built, or discovered.',
    formula: 'Receiver + be (am/is/are/was/were/will be) + Past Participle (+ by Agent)',
    formulas: [
      { label: 'Present Passive', pattern: 'Subject + am / is / are + Past Participle', example: 'Storybooks are read worldwide.' },
      { label: 'Past Passive', pattern: 'Subject + was / were + Past Participle', example: 'The park bridge was built in 2021.' },
      { label: 'Future / Modal', pattern: 'Subject + will / can / must + be + Past Participle', example: 'Errors can be corrected easily.' },
      { label: 'Question (?)', pattern: 'Is / Are / Was / Were + Subject + Past Participle?', example: 'Was this song written by Maya?' },
    ],
    examples: [
      { sentence: 'Three new coastal parks were opened to protect neighborhoods.', highlight: 'were opened', note: 'Past passive focuses on the parks' },
      { sentence: 'Every spelling card is spoken aloud with natural intonation.', highlight: 'is spoken', note: 'Present passive process' },
      { sentence: 'These illustrated fables were written by classic storytellers.', highlight: 'were written by', note: '"by" introduces the creator' },
    ],
    commonMistake: {
      wrong: 'This cheerful storybook was wrote by a famous author.',
      right: 'This cheerful storybook was written by a famous author.',
      why: 'Passive Voice always uses the Past Participle ("written"), never Simple Past ("wrote").',
    },
    practice: [
      {
        id: 'pas_q1',
        type: 'choice',
        prompt: 'Hundreds of olive trees _____ in the city park last spring.',
        options: ['were planted', 'planted', 'was planted', 'are planting'],
        correctAnswer: 'were planted',
        explanation: 'Plural "trees" in the past passive requires "were" + past participle "planted".',
      },
      {
        id: 'pas_q2',
        type: 'fill',
        prompt: 'Type the past participle: English is _____ (speak) by learners in over 100 countries.',
        correctAnswer: 'spoken',
        explanation: 'speak → spoke → spoken (used after "is" in Passive Voice).',
      },
      {
        id: 'pas_q3',
        type: 'choice',
        prompt: 'All project guidelines will _____ tomorrow morning.',
        options: ['be shared', 'shared', 'are shared', 'be share'],
        correctAnswer: 'be shared',
        explanation: 'Future passive uses "will be" + past participle ("shared").',
      },
      {
        id: 'pas_q4',
        type: 'fill',
        prompt: 'Complete the past passive question: _____ the letter delivered before noon?',
        correctAnswer: 'Was',
        explanation: 'Singular "the letter" in past passive takes "Was".',
      },
      {
        id: 'pas_q5',
        type: 'choice',
        prompt: 'Important wildlife habitats must _____ for future generations.',
        options: ['be protected', 'protected', 'be protect', 'protecting'],
        correctAnswer: 'be protected',
        explanation: 'Modal passive uses "must be" + past participle ("protected").',
      },
    ],
  },
  {
    id: 'questions-negatives',
    title: 'Questions & Negatives',
    shortLabel: 'Questions & Negatives',
    badge: 'Do / Does / Did',
    category: 'Modals & Questions',
    level: 'A1–B1',
    ageGroups: ['3-7', '7-11', '11-13', '14-17', '18+'],
    howToUseBullets: [
      'Use Do / Does (present) or Did (past) to ask questions and make negatives with action verbs.',
      'After does / did / didn’t, always snap the main verb back to its plain base form ("Did he go?", never "Did he went?").',
      'When using "be" (am/is/are/was/were) or a modal (can/will), invert that word directly—do NOT add "do/did".',
    ],
    spokenSummary:
      'Think of questions and negatives as having two teams! Team Action Verbs calls in helper do, does, or did—and once that helper arrives, keep the main verb completely clean in its base form, like "Did she go?" or "He didn’t forget." Meanwhile, Team Be-Verb and Modals invert directly without do or did.',
    formula: 'Do/Does/Did + Subject + Base Verb?  |  Subject + don’t/doesn’t/didn’t + Base Verb',
    formulas: [
      { label: 'Present Question', pattern: '(Wh-) + Do / Does + Subject + Base Verb?', example: 'Where does Dasher practice?' },
      { label: 'Past Question', pattern: '(Wh-) + Did + Subject + Base Verb?', example: 'Did Country Mouse stay in the city?' },
      { label: 'Negatives', pattern: 'Subject + don’t / doesn’t / didn’t + Base Verb', example: 'He didn’t drop the letter r.' },
      { label: 'Be-Verb Inversion', pattern: '(Wh-) + Am/Is/Are/Was/Were + Subject ...?', example: 'Were they ready for kickoff?' },
    ],
    examples: [
      { sentence: 'Did Country Mouse stay in the noisy city kitchen?', highlight: 'Did ... stay', note: '"Did" shows past tense, so "stay" stays in base form' },
      { sentence: 'Dasher doesn’t drop the r in frog anymore!', highlight: "doesn't drop", note: 'Use "doesn’t" + base "drop"' },
      { sentence: 'Why were the friends laughing beside the sunny pond?', highlight: 'Why were', note: 'Invert "were" directly with continuous/adjectives' },
    ],
    commonMistake: {
      wrong: 'Did you went to the library yesterday and didn’t found the book?',
      right: 'Did you go to the library yesterday and didn’t find the book?',
      why: '"Did" and "didn’t" already mark past tense—pair them with base verbs ("go", "find").',
    },
    practice: [
      {
        id: 'qn_q1',
        type: 'choice',
        prompt: '_____ Zara finish her Storyberries chapter before dinner?',
        options: ['Did', 'Was', 'Does', 'Do'],
        correctAnswer: 'Did',
        explanation: 'Action verb "finish" in a past question uses helper "Did".',
      },
      {
        id: 'qn_q2',
        type: 'fill',
        prompt: 'Fix the verb: We didn’t _____ (saw) the storm clouds until noon.',
        correctAnswer: 'see',
        explanation: 'After "didn’t", always return the main verb to base form "see".',
      },
      {
        id: 'qn_q3',
        type: 'choice',
        prompt: '_____ the team nervous before the big game?',
        options: ['Was', 'Did', 'Does', 'Were'],
        correctAnswer: 'Was',
        explanation: 'Adjective "nervous" pairs with "be" ("Was the team nervous?"), not "Did".',
      },
      {
        id: 'qn_q4',
        type: 'fill',
        prompt: 'Complete the negative: My brother _____ like sour lemonade. (contraction of does + not)',
        correctAnswer: "doesn't",
        acceptableAnswers: ['does not', "doesn't"],
        explanation: 'Singular "My brother" takes "doesn’t" before base verb "like".',
      },
      {
        id: 'qn_q5',
        type: 'choice',
        prompt: 'Which Wh-question is ordered accurately?',
        options: [
          'What time does the reading club start?',
          'What time the reading club does start?',
          'What time starts the reading club?',
          'What time does the reading club starts?',
        ],
        correctAnswer: 'What time does the reading club start?',
        explanation: 'Wh-phrase + does + subject + clean base verb ("start").',
      },
    ],
  },
  {
    id: 'reported-speech',
    title: 'Reported Speech (Indirect Quotes)',
    shortLabel: 'Reported Speech',
    badge: 'Retelling Ideas',
    category: 'Connectors & Clauses',
    level: 'B1–C2',
    ageGroups: ['11-13', '14-17', '18+'],
    howToUseBullets: [
      'Use Reported Speech (said that / told + person + that) to retell what someone spoke earlier without quotation marks.',
      'Step verbs one tense back when the reporting verb is past: am/is → was, can → could, will → would, present → past.',
      'Update pronouns and time words naturally: I → he/she, today → that day, tomorrow → the next day.',
    ],
    spokenSummary:
      'When you retell what someone told you earlier without repeating exact quotation marks, you use Reported Speech! Think of it as taking one gentle step back in time: "I am ready" becomes "She said she was ready," and "I will help" becomes "He promised he would help." Also remember to say "told me" with a listener, or "said" without one.',
    formula: 'Subject + said (that) / told + Person + Backshifted Clause',
    formulas: [
      { label: 'Say vs. Tell', pattern: 'S + said (that) ...  |  S + told + Listener (that) ...', example: 'Maya told me that she loved the book.' },
      { label: 'Tense Backshift', pattern: 'Present → Past · Past → Past Perfect · will → would · can → could', example: '"I can swim" → He said he could swim.' },
      { label: 'Reported Question', pattern: 'S + asked + (if/whether or Wh-) + Subject + Verb (NO do/did!)', example: 'She asked where the pond was.' },
      { label: 'Time & Pronoun Shift', pattern: 'I/we → he/she/they · now → then · tomorrow → the next day', example: 'They said they would visit the next day.' },
    ],
    examples: [
      { sentence: 'The coach told us that teamwork always beats rushing.', highlight: 'told us that', note: '"told" always takes a listener ("us")' },
      { sentence: 'Leo said he was reading a mystery story that week.', highlight: 'was reading', note: '"am reading" shifts back to "was reading"' },
      { sentence: 'Ms. Maya asked whether we had finished our comprehension check.', highlight: 'asked whether we had', note: 'Yes/No questions use if/whether in statement order' },
    ],
    commonMistake: {
      wrong: 'She told that she will arrive tomorrow.',
      right: 'She told me that she would arrive the next day. / She said she would arrive the next day.',
      why: '"told" needs an object ("me/us"), and "will" shifts back to "would" after past "said/told".',
    },
    practice: [
      {
        id: 'rep_q1',
        type: 'choice',
        prompt: '"I can spell every digraph!" → Dasher said that he _____ spell every digraph.',
        options: ['could', 'can', 'will', 'was'],
        correctAnswer: 'could',
        explanation: 'In reported speech after past "said", "can" shifts back to "could".',
      },
      {
        id: 'rep_q2',
        type: 'fill',
        prompt: 'Choose "said" or "told": Coach Leo _____ us that everyone played well.',
        correctAnswer: 'told',
        explanation: 'Because the listener ("us") is right after the verb, use "told".',
      },
      {
        id: 'rep_q3',
        type: 'choice',
        prompt: '"Are you ready?" → She asked _____ ready.',
        options: ['if I was', 'was I', 'if was I', 'that I am'],
        correctAnswer: 'if I was',
        explanation: 'Reported Yes/No questions use "if/whether + subject + backshifted verb" (statement order).',
      },
      {
        id: 'rep_q4',
        type: 'fill',
        prompt: 'Shift "will" back: "We will practice soon." → They promised they _____ practice soon.',
        correctAnswer: 'would',
        explanation: 'After past "promised", "will" shifts back to "would".',
      },
      {
        id: 'rep_q5',
        type: 'choice',
        prompt: 'Which reported statement is completely accurate?',
        options: [
          'Nayyira said that she had written three paragraphs.',
          'Nayyira told that she had written three paragraphs.',
          'Nayyira asked where was the notebook.',
          'Nayyira said me that she liked dolphins.',
        ],
        correctAnswer: 'Nayyira said that she had written three paragraphs.',
        explanation: '"said that + clause" needs no object, and Past Perfect matches earlier past.',
      },
    ],
  },
];



