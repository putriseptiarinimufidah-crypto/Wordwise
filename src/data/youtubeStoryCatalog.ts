import { CuratedStoryChannel, VideoLesson } from '../types';

// Verified YouTube story channels organized by CEFR proficiency tier
export const CURATED_CEFR_YOUTUBE_CHANNELS: CuratedStoryChannel[] = [
  {
    "id": "ch_fable_cottage",
    "name": "The Fable Cottage",
    "cefrBand": "A1-A2",
    "levelLabel": "Beginner (A1–A2)",
    "url": "https://www.youtube.com/@TheFableCottage",
    "youtubeChannelId": "UCh6vBhXZTd0p_r5XIvdmLsA",
    "handle": "@TheFableCottage",
    "focus": "Classic fairy tales retold with slow, clear narration and charming illustrations.",
    "sampleTopics": [
      "The City Mouse & Country Mouse",
      "The Wind and the Sun",
      "Jack and the Beanstalk"
    ]
  },
  {
    "id": "ch_british_council_kids",
    "name": "British Council | LearnEnglish Kids",
    "cefrBand": "A1-A2",
    "levelLabel": "Beginner (A1–A2)",
    "url": "https://www.youtube.com/@BritishCouncilLEKids",
    "youtubeChannelId": "UC-qWJlvaPME3MWvrY-yjXeA",
    "handle": "@BritishCouncilLEKids",
    "focus": "Short animated stories and vocabulary songs with clear subtitles and everyday English.",
    "sampleTopics": [
      "Little Red Riding Hood",
      "Jack and the Beanstalk",
      "Everyday Routines"
    ]
  },
  {
    "id": "ch_parrot_english",
    "name": "Parrot English",
    "cefrBand": "A1-A2",
    "levelLabel": "Beginner (A1–A2)",
    "url": "https://www.youtube.com/@parrot.english",
    "youtubeChannelId": "UC911vwcQFoSjx-utxmobinA",
    "handle": "@parrot.english",
    "focus": "Short illustrated everyday stories built specifically for A1–A2 listening and reading practice.",
    "sampleTopics": [
      "My House & Family",
      "Emily First Day of School",
      "Around the World Tales"
    ]
  },
  {
    "id": "ch_storybots",
    "name": "StoryBots (Netflix Jr.)",
    "cefrBand": "A1-A2",
    "levelLabel": "Beginner (A1–A2)",
    "url": "https://www.youtube.com/@NetflixJr",
    "youtubeChannelId": "UCAJnyTWJPpKXuwgWQDdNWrQ",
    "handle": "@NetflixJr",
    "focus": "Colorful animated curiosity episodes and songs covering planets, animals, sounds, and parts of speech.",
    "sampleTopics": [
      "Planets & Outer Space",
      "Animals & Habitats",
      "Nouns, Verbs & Phonics"
    ]
  },
  {
    "id": "ch_storybooth",
    "name": "storybooth",
    "cefrBand": "B1-B2",
    "levelLabel": "Intermediate (B1–B2)",
    "url": "https://www.youtube.com/@Storybooth",
    "youtubeChannelId": "UCWENB1OaGA9402PKzEVl0ow",
    "handle": "@Storybooth",
    "focus": "Moderate-pace animated real-life school, friendship, and personal-growth stories by young narrators.",
    "sampleTopics": [
      "Being the New Kid",
      "Overcoming Shyness",
      "School Challenges"
    ]
  },
  {
    "id": "ch_msa",
    "name": "MSA (My Story Animated)",
    "cefrBand": "B1-B2",
    "levelLabel": "Intermediate (B1–B2)",
    "url": "https://www.youtube.com/@MSA.official",
    "youtubeChannelId": "UCYzEMRKqrh01-tauv7MYyVQ",
    "handle": "@MSA.official",
    "focus": "Dramatic animated teen and young-adult stories featuring clear voiceovers and rich everyday dialogue.",
    "sampleTopics": [
      "Standing Up Kindly",
      "School Friendships",
      "Turning Points"
    ]
  },
  {
    "id": "ch_ted_ed",
    "name": "TED-Ed",
    "cefrBand": "B1-B2",
    "levelLabel": "Intermediate (B1–B2)",
    "url": "https://www.youtube.com/@TEDEd",
    "youtubeChannelId": "UCsooa4yRKGN_zEE8iknghZA",
    "handle": "@TEDEd",
    "focus": "High-quality animated short stories about history, science, animals, and culture with richer vocabulary.",
    "sampleTopics": [
      "History of Everyday Foods",
      "Animal Stories",
      "How to Tell a Great Story"
    ]
  },
  {
    "id": "ch_english_unleashed",
    "name": "English Unleashed",
    "cefrBand": "B1-B2",
    "levelLabel": "Intermediate (B1–B2)",
    "url": "https://www.youtube.com/@EnglishPodcastUnleashed",
    "youtubeChannelId": "UCKRp9QaI8QAzKUWp8nU0uhQ",
    "handle": "@EnglishPodcastUnleashed",
    "focus": "Clear story adaptations with natural vocabulary breakdowns, expressions, and shadowing practice.",
    "sampleTopics": [
      "Classic Story Adaptations",
      "Vocabulary in Context",
      "Shadowing Fluency"
    ]
  },
  {
    "id": "ch_storybooth_adv",
    "name": "storybooth (Nuanced Teen Narratives)",
    "cefrBand": "C1-C2",
    "levelLabel": "Advanced (C1–C2)",
    "url": "https://www.youtube.com/@Storybooth",
    "youtubeChannelId": "UCWENB1OaGA9402PKzEVl0ow",
    "handle": "@Storybooth",
    "focus": "Fast-paced, emotionally nuanced authentic storytime with idiomatic speech and moral dilemmas.",
    "sampleTopics": [
      "Ethical Choices",
      "Empathy & Motives",
      "Personal Reflection"
    ]
  },
  {
    "id": "ch_theodd1sout",
    "name": "TheOdd1sOut",
    "cefrBand": "C1-C2",
    "levelLabel": "Advanced (C1–C2)",
    "url": "https://www.youtube.com/@theodd1sout",
    "youtubeChannelId": "UCo8bcnLyZH8tBIH9V1mLgqQ",
    "handle": "@theodd1sout",
    "focus": "Fast-paced conversational American English comedy and personal storytime packed with idioms.",
    "sampleTopics": [
      "Science Fair Comedy",
      "Childhood Sketchbooks",
      "Everyday Observations"
    ]
  },
  {
    "id": "ch_jaiden",
    "name": "Jaiden Animations",
    "cefrBand": "C1-C2",
    "levelLabel": "Advanced (C1–C2)",
    "url": "https://www.youtube.com/@jaidenanimations",
    "youtubeChannelId": "UCGwu0nbY2wSkW8N-cghnLpA",
    "handle": "@jaidenanimations",
    "focus": "Native-speed personal storytelling filled with expressive timing, idioms, and relatable humor.",
    "sampleTopics": [
      "Travel Mishaps",
      "Adopting a Pet",
      "Overcoming Awkwardness"
    ]
  },
  {
    "id": "ch_domics",
    "name": "Domics",
    "cefrBand": "C1-C2",
    "levelLabel": "Advanced (C1–C2)",
    "url": "https://www.youtube.com/@Domics",
    "youtubeChannelId": "UCn1XB-jvmd9fXMzhiA6IR0w",
    "handle": "@Domics",
    "focus": "Humorous animated anecdotes exploring social habits, school projects, idioms, and work life.",
    "sampleTopics": [
      "Idioms in Action",
      "Group Assignments",
      "Moving Out & Driving"
    ]
  },
  {
    "id": "ch_kurzgesagt",
    "name": "Kurzgesagt – In a Nutshell",
    "cefrBand": "C1-C2",
    "levelLabel": "Advanced (C1–C2)",
    "url": "https://www.youtube.com/@kurzgesagt",
    "youtubeChannelId": "UCsXVk37bltHxD1rDPwtNM8Q",
    "handle": "@kurzgesagt",
    "focus": "Narrative-driven deep dives into science, cosmic wonders, and philosophy with rich C1–C2 vocabulary.",
    "sampleTopics": [
      "The Egg Philosophy",
      "Black Holes & Space",
      "Human Biology"
    ]
  }
];

// 156 verified embeddable YouTube story videos (13 curated channel slots x 12 videos each)
export const INITIAL_VIDEOS: VideoLesson[] = [
  {
    "id": "vid_ch_fable_cottage_3G7RQxk396A",
    "title": "The City Mouse and the Country Mouse - US English accent",
    "videoUrl": "https://www.youtube.com/watch?v=3G7RQxk396A",
    "posterImage": "https://i.ytimg.com/vi/3G7RQxk396A/hqdefault.jpg",
    "durationLabel": "3:52",
    "theme": "Action Verbs",
    "cefrBand": "A1-A2",
    "channelName": "The Fable Cottage",
    "channelId": "ch_fable_cottage",
    "channelUrl": "https://www.youtube.com/@TheFableCottage",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Classic fairy tales retold with slow, clear narration and charming illustrations. Episode: \"The City Mouse and the Country Mouse - US English accent\".",
    "keyVocab": [
      {
        "word": "quiet",
        "meaning": "Calm and making very little noise.",
        "ipaUS": "/ˈkwaɪ.ət/",
        "ipaUK": "/ˈkwaɪ.ət/",
        "pos": "adjective",
        "example": "The meadow stayed quiet under the morning sun."
      },
      {
        "word": "clever",
        "meaning": "Quick to think of smart, helpful ideas.",
        "ipaUS": "/ˈklev.ɚ/",
        "ipaUK": "/ˈklev.ə/",
        "pos": "adjective",
        "example": "A clever plan helped the little animal stay safe."
      },
      {
        "word": "share",
        "meaning": "To let others enjoy or use part of what you have.",
        "ipaUS": "/ʃer/",
        "ipaUK": "/ʃeə/",
        "pos": "verb",
        "example": "Good friends share stories and snacks together."
      },
      {
        "word": "gentle",
        "meaning": "Kind, soft, and calm rather than rough.",
        "ipaUS": "/ˈdʒen.təl/",
        "ipaUK": "/ˈdʒen.təl/",
        "pos": "adjective",
        "example": "The gentle breeze warmed the traveler."
      }
    ],
    "syncedCaptions": [
      {
        "id": "3G7RQxk396A_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"The City Mouse and the Country Mouse - US English accent\" from The Fable Cottage using clear, slow English."
      },
      {
        "id": "3G7RQxk396A_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"quiet\" and \"clever\" as the story begins."
      },
      {
        "id": "3G7RQxk396A_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters share ideas and stay gentle together."
      },
      {
        "id": "3G7RQxk396A_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_fable_cottage_0_1",
        "prompt": "Which channel hosts \"The City Mouse and the Country Mouse - US English accent\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "The Fable Cottage (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "The Fable Cottage (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (The Fable Cottage)."
      },
      {
        "id": "vq_ch_fable_cottage_0_2",
        "prompt": "In \"The City Mouse and the Country Mouse - US English accent\", why is paying attention to \"quiet\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Calm and making very little noise\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Calm and making very little noise\" inside the story scene",
        "hint": "Look at \"quiet\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_fable_cottage_0_3",
        "prompt": "After watching \"The City Mouse and the Country Mouse - US English accent\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "quiet",
        "keywords": [
          "quiet",
          "quiet",
          "clever",
          "share",
          "gentle",
          "city",
          "mouse",
          "country",
          "mouse",
          "english",
          "accent"
        ],
        "hint": "Try \"quiet\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"quiet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"quiet\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "quiet",
      "hint": "Calm and making very little noise. (adjective, starts with \"Q\")",
      "sentence": "The meadow stayed quiet under the morning sun."
    }
  },
  {
    "id": "vid_ch_fable_cottage_Atkt-vhxFIc",
    "title": "The City Mouse and the Country Mouse (UK English accent)",
    "videoUrl": "https://www.youtube.com/watch?v=Atkt-vhxFIc",
    "posterImage": "https://i.ytimg.com/vi/Atkt-vhxFIc/hqdefault.jpg",
    "durationLabel": "3:57",
    "theme": "Action Verbs",
    "cefrBand": "A1-A2",
    "channelName": "The Fable Cottage",
    "channelId": "ch_fable_cottage",
    "channelUrl": "https://www.youtube.com/@TheFableCottage",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Classic fairy tales retold with slow, clear narration and charming illustrations. Episode: \"The City Mouse and the Country Mouse (UK English accent)\".",
    "keyVocab": [
      {
        "word": "quiet",
        "meaning": "Calm and making very little noise.",
        "ipaUS": "/ˈkwaɪ.ət/",
        "ipaUK": "/ˈkwaɪ.ət/",
        "pos": "adjective",
        "example": "The meadow stayed quiet under the morning sun."
      },
      {
        "word": "clever",
        "meaning": "Quick to think of smart, helpful ideas.",
        "ipaUS": "/ˈklev.ɚ/",
        "ipaUK": "/ˈklev.ə/",
        "pos": "adjective",
        "example": "A clever plan helped the little animal stay safe."
      },
      {
        "word": "share",
        "meaning": "To let others enjoy or use part of what you have.",
        "ipaUS": "/ʃer/",
        "ipaUK": "/ʃeə/",
        "pos": "verb",
        "example": "Good friends share stories and snacks together."
      },
      {
        "word": "gentle",
        "meaning": "Kind, soft, and calm rather than rough.",
        "ipaUS": "/ˈdʒen.təl/",
        "ipaUK": "/ˈdʒen.təl/",
        "pos": "adjective",
        "example": "The gentle breeze warmed the traveler."
      }
    ],
    "syncedCaptions": [
      {
        "id": "Atkt-vhxFIc_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"The City Mouse and the Country Mouse (UK English accent)\" from The Fable Cottage using clear, slow English."
      },
      {
        "id": "Atkt-vhxFIc_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"quiet\" and \"clever\" as the story begins."
      },
      {
        "id": "Atkt-vhxFIc_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters share ideas and stay gentle together."
      },
      {
        "id": "Atkt-vhxFIc_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_fable_cottage_1_1",
        "prompt": "Which channel hosts \"The City Mouse and the Country Mouse (UK English accent)\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "The Fable Cottage (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "The Fable Cottage (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (The Fable Cottage)."
      },
      {
        "id": "vq_ch_fable_cottage_1_2",
        "prompt": "In \"The City Mouse and the Country Mouse (UK English accent)\", why is paying attention to \"clever\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Quick to think of smart, helpful ideas\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Quick to think of smart, helpful ideas\" inside the story scene",
        "hint": "Look at \"clever\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_fable_cottage_1_3",
        "prompt": "After watching \"The City Mouse and the Country Mouse (UK English accent)\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "clever",
        "keywords": [
          "clever",
          "quiet",
          "clever",
          "share",
          "gentle",
          "city",
          "mouse",
          "country",
          "mouse",
          "english",
          "accent"
        ],
        "hint": "Try \"clever\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"quiet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"clever\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "clever",
      "hint": "Quick to think of smart, helpful ideas. (adjective, starts with \"C\")",
      "sentence": "A clever plan helped the little animal stay safe."
    }
  },
  {
    "id": "vid_ch_fable_cottage_jKi2SvWOCXc",
    "title": "The Bear and the Bee - US English accent",
    "videoUrl": "https://www.youtube.com/watch?v=jKi2SvWOCXc",
    "posterImage": "https://i.ytimg.com/vi/jKi2SvWOCXc/hqdefault.jpg",
    "durationLabel": "3:39",
    "theme": "Action Verbs",
    "cefrBand": "A1-A2",
    "channelName": "The Fable Cottage",
    "channelId": "ch_fable_cottage",
    "channelUrl": "https://www.youtube.com/@TheFableCottage",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Classic fairy tales retold with slow, clear narration and charming illustrations. Episode: \"The Bear and the Bee - US English accent\".",
    "keyVocab": [
      {
        "word": "quiet",
        "meaning": "Calm and making very little noise.",
        "ipaUS": "/ˈkwaɪ.ət/",
        "ipaUK": "/ˈkwaɪ.ət/",
        "pos": "adjective",
        "example": "The meadow stayed quiet under the morning sun."
      },
      {
        "word": "clever",
        "meaning": "Quick to think of smart, helpful ideas.",
        "ipaUS": "/ˈklev.ɚ/",
        "ipaUK": "/ˈklev.ə/",
        "pos": "adjective",
        "example": "A clever plan helped the little animal stay safe."
      },
      {
        "word": "share",
        "meaning": "To let others enjoy or use part of what you have.",
        "ipaUS": "/ʃer/",
        "ipaUK": "/ʃeə/",
        "pos": "verb",
        "example": "Good friends share stories and snacks together."
      },
      {
        "word": "gentle",
        "meaning": "Kind, soft, and calm rather than rough.",
        "ipaUS": "/ˈdʒen.təl/",
        "ipaUK": "/ˈdʒen.təl/",
        "pos": "adjective",
        "example": "The gentle breeze warmed the traveler."
      }
    ],
    "syncedCaptions": [
      {
        "id": "jKi2SvWOCXc_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"The Bear and the Bee - US English accent\" from The Fable Cottage using clear, slow English."
      },
      {
        "id": "jKi2SvWOCXc_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"quiet\" and \"clever\" as the story begins."
      },
      {
        "id": "jKi2SvWOCXc_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters share ideas and stay gentle together."
      },
      {
        "id": "jKi2SvWOCXc_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_fable_cottage_2_1",
        "prompt": "Which channel hosts \"The Bear and the Bee - US English accent\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "The Fable Cottage (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "The Fable Cottage (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (The Fable Cottage)."
      },
      {
        "id": "vq_ch_fable_cottage_2_2",
        "prompt": "In \"The Bear and the Bee - US English accent\", why is paying attention to \"share\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"To let others enjoy or use part of what you have\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"To let others enjoy or use part of what you have\" inside the story scene",
        "hint": "Look at \"share\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_fable_cottage_2_3",
        "prompt": "After watching \"The Bear and the Bee - US English accent\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "share",
        "keywords": [
          "share",
          "quiet",
          "clever",
          "share",
          "gentle",
          "bear",
          "english",
          "accent"
        ],
        "hint": "Try \"share\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"quiet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"share\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "share",
      "hint": "To let others enjoy or use part of what you have. (verb, starts with \"S\")",
      "sentence": "Good friends share stories and snacks together."
    }
  },
  {
    "id": "vid_ch_fable_cottage__z6ZIwKu1bY",
    "title": "The Wind and the Sun — UK English accent",
    "videoUrl": "https://www.youtube.com/watch?v=_z6ZIwKu1bY",
    "posterImage": "https://i.ytimg.com/vi/_z6ZIwKu1bY/hqdefault.jpg",
    "durationLabel": "3:22",
    "theme": "Action Verbs",
    "cefrBand": "A1-A2",
    "channelName": "The Fable Cottage",
    "channelId": "ch_fable_cottage",
    "channelUrl": "https://www.youtube.com/@TheFableCottage",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Classic fairy tales retold with slow, clear narration and charming illustrations. Episode: \"The Wind and the Sun — UK English accent\".",
    "keyVocab": [
      {
        "word": "quiet",
        "meaning": "Calm and making very little noise.",
        "ipaUS": "/ˈkwaɪ.ət/",
        "ipaUK": "/ˈkwaɪ.ət/",
        "pos": "adjective",
        "example": "The meadow stayed quiet under the morning sun."
      },
      {
        "word": "clever",
        "meaning": "Quick to think of smart, helpful ideas.",
        "ipaUS": "/ˈklev.ɚ/",
        "ipaUK": "/ˈklev.ə/",
        "pos": "adjective",
        "example": "A clever plan helped the little animal stay safe."
      },
      {
        "word": "share",
        "meaning": "To let others enjoy or use part of what you have.",
        "ipaUS": "/ʃer/",
        "ipaUK": "/ʃeə/",
        "pos": "verb",
        "example": "Good friends share stories and snacks together."
      },
      {
        "word": "gentle",
        "meaning": "Kind, soft, and calm rather than rough.",
        "ipaUS": "/ˈdʒen.təl/",
        "ipaUK": "/ˈdʒen.təl/",
        "pos": "adjective",
        "example": "The gentle breeze warmed the traveler."
      }
    ],
    "syncedCaptions": [
      {
        "id": "_z6ZIwKu1bY_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"The Wind and the Sun — UK English accent\" from The Fable Cottage using clear, slow English."
      },
      {
        "id": "_z6ZIwKu1bY_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"quiet\" and \"clever\" as the story begins."
      },
      {
        "id": "_z6ZIwKu1bY_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters share ideas and stay gentle together."
      },
      {
        "id": "_z6ZIwKu1bY_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_fable_cottage_3_1",
        "prompt": "Which channel hosts \"The Wind and the Sun — UK English accent\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "The Fable Cottage (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "The Fable Cottage (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (The Fable Cottage)."
      },
      {
        "id": "vq_ch_fable_cottage_3_2",
        "prompt": "In \"The Wind and the Sun — UK English accent\", why is paying attention to \"gentle\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Kind, soft, and calm rather than rough\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Kind, soft, and calm rather than rough\" inside the story scene",
        "hint": "Look at \"gentle\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_fable_cottage_3_3",
        "prompt": "After watching \"The Wind and the Sun — UK English accent\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "gentle",
        "keywords": [
          "gentle",
          "quiet",
          "clever",
          "share",
          "gentle",
          "wind",
          "english",
          "accent"
        ],
        "hint": "Try \"gentle\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"quiet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"gentle\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "gentle",
      "hint": "Kind, soft, and calm rather than rough. (adjective, starts with \"G\")",
      "sentence": "The gentle breeze warmed the traveler."
    }
  },
  {
    "id": "vid_ch_fable_cottage_l0Z8A4u3CtI",
    "title": "The Wind and the Sun - US English accent",
    "videoUrl": "https://www.youtube.com/watch?v=l0Z8A4u3CtI",
    "posterImage": "https://i.ytimg.com/vi/l0Z8A4u3CtI/hqdefault.jpg",
    "durationLabel": "3:22",
    "theme": "Action Verbs",
    "cefrBand": "A1-A2",
    "channelName": "The Fable Cottage",
    "channelId": "ch_fable_cottage",
    "channelUrl": "https://www.youtube.com/@TheFableCottage",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Classic fairy tales retold with slow, clear narration and charming illustrations. Episode: \"The Wind and the Sun - US English accent\".",
    "keyVocab": [
      {
        "word": "quiet",
        "meaning": "Calm and making very little noise.",
        "ipaUS": "/ˈkwaɪ.ət/",
        "ipaUK": "/ˈkwaɪ.ət/",
        "pos": "adjective",
        "example": "The meadow stayed quiet under the morning sun."
      },
      {
        "word": "clever",
        "meaning": "Quick to think of smart, helpful ideas.",
        "ipaUS": "/ˈklev.ɚ/",
        "ipaUK": "/ˈklev.ə/",
        "pos": "adjective",
        "example": "A clever plan helped the little animal stay safe."
      },
      {
        "word": "share",
        "meaning": "To let others enjoy or use part of what you have.",
        "ipaUS": "/ʃer/",
        "ipaUK": "/ʃeə/",
        "pos": "verb",
        "example": "Good friends share stories and snacks together."
      },
      {
        "word": "gentle",
        "meaning": "Kind, soft, and calm rather than rough.",
        "ipaUS": "/ˈdʒen.təl/",
        "ipaUK": "/ˈdʒen.təl/",
        "pos": "adjective",
        "example": "The gentle breeze warmed the traveler."
      }
    ],
    "syncedCaptions": [
      {
        "id": "l0Z8A4u3CtI_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"The Wind and the Sun - US English accent\" from The Fable Cottage using clear, slow English."
      },
      {
        "id": "l0Z8A4u3CtI_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"quiet\" and \"clever\" as the story begins."
      },
      {
        "id": "l0Z8A4u3CtI_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters share ideas and stay gentle together."
      },
      {
        "id": "l0Z8A4u3CtI_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_fable_cottage_4_1",
        "prompt": "Which channel hosts \"The Wind and the Sun - US English accent\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "The Fable Cottage (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "The Fable Cottage (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (The Fable Cottage)."
      },
      {
        "id": "vq_ch_fable_cottage_4_2",
        "prompt": "In \"The Wind and the Sun - US English accent\", why is paying attention to \"quiet\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Calm and making very little noise\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Calm and making very little noise\" inside the story scene",
        "hint": "Look at \"quiet\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_fable_cottage_4_3",
        "prompt": "After watching \"The Wind and the Sun - US English accent\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "quiet",
        "keywords": [
          "quiet",
          "quiet",
          "clever",
          "share",
          "gentle",
          "wind",
          "english",
          "accent"
        ],
        "hint": "Try \"quiet\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"quiet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"quiet\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "quiet",
      "hint": "Calm and making very little noise. (adjective, starts with \"Q\")",
      "sentence": "The meadow stayed quiet under the morning sun."
    }
  },
  {
    "id": "vid_ch_fable_cottage_9a9qNLUpkV8",
    "title": "Jack and the Beanstalk - UK English accent",
    "videoUrl": "https://www.youtube.com/watch?v=9a9qNLUpkV8",
    "posterImage": "https://i.ytimg.com/vi/9a9qNLUpkV8/hqdefault.jpg",
    "durationLabel": "13:44",
    "theme": "Action Verbs",
    "cefrBand": "A1-A2",
    "channelName": "The Fable Cottage",
    "channelId": "ch_fable_cottage",
    "channelUrl": "https://www.youtube.com/@TheFableCottage",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Classic fairy tales retold with slow, clear narration and charming illustrations. Episode: \"Jack and the Beanstalk - UK English accent\".",
    "keyVocab": [
      {
        "word": "quiet",
        "meaning": "Calm and making very little noise.",
        "ipaUS": "/ˈkwaɪ.ət/",
        "ipaUK": "/ˈkwaɪ.ət/",
        "pos": "adjective",
        "example": "The meadow stayed quiet under the morning sun."
      },
      {
        "word": "clever",
        "meaning": "Quick to think of smart, helpful ideas.",
        "ipaUS": "/ˈklev.ɚ/",
        "ipaUK": "/ˈklev.ə/",
        "pos": "adjective",
        "example": "A clever plan helped the little animal stay safe."
      },
      {
        "word": "share",
        "meaning": "To let others enjoy or use part of what you have.",
        "ipaUS": "/ʃer/",
        "ipaUK": "/ʃeə/",
        "pos": "verb",
        "example": "Good friends share stories and snacks together."
      },
      {
        "word": "gentle",
        "meaning": "Kind, soft, and calm rather than rough.",
        "ipaUS": "/ˈdʒen.təl/",
        "ipaUK": "/ˈdʒen.təl/",
        "pos": "adjective",
        "example": "The gentle breeze warmed the traveler."
      }
    ],
    "syncedCaptions": [
      {
        "id": "9a9qNLUpkV8_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"Jack and the Beanstalk - UK English accent\" from The Fable Cottage using clear, slow English."
      },
      {
        "id": "9a9qNLUpkV8_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"quiet\" and \"clever\" as the story begins."
      },
      {
        "id": "9a9qNLUpkV8_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters share ideas and stay gentle together."
      },
      {
        "id": "9a9qNLUpkV8_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_fable_cottage_5_1",
        "prompt": "Which channel hosts \"Jack and the Beanstalk - UK English accent\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "The Fable Cottage (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "The Fable Cottage (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (The Fable Cottage)."
      },
      {
        "id": "vq_ch_fable_cottage_5_2",
        "prompt": "In \"Jack and the Beanstalk - UK English accent\", why is paying attention to \"clever\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Quick to think of smart, helpful ideas\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Quick to think of smart, helpful ideas\" inside the story scene",
        "hint": "Look at \"clever\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_fable_cottage_5_3",
        "prompt": "After watching \"Jack and the Beanstalk - UK English accent\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "clever",
        "keywords": [
          "clever",
          "quiet",
          "clever",
          "share",
          "gentle",
          "jack",
          "beanstalk",
          "english",
          "accent"
        ],
        "hint": "Try \"clever\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"quiet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"clever\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "clever",
      "hint": "Quick to think of smart, helpful ideas. (adjective, starts with \"C\")",
      "sentence": "A clever plan helped the little animal stay safe."
    }
  },
  {
    "id": "vid_ch_fable_cottage_FU_0NF_jrgE",
    "title": "The Bird and the Whale — US English accent",
    "videoUrl": "https://www.youtube.com/watch?v=FU_0NF_jrgE",
    "posterImage": "https://i.ytimg.com/vi/FU_0NF_jrgE/hqdefault.jpg",
    "durationLabel": "5:21",
    "theme": "Action Verbs",
    "cefrBand": "A1-A2",
    "channelName": "The Fable Cottage",
    "channelId": "ch_fable_cottage",
    "channelUrl": "https://www.youtube.com/@TheFableCottage",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Classic fairy tales retold with slow, clear narration and charming illustrations. Episode: \"The Bird and the Whale — US English accent\".",
    "keyVocab": [
      {
        "word": "quiet",
        "meaning": "Calm and making very little noise.",
        "ipaUS": "/ˈkwaɪ.ət/",
        "ipaUK": "/ˈkwaɪ.ət/",
        "pos": "adjective",
        "example": "The meadow stayed quiet under the morning sun."
      },
      {
        "word": "clever",
        "meaning": "Quick to think of smart, helpful ideas.",
        "ipaUS": "/ˈklev.ɚ/",
        "ipaUK": "/ˈklev.ə/",
        "pos": "adjective",
        "example": "A clever plan helped the little animal stay safe."
      },
      {
        "word": "share",
        "meaning": "To let others enjoy or use part of what you have.",
        "ipaUS": "/ʃer/",
        "ipaUK": "/ʃeə/",
        "pos": "verb",
        "example": "Good friends share stories and snacks together."
      },
      {
        "word": "gentle",
        "meaning": "Kind, soft, and calm rather than rough.",
        "ipaUS": "/ˈdʒen.təl/",
        "ipaUK": "/ˈdʒen.təl/",
        "pos": "adjective",
        "example": "The gentle breeze warmed the traveler."
      }
    ],
    "syncedCaptions": [
      {
        "id": "FU_0NF_jrgE_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"The Bird and the Whale — US English accent\" from The Fable Cottage using clear, slow English."
      },
      {
        "id": "FU_0NF_jrgE_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"quiet\" and \"clever\" as the story begins."
      },
      {
        "id": "FU_0NF_jrgE_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters share ideas and stay gentle together."
      },
      {
        "id": "FU_0NF_jrgE_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_fable_cottage_6_1",
        "prompt": "Which channel hosts \"The Bird and the Whale — US English accent\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "The Fable Cottage (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "The Fable Cottage (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (The Fable Cottage)."
      },
      {
        "id": "vq_ch_fable_cottage_6_2",
        "prompt": "In \"The Bird and the Whale — US English accent\", why is paying attention to \"share\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"To let others enjoy or use part of what you have\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"To let others enjoy or use part of what you have\" inside the story scene",
        "hint": "Look at \"share\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_fable_cottage_6_3",
        "prompt": "After watching \"The Bird and the Whale — US English accent\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "share",
        "keywords": [
          "share",
          "quiet",
          "clever",
          "share",
          "gentle",
          "bird",
          "whale",
          "english",
          "accent"
        ],
        "hint": "Try \"share\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"quiet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"share\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "share",
      "hint": "To let others enjoy or use part of what you have. (verb, starts with \"S\")",
      "sentence": "Good friends share stories and snacks together."
    }
  },
  {
    "id": "vid_ch_fable_cottage_rF8GM3NItq0",
    "title": "The Frightened Lion - UK English accent",
    "videoUrl": "https://www.youtube.com/watch?v=rF8GM3NItq0",
    "posterImage": "https://i.ytimg.com/vi/rF8GM3NItq0/hqdefault.jpg",
    "durationLabel": "2:41",
    "theme": "Action Verbs",
    "cefrBand": "A1-A2",
    "channelName": "The Fable Cottage",
    "channelId": "ch_fable_cottage",
    "channelUrl": "https://www.youtube.com/@TheFableCottage",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Classic fairy tales retold with slow, clear narration and charming illustrations. Episode: \"The Frightened Lion - UK English accent\".",
    "keyVocab": [
      {
        "word": "quiet",
        "meaning": "Calm and making very little noise.",
        "ipaUS": "/ˈkwaɪ.ət/",
        "ipaUK": "/ˈkwaɪ.ət/",
        "pos": "adjective",
        "example": "The meadow stayed quiet under the morning sun."
      },
      {
        "word": "clever",
        "meaning": "Quick to think of smart, helpful ideas.",
        "ipaUS": "/ˈklev.ɚ/",
        "ipaUK": "/ˈklev.ə/",
        "pos": "adjective",
        "example": "A clever plan helped the little animal stay safe."
      },
      {
        "word": "share",
        "meaning": "To let others enjoy or use part of what you have.",
        "ipaUS": "/ʃer/",
        "ipaUK": "/ʃeə/",
        "pos": "verb",
        "example": "Good friends share stories and snacks together."
      },
      {
        "word": "gentle",
        "meaning": "Kind, soft, and calm rather than rough.",
        "ipaUS": "/ˈdʒen.təl/",
        "ipaUK": "/ˈdʒen.təl/",
        "pos": "adjective",
        "example": "The gentle breeze warmed the traveler."
      }
    ],
    "syncedCaptions": [
      {
        "id": "rF8GM3NItq0_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"The Frightened Lion - UK English accent\" from The Fable Cottage using clear, slow English."
      },
      {
        "id": "rF8GM3NItq0_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"quiet\" and \"clever\" as the story begins."
      },
      {
        "id": "rF8GM3NItq0_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters share ideas and stay gentle together."
      },
      {
        "id": "rF8GM3NItq0_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_fable_cottage_7_1",
        "prompt": "Which channel hosts \"The Frightened Lion - UK English accent\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "The Fable Cottage (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "The Fable Cottage (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (The Fable Cottage)."
      },
      {
        "id": "vq_ch_fable_cottage_7_2",
        "prompt": "In \"The Frightened Lion - UK English accent\", why is paying attention to \"gentle\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Kind, soft, and calm rather than rough\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Kind, soft, and calm rather than rough\" inside the story scene",
        "hint": "Look at \"gentle\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_fable_cottage_7_3",
        "prompt": "After watching \"The Frightened Lion - UK English accent\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "gentle",
        "keywords": [
          "gentle",
          "quiet",
          "clever",
          "share",
          "gentle",
          "frightened",
          "lion",
          "english",
          "accent"
        ],
        "hint": "Try \"gentle\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"quiet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"gentle\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "gentle",
      "hint": "Kind, soft, and calm rather than rough. (adjective, starts with \"G\")",
      "sentence": "The gentle breeze warmed the traveler."
    }
  },
  {
    "id": "vid_ch_fable_cottage_Oq-vK6nyPDY",
    "title": "The Dog and his Bone - US English accent",
    "videoUrl": "https://www.youtube.com/watch?v=Oq-vK6nyPDY",
    "posterImage": "https://i.ytimg.com/vi/Oq-vK6nyPDY/hqdefault.jpg",
    "durationLabel": "2:17",
    "theme": "Action Verbs",
    "cefrBand": "A1-A2",
    "channelName": "The Fable Cottage",
    "channelId": "ch_fable_cottage",
    "channelUrl": "https://www.youtube.com/@TheFableCottage",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Classic fairy tales retold with slow, clear narration and charming illustrations. Episode: \"The Dog and his Bone - US English accent\".",
    "keyVocab": [
      {
        "word": "quiet",
        "meaning": "Calm and making very little noise.",
        "ipaUS": "/ˈkwaɪ.ət/",
        "ipaUK": "/ˈkwaɪ.ət/",
        "pos": "adjective",
        "example": "The meadow stayed quiet under the morning sun."
      },
      {
        "word": "clever",
        "meaning": "Quick to think of smart, helpful ideas.",
        "ipaUS": "/ˈklev.ɚ/",
        "ipaUK": "/ˈklev.ə/",
        "pos": "adjective",
        "example": "A clever plan helped the little animal stay safe."
      },
      {
        "word": "share",
        "meaning": "To let others enjoy or use part of what you have.",
        "ipaUS": "/ʃer/",
        "ipaUK": "/ʃeə/",
        "pos": "verb",
        "example": "Good friends share stories and snacks together."
      },
      {
        "word": "gentle",
        "meaning": "Kind, soft, and calm rather than rough.",
        "ipaUS": "/ˈdʒen.təl/",
        "ipaUK": "/ˈdʒen.təl/",
        "pos": "adjective",
        "example": "The gentle breeze warmed the traveler."
      }
    ],
    "syncedCaptions": [
      {
        "id": "Oq-vK6nyPDY_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"The Dog and his Bone - US English accent\" from The Fable Cottage using clear, slow English."
      },
      {
        "id": "Oq-vK6nyPDY_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"quiet\" and \"clever\" as the story begins."
      },
      {
        "id": "Oq-vK6nyPDY_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters share ideas and stay gentle together."
      },
      {
        "id": "Oq-vK6nyPDY_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_fable_cottage_8_1",
        "prompt": "Which channel hosts \"The Dog and his Bone - US English accent\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "The Fable Cottage (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "The Fable Cottage (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (The Fable Cottage)."
      },
      {
        "id": "vq_ch_fable_cottage_8_2",
        "prompt": "In \"The Dog and his Bone - US English accent\", why is paying attention to \"quiet\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Calm and making very little noise\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Calm and making very little noise\" inside the story scene",
        "hint": "Look at \"quiet\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_fable_cottage_8_3",
        "prompt": "After watching \"The Dog and his Bone - US English accent\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "quiet",
        "keywords": [
          "quiet",
          "quiet",
          "clever",
          "share",
          "gentle",
          "bone",
          "english",
          "accent"
        ],
        "hint": "Try \"quiet\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"quiet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"quiet\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "quiet",
      "hint": "Calm and making very little noise. (adjective, starts with \"Q\")",
      "sentence": "The meadow stayed quiet under the morning sun."
    }
  },
  {
    "id": "vid_ch_fable_cottage_1DeQVnSxcLk",
    "title": "The Girl and the Ice Cream Truck - US English accent",
    "videoUrl": "https://www.youtube.com/watch?v=1DeQVnSxcLk",
    "posterImage": "https://i.ytimg.com/vi/1DeQVnSxcLk/hqdefault.jpg",
    "durationLabel": "1:51",
    "theme": "Action Verbs",
    "cefrBand": "A1-A2",
    "channelName": "The Fable Cottage",
    "channelId": "ch_fable_cottage",
    "channelUrl": "https://www.youtube.com/@TheFableCottage",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Classic fairy tales retold with slow, clear narration and charming illustrations. Episode: \"The Girl and the Ice Cream Truck - US English accent\".",
    "keyVocab": [
      {
        "word": "quiet",
        "meaning": "Calm and making very little noise.",
        "ipaUS": "/ˈkwaɪ.ət/",
        "ipaUK": "/ˈkwaɪ.ət/",
        "pos": "adjective",
        "example": "The meadow stayed quiet under the morning sun."
      },
      {
        "word": "clever",
        "meaning": "Quick to think of smart, helpful ideas.",
        "ipaUS": "/ˈklev.ɚ/",
        "ipaUK": "/ˈklev.ə/",
        "pos": "adjective",
        "example": "A clever plan helped the little animal stay safe."
      },
      {
        "word": "share",
        "meaning": "To let others enjoy or use part of what you have.",
        "ipaUS": "/ʃer/",
        "ipaUK": "/ʃeə/",
        "pos": "verb",
        "example": "Good friends share stories and snacks together."
      },
      {
        "word": "gentle",
        "meaning": "Kind, soft, and calm rather than rough.",
        "ipaUS": "/ˈdʒen.təl/",
        "ipaUK": "/ˈdʒen.təl/",
        "pos": "adjective",
        "example": "The gentle breeze warmed the traveler."
      }
    ],
    "syncedCaptions": [
      {
        "id": "1DeQVnSxcLk_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"The Girl and the Ice Cream Truck - US English accent\" from The Fable Cottage using clear, slow English."
      },
      {
        "id": "1DeQVnSxcLk_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"quiet\" and \"clever\" as the story begins."
      },
      {
        "id": "1DeQVnSxcLk_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters share ideas and stay gentle together."
      },
      {
        "id": "1DeQVnSxcLk_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_fable_cottage_9_1",
        "prompt": "Which channel hosts \"The Girl and the Ice Cream Truck - US English accent\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "The Fable Cottage (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "The Fable Cottage (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (The Fable Cottage)."
      },
      {
        "id": "vq_ch_fable_cottage_9_2",
        "prompt": "In \"The Girl and the Ice Cream Truck - US English accent\", why is paying attention to \"clever\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Quick to think of smart, helpful ideas\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Quick to think of smart, helpful ideas\" inside the story scene",
        "hint": "Look at \"clever\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_fable_cottage_9_3",
        "prompt": "After watching \"The Girl and the Ice Cream Truck - US English accent\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "clever",
        "keywords": [
          "clever",
          "quiet",
          "clever",
          "share",
          "gentle",
          "girl",
          "cream",
          "truck",
          "english",
          "accent"
        ],
        "hint": "Try \"clever\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"quiet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"clever\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "clever",
      "hint": "Quick to think of smart, helpful ideas. (adjective, starts with \"C\")",
      "sentence": "A clever plan helped the little animal stay safe."
    }
  },
  {
    "id": "vid_ch_fable_cottage_BF3bXji-J7I",
    "title": "The Fox and the Crow (UK English — TheFableCottage.com)",
    "videoUrl": "https://www.youtube.com/watch?v=BF3bXji-J7I",
    "posterImage": "https://i.ytimg.com/vi/BF3bXji-J7I/hqdefault.jpg",
    "durationLabel": "3:19",
    "theme": "Action Verbs",
    "cefrBand": "A1-A2",
    "channelName": "The Fable Cottage",
    "channelId": "ch_fable_cottage",
    "channelUrl": "https://www.youtube.com/@TheFableCottage",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Classic fairy tales retold with slow, clear narration and charming illustrations. Episode: \"The Fox and the Crow (UK English — TheFableCottage.com)\".",
    "keyVocab": [
      {
        "word": "quiet",
        "meaning": "Calm and making very little noise.",
        "ipaUS": "/ˈkwaɪ.ət/",
        "ipaUK": "/ˈkwaɪ.ət/",
        "pos": "adjective",
        "example": "The meadow stayed quiet under the morning sun."
      },
      {
        "word": "clever",
        "meaning": "Quick to think of smart, helpful ideas.",
        "ipaUS": "/ˈklev.ɚ/",
        "ipaUK": "/ˈklev.ə/",
        "pos": "adjective",
        "example": "A clever plan helped the little animal stay safe."
      },
      {
        "word": "share",
        "meaning": "To let others enjoy or use part of what you have.",
        "ipaUS": "/ʃer/",
        "ipaUK": "/ʃeə/",
        "pos": "verb",
        "example": "Good friends share stories and snacks together."
      },
      {
        "word": "gentle",
        "meaning": "Kind, soft, and calm rather than rough.",
        "ipaUS": "/ˈdʒen.təl/",
        "ipaUK": "/ˈdʒen.təl/",
        "pos": "adjective",
        "example": "The gentle breeze warmed the traveler."
      }
    ],
    "syncedCaptions": [
      {
        "id": "BF3bXji-J7I_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"The Fox and the Crow (UK English — TheFableCottage.com)\" from The Fable Cottage using clear, slow English."
      },
      {
        "id": "BF3bXji-J7I_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"quiet\" and \"clever\" as the story begins."
      },
      {
        "id": "BF3bXji-J7I_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters share ideas and stay gentle together."
      },
      {
        "id": "BF3bXji-J7I_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_fable_cottage_10_1",
        "prompt": "Which channel hosts \"The Fox and the Crow (UK English — TheFableCottage.com)\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "The Fable Cottage (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "The Fable Cottage (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (The Fable Cottage)."
      },
      {
        "id": "vq_ch_fable_cottage_10_2",
        "prompt": "In \"The Fox and the Crow (UK English — TheFableCottage.com)\", why is paying attention to \"share\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"To let others enjoy or use part of what you have\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"To let others enjoy or use part of what you have\" inside the story scene",
        "hint": "Look at \"share\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_fable_cottage_10_3",
        "prompt": "After watching \"The Fox and the Crow (UK English — TheFableCottage.com)\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "share",
        "keywords": [
          "share",
          "quiet",
          "clever",
          "share",
          "gentle",
          "crow",
          "english",
          "thefablecottage"
        ],
        "hint": "Try \"share\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"quiet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"share\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "share",
      "hint": "To let others enjoy or use part of what you have. (verb, starts with \"S\")",
      "sentence": "Good friends share stories and snacks together."
    }
  },
  {
    "id": "vid_ch_fable_cottage_EVsWDNUQFe0",
    "title": "Chicken Little (UK English accent) — TheFableCottage.com",
    "videoUrl": "https://www.youtube.com/watch?v=EVsWDNUQFe0",
    "posterImage": "https://i.ytimg.com/vi/EVsWDNUQFe0/hqdefault.jpg",
    "durationLabel": "5:19",
    "theme": "Action Verbs",
    "cefrBand": "A1-A2",
    "channelName": "The Fable Cottage",
    "channelId": "ch_fable_cottage",
    "channelUrl": "https://www.youtube.com/@TheFableCottage",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Classic fairy tales retold with slow, clear narration and charming illustrations. Episode: \"Chicken Little (UK English accent) — TheFableCottage.com\".",
    "keyVocab": [
      {
        "word": "quiet",
        "meaning": "Calm and making very little noise.",
        "ipaUS": "/ˈkwaɪ.ət/",
        "ipaUK": "/ˈkwaɪ.ət/",
        "pos": "adjective",
        "example": "The meadow stayed quiet under the morning sun."
      },
      {
        "word": "clever",
        "meaning": "Quick to think of smart, helpful ideas.",
        "ipaUS": "/ˈklev.ɚ/",
        "ipaUK": "/ˈklev.ə/",
        "pos": "adjective",
        "example": "A clever plan helped the little animal stay safe."
      },
      {
        "word": "share",
        "meaning": "To let others enjoy or use part of what you have.",
        "ipaUS": "/ʃer/",
        "ipaUK": "/ʃeə/",
        "pos": "verb",
        "example": "Good friends share stories and snacks together."
      },
      {
        "word": "gentle",
        "meaning": "Kind, soft, and calm rather than rough.",
        "ipaUS": "/ˈdʒen.təl/",
        "ipaUK": "/ˈdʒen.təl/",
        "pos": "adjective",
        "example": "The gentle breeze warmed the traveler."
      }
    ],
    "syncedCaptions": [
      {
        "id": "EVsWDNUQFe0_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"Chicken Little (UK English accent) — TheFableCottage.com\" from The Fable Cottage using clear, slow English."
      },
      {
        "id": "EVsWDNUQFe0_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"quiet\" and \"clever\" as the story begins."
      },
      {
        "id": "EVsWDNUQFe0_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters share ideas and stay gentle together."
      },
      {
        "id": "EVsWDNUQFe0_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_fable_cottage_11_1",
        "prompt": "Which channel hosts \"Chicken Little (UK English accent) — TheFableCottage.com\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "The Fable Cottage (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "The Fable Cottage (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (The Fable Cottage)."
      },
      {
        "id": "vq_ch_fable_cottage_11_2",
        "prompt": "In \"Chicken Little (UK English accent) — TheFableCottage.com\", why is paying attention to \"gentle\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Kind, soft, and calm rather than rough\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Kind, soft, and calm rather than rough\" inside the story scene",
        "hint": "Look at \"gentle\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_fable_cottage_11_3",
        "prompt": "After watching \"Chicken Little (UK English accent) — TheFableCottage.com\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "gentle",
        "keywords": [
          "gentle",
          "quiet",
          "clever",
          "share",
          "gentle",
          "chicken",
          "little",
          "english",
          "accent",
          "thefablecottage"
        ],
        "hint": "Try \"gentle\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"quiet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"gentle\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "gentle",
      "hint": "Kind, soft, and calm rather than rough. (adjective, starts with \"G\")",
      "sentence": "The gentle breeze warmed the traveler."
    }
  },
  {
    "id": "vid_ch_british_council_kids_GbzMC6qAzVU",
    "title": "Little Red Riding Hood - Kids Stories - LearnEnglish Kids British Council",
    "videoUrl": "https://www.youtube.com/watch?v=GbzMC6qAzVU",
    "posterImage": "https://i.ytimg.com/vi/GbzMC6qAzVU/hqdefault.jpg",
    "durationLabel": "2:00",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "British Council | LearnEnglish Kids",
    "channelId": "ch_british_council_kids",
    "channelUrl": "https://www.youtube.com/@BritishCouncilLEKids",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Short animated stories and vocabulary songs with clear subtitles and everyday English. Episode: \"Little Red Riding Hood - Kids Stories - LearnEnglish Kids British Council\".",
    "keyVocab": [
      {
        "word": "forest",
        "meaning": "A wide area filled with tall green trees and wildlife.",
        "ipaUS": "/ˈfɔːr.ɪst/",
        "ipaUK": "/ˈfɒr.ɪst/",
        "pos": "noun",
        "example": "She walked along the sunny forest path."
      },
      {
        "word": "basket",
        "meaning": "A woven container with a handle for carrying food.",
        "ipaUS": "/ˈbæs.kɪt/",
        "ipaUK": "/ˈbɑː.skɪt/",
        "pos": "noun",
        "example": "She carried warm cakes inside her basket."
      },
      {
        "word": "tidy",
        "meaning": "Neat, clean, and put away in the right place.",
        "ipaUS": "/ˈtaɪ.di/",
        "ipaUK": "/ˈtaɪ.di/",
        "pos": "adjective",
        "example": "Let us tidy up the room together."
      },
      {
        "word": "family",
        "meaning": "Parents, children, and relatives who care for each other.",
        "ipaUS": "/ˈfæm.əl.i/",
        "ipaUK": "/ˈfæm.ɪ.li/",
        "pos": "noun",
        "example": "My family reads a story every evening."
      }
    ],
    "syncedCaptions": [
      {
        "id": "GbzMC6qAzVU_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"Little Red Riding Hood - Kids Stories - LearnEnglish Kids British Council\" from British Council | LearnEnglish Kids using clear, slow English."
      },
      {
        "id": "GbzMC6qAzVU_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"forest\" and \"basket\" as the story begins."
      },
      {
        "id": "GbzMC6qAzVU_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters tidy ideas and stay family together."
      },
      {
        "id": "GbzMC6qAzVU_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_british_council_kids_0_1",
        "prompt": "Which channel hosts \"Little Red Riding Hood - Kids Stories - LearnEnglish Kids British Council\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "British Council | LearnEnglish Kids (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "British Council | LearnEnglish Kids (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (British Council | LearnEnglish Kids)."
      },
      {
        "id": "vq_ch_british_council_kids_0_2",
        "prompt": "In \"Little Red Riding Hood - Kids Stories - LearnEnglish Kids British Council\", why is paying attention to \"forest\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A wide area filled with tall green trees and wildlife\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A wide area filled with tall green trees and wildlife\" inside the story scene",
        "hint": "Look at \"forest\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_british_council_kids_0_3",
        "prompt": "After watching \"Little Red Riding Hood - Kids Stories - LearnEnglish Kids British Council\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "forest",
        "keywords": [
          "forest",
          "forest",
          "basket",
          "tidy",
          "family",
          "little",
          "riding",
          "hood",
          "kids",
          "stories",
          "learnenglish",
          "kids",
          "british",
          "council"
        ],
        "hint": "Try \"forest\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"forest\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"forest\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "forest",
      "hint": "A wide area filled with tall green trees and wildlife. (noun, starts with \"F\")",
      "sentence": "She walked along the sunny forest path."
    }
  },
  {
    "id": "vid_ch_british_council_kids_rKB1_wBueFM",
    "title": "Jack and the beanstalk - Kids Stories - LearnEnglish Kids British Council",
    "videoUrl": "https://www.youtube.com/watch?v=rKB1_wBueFM",
    "posterImage": "https://i.ytimg.com/vi/rKB1_wBueFM/hqdefault.jpg",
    "durationLabel": "3:25",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "British Council | LearnEnglish Kids",
    "channelId": "ch_british_council_kids",
    "channelUrl": "https://www.youtube.com/@BritishCouncilLEKids",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Short animated stories and vocabulary songs with clear subtitles and everyday English. Episode: \"Jack and the beanstalk - Kids Stories - LearnEnglish Kids British Council\".",
    "keyVocab": [
      {
        "word": "forest",
        "meaning": "A wide area filled with tall green trees and wildlife.",
        "ipaUS": "/ˈfɔːr.ɪst/",
        "ipaUK": "/ˈfɒr.ɪst/",
        "pos": "noun",
        "example": "She walked along the sunny forest path."
      },
      {
        "word": "basket",
        "meaning": "A woven container with a handle for carrying food.",
        "ipaUS": "/ˈbæs.kɪt/",
        "ipaUK": "/ˈbɑː.skɪt/",
        "pos": "noun",
        "example": "She carried warm cakes inside her basket."
      },
      {
        "word": "tidy",
        "meaning": "Neat, clean, and put away in the right place.",
        "ipaUS": "/ˈtaɪ.di/",
        "ipaUK": "/ˈtaɪ.di/",
        "pos": "adjective",
        "example": "Let us tidy up the room together."
      },
      {
        "word": "family",
        "meaning": "Parents, children, and relatives who care for each other.",
        "ipaUS": "/ˈfæm.əl.i/",
        "ipaUK": "/ˈfæm.ɪ.li/",
        "pos": "noun",
        "example": "My family reads a story every evening."
      }
    ],
    "syncedCaptions": [
      {
        "id": "rKB1_wBueFM_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"Jack and the beanstalk - Kids Stories - LearnEnglish Kids British Council\" from British Council | LearnEnglish Kids using clear, slow English."
      },
      {
        "id": "rKB1_wBueFM_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"forest\" and \"basket\" as the story begins."
      },
      {
        "id": "rKB1_wBueFM_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters tidy ideas and stay family together."
      },
      {
        "id": "rKB1_wBueFM_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_british_council_kids_1_1",
        "prompt": "Which channel hosts \"Jack and the beanstalk - Kids Stories - LearnEnglish Kids British Council\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "British Council | LearnEnglish Kids (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "British Council | LearnEnglish Kids (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (British Council | LearnEnglish Kids)."
      },
      {
        "id": "vq_ch_british_council_kids_1_2",
        "prompt": "In \"Jack and the beanstalk - Kids Stories - LearnEnglish Kids British Council\", why is paying attention to \"basket\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A woven container with a handle for carrying food\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A woven container with a handle for carrying food\" inside the story scene",
        "hint": "Look at \"basket\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_british_council_kids_1_3",
        "prompt": "After watching \"Jack and the beanstalk - Kids Stories - LearnEnglish Kids British Council\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "basket",
        "keywords": [
          "basket",
          "forest",
          "basket",
          "tidy",
          "family",
          "jack",
          "beanstalk",
          "kids",
          "stories",
          "learnenglish",
          "kids",
          "british",
          "council"
        ],
        "hint": "Try \"basket\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"forest\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"basket\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "basket",
      "hint": "A woven container with a handle for carrying food. (noun, starts with \"B\")",
      "sentence": "She carried warm cakes inside her basket."
    }
  },
  {
    "id": "vid_ch_british_council_kids_oepRTA4s4XM",
    "title": "Princess and the dragon - Kids Stories - LearnEnglish Kids British Council",
    "videoUrl": "https://www.youtube.com/watch?v=oepRTA4s4XM",
    "posterImage": "https://i.ytimg.com/vi/oepRTA4s4XM/hqdefault.jpg",
    "durationLabel": "2:21",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "British Council | LearnEnglish Kids",
    "channelId": "ch_british_council_kids",
    "channelUrl": "https://www.youtube.com/@BritishCouncilLEKids",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Short animated stories and vocabulary songs with clear subtitles and everyday English. Episode: \"Princess and the dragon - Kids Stories - LearnEnglish Kids British Council\".",
    "keyVocab": [
      {
        "word": "forest",
        "meaning": "A wide area filled with tall green trees and wildlife.",
        "ipaUS": "/ˈfɔːr.ɪst/",
        "ipaUK": "/ˈfɒr.ɪst/",
        "pos": "noun",
        "example": "She walked along the sunny forest path."
      },
      {
        "word": "basket",
        "meaning": "A woven container with a handle for carrying food.",
        "ipaUS": "/ˈbæs.kɪt/",
        "ipaUK": "/ˈbɑː.skɪt/",
        "pos": "noun",
        "example": "She carried warm cakes inside her basket."
      },
      {
        "word": "tidy",
        "meaning": "Neat, clean, and put away in the right place.",
        "ipaUS": "/ˈtaɪ.di/",
        "ipaUK": "/ˈtaɪ.di/",
        "pos": "adjective",
        "example": "Let us tidy up the room together."
      },
      {
        "word": "family",
        "meaning": "Parents, children, and relatives who care for each other.",
        "ipaUS": "/ˈfæm.əl.i/",
        "ipaUK": "/ˈfæm.ɪ.li/",
        "pos": "noun",
        "example": "My family reads a story every evening."
      }
    ],
    "syncedCaptions": [
      {
        "id": "oepRTA4s4XM_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"Princess and the dragon - Kids Stories - LearnEnglish Kids British Council\" from British Council | LearnEnglish Kids using clear, slow English."
      },
      {
        "id": "oepRTA4s4XM_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"forest\" and \"basket\" as the story begins."
      },
      {
        "id": "oepRTA4s4XM_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters tidy ideas and stay family together."
      },
      {
        "id": "oepRTA4s4XM_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_british_council_kids_2_1",
        "prompt": "Which channel hosts \"Princess and the dragon - Kids Stories - LearnEnglish Kids British Council\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "British Council | LearnEnglish Kids (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "British Council | LearnEnglish Kids (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (British Council | LearnEnglish Kids)."
      },
      {
        "id": "vq_ch_british_council_kids_2_2",
        "prompt": "In \"Princess and the dragon - Kids Stories - LearnEnglish Kids British Council\", why is paying attention to \"tidy\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Neat, clean, and put away in the right place\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Neat, clean, and put away in the right place\" inside the story scene",
        "hint": "Look at \"tidy\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_british_council_kids_2_3",
        "prompt": "After watching \"Princess and the dragon - Kids Stories - LearnEnglish Kids British Council\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "tidy",
        "keywords": [
          "tidy",
          "forest",
          "basket",
          "tidy",
          "family",
          "princess",
          "dragon",
          "kids",
          "stories",
          "learnenglish",
          "kids",
          "british",
          "council"
        ],
        "hint": "Try \"tidy\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"forest\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"tidy\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "tidy",
      "hint": "Neat, clean, and put away in the right place. (adjective, starts with \"T\")",
      "sentence": "Let us tidy up the room together."
    }
  },
  {
    "id": "vid_ch_british_council_kids_Un4NWwcObRA",
    "title": "My secret team - Kids Stories - LearnEnglish Kids British Council",
    "videoUrl": "https://www.youtube.com/watch?v=Un4NWwcObRA",
    "posterImage": "https://i.ytimg.com/vi/Un4NWwcObRA/hqdefault.jpg",
    "durationLabel": "1:57",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "British Council | LearnEnglish Kids",
    "channelId": "ch_british_council_kids",
    "channelUrl": "https://www.youtube.com/@BritishCouncilLEKids",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Short animated stories and vocabulary songs with clear subtitles and everyday English. Episode: \"My secret team - Kids Stories - LearnEnglish Kids British Council\".",
    "keyVocab": [
      {
        "word": "forest",
        "meaning": "A wide area filled with tall green trees and wildlife.",
        "ipaUS": "/ˈfɔːr.ɪst/",
        "ipaUK": "/ˈfɒr.ɪst/",
        "pos": "noun",
        "example": "She walked along the sunny forest path."
      },
      {
        "word": "basket",
        "meaning": "A woven container with a handle for carrying food.",
        "ipaUS": "/ˈbæs.kɪt/",
        "ipaUK": "/ˈbɑː.skɪt/",
        "pos": "noun",
        "example": "She carried warm cakes inside her basket."
      },
      {
        "word": "tidy",
        "meaning": "Neat, clean, and put away in the right place.",
        "ipaUS": "/ˈtaɪ.di/",
        "ipaUK": "/ˈtaɪ.di/",
        "pos": "adjective",
        "example": "Let us tidy up the room together."
      },
      {
        "word": "family",
        "meaning": "Parents, children, and relatives who care for each other.",
        "ipaUS": "/ˈfæm.əl.i/",
        "ipaUK": "/ˈfæm.ɪ.li/",
        "pos": "noun",
        "example": "My family reads a story every evening."
      }
    ],
    "syncedCaptions": [
      {
        "id": "Un4NWwcObRA_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"My secret team - Kids Stories - LearnEnglish Kids British Council\" from British Council | LearnEnglish Kids using clear, slow English."
      },
      {
        "id": "Un4NWwcObRA_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"forest\" and \"basket\" as the story begins."
      },
      {
        "id": "Un4NWwcObRA_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters tidy ideas and stay family together."
      },
      {
        "id": "Un4NWwcObRA_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_british_council_kids_3_1",
        "prompt": "Which channel hosts \"My secret team - Kids Stories - LearnEnglish Kids British Council\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "British Council | LearnEnglish Kids (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "British Council | LearnEnglish Kids (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (British Council | LearnEnglish Kids)."
      },
      {
        "id": "vq_ch_british_council_kids_3_2",
        "prompt": "In \"My secret team - Kids Stories - LearnEnglish Kids British Council\", why is paying attention to \"family\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Parents, children, and relatives who care for each other\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Parents, children, and relatives who care for each other\" inside the story scene",
        "hint": "Look at \"family\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_british_council_kids_3_3",
        "prompt": "After watching \"My secret team - Kids Stories - LearnEnglish Kids British Council\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "family",
        "keywords": [
          "family",
          "forest",
          "basket",
          "tidy",
          "family",
          "secret",
          "team",
          "kids",
          "stories",
          "learnenglish",
          "kids",
          "british",
          "council"
        ],
        "hint": "Try \"family\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"forest\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"family\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "family",
      "hint": "Parents, children, and relatives who care for each other. (noun, starts with \"F\")",
      "sentence": "My family reads a story every evening."
    }
  },
  {
    "id": "vid_ch_british_council_kids_a3P5bX8gGYI",
    "title": "No dogs! - Kids Stories - LearnEnglish Kids British Council",
    "videoUrl": "https://www.youtube.com/watch?v=a3P5bX8gGYI",
    "posterImage": "https://i.ytimg.com/vi/a3P5bX8gGYI/hqdefault.jpg",
    "durationLabel": "3:00",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "British Council | LearnEnglish Kids",
    "channelId": "ch_british_council_kids",
    "channelUrl": "https://www.youtube.com/@BritishCouncilLEKids",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Short animated stories and vocabulary songs with clear subtitles and everyday English. Episode: \"No dogs! - Kids Stories - LearnEnglish Kids British Council\".",
    "keyVocab": [
      {
        "word": "forest",
        "meaning": "A wide area filled with tall green trees and wildlife.",
        "ipaUS": "/ˈfɔːr.ɪst/",
        "ipaUK": "/ˈfɒr.ɪst/",
        "pos": "noun",
        "example": "She walked along the sunny forest path."
      },
      {
        "word": "basket",
        "meaning": "A woven container with a handle for carrying food.",
        "ipaUS": "/ˈbæs.kɪt/",
        "ipaUK": "/ˈbɑː.skɪt/",
        "pos": "noun",
        "example": "She carried warm cakes inside her basket."
      },
      {
        "word": "tidy",
        "meaning": "Neat, clean, and put away in the right place.",
        "ipaUS": "/ˈtaɪ.di/",
        "ipaUK": "/ˈtaɪ.di/",
        "pos": "adjective",
        "example": "Let us tidy up the room together."
      },
      {
        "word": "family",
        "meaning": "Parents, children, and relatives who care for each other.",
        "ipaUS": "/ˈfæm.əl.i/",
        "ipaUK": "/ˈfæm.ɪ.li/",
        "pos": "noun",
        "example": "My family reads a story every evening."
      }
    ],
    "syncedCaptions": [
      {
        "id": "a3P5bX8gGYI_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"No dogs! - Kids Stories - LearnEnglish Kids British Council\" from British Council | LearnEnglish Kids using clear, slow English."
      },
      {
        "id": "a3P5bX8gGYI_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"forest\" and \"basket\" as the story begins."
      },
      {
        "id": "a3P5bX8gGYI_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters tidy ideas and stay family together."
      },
      {
        "id": "a3P5bX8gGYI_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_british_council_kids_4_1",
        "prompt": "Which channel hosts \"No dogs! - Kids Stories - LearnEnglish Kids British Council\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "British Council | LearnEnglish Kids (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "British Council | LearnEnglish Kids (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (British Council | LearnEnglish Kids)."
      },
      {
        "id": "vq_ch_british_council_kids_4_2",
        "prompt": "In \"No dogs! - Kids Stories - LearnEnglish Kids British Council\", why is paying attention to \"forest\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A wide area filled with tall green trees and wildlife\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A wide area filled with tall green trees and wildlife\" inside the story scene",
        "hint": "Look at \"forest\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_british_council_kids_4_3",
        "prompt": "After watching \"No dogs! - Kids Stories - LearnEnglish Kids British Council\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "forest",
        "keywords": [
          "forest",
          "forest",
          "basket",
          "tidy",
          "family",
          "dogs",
          "kids",
          "stories",
          "learnenglish",
          "kids",
          "british",
          "council"
        ],
        "hint": "Try \"forest\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"forest\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"forest\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "forest",
      "hint": "A wide area filled with tall green trees and wildlife. (noun, starts with \"F\")",
      "sentence": "She walked along the sunny forest path."
    }
  },
  {
    "id": "vid_ch_british_council_kids_eXQPD6OcugY",
    "title": "There was an old lady who swallowed a fly - Nursery Rhymes - LearnEnglish Kids British Council",
    "videoUrl": "https://www.youtube.com/watch?v=eXQPD6OcugY",
    "posterImage": "https://i.ytimg.com/vi/eXQPD6OcugY/hqdefault.jpg",
    "durationLabel": "2:19",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "British Council | LearnEnglish Kids",
    "channelId": "ch_british_council_kids",
    "channelUrl": "https://www.youtube.com/@BritishCouncilLEKids",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Short animated stories and vocabulary songs with clear subtitles and everyday English. Episode: \"There was an old lady who swallowed a fly - Nursery Rhymes - LearnEnglish Kids British Council\".",
    "keyVocab": [
      {
        "word": "forest",
        "meaning": "A wide area filled with tall green trees and wildlife.",
        "ipaUS": "/ˈfɔːr.ɪst/",
        "ipaUK": "/ˈfɒr.ɪst/",
        "pos": "noun",
        "example": "She walked along the sunny forest path."
      },
      {
        "word": "basket",
        "meaning": "A woven container with a handle for carrying food.",
        "ipaUS": "/ˈbæs.kɪt/",
        "ipaUK": "/ˈbɑː.skɪt/",
        "pos": "noun",
        "example": "She carried warm cakes inside her basket."
      },
      {
        "word": "tidy",
        "meaning": "Neat, clean, and put away in the right place.",
        "ipaUS": "/ˈtaɪ.di/",
        "ipaUK": "/ˈtaɪ.di/",
        "pos": "adjective",
        "example": "Let us tidy up the room together."
      },
      {
        "word": "family",
        "meaning": "Parents, children, and relatives who care for each other.",
        "ipaUS": "/ˈfæm.əl.i/",
        "ipaUK": "/ˈfæm.ɪ.li/",
        "pos": "noun",
        "example": "My family reads a story every evening."
      }
    ],
    "syncedCaptions": [
      {
        "id": "eXQPD6OcugY_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"There was an old lady who swallowed a fly - Nursery Rhymes - LearnEnglish Kids British Council\" from British Council | LearnEnglish Kids using clear, slow English."
      },
      {
        "id": "eXQPD6OcugY_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"forest\" and \"basket\" as the story begins."
      },
      {
        "id": "eXQPD6OcugY_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters tidy ideas and stay family together."
      },
      {
        "id": "eXQPD6OcugY_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_british_council_kids_5_1",
        "prompt": "Which channel hosts \"There was an old lady who swallowed a fly - Nursery Rhymes - LearnEnglish Kids British Council\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "British Council | LearnEnglish Kids (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "British Council | LearnEnglish Kids (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (British Council | LearnEnglish Kids)."
      },
      {
        "id": "vq_ch_british_council_kids_5_2",
        "prompt": "In \"There was an old lady who swallowed a fly - Nursery Rhymes - LearnEnglish Kids British Council\", why is paying attention to \"basket\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A woven container with a handle for carrying food\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A woven container with a handle for carrying food\" inside the story scene",
        "hint": "Look at \"basket\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_british_council_kids_5_3",
        "prompt": "After watching \"There was an old lady who swallowed a fly - Nursery Rhymes - LearnEnglish Kids British Council\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "basket",
        "keywords": [
          "basket",
          "forest",
          "basket",
          "tidy",
          "family",
          "there",
          "lady",
          "swallowed",
          "nursery",
          "rhymes",
          "learnenglish",
          "kids",
          "british",
          "council"
        ],
        "hint": "Try \"basket\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"forest\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"basket\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "basket",
      "hint": "A woven container with a handle for carrying food. (noun, starts with \"B\")",
      "sentence": "She carried warm cakes inside her basket."
    }
  },
  {
    "id": "vid_ch_british_council_kids_AdyY3VuzYHE",
    "title": "Robot Songs: Lets go outside",
    "videoUrl": "https://www.youtube.com/watch?v=AdyY3VuzYHE",
    "posterImage": "https://i.ytimg.com/vi/AdyY3VuzYHE/hqdefault.jpg",
    "durationLabel": "2:25",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "British Council | LearnEnglish Kids",
    "channelId": "ch_british_council_kids",
    "channelUrl": "https://www.youtube.com/@BritishCouncilLEKids",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Short animated stories and vocabulary songs with clear subtitles and everyday English. Episode: \"Robot Songs: Lets go outside\".",
    "keyVocab": [
      {
        "word": "forest",
        "meaning": "A wide area filled with tall green trees and wildlife.",
        "ipaUS": "/ˈfɔːr.ɪst/",
        "ipaUK": "/ˈfɒr.ɪst/",
        "pos": "noun",
        "example": "She walked along the sunny forest path."
      },
      {
        "word": "basket",
        "meaning": "A woven container with a handle for carrying food.",
        "ipaUS": "/ˈbæs.kɪt/",
        "ipaUK": "/ˈbɑː.skɪt/",
        "pos": "noun",
        "example": "She carried warm cakes inside her basket."
      },
      {
        "word": "tidy",
        "meaning": "Neat, clean, and put away in the right place.",
        "ipaUS": "/ˈtaɪ.di/",
        "ipaUK": "/ˈtaɪ.di/",
        "pos": "adjective",
        "example": "Let us tidy up the room together."
      },
      {
        "word": "family",
        "meaning": "Parents, children, and relatives who care for each other.",
        "ipaUS": "/ˈfæm.əl.i/",
        "ipaUK": "/ˈfæm.ɪ.li/",
        "pos": "noun",
        "example": "My family reads a story every evening."
      }
    ],
    "syncedCaptions": [
      {
        "id": "AdyY3VuzYHE_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"Robot Songs: Lets go outside\" from British Council | LearnEnglish Kids using clear, slow English."
      },
      {
        "id": "AdyY3VuzYHE_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"forest\" and \"basket\" as the story begins."
      },
      {
        "id": "AdyY3VuzYHE_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters tidy ideas and stay family together."
      },
      {
        "id": "AdyY3VuzYHE_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_british_council_kids_6_1",
        "prompt": "Which channel hosts \"Robot Songs: Lets go outside\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "British Council | LearnEnglish Kids (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "British Council | LearnEnglish Kids (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (British Council | LearnEnglish Kids)."
      },
      {
        "id": "vq_ch_british_council_kids_6_2",
        "prompt": "In \"Robot Songs: Lets go outside\", why is paying attention to \"tidy\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Neat, clean, and put away in the right place\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Neat, clean, and put away in the right place\" inside the story scene",
        "hint": "Look at \"tidy\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_british_council_kids_6_3",
        "prompt": "After watching \"Robot Songs: Lets go outside\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "tidy",
        "keywords": [
          "tidy",
          "forest",
          "basket",
          "tidy",
          "family",
          "robot",
          "songs",
          "lets",
          "outside"
        ],
        "hint": "Try \"tidy\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"forest\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"tidy\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "tidy",
      "hint": "Neat, clean, and put away in the right place. (adjective, starts with \"T\")",
      "sentence": "Let us tidy up the room together."
    }
  },
  {
    "id": "vid_ch_british_council_kids_IOaRQC3ax44",
    "title": "Robot songs: Let's tidy up",
    "videoUrl": "https://www.youtube.com/watch?v=IOaRQC3ax44",
    "posterImage": "https://i.ytimg.com/vi/IOaRQC3ax44/hqdefault.jpg",
    "durationLabel": "2:18",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "British Council | LearnEnglish Kids",
    "channelId": "ch_british_council_kids",
    "channelUrl": "https://www.youtube.com/@BritishCouncilLEKids",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Short animated stories and vocabulary songs with clear subtitles and everyday English. Episode: \"Robot songs: Let's tidy up\".",
    "keyVocab": [
      {
        "word": "forest",
        "meaning": "A wide area filled with tall green trees and wildlife.",
        "ipaUS": "/ˈfɔːr.ɪst/",
        "ipaUK": "/ˈfɒr.ɪst/",
        "pos": "noun",
        "example": "She walked along the sunny forest path."
      },
      {
        "word": "basket",
        "meaning": "A woven container with a handle for carrying food.",
        "ipaUS": "/ˈbæs.kɪt/",
        "ipaUK": "/ˈbɑː.skɪt/",
        "pos": "noun",
        "example": "She carried warm cakes inside her basket."
      },
      {
        "word": "tidy",
        "meaning": "Neat, clean, and put away in the right place.",
        "ipaUS": "/ˈtaɪ.di/",
        "ipaUK": "/ˈtaɪ.di/",
        "pos": "adjective",
        "example": "Let us tidy up the room together."
      },
      {
        "word": "family",
        "meaning": "Parents, children, and relatives who care for each other.",
        "ipaUS": "/ˈfæm.əl.i/",
        "ipaUK": "/ˈfæm.ɪ.li/",
        "pos": "noun",
        "example": "My family reads a story every evening."
      }
    ],
    "syncedCaptions": [
      {
        "id": "IOaRQC3ax44_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"Robot songs: Let's tidy up\" from British Council | LearnEnglish Kids using clear, slow English."
      },
      {
        "id": "IOaRQC3ax44_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"forest\" and \"basket\" as the story begins."
      },
      {
        "id": "IOaRQC3ax44_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters tidy ideas and stay family together."
      },
      {
        "id": "IOaRQC3ax44_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_british_council_kids_7_1",
        "prompt": "Which channel hosts \"Robot songs: Let's tidy up\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "British Council | LearnEnglish Kids (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "British Council | LearnEnglish Kids (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (British Council | LearnEnglish Kids)."
      },
      {
        "id": "vq_ch_british_council_kids_7_2",
        "prompt": "In \"Robot songs: Let's tidy up\", why is paying attention to \"family\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Parents, children, and relatives who care for each other\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Parents, children, and relatives who care for each other\" inside the story scene",
        "hint": "Look at \"family\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_british_council_kids_7_3",
        "prompt": "After watching \"Robot songs: Let's tidy up\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "family",
        "keywords": [
          "family",
          "forest",
          "basket",
          "tidy",
          "family",
          "robot",
          "songs",
          "tidy"
        ],
        "hint": "Try \"family\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"forest\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"family\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "family",
      "hint": "Parents, children, and relatives who care for each other. (noun, starts with \"F\")",
      "sentence": "My family reads a story every evening."
    }
  },
  {
    "id": "vid_ch_british_council_kids_tR3YC6XadKY",
    "title": "Robot Songs: What is a family?",
    "videoUrl": "https://www.youtube.com/watch?v=tR3YC6XadKY",
    "posterImage": "https://i.ytimg.com/vi/tR3YC6XadKY/hqdefault.jpg",
    "durationLabel": "2:30",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "British Council | LearnEnglish Kids",
    "channelId": "ch_british_council_kids",
    "channelUrl": "https://www.youtube.com/@BritishCouncilLEKids",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Short animated stories and vocabulary songs with clear subtitles and everyday English. Episode: \"Robot Songs: What is a family?\".",
    "keyVocab": [
      {
        "word": "forest",
        "meaning": "A wide area filled with tall green trees and wildlife.",
        "ipaUS": "/ˈfɔːr.ɪst/",
        "ipaUK": "/ˈfɒr.ɪst/",
        "pos": "noun",
        "example": "She walked along the sunny forest path."
      },
      {
        "word": "basket",
        "meaning": "A woven container with a handle for carrying food.",
        "ipaUS": "/ˈbæs.kɪt/",
        "ipaUK": "/ˈbɑː.skɪt/",
        "pos": "noun",
        "example": "She carried warm cakes inside her basket."
      },
      {
        "word": "tidy",
        "meaning": "Neat, clean, and put away in the right place.",
        "ipaUS": "/ˈtaɪ.di/",
        "ipaUK": "/ˈtaɪ.di/",
        "pos": "adjective",
        "example": "Let us tidy up the room together."
      },
      {
        "word": "family",
        "meaning": "Parents, children, and relatives who care for each other.",
        "ipaUS": "/ˈfæm.əl.i/",
        "ipaUK": "/ˈfæm.ɪ.li/",
        "pos": "noun",
        "example": "My family reads a story every evening."
      }
    ],
    "syncedCaptions": [
      {
        "id": "tR3YC6XadKY_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"Robot Songs: What is a family?\" from British Council | LearnEnglish Kids using clear, slow English."
      },
      {
        "id": "tR3YC6XadKY_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"forest\" and \"basket\" as the story begins."
      },
      {
        "id": "tR3YC6XadKY_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters tidy ideas and stay family together."
      },
      {
        "id": "tR3YC6XadKY_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_british_council_kids_8_1",
        "prompt": "Which channel hosts \"Robot Songs: What is a family?\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "British Council | LearnEnglish Kids (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "British Council | LearnEnglish Kids (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (British Council | LearnEnglish Kids)."
      },
      {
        "id": "vq_ch_british_council_kids_8_2",
        "prompt": "In \"Robot Songs: What is a family?\", why is paying attention to \"forest\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A wide area filled with tall green trees and wildlife\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A wide area filled with tall green trees and wildlife\" inside the story scene",
        "hint": "Look at \"forest\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_british_council_kids_8_3",
        "prompt": "After watching \"Robot Songs: What is a family?\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "forest",
        "keywords": [
          "forest",
          "forest",
          "basket",
          "tidy",
          "family",
          "robot",
          "songs",
          "what",
          "family"
        ],
        "hint": "Try \"forest\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"forest\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"forest\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "forest",
      "hint": "A wide area filled with tall green trees and wildlife. (noun, starts with \"F\")",
      "sentence": "She walked along the sunny forest path."
    }
  },
  {
    "id": "vid_ch_british_council_kids_3hRFGxWxggM",
    "title": "Robot Songs: Snack time",
    "videoUrl": "https://www.youtube.com/watch?v=3hRFGxWxggM",
    "posterImage": "https://i.ytimg.com/vi/3hRFGxWxggM/hqdefault.jpg",
    "durationLabel": "2:12",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "British Council | LearnEnglish Kids",
    "channelId": "ch_british_council_kids",
    "channelUrl": "https://www.youtube.com/@BritishCouncilLEKids",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Short animated stories and vocabulary songs with clear subtitles and everyday English. Episode: \"Robot Songs: Snack time\".",
    "keyVocab": [
      {
        "word": "forest",
        "meaning": "A wide area filled with tall green trees and wildlife.",
        "ipaUS": "/ˈfɔːr.ɪst/",
        "ipaUK": "/ˈfɒr.ɪst/",
        "pos": "noun",
        "example": "She walked along the sunny forest path."
      },
      {
        "word": "basket",
        "meaning": "A woven container with a handle for carrying food.",
        "ipaUS": "/ˈbæs.kɪt/",
        "ipaUK": "/ˈbɑː.skɪt/",
        "pos": "noun",
        "example": "She carried warm cakes inside her basket."
      },
      {
        "word": "tidy",
        "meaning": "Neat, clean, and put away in the right place.",
        "ipaUS": "/ˈtaɪ.di/",
        "ipaUK": "/ˈtaɪ.di/",
        "pos": "adjective",
        "example": "Let us tidy up the room together."
      },
      {
        "word": "family",
        "meaning": "Parents, children, and relatives who care for each other.",
        "ipaUS": "/ˈfæm.əl.i/",
        "ipaUK": "/ˈfæm.ɪ.li/",
        "pos": "noun",
        "example": "My family reads a story every evening."
      }
    ],
    "syncedCaptions": [
      {
        "id": "3hRFGxWxggM_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"Robot Songs: Snack time\" from British Council | LearnEnglish Kids using clear, slow English."
      },
      {
        "id": "3hRFGxWxggM_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"forest\" and \"basket\" as the story begins."
      },
      {
        "id": "3hRFGxWxggM_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters tidy ideas and stay family together."
      },
      {
        "id": "3hRFGxWxggM_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_british_council_kids_9_1",
        "prompt": "Which channel hosts \"Robot Songs: Snack time\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "British Council | LearnEnglish Kids (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "British Council | LearnEnglish Kids (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (British Council | LearnEnglish Kids)."
      },
      {
        "id": "vq_ch_british_council_kids_9_2",
        "prompt": "In \"Robot Songs: Snack time\", why is paying attention to \"basket\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A woven container with a handle for carrying food\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A woven container with a handle for carrying food\" inside the story scene",
        "hint": "Look at \"basket\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_british_council_kids_9_3",
        "prompt": "After watching \"Robot Songs: Snack time\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "basket",
        "keywords": [
          "basket",
          "forest",
          "basket",
          "tidy",
          "family",
          "robot",
          "songs",
          "snack",
          "time"
        ],
        "hint": "Try \"basket\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"forest\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"basket\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "basket",
      "hint": "A woven container with a handle for carrying food. (noun, starts with \"B\")",
      "sentence": "She carried warm cakes inside her basket."
    }
  },
  {
    "id": "vid_ch_british_council_kids_UuNrP4Q_y9U",
    "title": "Robot Songs: Feelings are feelings",
    "videoUrl": "https://www.youtube.com/watch?v=UuNrP4Q_y9U",
    "posterImage": "https://i.ytimg.com/vi/UuNrP4Q_y9U/hqdefault.jpg",
    "durationLabel": "2:24",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "British Council | LearnEnglish Kids",
    "channelId": "ch_british_council_kids",
    "channelUrl": "https://www.youtube.com/@BritishCouncilLEKids",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Short animated stories and vocabulary songs with clear subtitles and everyday English. Episode: \"Robot Songs: Feelings are feelings\".",
    "keyVocab": [
      {
        "word": "forest",
        "meaning": "A wide area filled with tall green trees and wildlife.",
        "ipaUS": "/ˈfɔːr.ɪst/",
        "ipaUK": "/ˈfɒr.ɪst/",
        "pos": "noun",
        "example": "She walked along the sunny forest path."
      },
      {
        "word": "basket",
        "meaning": "A woven container with a handle for carrying food.",
        "ipaUS": "/ˈbæs.kɪt/",
        "ipaUK": "/ˈbɑː.skɪt/",
        "pos": "noun",
        "example": "She carried warm cakes inside her basket."
      },
      {
        "word": "tidy",
        "meaning": "Neat, clean, and put away in the right place.",
        "ipaUS": "/ˈtaɪ.di/",
        "ipaUK": "/ˈtaɪ.di/",
        "pos": "adjective",
        "example": "Let us tidy up the room together."
      },
      {
        "word": "family",
        "meaning": "Parents, children, and relatives who care for each other.",
        "ipaUS": "/ˈfæm.əl.i/",
        "ipaUK": "/ˈfæm.ɪ.li/",
        "pos": "noun",
        "example": "My family reads a story every evening."
      }
    ],
    "syncedCaptions": [
      {
        "id": "UuNrP4Q_y9U_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"Robot Songs: Feelings are feelings\" from British Council | LearnEnglish Kids using clear, slow English."
      },
      {
        "id": "UuNrP4Q_y9U_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"forest\" and \"basket\" as the story begins."
      },
      {
        "id": "UuNrP4Q_y9U_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters tidy ideas and stay family together."
      },
      {
        "id": "UuNrP4Q_y9U_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_british_council_kids_10_1",
        "prompt": "Which channel hosts \"Robot Songs: Feelings are feelings\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "British Council | LearnEnglish Kids (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "British Council | LearnEnglish Kids (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (British Council | LearnEnglish Kids)."
      },
      {
        "id": "vq_ch_british_council_kids_10_2",
        "prompt": "In \"Robot Songs: Feelings are feelings\", why is paying attention to \"tidy\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Neat, clean, and put away in the right place\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Neat, clean, and put away in the right place\" inside the story scene",
        "hint": "Look at \"tidy\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_british_council_kids_10_3",
        "prompt": "After watching \"Robot Songs: Feelings are feelings\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "tidy",
        "keywords": [
          "tidy",
          "forest",
          "basket",
          "tidy",
          "family",
          "robot",
          "songs",
          "feelings",
          "feelings"
        ],
        "hint": "Try \"tidy\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"forest\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"tidy\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "tidy",
      "hint": "Neat, clean, and put away in the right place. (adjective, starts with \"T\")",
      "sentence": "Let us tidy up the room together."
    }
  },
  {
    "id": "vid_ch_british_council_kids_pVlHWMe4xQU",
    "title": "Robot Songs: Can I play with you?",
    "videoUrl": "https://www.youtube.com/watch?v=pVlHWMe4xQU",
    "posterImage": "https://i.ytimg.com/vi/pVlHWMe4xQU/hqdefault.jpg",
    "durationLabel": "2:16",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "British Council | LearnEnglish Kids",
    "channelId": "ch_british_council_kids",
    "channelUrl": "https://www.youtube.com/@BritishCouncilLEKids",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Short animated stories and vocabulary songs with clear subtitles and everyday English. Episode: \"Robot Songs: Can I play with you?\".",
    "keyVocab": [
      {
        "word": "forest",
        "meaning": "A wide area filled with tall green trees and wildlife.",
        "ipaUS": "/ˈfɔːr.ɪst/",
        "ipaUK": "/ˈfɒr.ɪst/",
        "pos": "noun",
        "example": "She walked along the sunny forest path."
      },
      {
        "word": "basket",
        "meaning": "A woven container with a handle for carrying food.",
        "ipaUS": "/ˈbæs.kɪt/",
        "ipaUK": "/ˈbɑː.skɪt/",
        "pos": "noun",
        "example": "She carried warm cakes inside her basket."
      },
      {
        "word": "tidy",
        "meaning": "Neat, clean, and put away in the right place.",
        "ipaUS": "/ˈtaɪ.di/",
        "ipaUK": "/ˈtaɪ.di/",
        "pos": "adjective",
        "example": "Let us tidy up the room together."
      },
      {
        "word": "family",
        "meaning": "Parents, children, and relatives who care for each other.",
        "ipaUS": "/ˈfæm.əl.i/",
        "ipaUK": "/ˈfæm.ɪ.li/",
        "pos": "noun",
        "example": "My family reads a story every evening."
      }
    ],
    "syncedCaptions": [
      {
        "id": "pVlHWMe4xQU_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"Robot Songs: Can I play with you?\" from British Council | LearnEnglish Kids using clear, slow English."
      },
      {
        "id": "pVlHWMe4xQU_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"forest\" and \"basket\" as the story begins."
      },
      {
        "id": "pVlHWMe4xQU_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters tidy ideas and stay family together."
      },
      {
        "id": "pVlHWMe4xQU_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_british_council_kids_11_1",
        "prompt": "Which channel hosts \"Robot Songs: Can I play with you?\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "British Council | LearnEnglish Kids (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "British Council | LearnEnglish Kids (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (British Council | LearnEnglish Kids)."
      },
      {
        "id": "vq_ch_british_council_kids_11_2",
        "prompt": "In \"Robot Songs: Can I play with you?\", why is paying attention to \"family\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Parents, children, and relatives who care for each other\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Parents, children, and relatives who care for each other\" inside the story scene",
        "hint": "Look at \"family\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_british_council_kids_11_3",
        "prompt": "After watching \"Robot Songs: Can I play with you?\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "family",
        "keywords": [
          "family",
          "forest",
          "basket",
          "tidy",
          "family",
          "robot",
          "songs",
          "play",
          "with"
        ],
        "hint": "Try \"family\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"forest\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"family\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "family",
      "hint": "Parents, children, and relatives who care for each other. (noun, starts with \"F\")",
      "sentence": "My family reads a story every evening."
    }
  },
  {
    "id": "vid_ch_parrot_english_LCy_3F3u-hY",
    "title": "Listen And Practice English Everyday | A1 | Emily's first day of school",
    "videoUrl": "https://www.youtube.com/watch?v=LCy_3F3u-hY",
    "posterImage": "https://i.ytimg.com/vi/LCy_3F3u-hY/hqdefault.jpg",
    "durationLabel": "12:33",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "Parrot English",
    "channelId": "ch_parrot_english",
    "channelUrl": "https://www.youtube.com/@parrot.english",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11",
      "11-13"
    ],
    "description": "Short illustrated everyday stories built specifically for A1–A2 listening and reading practice. Episode: \"Listen And Practice English Everyday | A1 | Emily's first day of school\".",
    "keyVocab": [
      {
        "word": "morning",
        "meaning": "The early part of the day after sunrise.",
        "ipaUS": "/ˈmɔːr.nɪŋ/",
        "ipaUK": "/ˈmɔː.nɪŋ/",
        "pos": "noun",
        "example": "Every morning I eat breakfast and pack my bag."
      },
      {
        "word": "garden",
        "meaning": "A bright yard where flowers, trees, or vegetables grow.",
        "ipaUS": "/ˈɡɑːr.dən/",
        "ipaUK": "/ˈɡɑː.dən/",
        "pos": "noun",
        "example": "Colorful flowers bloom behind the house."
      },
      {
        "word": "friendly",
        "meaning": "Kind, welcoming, and easy to talk to.",
        "ipaUS": "/ˈfrend.li/",
        "ipaUK": "/ˈfrend.li/",
        "pos": "adjective",
        "example": "A friendly classmate showed Emily around school."
      },
      {
        "word": "practice",
        "meaning": "Repeating a skill calmly so you improve every day.",
        "ipaUS": "/ˈpræk.tɪs/",
        "ipaUK": "/ˈpræk.tɪs/",
        "pos": "verb",
        "example": "We practice reading aloud for ten minutes daily."
      }
    ],
    "syncedCaptions": [
      {
        "id": "LCy_3F3u-hY_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"Listen And Practice English Everyday | A1 | Emily's first day of school\" from Parrot English using clear, slow English."
      },
      {
        "id": "LCy_3F3u-hY_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"morning\" and \"garden\" as the story begins."
      },
      {
        "id": "LCy_3F3u-hY_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters friendly ideas and stay practice together."
      },
      {
        "id": "LCy_3F3u-hY_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_parrot_english_0_1",
        "prompt": "Which channel hosts \"Listen And Practice English Everyday | A1 | Emily's first day of school\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Parrot English (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Parrot English (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (Parrot English)."
      },
      {
        "id": "vq_ch_parrot_english_0_2",
        "prompt": "In \"Listen And Practice English Everyday | A1 | Emily's first day of school\", why is paying attention to \"morning\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"The early part of the day after sunrise\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"The early part of the day after sunrise\" inside the story scene",
        "hint": "Look at \"morning\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_parrot_english_0_3",
        "prompt": "After watching \"Listen And Practice English Everyday | A1 | Emily's first day of school\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "morning",
        "keywords": [
          "morning",
          "morning",
          "garden",
          "friendly",
          "practice",
          "listen",
          "practice",
          "english",
          "everyday",
          "emily",
          "first",
          "school"
        ],
        "hint": "Try \"morning\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"morning\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"morning\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "morning",
      "hint": "The early part of the day after sunrise. (noun, starts with \"M\")",
      "sentence": "Every morning I eat breakfast and pack my bag."
    }
  },
  {
    "id": "vid_ch_parrot_english_rlCX20ood84",
    "title": "Listen And Practice English Everyday | A1 | My house",
    "videoUrl": "https://www.youtube.com/watch?v=rlCX20ood84",
    "posterImage": "https://i.ytimg.com/vi/rlCX20ood84/hqdefault.jpg",
    "durationLabel": "11:32",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "Parrot English",
    "channelId": "ch_parrot_english",
    "channelUrl": "https://www.youtube.com/@parrot.english",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11",
      "11-13"
    ],
    "description": "Short illustrated everyday stories built specifically for A1–A2 listening and reading practice. Episode: \"Listen And Practice English Everyday | A1 | My house\".",
    "keyVocab": [
      {
        "word": "morning",
        "meaning": "The early part of the day after sunrise.",
        "ipaUS": "/ˈmɔːr.nɪŋ/",
        "ipaUK": "/ˈmɔː.nɪŋ/",
        "pos": "noun",
        "example": "Every morning I eat breakfast and pack my bag."
      },
      {
        "word": "garden",
        "meaning": "A bright yard where flowers, trees, or vegetables grow.",
        "ipaUS": "/ˈɡɑːr.dən/",
        "ipaUK": "/ˈɡɑː.dən/",
        "pos": "noun",
        "example": "Colorful flowers bloom behind the house."
      },
      {
        "word": "friendly",
        "meaning": "Kind, welcoming, and easy to talk to.",
        "ipaUS": "/ˈfrend.li/",
        "ipaUK": "/ˈfrend.li/",
        "pos": "adjective",
        "example": "A friendly classmate showed Emily around school."
      },
      {
        "word": "practice",
        "meaning": "Repeating a skill calmly so you improve every day.",
        "ipaUS": "/ˈpræk.tɪs/",
        "ipaUK": "/ˈpræk.tɪs/",
        "pos": "verb",
        "example": "We practice reading aloud for ten minutes daily."
      }
    ],
    "syncedCaptions": [
      {
        "id": "rlCX20ood84_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"Listen And Practice English Everyday | A1 | My house\" from Parrot English using clear, slow English."
      },
      {
        "id": "rlCX20ood84_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"morning\" and \"garden\" as the story begins."
      },
      {
        "id": "rlCX20ood84_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters friendly ideas and stay practice together."
      },
      {
        "id": "rlCX20ood84_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_parrot_english_1_1",
        "prompt": "Which channel hosts \"Listen And Practice English Everyday | A1 | My house\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Parrot English (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Parrot English (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (Parrot English)."
      },
      {
        "id": "vq_ch_parrot_english_1_2",
        "prompt": "In \"Listen And Practice English Everyday | A1 | My house\", why is paying attention to \"garden\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A bright yard where flowers, trees, or vegetables grow\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A bright yard where flowers, trees, or vegetables grow\" inside the story scene",
        "hint": "Look at \"garden\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_parrot_english_1_3",
        "prompt": "After watching \"Listen And Practice English Everyday | A1 | My house\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "garden",
        "keywords": [
          "garden",
          "morning",
          "garden",
          "friendly",
          "practice",
          "listen",
          "practice",
          "english",
          "everyday",
          "house"
        ],
        "hint": "Try \"garden\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"morning\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"garden\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "garden",
      "hint": "A bright yard where flowers, trees, or vegetables grow. (noun, starts with \"G\")",
      "sentence": "Colorful flowers bloom behind the house."
    }
  },
  {
    "id": "vid_ch_parrot_english__hqErONVi6E",
    "title": "Listen And Practice English Everyday | A1 | My cat",
    "videoUrl": "https://www.youtube.com/watch?v=_hqErONVi6E",
    "posterImage": "https://i.ytimg.com/vi/_hqErONVi6E/hqdefault.jpg",
    "durationLabel": "12:47",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "Parrot English",
    "channelId": "ch_parrot_english",
    "channelUrl": "https://www.youtube.com/@parrot.english",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11",
      "11-13"
    ],
    "description": "Short illustrated everyday stories built specifically for A1–A2 listening and reading practice. Episode: \"Listen And Practice English Everyday | A1 | My cat\".",
    "keyVocab": [
      {
        "word": "morning",
        "meaning": "The early part of the day after sunrise.",
        "ipaUS": "/ˈmɔːr.nɪŋ/",
        "ipaUK": "/ˈmɔː.nɪŋ/",
        "pos": "noun",
        "example": "Every morning I eat breakfast and pack my bag."
      },
      {
        "word": "garden",
        "meaning": "A bright yard where flowers, trees, or vegetables grow.",
        "ipaUS": "/ˈɡɑːr.dən/",
        "ipaUK": "/ˈɡɑː.dən/",
        "pos": "noun",
        "example": "Colorful flowers bloom behind the house."
      },
      {
        "word": "friendly",
        "meaning": "Kind, welcoming, and easy to talk to.",
        "ipaUS": "/ˈfrend.li/",
        "ipaUK": "/ˈfrend.li/",
        "pos": "adjective",
        "example": "A friendly classmate showed Emily around school."
      },
      {
        "word": "practice",
        "meaning": "Repeating a skill calmly so you improve every day.",
        "ipaUS": "/ˈpræk.tɪs/",
        "ipaUK": "/ˈpræk.tɪs/",
        "pos": "verb",
        "example": "We practice reading aloud for ten minutes daily."
      }
    ],
    "syncedCaptions": [
      {
        "id": "_hqErONVi6E_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"Listen And Practice English Everyday | A1 | My cat\" from Parrot English using clear, slow English."
      },
      {
        "id": "_hqErONVi6E_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"morning\" and \"garden\" as the story begins."
      },
      {
        "id": "_hqErONVi6E_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters friendly ideas and stay practice together."
      },
      {
        "id": "_hqErONVi6E_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_parrot_english_2_1",
        "prompt": "Which channel hosts \"Listen And Practice English Everyday | A1 | My cat\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Parrot English (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Parrot English (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (Parrot English)."
      },
      {
        "id": "vq_ch_parrot_english_2_2",
        "prompt": "In \"Listen And Practice English Everyday | A1 | My cat\", why is paying attention to \"friendly\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Kind, welcoming, and easy to talk to\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Kind, welcoming, and easy to talk to\" inside the story scene",
        "hint": "Look at \"friendly\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_parrot_english_2_3",
        "prompt": "After watching \"Listen And Practice English Everyday | A1 | My cat\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "friendly",
        "keywords": [
          "friendly",
          "morning",
          "garden",
          "friendly",
          "practice",
          "listen",
          "practice",
          "english",
          "everyday"
        ],
        "hint": "Try \"friendly\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"morning\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"friendly\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "friendly",
      "hint": "Kind, welcoming, and easy to talk to. (adjective, starts with \"F\")",
      "sentence": "A friendly classmate showed Emily around school."
    }
  },
  {
    "id": "vid_ch_parrot_english_L8F-JcIcd3U",
    "title": "Listen And Practice English Everyday | A1 | My family",
    "videoUrl": "https://www.youtube.com/watch?v=L8F-JcIcd3U",
    "posterImage": "https://i.ytimg.com/vi/L8F-JcIcd3U/hqdefault.jpg",
    "durationLabel": "13:37",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "Parrot English",
    "channelId": "ch_parrot_english",
    "channelUrl": "https://www.youtube.com/@parrot.english",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11",
      "11-13"
    ],
    "description": "Short illustrated everyday stories built specifically for A1–A2 listening and reading practice. Episode: \"Listen And Practice English Everyday | A1 | My family\".",
    "keyVocab": [
      {
        "word": "morning",
        "meaning": "The early part of the day after sunrise.",
        "ipaUS": "/ˈmɔːr.nɪŋ/",
        "ipaUK": "/ˈmɔː.nɪŋ/",
        "pos": "noun",
        "example": "Every morning I eat breakfast and pack my bag."
      },
      {
        "word": "garden",
        "meaning": "A bright yard where flowers, trees, or vegetables grow.",
        "ipaUS": "/ˈɡɑːr.dən/",
        "ipaUK": "/ˈɡɑː.dən/",
        "pos": "noun",
        "example": "Colorful flowers bloom behind the house."
      },
      {
        "word": "friendly",
        "meaning": "Kind, welcoming, and easy to talk to.",
        "ipaUS": "/ˈfrend.li/",
        "ipaUK": "/ˈfrend.li/",
        "pos": "adjective",
        "example": "A friendly classmate showed Emily around school."
      },
      {
        "word": "practice",
        "meaning": "Repeating a skill calmly so you improve every day.",
        "ipaUS": "/ˈpræk.tɪs/",
        "ipaUK": "/ˈpræk.tɪs/",
        "pos": "verb",
        "example": "We practice reading aloud for ten minutes daily."
      }
    ],
    "syncedCaptions": [
      {
        "id": "L8F-JcIcd3U_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"Listen And Practice English Everyday | A1 | My family\" from Parrot English using clear, slow English."
      },
      {
        "id": "L8F-JcIcd3U_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"morning\" and \"garden\" as the story begins."
      },
      {
        "id": "L8F-JcIcd3U_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters friendly ideas and stay practice together."
      },
      {
        "id": "L8F-JcIcd3U_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_parrot_english_3_1",
        "prompt": "Which channel hosts \"Listen And Practice English Everyday | A1 | My family\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Parrot English (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Parrot English (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (Parrot English)."
      },
      {
        "id": "vq_ch_parrot_english_3_2",
        "prompt": "In \"Listen And Practice English Everyday | A1 | My family\", why is paying attention to \"practice\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Repeating a skill calmly so you improve every day\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Repeating a skill calmly so you improve every day\" inside the story scene",
        "hint": "Look at \"practice\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_parrot_english_3_3",
        "prompt": "After watching \"Listen And Practice English Everyday | A1 | My family\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "practice",
        "keywords": [
          "practice",
          "morning",
          "garden",
          "friendly",
          "practice",
          "listen",
          "practice",
          "english",
          "everyday",
          "family"
        ],
        "hint": "Try \"practice\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"morning\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"practice\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "practice",
      "hint": "Repeating a skill calmly so you improve every day. (verb, starts with \"P\")",
      "sentence": "We practice reading aloud for ten minutes daily."
    }
  },
  {
    "id": "vid_ch_parrot_english_TOjGxdlUIbs",
    "title": "English for Beginners | Improve Listening & Reading Comprehension | My school",
    "videoUrl": "https://www.youtube.com/watch?v=TOjGxdlUIbs",
    "posterImage": "https://i.ytimg.com/vi/TOjGxdlUIbs/hqdefault.jpg",
    "durationLabel": "12:28",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "Parrot English",
    "channelId": "ch_parrot_english",
    "channelUrl": "https://www.youtube.com/@parrot.english",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11",
      "11-13"
    ],
    "description": "Short illustrated everyday stories built specifically for A1–A2 listening and reading practice. Episode: \"English for Beginners | Improve Listening & Reading Comprehension | My school\".",
    "keyVocab": [
      {
        "word": "morning",
        "meaning": "The early part of the day after sunrise.",
        "ipaUS": "/ˈmɔːr.nɪŋ/",
        "ipaUK": "/ˈmɔː.nɪŋ/",
        "pos": "noun",
        "example": "Every morning I eat breakfast and pack my bag."
      },
      {
        "word": "garden",
        "meaning": "A bright yard where flowers, trees, or vegetables grow.",
        "ipaUS": "/ˈɡɑːr.dən/",
        "ipaUK": "/ˈɡɑː.dən/",
        "pos": "noun",
        "example": "Colorful flowers bloom behind the house."
      },
      {
        "word": "friendly",
        "meaning": "Kind, welcoming, and easy to talk to.",
        "ipaUS": "/ˈfrend.li/",
        "ipaUK": "/ˈfrend.li/",
        "pos": "adjective",
        "example": "A friendly classmate showed Emily around school."
      },
      {
        "word": "practice",
        "meaning": "Repeating a skill calmly so you improve every day.",
        "ipaUS": "/ˈpræk.tɪs/",
        "ipaUK": "/ˈpræk.tɪs/",
        "pos": "verb",
        "example": "We practice reading aloud for ten minutes daily."
      }
    ],
    "syncedCaptions": [
      {
        "id": "TOjGxdlUIbs_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"English for Beginners | Improve Listening & Reading Comprehension | My school\" from Parrot English using clear, slow English."
      },
      {
        "id": "TOjGxdlUIbs_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"morning\" and \"garden\" as the story begins."
      },
      {
        "id": "TOjGxdlUIbs_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters friendly ideas and stay practice together."
      },
      {
        "id": "TOjGxdlUIbs_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_parrot_english_4_1",
        "prompt": "Which channel hosts \"English for Beginners | Improve Listening & Reading Comprehension | My school\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Parrot English (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Parrot English (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (Parrot English)."
      },
      {
        "id": "vq_ch_parrot_english_4_2",
        "prompt": "In \"English for Beginners | Improve Listening & Reading Comprehension | My school\", why is paying attention to \"morning\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"The early part of the day after sunrise\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"The early part of the day after sunrise\" inside the story scene",
        "hint": "Look at \"morning\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_parrot_english_4_3",
        "prompt": "After watching \"English for Beginners | Improve Listening & Reading Comprehension | My school\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "morning",
        "keywords": [
          "morning",
          "morning",
          "garden",
          "friendly",
          "practice",
          "english",
          "beginners",
          "improve",
          "listening",
          "reading",
          "comprehension",
          "school"
        ],
        "hint": "Try \"morning\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"morning\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"morning\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "morning",
      "hint": "The early part of the day after sunrise. (noun, starts with \"M\")",
      "sentence": "Every morning I eat breakfast and pack my bag."
    }
  },
  {
    "id": "vid_ch_parrot_english_ATsOdjBYusA",
    "title": "English for Beginners | Improve Listening & Reading Comprehension | Funny story happened in my class",
    "videoUrl": "https://www.youtube.com/watch?v=ATsOdjBYusA",
    "posterImage": "https://i.ytimg.com/vi/ATsOdjBYusA/hqdefault.jpg",
    "durationLabel": "15:59",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "Parrot English",
    "channelId": "ch_parrot_english",
    "channelUrl": "https://www.youtube.com/@parrot.english",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11",
      "11-13"
    ],
    "description": "Short illustrated everyday stories built specifically for A1–A2 listening and reading practice. Episode: \"English for Beginners | Improve Listening & Reading Comprehension | Funny story happened in my class\".",
    "keyVocab": [
      {
        "word": "morning",
        "meaning": "The early part of the day after sunrise.",
        "ipaUS": "/ˈmɔːr.nɪŋ/",
        "ipaUK": "/ˈmɔː.nɪŋ/",
        "pos": "noun",
        "example": "Every morning I eat breakfast and pack my bag."
      },
      {
        "word": "garden",
        "meaning": "A bright yard where flowers, trees, or vegetables grow.",
        "ipaUS": "/ˈɡɑːr.dən/",
        "ipaUK": "/ˈɡɑː.dən/",
        "pos": "noun",
        "example": "Colorful flowers bloom behind the house."
      },
      {
        "word": "friendly",
        "meaning": "Kind, welcoming, and easy to talk to.",
        "ipaUS": "/ˈfrend.li/",
        "ipaUK": "/ˈfrend.li/",
        "pos": "adjective",
        "example": "A friendly classmate showed Emily around school."
      },
      {
        "word": "practice",
        "meaning": "Repeating a skill calmly so you improve every day.",
        "ipaUS": "/ˈpræk.tɪs/",
        "ipaUK": "/ˈpræk.tɪs/",
        "pos": "verb",
        "example": "We practice reading aloud for ten minutes daily."
      }
    ],
    "syncedCaptions": [
      {
        "id": "ATsOdjBYusA_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"English for Beginners | Improve Listening & Reading Comprehension | Funny story happened in my class\" from Parrot English using clear, slow English."
      },
      {
        "id": "ATsOdjBYusA_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"morning\" and \"garden\" as the story begins."
      },
      {
        "id": "ATsOdjBYusA_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters friendly ideas and stay practice together."
      },
      {
        "id": "ATsOdjBYusA_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_parrot_english_5_1",
        "prompt": "Which channel hosts \"English for Beginners | Improve Listening & Reading Comprehension | Funny story happened in my class\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Parrot English (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Parrot English (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (Parrot English)."
      },
      {
        "id": "vq_ch_parrot_english_5_2",
        "prompt": "In \"English for Beginners | Improve Listening & Reading Comprehension | Funny story happened in my class\", why is paying attention to \"garden\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A bright yard where flowers, trees, or vegetables grow\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A bright yard where flowers, trees, or vegetables grow\" inside the story scene",
        "hint": "Look at \"garden\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_parrot_english_5_3",
        "prompt": "After watching \"English for Beginners | Improve Listening & Reading Comprehension | Funny story happened in my class\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "garden",
        "keywords": [
          "garden",
          "morning",
          "garden",
          "friendly",
          "practice",
          "english",
          "beginners",
          "improve",
          "listening",
          "reading",
          "comprehension",
          "funny",
          "story",
          "happened",
          "class"
        ],
        "hint": "Try \"garden\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"morning\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"garden\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "garden",
      "hint": "A bright yard where flowers, trees, or vegetables grow. (noun, starts with \"G\")",
      "sentence": "Colorful flowers bloom behind the house."
    }
  },
  {
    "id": "vid_ch_parrot_english_BbsgKXfF1uo",
    "title": "English for Beginners | Improve Listening & Reading Comprehension | My favourite bedtime story",
    "videoUrl": "https://www.youtube.com/watch?v=BbsgKXfF1uo",
    "posterImage": "https://i.ytimg.com/vi/BbsgKXfF1uo/hqdefault.jpg",
    "durationLabel": "16:08",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "Parrot English",
    "channelId": "ch_parrot_english",
    "channelUrl": "https://www.youtube.com/@parrot.english",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11",
      "11-13"
    ],
    "description": "Short illustrated everyday stories built specifically for A1–A2 listening and reading practice. Episode: \"English for Beginners | Improve Listening & Reading Comprehension | My favourite bedtime story\".",
    "keyVocab": [
      {
        "word": "morning",
        "meaning": "The early part of the day after sunrise.",
        "ipaUS": "/ˈmɔːr.nɪŋ/",
        "ipaUK": "/ˈmɔː.nɪŋ/",
        "pos": "noun",
        "example": "Every morning I eat breakfast and pack my bag."
      },
      {
        "word": "garden",
        "meaning": "A bright yard where flowers, trees, or vegetables grow.",
        "ipaUS": "/ˈɡɑːr.dən/",
        "ipaUK": "/ˈɡɑː.dən/",
        "pos": "noun",
        "example": "Colorful flowers bloom behind the house."
      },
      {
        "word": "friendly",
        "meaning": "Kind, welcoming, and easy to talk to.",
        "ipaUS": "/ˈfrend.li/",
        "ipaUK": "/ˈfrend.li/",
        "pos": "adjective",
        "example": "A friendly classmate showed Emily around school."
      },
      {
        "word": "practice",
        "meaning": "Repeating a skill calmly so you improve every day.",
        "ipaUS": "/ˈpræk.tɪs/",
        "ipaUK": "/ˈpræk.tɪs/",
        "pos": "verb",
        "example": "We practice reading aloud for ten minutes daily."
      }
    ],
    "syncedCaptions": [
      {
        "id": "BbsgKXfF1uo_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"English for Beginners | Improve Listening & Reading Comprehension | My favourite bedtime story\" from Parrot English using clear, slow English."
      },
      {
        "id": "BbsgKXfF1uo_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"morning\" and \"garden\" as the story begins."
      },
      {
        "id": "BbsgKXfF1uo_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters friendly ideas and stay practice together."
      },
      {
        "id": "BbsgKXfF1uo_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_parrot_english_6_1",
        "prompt": "Which channel hosts \"English for Beginners | Improve Listening & Reading Comprehension | My favourite bedtime story\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Parrot English (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Parrot English (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (Parrot English)."
      },
      {
        "id": "vq_ch_parrot_english_6_2",
        "prompt": "In \"English for Beginners | Improve Listening & Reading Comprehension | My favourite bedtime story\", why is paying attention to \"friendly\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Kind, welcoming, and easy to talk to\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Kind, welcoming, and easy to talk to\" inside the story scene",
        "hint": "Look at \"friendly\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_parrot_english_6_3",
        "prompt": "After watching \"English for Beginners | Improve Listening & Reading Comprehension | My favourite bedtime story\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "friendly",
        "keywords": [
          "friendly",
          "morning",
          "garden",
          "friendly",
          "practice",
          "english",
          "beginners",
          "improve",
          "listening",
          "reading",
          "comprehension",
          "favourite",
          "bedtime",
          "story"
        ],
        "hint": "Try \"friendly\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"morning\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"friendly\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "friendly",
      "hint": "Kind, welcoming, and easy to talk to. (adjective, starts with \"F\")",
      "sentence": "A friendly classmate showed Emily around school."
    }
  },
  {
    "id": "vid_ch_parrot_english_lvGsGcnV2vQ",
    "title": "The Mystery of the rainforest | Around the World Tales | Listen English via Stories",
    "videoUrl": "https://www.youtube.com/watch?v=lvGsGcnV2vQ",
    "posterImage": "https://i.ytimg.com/vi/lvGsGcnV2vQ/hqdefault.jpg",
    "durationLabel": "12:31",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "Parrot English",
    "channelId": "ch_parrot_english",
    "channelUrl": "https://www.youtube.com/@parrot.english",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11",
      "11-13"
    ],
    "description": "Short illustrated everyday stories built specifically for A1–A2 listening and reading practice. Episode: \"The Mystery of the rainforest | Around the World Tales | Listen English via Stories\".",
    "keyVocab": [
      {
        "word": "morning",
        "meaning": "The early part of the day after sunrise.",
        "ipaUS": "/ˈmɔːr.nɪŋ/",
        "ipaUK": "/ˈmɔː.nɪŋ/",
        "pos": "noun",
        "example": "Every morning I eat breakfast and pack my bag."
      },
      {
        "word": "garden",
        "meaning": "A bright yard where flowers, trees, or vegetables grow.",
        "ipaUS": "/ˈɡɑːr.dən/",
        "ipaUK": "/ˈɡɑː.dən/",
        "pos": "noun",
        "example": "Colorful flowers bloom behind the house."
      },
      {
        "word": "friendly",
        "meaning": "Kind, welcoming, and easy to talk to.",
        "ipaUS": "/ˈfrend.li/",
        "ipaUK": "/ˈfrend.li/",
        "pos": "adjective",
        "example": "A friendly classmate showed Emily around school."
      },
      {
        "word": "practice",
        "meaning": "Repeating a skill calmly so you improve every day.",
        "ipaUS": "/ˈpræk.tɪs/",
        "ipaUK": "/ˈpræk.tɪs/",
        "pos": "verb",
        "example": "We practice reading aloud for ten minutes daily."
      }
    ],
    "syncedCaptions": [
      {
        "id": "lvGsGcnV2vQ_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"The Mystery of the rainforest | Around the World Tales | Listen English via Stories\" from Parrot English using clear, slow English."
      },
      {
        "id": "lvGsGcnV2vQ_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"morning\" and \"garden\" as the story begins."
      },
      {
        "id": "lvGsGcnV2vQ_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters friendly ideas and stay practice together."
      },
      {
        "id": "lvGsGcnV2vQ_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_parrot_english_7_1",
        "prompt": "Which channel hosts \"The Mystery of the rainforest | Around the World Tales | Listen English via Stories\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Parrot English (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Parrot English (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (Parrot English)."
      },
      {
        "id": "vq_ch_parrot_english_7_2",
        "prompt": "In \"The Mystery of the rainforest | Around the World Tales | Listen English via Stories\", why is paying attention to \"practice\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Repeating a skill calmly so you improve every day\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Repeating a skill calmly so you improve every day\" inside the story scene",
        "hint": "Look at \"practice\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_parrot_english_7_3",
        "prompt": "After watching \"The Mystery of the rainforest | Around the World Tales | Listen English via Stories\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "practice",
        "keywords": [
          "practice",
          "morning",
          "garden",
          "friendly",
          "practice",
          "mystery",
          "rainforest",
          "around",
          "world",
          "tales",
          "listen",
          "english",
          "stories"
        ],
        "hint": "Try \"practice\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"morning\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"practice\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "practice",
      "hint": "Repeating a skill calmly so you improve every day. (verb, starts with \"P\")",
      "sentence": "We practice reading aloud for ten minutes daily."
    }
  },
  {
    "id": "vid_ch_parrot_english_Ew7A2YY2egc",
    "title": "English for Beginners | Listening | My aunt's farm",
    "videoUrl": "https://www.youtube.com/watch?v=Ew7A2YY2egc",
    "posterImage": "https://i.ytimg.com/vi/Ew7A2YY2egc/hqdefault.jpg",
    "durationLabel": "10:15",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "Parrot English",
    "channelId": "ch_parrot_english",
    "channelUrl": "https://www.youtube.com/@parrot.english",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11",
      "11-13"
    ],
    "description": "Short illustrated everyday stories built specifically for A1–A2 listening and reading practice. Episode: \"English for Beginners | Listening | My aunt's farm\".",
    "keyVocab": [
      {
        "word": "morning",
        "meaning": "The early part of the day after sunrise.",
        "ipaUS": "/ˈmɔːr.nɪŋ/",
        "ipaUK": "/ˈmɔː.nɪŋ/",
        "pos": "noun",
        "example": "Every morning I eat breakfast and pack my bag."
      },
      {
        "word": "garden",
        "meaning": "A bright yard where flowers, trees, or vegetables grow.",
        "ipaUS": "/ˈɡɑːr.dən/",
        "ipaUK": "/ˈɡɑː.dən/",
        "pos": "noun",
        "example": "Colorful flowers bloom behind the house."
      },
      {
        "word": "friendly",
        "meaning": "Kind, welcoming, and easy to talk to.",
        "ipaUS": "/ˈfrend.li/",
        "ipaUK": "/ˈfrend.li/",
        "pos": "adjective",
        "example": "A friendly classmate showed Emily around school."
      },
      {
        "word": "practice",
        "meaning": "Repeating a skill calmly so you improve every day.",
        "ipaUS": "/ˈpræk.tɪs/",
        "ipaUK": "/ˈpræk.tɪs/",
        "pos": "verb",
        "example": "We practice reading aloud for ten minutes daily."
      }
    ],
    "syncedCaptions": [
      {
        "id": "Ew7A2YY2egc_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"English for Beginners | Listening | My aunt's farm\" from Parrot English using clear, slow English."
      },
      {
        "id": "Ew7A2YY2egc_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"morning\" and \"garden\" as the story begins."
      },
      {
        "id": "Ew7A2YY2egc_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters friendly ideas and stay practice together."
      },
      {
        "id": "Ew7A2YY2egc_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_parrot_english_8_1",
        "prompt": "Which channel hosts \"English for Beginners | Listening | My aunt's farm\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Parrot English (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Parrot English (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (Parrot English)."
      },
      {
        "id": "vq_ch_parrot_english_8_2",
        "prompt": "In \"English for Beginners | Listening | My aunt's farm\", why is paying attention to \"morning\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"The early part of the day after sunrise\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"The early part of the day after sunrise\" inside the story scene",
        "hint": "Look at \"morning\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_parrot_english_8_3",
        "prompt": "After watching \"English for Beginners | Listening | My aunt's farm\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "morning",
        "keywords": [
          "morning",
          "morning",
          "garden",
          "friendly",
          "practice",
          "english",
          "beginners",
          "listening",
          "aunt",
          "farm"
        ],
        "hint": "Try \"morning\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"morning\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"morning\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "morning",
      "hint": "The early part of the day after sunrise. (noun, starts with \"M\")",
      "sentence": "Every morning I eat breakfast and pack my bag."
    }
  },
  {
    "id": "vid_ch_parrot_english_iHTz1b8V3eU",
    "title": "English for Beginners | Listening | The world of wild animals",
    "videoUrl": "https://www.youtube.com/watch?v=iHTz1b8V3eU",
    "posterImage": "https://i.ytimg.com/vi/iHTz1b8V3eU/hqdefault.jpg",
    "durationLabel": "9:40",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "Parrot English",
    "channelId": "ch_parrot_english",
    "channelUrl": "https://www.youtube.com/@parrot.english",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11",
      "11-13"
    ],
    "description": "Short illustrated everyday stories built specifically for A1–A2 listening and reading practice. Episode: \"English for Beginners | Listening | The world of wild animals\".",
    "keyVocab": [
      {
        "word": "morning",
        "meaning": "The early part of the day after sunrise.",
        "ipaUS": "/ˈmɔːr.nɪŋ/",
        "ipaUK": "/ˈmɔː.nɪŋ/",
        "pos": "noun",
        "example": "Every morning I eat breakfast and pack my bag."
      },
      {
        "word": "garden",
        "meaning": "A bright yard where flowers, trees, or vegetables grow.",
        "ipaUS": "/ˈɡɑːr.dən/",
        "ipaUK": "/ˈɡɑː.dən/",
        "pos": "noun",
        "example": "Colorful flowers bloom behind the house."
      },
      {
        "word": "friendly",
        "meaning": "Kind, welcoming, and easy to talk to.",
        "ipaUS": "/ˈfrend.li/",
        "ipaUK": "/ˈfrend.li/",
        "pos": "adjective",
        "example": "A friendly classmate showed Emily around school."
      },
      {
        "word": "practice",
        "meaning": "Repeating a skill calmly so you improve every day.",
        "ipaUS": "/ˈpræk.tɪs/",
        "ipaUK": "/ˈpræk.tɪs/",
        "pos": "verb",
        "example": "We practice reading aloud for ten minutes daily."
      }
    ],
    "syncedCaptions": [
      {
        "id": "iHTz1b8V3eU_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"English for Beginners | Listening | The world of wild animals\" from Parrot English using clear, slow English."
      },
      {
        "id": "iHTz1b8V3eU_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"morning\" and \"garden\" as the story begins."
      },
      {
        "id": "iHTz1b8V3eU_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters friendly ideas and stay practice together."
      },
      {
        "id": "iHTz1b8V3eU_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_parrot_english_9_1",
        "prompt": "Which channel hosts \"English for Beginners | Listening | The world of wild animals\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Parrot English (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Parrot English (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (Parrot English)."
      },
      {
        "id": "vq_ch_parrot_english_9_2",
        "prompt": "In \"English for Beginners | Listening | The world of wild animals\", why is paying attention to \"garden\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A bright yard where flowers, trees, or vegetables grow\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A bright yard where flowers, trees, or vegetables grow\" inside the story scene",
        "hint": "Look at \"garden\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_parrot_english_9_3",
        "prompt": "After watching \"English for Beginners | Listening | The world of wild animals\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "garden",
        "keywords": [
          "garden",
          "morning",
          "garden",
          "friendly",
          "practice",
          "english",
          "beginners",
          "listening",
          "world",
          "wild",
          "animals"
        ],
        "hint": "Try \"garden\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"morning\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"garden\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "garden",
      "hint": "A bright yard where flowers, trees, or vegetables grow. (noun, starts with \"G\")",
      "sentence": "Colorful flowers bloom behind the house."
    }
  },
  {
    "id": "vid_ch_parrot_english_fsX5zwsfuOU",
    "title": "English for Beginners | Listening | Weather",
    "videoUrl": "https://www.youtube.com/watch?v=fsX5zwsfuOU",
    "posterImage": "https://i.ytimg.com/vi/fsX5zwsfuOU/hqdefault.jpg",
    "durationLabel": "8:50",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "Parrot English",
    "channelId": "ch_parrot_english",
    "channelUrl": "https://www.youtube.com/@parrot.english",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11",
      "11-13"
    ],
    "description": "Short illustrated everyday stories built specifically for A1–A2 listening and reading practice. Episode: \"English for Beginners | Listening | Weather\".",
    "keyVocab": [
      {
        "word": "morning",
        "meaning": "The early part of the day after sunrise.",
        "ipaUS": "/ˈmɔːr.nɪŋ/",
        "ipaUK": "/ˈmɔː.nɪŋ/",
        "pos": "noun",
        "example": "Every morning I eat breakfast and pack my bag."
      },
      {
        "word": "garden",
        "meaning": "A bright yard where flowers, trees, or vegetables grow.",
        "ipaUS": "/ˈɡɑːr.dən/",
        "ipaUK": "/ˈɡɑː.dən/",
        "pos": "noun",
        "example": "Colorful flowers bloom behind the house."
      },
      {
        "word": "friendly",
        "meaning": "Kind, welcoming, and easy to talk to.",
        "ipaUS": "/ˈfrend.li/",
        "ipaUK": "/ˈfrend.li/",
        "pos": "adjective",
        "example": "A friendly classmate showed Emily around school."
      },
      {
        "word": "practice",
        "meaning": "Repeating a skill calmly so you improve every day.",
        "ipaUS": "/ˈpræk.tɪs/",
        "ipaUK": "/ˈpræk.tɪs/",
        "pos": "verb",
        "example": "We practice reading aloud for ten minutes daily."
      }
    ],
    "syncedCaptions": [
      {
        "id": "fsX5zwsfuOU_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"English for Beginners | Listening | Weather\" from Parrot English using clear, slow English."
      },
      {
        "id": "fsX5zwsfuOU_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"morning\" and \"garden\" as the story begins."
      },
      {
        "id": "fsX5zwsfuOU_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters friendly ideas and stay practice together."
      },
      {
        "id": "fsX5zwsfuOU_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_parrot_english_10_1",
        "prompt": "Which channel hosts \"English for Beginners | Listening | Weather\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Parrot English (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Parrot English (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (Parrot English)."
      },
      {
        "id": "vq_ch_parrot_english_10_2",
        "prompt": "In \"English for Beginners | Listening | Weather\", why is paying attention to \"friendly\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Kind, welcoming, and easy to talk to\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Kind, welcoming, and easy to talk to\" inside the story scene",
        "hint": "Look at \"friendly\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_parrot_english_10_3",
        "prompt": "After watching \"English for Beginners | Listening | Weather\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "friendly",
        "keywords": [
          "friendly",
          "morning",
          "garden",
          "friendly",
          "practice",
          "english",
          "beginners",
          "listening",
          "weather"
        ],
        "hint": "Try \"friendly\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"morning\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"friendly\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "friendly",
      "hint": "Kind, welcoming, and easy to talk to. (adjective, starts with \"F\")",
      "sentence": "A friendly classmate showed Emily around school."
    }
  },
  {
    "id": "vid_ch_parrot_english_FcKZPny_hSY",
    "title": "English for Beginners | Listening & Reading | One day with my mother",
    "videoUrl": "https://www.youtube.com/watch?v=FcKZPny_hSY",
    "posterImage": "https://i.ytimg.com/vi/FcKZPny_hSY/hqdefault.jpg",
    "durationLabel": "11:20",
    "theme": "Daily Routines",
    "cefrBand": "A1-A2",
    "channelName": "Parrot English",
    "channelId": "ch_parrot_english",
    "channelUrl": "https://www.youtube.com/@parrot.english",
    "targetTrack": "all",
    "ageGroups": [
      "3-7",
      "7-11",
      "11-13"
    ],
    "description": "Short illustrated everyday stories built specifically for A1–A2 listening and reading practice. Episode: \"English for Beginners | Listening & Reading | One day with my mother\".",
    "keyVocab": [
      {
        "word": "morning",
        "meaning": "The early part of the day after sunrise.",
        "ipaUS": "/ˈmɔːr.nɪŋ/",
        "ipaUK": "/ˈmɔː.nɪŋ/",
        "pos": "noun",
        "example": "Every morning I eat breakfast and pack my bag."
      },
      {
        "word": "garden",
        "meaning": "A bright yard where flowers, trees, or vegetables grow.",
        "ipaUS": "/ˈɡɑːr.dən/",
        "ipaUK": "/ˈɡɑː.dən/",
        "pos": "noun",
        "example": "Colorful flowers bloom behind the house."
      },
      {
        "word": "friendly",
        "meaning": "Kind, welcoming, and easy to talk to.",
        "ipaUS": "/ˈfrend.li/",
        "ipaUK": "/ˈfrend.li/",
        "pos": "adjective",
        "example": "A friendly classmate showed Emily around school."
      },
      {
        "word": "practice",
        "meaning": "Repeating a skill calmly so you improve every day.",
        "ipaUS": "/ˈpræk.tɪs/",
        "ipaUK": "/ˈpræk.tɪs/",
        "pos": "verb",
        "example": "We practice reading aloud for ten minutes daily."
      }
    ],
    "syncedCaptions": [
      {
        "id": "FcKZPny_hSY_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"English for Beginners | Listening & Reading | One day with my mother\" from Parrot English using clear, slow English."
      },
      {
        "id": "FcKZPny_hSY_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"morning\" and \"garden\" as the story begins."
      },
      {
        "id": "FcKZPny_hSY_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters friendly ideas and stay practice together."
      },
      {
        "id": "FcKZPny_hSY_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_parrot_english_11_1",
        "prompt": "Which channel hosts \"English for Beginners | Listening & Reading | One day with my mother\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Parrot English (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Parrot English (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (Parrot English)."
      },
      {
        "id": "vq_ch_parrot_english_11_2",
        "prompt": "In \"English for Beginners | Listening & Reading | One day with my mother\", why is paying attention to \"practice\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Repeating a skill calmly so you improve every day\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Repeating a skill calmly so you improve every day\" inside the story scene",
        "hint": "Look at \"practice\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_parrot_english_11_3",
        "prompt": "After watching \"English for Beginners | Listening & Reading | One day with my mother\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "practice",
        "keywords": [
          "practice",
          "morning",
          "garden",
          "friendly",
          "practice",
          "english",
          "beginners",
          "listening",
          "reading",
          "with",
          "mother"
        ],
        "hint": "Try \"practice\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"morning\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"practice\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "practice",
      "hint": "Repeating a skill calmly so you improve every day. (verb, starts with \"P\")",
      "sentence": "We practice reading aloud for ten minutes daily."
    }
  },
  {
    "id": "vid_ch_storybots_KI5Los8JjMI",
    "title": "Learn About Earth! 🌎 Outer Space Songs by the StoryBots | Netflix Jr",
    "videoUrl": "https://www.youtube.com/watch?v=KI5Los8JjMI",
    "posterImage": "https://i.ytimg.com/vi/KI5Los8JjMI/hqdefault.jpg",
    "durationLabel": "3:15",
    "theme": "Weather & Nature",
    "cefrBand": "A1-A2",
    "channelName": "StoryBots (Netflix Jr.)",
    "channelId": "ch_storybots",
    "channelUrl": "https://www.youtube.com/@NetflixJr",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Colorful animated curiosity episodes and songs covering planets, animals, sounds, and parts of speech. Episode: \"Learn About Earth! 🌎 Outer Space Songs by the StoryBots | Netflix Jr\".",
    "keyVocab": [
      {
        "word": "planet",
        "meaning": "A large round world moving in orbit around a star.",
        "ipaUS": "/ˈplæn.ɪt/",
        "ipaUK": "/ˈplæn.ɪt/",
        "pos": "noun",
        "example": "Earth is a bright blue planet in our solar system."
      },
      {
        "word": "animal",
        "meaning": "A living creature such as a lion, bird, frog, or elephant.",
        "ipaUS": "/ˈæn.ɪ.məl/",
        "ipaUK": "/ˈæn.ɪ.məl/",
        "pos": "noun",
        "example": "Every wild animal needs food, water, and shelter."
      },
      {
        "word": "curious",
        "meaning": "Eager to ask questions and learn how things work.",
        "ipaUS": "/ˈkjʊr.i.əs/",
        "ipaUK": "/ˈkjʊə.ri.əs/",
        "pos": "adjective",
        "example": "Curious learners discover new facts every day."
      },
      {
        "word": "sound",
        "meaning": "Something you hear with your ears, like a song or spoken word.",
        "ipaUS": "/saʊnd/",
        "ipaUK": "/saʊnd/",
        "pos": "noun",
        "example": "Each letter makes a clear sound when we read."
      }
    ],
    "syncedCaptions": [
      {
        "id": "KI5Los8JjMI_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"Learn About Earth! 🌎 Outer Space Songs by the StoryBots | Netflix Jr\" from StoryBots (Netflix Jr.) using clear, slow English."
      },
      {
        "id": "KI5Los8JjMI_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"planet\" and \"animal\" as the story begins."
      },
      {
        "id": "KI5Los8JjMI_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters curious ideas and stay sound together."
      },
      {
        "id": "KI5Los8JjMI_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybots_0_1",
        "prompt": "Which channel hosts \"Learn About Earth! 🌎 Outer Space Songs by the StoryBots | Netflix Jr\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (StoryBots (Netflix Jr.))."
      },
      {
        "id": "vq_ch_storybots_0_2",
        "prompt": "In \"Learn About Earth! 🌎 Outer Space Songs by the StoryBots | Netflix Jr\", why is paying attention to \"planet\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A large round world moving in orbit around a star\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A large round world moving in orbit around a star\" inside the story scene",
        "hint": "Look at \"planet\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybots_0_3",
        "prompt": "After watching \"Learn About Earth! 🌎 Outer Space Songs by the StoryBots | Netflix Jr\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "planet",
        "keywords": [
          "planet",
          "planet",
          "animal",
          "curious",
          "sound",
          "learn",
          "about",
          "earth",
          "outer",
          "space",
          "songs",
          "storybots",
          "netflix"
        ],
        "hint": "Try \"planet\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"planet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"planet\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "planet",
      "hint": "A large round world moving in orbit around a star. (noun, starts with \"P\")",
      "sentence": "Earth is a bright blue planet in our solar system."
    }
  },
  {
    "id": "vid_ch_storybots__II6ySgUtWc",
    "title": "Learn About Nouns, Adjectives, & Verbs! 📚 StoryBots: Answer Time | Netflix Jr",
    "videoUrl": "https://www.youtube.com/watch?v=_II6ySgUtWc",
    "posterImage": "https://i.ytimg.com/vi/_II6ySgUtWc/hqdefault.jpg",
    "durationLabel": "7:04",
    "theme": "Weather & Nature",
    "cefrBand": "A1-A2",
    "channelName": "StoryBots (Netflix Jr.)",
    "channelId": "ch_storybots",
    "channelUrl": "https://www.youtube.com/@NetflixJr",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Colorful animated curiosity episodes and songs covering planets, animals, sounds, and parts of speech. Episode: \"Learn About Nouns, Adjectives, & Verbs! 📚 StoryBots: Answer Time | Netflix Jr\".",
    "keyVocab": [
      {
        "word": "planet",
        "meaning": "A large round world moving in orbit around a star.",
        "ipaUS": "/ˈplæn.ɪt/",
        "ipaUK": "/ˈplæn.ɪt/",
        "pos": "noun",
        "example": "Earth is a bright blue planet in our solar system."
      },
      {
        "word": "animal",
        "meaning": "A living creature such as a lion, bird, frog, or elephant.",
        "ipaUS": "/ˈæn.ɪ.məl/",
        "ipaUK": "/ˈæn.ɪ.məl/",
        "pos": "noun",
        "example": "Every wild animal needs food, water, and shelter."
      },
      {
        "word": "curious",
        "meaning": "Eager to ask questions and learn how things work.",
        "ipaUS": "/ˈkjʊr.i.əs/",
        "ipaUK": "/ˈkjʊə.ri.əs/",
        "pos": "adjective",
        "example": "Curious learners discover new facts every day."
      },
      {
        "word": "sound",
        "meaning": "Something you hear with your ears, like a song or spoken word.",
        "ipaUS": "/saʊnd/",
        "ipaUK": "/saʊnd/",
        "pos": "noun",
        "example": "Each letter makes a clear sound when we read."
      }
    ],
    "syncedCaptions": [
      {
        "id": "_II6ySgUtWc_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"Learn About Nouns, Adjectives, & Verbs! 📚 StoryBots: Answer Time | Netflix Jr\" from StoryBots (Netflix Jr.) using clear, slow English."
      },
      {
        "id": "_II6ySgUtWc_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"planet\" and \"animal\" as the story begins."
      },
      {
        "id": "_II6ySgUtWc_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters curious ideas and stay sound together."
      },
      {
        "id": "_II6ySgUtWc_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybots_1_1",
        "prompt": "Which channel hosts \"Learn About Nouns, Adjectives, & Verbs! 📚 StoryBots: Answer Time | Netflix Jr\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (StoryBots (Netflix Jr.))."
      },
      {
        "id": "vq_ch_storybots_1_2",
        "prompt": "In \"Learn About Nouns, Adjectives, & Verbs! 📚 StoryBots: Answer Time | Netflix Jr\", why is paying attention to \"animal\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A living creature such as a lion, bird, frog, or elephant\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A living creature such as a lion, bird, frog, or elephant\" inside the story scene",
        "hint": "Look at \"animal\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybots_1_3",
        "prompt": "After watching \"Learn About Nouns, Adjectives, & Verbs! 📚 StoryBots: Answer Time | Netflix Jr\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "animal",
        "keywords": [
          "animal",
          "planet",
          "animal",
          "curious",
          "sound",
          "learn",
          "about",
          "nouns",
          "adjectives",
          "verbs",
          "storybots",
          "answer",
          "time",
          "netflix"
        ],
        "hint": "Try \"animal\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"planet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"animal\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "animal",
      "hint": "A living creature such as a lion, bird, frog, or elephant. (noun, starts with \"A\")",
      "sentence": "Every wild animal needs food, water, and shelter."
    }
  },
  {
    "id": "vid_ch_storybots_ZHAqT4hXnMw",
    "title": "Outer Space: \"We are the Planets,\" The Solar System Song by StoryBots | Netflix Jr",
    "videoUrl": "https://www.youtube.com/watch?v=ZHAqT4hXnMw",
    "posterImage": "https://i.ytimg.com/vi/ZHAqT4hXnMw/hqdefault.jpg",
    "durationLabel": "1:59",
    "theme": "Weather & Nature",
    "cefrBand": "A1-A2",
    "channelName": "StoryBots (Netflix Jr.)",
    "channelId": "ch_storybots",
    "channelUrl": "https://www.youtube.com/@NetflixJr",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Colorful animated curiosity episodes and songs covering planets, animals, sounds, and parts of speech. Episode: \"Outer Space: \"We are the Planets,\" The Solar System Song by StoryBots | Netflix Jr\".",
    "keyVocab": [
      {
        "word": "planet",
        "meaning": "A large round world moving in orbit around a star.",
        "ipaUS": "/ˈplæn.ɪt/",
        "ipaUK": "/ˈplæn.ɪt/",
        "pos": "noun",
        "example": "Earth is a bright blue planet in our solar system."
      },
      {
        "word": "animal",
        "meaning": "A living creature such as a lion, bird, frog, or elephant.",
        "ipaUS": "/ˈæn.ɪ.məl/",
        "ipaUK": "/ˈæn.ɪ.məl/",
        "pos": "noun",
        "example": "Every wild animal needs food, water, and shelter."
      },
      {
        "word": "curious",
        "meaning": "Eager to ask questions and learn how things work.",
        "ipaUS": "/ˈkjʊr.i.əs/",
        "ipaUK": "/ˈkjʊə.ri.əs/",
        "pos": "adjective",
        "example": "Curious learners discover new facts every day."
      },
      {
        "word": "sound",
        "meaning": "Something you hear with your ears, like a song or spoken word.",
        "ipaUS": "/saʊnd/",
        "ipaUK": "/saʊnd/",
        "pos": "noun",
        "example": "Each letter makes a clear sound when we read."
      }
    ],
    "syncedCaptions": [
      {
        "id": "ZHAqT4hXnMw_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"Outer Space: \"We are the Planets,\" The Solar System Song by StoryBots | Netflix Jr\" from StoryBots (Netflix Jr.) using clear, slow English."
      },
      {
        "id": "ZHAqT4hXnMw_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"planet\" and \"animal\" as the story begins."
      },
      {
        "id": "ZHAqT4hXnMw_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters curious ideas and stay sound together."
      },
      {
        "id": "ZHAqT4hXnMw_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybots_2_1",
        "prompt": "Which channel hosts \"Outer Space: \"We are the Planets,\" The Solar System Song by StoryBots | Netflix Jr\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (StoryBots (Netflix Jr.))."
      },
      {
        "id": "vq_ch_storybots_2_2",
        "prompt": "In \"Outer Space: \"We are the Planets,\" The Solar System Song by StoryBots | Netflix Jr\", why is paying attention to \"curious\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Eager to ask questions and learn how things work\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Eager to ask questions and learn how things work\" inside the story scene",
        "hint": "Look at \"curious\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybots_2_3",
        "prompt": "After watching \"Outer Space: \"We are the Planets,\" The Solar System Song by StoryBots | Netflix Jr\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "curious",
        "keywords": [
          "curious",
          "planet",
          "animal",
          "curious",
          "sound",
          "outer",
          "space",
          "planets",
          "solar",
          "system",
          "song",
          "storybots",
          "netflix"
        ],
        "hint": "Try \"curious\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"planet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"curious\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "curious",
      "hint": "Eager to ask questions and learn how things work. (adjective, starts with \"C\")",
      "sentence": "Curious learners discover new facts every day."
    }
  },
  {
    "id": "vid_ch_storybots_DLOw2z_lOOs",
    "title": "All About Animals! 🐘 StoryBots | Netflix Jr",
    "videoUrl": "https://www.youtube.com/watch?v=DLOw2z_lOOs",
    "posterImage": "https://i.ytimg.com/vi/DLOw2z_lOOs/hqdefault.jpg",
    "durationLabel": "6:15",
    "theme": "Weather & Nature",
    "cefrBand": "A1-A2",
    "channelName": "StoryBots (Netflix Jr.)",
    "channelId": "ch_storybots",
    "channelUrl": "https://www.youtube.com/@NetflixJr",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Colorful animated curiosity episodes and songs covering planets, animals, sounds, and parts of speech. Episode: \"All About Animals! 🐘 StoryBots | Netflix Jr\".",
    "keyVocab": [
      {
        "word": "planet",
        "meaning": "A large round world moving in orbit around a star.",
        "ipaUS": "/ˈplæn.ɪt/",
        "ipaUK": "/ˈplæn.ɪt/",
        "pos": "noun",
        "example": "Earth is a bright blue planet in our solar system."
      },
      {
        "word": "animal",
        "meaning": "A living creature such as a lion, bird, frog, or elephant.",
        "ipaUS": "/ˈæn.ɪ.məl/",
        "ipaUK": "/ˈæn.ɪ.məl/",
        "pos": "noun",
        "example": "Every wild animal needs food, water, and shelter."
      },
      {
        "word": "curious",
        "meaning": "Eager to ask questions and learn how things work.",
        "ipaUS": "/ˈkjʊr.i.əs/",
        "ipaUK": "/ˈkjʊə.ri.əs/",
        "pos": "adjective",
        "example": "Curious learners discover new facts every day."
      },
      {
        "word": "sound",
        "meaning": "Something you hear with your ears, like a song or spoken word.",
        "ipaUS": "/saʊnd/",
        "ipaUK": "/saʊnd/",
        "pos": "noun",
        "example": "Each letter makes a clear sound when we read."
      }
    ],
    "syncedCaptions": [
      {
        "id": "DLOw2z_lOOs_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"All About Animals! 🐘 StoryBots | Netflix Jr\" from StoryBots (Netflix Jr.) using clear, slow English."
      },
      {
        "id": "DLOw2z_lOOs_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"planet\" and \"animal\" as the story begins."
      },
      {
        "id": "DLOw2z_lOOs_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters curious ideas and stay sound together."
      },
      {
        "id": "DLOw2z_lOOs_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybots_3_1",
        "prompt": "Which channel hosts \"All About Animals! 🐘 StoryBots | Netflix Jr\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (StoryBots (Netflix Jr.))."
      },
      {
        "id": "vq_ch_storybots_3_2",
        "prompt": "In \"All About Animals! 🐘 StoryBots | Netflix Jr\", why is paying attention to \"sound\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Something you hear with your ears, like a song or spoken word\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Something you hear with your ears, like a song or spoken word\" inside the story scene",
        "hint": "Look at \"sound\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybots_3_3",
        "prompt": "After watching \"All About Animals! 🐘 StoryBots | Netflix Jr\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "sound",
        "keywords": [
          "sound",
          "planet",
          "animal",
          "curious",
          "sound",
          "about",
          "animals",
          "storybots",
          "netflix"
        ],
        "hint": "Try \"sound\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"planet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"sound\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "sound",
      "hint": "Something you hear with your ears, like a song or spoken word. (noun, starts with \"S\")",
      "sentence": "Each letter makes a clear sound when we read."
    }
  },
  {
    "id": "vid_ch_storybots_MxrrmNet42s",
    "title": "Professions & Farm Animals | Storybots Super Songs | Netflix Jr",
    "videoUrl": "https://www.youtube.com/watch?v=MxrrmNet42s",
    "posterImage": "https://i.ytimg.com/vi/MxrrmNet42s/hqdefault.jpg",
    "durationLabel": "1:37",
    "theme": "Weather & Nature",
    "cefrBand": "A1-A2",
    "channelName": "StoryBots (Netflix Jr.)",
    "channelId": "ch_storybots",
    "channelUrl": "https://www.youtube.com/@NetflixJr",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Colorful animated curiosity episodes and songs covering planets, animals, sounds, and parts of speech. Episode: \"Professions & Farm Animals | Storybots Super Songs | Netflix Jr\".",
    "keyVocab": [
      {
        "word": "planet",
        "meaning": "A large round world moving in orbit around a star.",
        "ipaUS": "/ˈplæn.ɪt/",
        "ipaUK": "/ˈplæn.ɪt/",
        "pos": "noun",
        "example": "Earth is a bright blue planet in our solar system."
      },
      {
        "word": "animal",
        "meaning": "A living creature such as a lion, bird, frog, or elephant.",
        "ipaUS": "/ˈæn.ɪ.məl/",
        "ipaUK": "/ˈæn.ɪ.məl/",
        "pos": "noun",
        "example": "Every wild animal needs food, water, and shelter."
      },
      {
        "word": "curious",
        "meaning": "Eager to ask questions and learn how things work.",
        "ipaUS": "/ˈkjʊr.i.əs/",
        "ipaUK": "/ˈkjʊə.ri.əs/",
        "pos": "adjective",
        "example": "Curious learners discover new facts every day."
      },
      {
        "word": "sound",
        "meaning": "Something you hear with your ears, like a song or spoken word.",
        "ipaUS": "/saʊnd/",
        "ipaUK": "/saʊnd/",
        "pos": "noun",
        "example": "Each letter makes a clear sound when we read."
      }
    ],
    "syncedCaptions": [
      {
        "id": "MxrrmNet42s_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"Professions & Farm Animals | Storybots Super Songs | Netflix Jr\" from StoryBots (Netflix Jr.) using clear, slow English."
      },
      {
        "id": "MxrrmNet42s_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"planet\" and \"animal\" as the story begins."
      },
      {
        "id": "MxrrmNet42s_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters curious ideas and stay sound together."
      },
      {
        "id": "MxrrmNet42s_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybots_4_1",
        "prompt": "Which channel hosts \"Professions & Farm Animals | Storybots Super Songs | Netflix Jr\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (StoryBots (Netflix Jr.))."
      },
      {
        "id": "vq_ch_storybots_4_2",
        "prompt": "In \"Professions & Farm Animals | Storybots Super Songs | Netflix Jr\", why is paying attention to \"planet\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A large round world moving in orbit around a star\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A large round world moving in orbit around a star\" inside the story scene",
        "hint": "Look at \"planet\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybots_4_3",
        "prompt": "After watching \"Professions & Farm Animals | Storybots Super Songs | Netflix Jr\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "planet",
        "keywords": [
          "planet",
          "planet",
          "animal",
          "curious",
          "sound",
          "professions",
          "farm",
          "animals",
          "storybots",
          "super",
          "songs",
          "netflix"
        ],
        "hint": "Try \"planet\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"planet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"planet\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "planet",
      "hint": "A large round world moving in orbit around a star. (noun, starts with \"P\")",
      "sentence": "Earth is a bright blue planet in our solar system."
    }
  },
  {
    "id": "vid_ch_storybots_Vb2ZXRh74WU",
    "title": "StoryBots Outer Space | Planets, Sun, Moon, Earth and Stars | Solar System Super Song | Fun Learning",
    "videoUrl": "https://www.youtube.com/watch?v=Vb2ZXRh74WU",
    "posterImage": "https://i.ytimg.com/vi/Vb2ZXRh74WU/hqdefault.jpg",
    "durationLabel": "15:12",
    "theme": "Weather & Nature",
    "cefrBand": "A1-A2",
    "channelName": "StoryBots (Netflix Jr.)",
    "channelId": "ch_storybots",
    "channelUrl": "https://www.youtube.com/@NetflixJr",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Colorful animated curiosity episodes and songs covering planets, animals, sounds, and parts of speech. Episode: \"StoryBots Outer Space | Planets, Sun, Moon, Earth and Stars | Solar System Super Song | Fun Learning\".",
    "keyVocab": [
      {
        "word": "planet",
        "meaning": "A large round world moving in orbit around a star.",
        "ipaUS": "/ˈplæn.ɪt/",
        "ipaUK": "/ˈplæn.ɪt/",
        "pos": "noun",
        "example": "Earth is a bright blue planet in our solar system."
      },
      {
        "word": "animal",
        "meaning": "A living creature such as a lion, bird, frog, or elephant.",
        "ipaUS": "/ˈæn.ɪ.məl/",
        "ipaUK": "/ˈæn.ɪ.məl/",
        "pos": "noun",
        "example": "Every wild animal needs food, water, and shelter."
      },
      {
        "word": "curious",
        "meaning": "Eager to ask questions and learn how things work.",
        "ipaUS": "/ˈkjʊr.i.əs/",
        "ipaUK": "/ˈkjʊə.ri.əs/",
        "pos": "adjective",
        "example": "Curious learners discover new facts every day."
      },
      {
        "word": "sound",
        "meaning": "Something you hear with your ears, like a song or spoken word.",
        "ipaUS": "/saʊnd/",
        "ipaUK": "/saʊnd/",
        "pos": "noun",
        "example": "Each letter makes a clear sound when we read."
      }
    ],
    "syncedCaptions": [
      {
        "id": "Vb2ZXRh74WU_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"StoryBots Outer Space | Planets, Sun, Moon, Earth and Stars | Solar System Super Song | Fun Learning\" from StoryBots (Netflix Jr.) using clear, slow English."
      },
      {
        "id": "Vb2ZXRh74WU_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"planet\" and \"animal\" as the story begins."
      },
      {
        "id": "Vb2ZXRh74WU_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters curious ideas and stay sound together."
      },
      {
        "id": "Vb2ZXRh74WU_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybots_5_1",
        "prompt": "Which channel hosts \"StoryBots Outer Space | Planets, Sun, Moon, Earth and Stars | Solar System Super Song | Fun Learning\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (StoryBots (Netflix Jr.))."
      },
      {
        "id": "vq_ch_storybots_5_2",
        "prompt": "In \"StoryBots Outer Space | Planets, Sun, Moon, Earth and Stars | Solar System Super Song | Fun Learning\", why is paying attention to \"animal\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A living creature such as a lion, bird, frog, or elephant\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A living creature such as a lion, bird, frog, or elephant\" inside the story scene",
        "hint": "Look at \"animal\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybots_5_3",
        "prompt": "After watching \"StoryBots Outer Space | Planets, Sun, Moon, Earth and Stars | Solar System Super Song | Fun Learning\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "animal",
        "keywords": [
          "animal",
          "planet",
          "animal",
          "curious",
          "sound",
          "storybots",
          "outer",
          "space",
          "planets",
          "moon",
          "earth",
          "stars",
          "solar",
          "system",
          "super",
          "song",
          "learning"
        ],
        "hint": "Try \"animal\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"planet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"animal\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "animal",
      "hint": "A living creature such as a lion, bird, frog, or elephant. (noun, starts with \"A\")",
      "sentence": "Every wild animal needs food, water, and shelter."
    }
  },
  {
    "id": "vid_ch_storybots_xIm7driNcUI",
    "title": "StoryBots: Learn How to Read & Sound Out Words Compilation 🔤 Netflix Jr",
    "videoUrl": "https://www.youtube.com/watch?v=xIm7driNcUI",
    "posterImage": "https://i.ytimg.com/vi/xIm7driNcUI/hqdefault.jpg",
    "durationLabel": "31:17",
    "theme": "Weather & Nature",
    "cefrBand": "A1-A2",
    "channelName": "StoryBots (Netflix Jr.)",
    "channelId": "ch_storybots",
    "channelUrl": "https://www.youtube.com/@NetflixJr",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Colorful animated curiosity episodes and songs covering planets, animals, sounds, and parts of speech. Episode: \"StoryBots: Learn How to Read & Sound Out Words Compilation 🔤 Netflix Jr\".",
    "keyVocab": [
      {
        "word": "planet",
        "meaning": "A large round world moving in orbit around a star.",
        "ipaUS": "/ˈplæn.ɪt/",
        "ipaUK": "/ˈplæn.ɪt/",
        "pos": "noun",
        "example": "Earth is a bright blue planet in our solar system."
      },
      {
        "word": "animal",
        "meaning": "A living creature such as a lion, bird, frog, or elephant.",
        "ipaUS": "/ˈæn.ɪ.məl/",
        "ipaUK": "/ˈæn.ɪ.məl/",
        "pos": "noun",
        "example": "Every wild animal needs food, water, and shelter."
      },
      {
        "word": "curious",
        "meaning": "Eager to ask questions and learn how things work.",
        "ipaUS": "/ˈkjʊr.i.əs/",
        "ipaUK": "/ˈkjʊə.ri.əs/",
        "pos": "adjective",
        "example": "Curious learners discover new facts every day."
      },
      {
        "word": "sound",
        "meaning": "Something you hear with your ears, like a song or spoken word.",
        "ipaUS": "/saʊnd/",
        "ipaUK": "/saʊnd/",
        "pos": "noun",
        "example": "Each letter makes a clear sound when we read."
      }
    ],
    "syncedCaptions": [
      {
        "id": "xIm7driNcUI_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"StoryBots: Learn How to Read & Sound Out Words Compilation 🔤 Netflix Jr\" from StoryBots (Netflix Jr.) using clear, slow English."
      },
      {
        "id": "xIm7driNcUI_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"planet\" and \"animal\" as the story begins."
      },
      {
        "id": "xIm7driNcUI_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters curious ideas and stay sound together."
      },
      {
        "id": "xIm7driNcUI_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybots_6_1",
        "prompt": "Which channel hosts \"StoryBots: Learn How to Read & Sound Out Words Compilation 🔤 Netflix Jr\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (StoryBots (Netflix Jr.))."
      },
      {
        "id": "vq_ch_storybots_6_2",
        "prompt": "In \"StoryBots: Learn How to Read & Sound Out Words Compilation 🔤 Netflix Jr\", why is paying attention to \"curious\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Eager to ask questions and learn how things work\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Eager to ask questions and learn how things work\" inside the story scene",
        "hint": "Look at \"curious\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybots_6_3",
        "prompt": "After watching \"StoryBots: Learn How to Read & Sound Out Words Compilation 🔤 Netflix Jr\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "curious",
        "keywords": [
          "curious",
          "planet",
          "animal",
          "curious",
          "sound",
          "storybots",
          "learn",
          "read",
          "sound",
          "words",
          "compilation",
          "netflix"
        ],
        "hint": "Try \"curious\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"planet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"curious\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "curious",
      "hint": "Eager to ask questions and learn how things work. (adjective, starts with \"C\")",
      "sentence": "Curious learners discover new facts every day."
    }
  },
  {
    "id": "vid_ch_storybots_vNUaSDbRaJg",
    "title": "StoryBots | Learn Colors With StoryBots Songs | Cartoons for Children | Fun Learning with Music",
    "videoUrl": "https://www.youtube.com/watch?v=vNUaSDbRaJg",
    "posterImage": "https://i.ytimg.com/vi/vNUaSDbRaJg/hqdefault.jpg",
    "durationLabel": "14:45",
    "theme": "Weather & Nature",
    "cefrBand": "A1-A2",
    "channelName": "StoryBots (Netflix Jr.)",
    "channelId": "ch_storybots",
    "channelUrl": "https://www.youtube.com/@NetflixJr",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Colorful animated curiosity episodes and songs covering planets, animals, sounds, and parts of speech. Episode: \"StoryBots | Learn Colors With StoryBots Songs | Cartoons for Children | Fun Learning with Music\".",
    "keyVocab": [
      {
        "word": "planet",
        "meaning": "A large round world moving in orbit around a star.",
        "ipaUS": "/ˈplæn.ɪt/",
        "ipaUK": "/ˈplæn.ɪt/",
        "pos": "noun",
        "example": "Earth is a bright blue planet in our solar system."
      },
      {
        "word": "animal",
        "meaning": "A living creature such as a lion, bird, frog, or elephant.",
        "ipaUS": "/ˈæn.ɪ.məl/",
        "ipaUK": "/ˈæn.ɪ.məl/",
        "pos": "noun",
        "example": "Every wild animal needs food, water, and shelter."
      },
      {
        "word": "curious",
        "meaning": "Eager to ask questions and learn how things work.",
        "ipaUS": "/ˈkjʊr.i.əs/",
        "ipaUK": "/ˈkjʊə.ri.əs/",
        "pos": "adjective",
        "example": "Curious learners discover new facts every day."
      },
      {
        "word": "sound",
        "meaning": "Something you hear with your ears, like a song or spoken word.",
        "ipaUS": "/saʊnd/",
        "ipaUK": "/saʊnd/",
        "pos": "noun",
        "example": "Each letter makes a clear sound when we read."
      }
    ],
    "syncedCaptions": [
      {
        "id": "vNUaSDbRaJg_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"StoryBots | Learn Colors With StoryBots Songs | Cartoons for Children | Fun Learning with Music\" from StoryBots (Netflix Jr.) using clear, slow English."
      },
      {
        "id": "vNUaSDbRaJg_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"planet\" and \"animal\" as the story begins."
      },
      {
        "id": "vNUaSDbRaJg_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters curious ideas and stay sound together."
      },
      {
        "id": "vNUaSDbRaJg_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybots_7_1",
        "prompt": "Which channel hosts \"StoryBots | Learn Colors With StoryBots Songs | Cartoons for Children | Fun Learning with Music\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (StoryBots (Netflix Jr.))."
      },
      {
        "id": "vq_ch_storybots_7_2",
        "prompt": "In \"StoryBots | Learn Colors With StoryBots Songs | Cartoons for Children | Fun Learning with Music\", why is paying attention to \"sound\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Something you hear with your ears, like a song or spoken word\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Something you hear with your ears, like a song or spoken word\" inside the story scene",
        "hint": "Look at \"sound\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybots_7_3",
        "prompt": "After watching \"StoryBots | Learn Colors With StoryBots Songs | Cartoons for Children | Fun Learning with Music\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "sound",
        "keywords": [
          "sound",
          "planet",
          "animal",
          "curious",
          "sound",
          "storybots",
          "learn",
          "colors",
          "with",
          "storybots",
          "songs",
          "cartoons",
          "children",
          "learning",
          "with",
          "music"
        ],
        "hint": "Try \"sound\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"planet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"sound\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "sound",
      "hint": "Something you hear with your ears, like a song or spoken word. (noun, starts with \"S\")",
      "sentence": "Each letter makes a clear sound when we read."
    }
  },
  {
    "id": "vid_ch_storybots_5Lq_FMo7ud8",
    "title": "StoryBots | Top Storybots Songs | Planets, Dinosaurs & Animals | Favorite Songs For Children",
    "videoUrl": "https://www.youtube.com/watch?v=5Lq_FMo7ud8",
    "posterImage": "https://i.ytimg.com/vi/5Lq_FMo7ud8/hqdefault.jpg",
    "durationLabel": "21:23",
    "theme": "Weather & Nature",
    "cefrBand": "A1-A2",
    "channelName": "StoryBots (Netflix Jr.)",
    "channelId": "ch_storybots",
    "channelUrl": "https://www.youtube.com/@NetflixJr",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Colorful animated curiosity episodes and songs covering planets, animals, sounds, and parts of speech. Episode: \"StoryBots | Top Storybots Songs | Planets, Dinosaurs & Animals | Favorite Songs For Children\".",
    "keyVocab": [
      {
        "word": "planet",
        "meaning": "A large round world moving in orbit around a star.",
        "ipaUS": "/ˈplæn.ɪt/",
        "ipaUK": "/ˈplæn.ɪt/",
        "pos": "noun",
        "example": "Earth is a bright blue planet in our solar system."
      },
      {
        "word": "animal",
        "meaning": "A living creature such as a lion, bird, frog, or elephant.",
        "ipaUS": "/ˈæn.ɪ.məl/",
        "ipaUK": "/ˈæn.ɪ.məl/",
        "pos": "noun",
        "example": "Every wild animal needs food, water, and shelter."
      },
      {
        "word": "curious",
        "meaning": "Eager to ask questions and learn how things work.",
        "ipaUS": "/ˈkjʊr.i.əs/",
        "ipaUK": "/ˈkjʊə.ri.əs/",
        "pos": "adjective",
        "example": "Curious learners discover new facts every day."
      },
      {
        "word": "sound",
        "meaning": "Something you hear with your ears, like a song or spoken word.",
        "ipaUS": "/saʊnd/",
        "ipaUK": "/saʊnd/",
        "pos": "noun",
        "example": "Each letter makes a clear sound when we read."
      }
    ],
    "syncedCaptions": [
      {
        "id": "5Lq_FMo7ud8_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"StoryBots | Top Storybots Songs | Planets, Dinosaurs & Animals | Favorite Songs For Children\" from StoryBots (Netflix Jr.) using clear, slow English."
      },
      {
        "id": "5Lq_FMo7ud8_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"planet\" and \"animal\" as the story begins."
      },
      {
        "id": "5Lq_FMo7ud8_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters curious ideas and stay sound together."
      },
      {
        "id": "5Lq_FMo7ud8_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybots_8_1",
        "prompt": "Which channel hosts \"StoryBots | Top Storybots Songs | Planets, Dinosaurs & Animals | Favorite Songs For Children\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (StoryBots (Netflix Jr.))."
      },
      {
        "id": "vq_ch_storybots_8_2",
        "prompt": "In \"StoryBots | Top Storybots Songs | Planets, Dinosaurs & Animals | Favorite Songs For Children\", why is paying attention to \"planet\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A large round world moving in orbit around a star\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A large round world moving in orbit around a star\" inside the story scene",
        "hint": "Look at \"planet\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybots_8_3",
        "prompt": "After watching \"StoryBots | Top Storybots Songs | Planets, Dinosaurs & Animals | Favorite Songs For Children\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "planet",
        "keywords": [
          "planet",
          "planet",
          "animal",
          "curious",
          "sound",
          "storybots",
          "storybots",
          "songs",
          "planets",
          "dinosaurs",
          "animals",
          "favorite",
          "songs",
          "children"
        ],
        "hint": "Try \"planet\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"planet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"planet\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "planet",
      "hint": "A large round world moving in orbit around a star. (noun, starts with \"P\")",
      "sentence": "Earth is a bright blue planet in our solar system."
    }
  },
  {
    "id": "vid_ch_storybots_5VOLcmeie4M",
    "title": "StoryBots | Learn The Shapes and Colors with Fun Songs For Toddlers and Kids | Netflix Jr",
    "videoUrl": "https://www.youtube.com/watch?v=5VOLcmeie4M",
    "posterImage": "https://i.ytimg.com/vi/5VOLcmeie4M/hqdefault.jpg",
    "durationLabel": "14:45",
    "theme": "Weather & Nature",
    "cefrBand": "A1-A2",
    "channelName": "StoryBots (Netflix Jr.)",
    "channelId": "ch_storybots",
    "channelUrl": "https://www.youtube.com/@NetflixJr",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Colorful animated curiosity episodes and songs covering planets, animals, sounds, and parts of speech. Episode: \"StoryBots | Learn The Shapes and Colors with Fun Songs For Toddlers and Kids | Netflix Jr\".",
    "keyVocab": [
      {
        "word": "planet",
        "meaning": "A large round world moving in orbit around a star.",
        "ipaUS": "/ˈplæn.ɪt/",
        "ipaUK": "/ˈplæn.ɪt/",
        "pos": "noun",
        "example": "Earth is a bright blue planet in our solar system."
      },
      {
        "word": "animal",
        "meaning": "A living creature such as a lion, bird, frog, or elephant.",
        "ipaUS": "/ˈæn.ɪ.məl/",
        "ipaUK": "/ˈæn.ɪ.məl/",
        "pos": "noun",
        "example": "Every wild animal needs food, water, and shelter."
      },
      {
        "word": "curious",
        "meaning": "Eager to ask questions and learn how things work.",
        "ipaUS": "/ˈkjʊr.i.əs/",
        "ipaUK": "/ˈkjʊə.ri.əs/",
        "pos": "adjective",
        "example": "Curious learners discover new facts every day."
      },
      {
        "word": "sound",
        "meaning": "Something you hear with your ears, like a song or spoken word.",
        "ipaUS": "/saʊnd/",
        "ipaUK": "/saʊnd/",
        "pos": "noun",
        "example": "Each letter makes a clear sound when we read."
      }
    ],
    "syncedCaptions": [
      {
        "id": "5VOLcmeie4M_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"StoryBots | Learn The Shapes and Colors with Fun Songs For Toddlers and Kids | Netflix Jr\" from StoryBots (Netflix Jr.) using clear, slow English."
      },
      {
        "id": "5VOLcmeie4M_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"planet\" and \"animal\" as the story begins."
      },
      {
        "id": "5VOLcmeie4M_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters curious ideas and stay sound together."
      },
      {
        "id": "5VOLcmeie4M_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybots_9_1",
        "prompt": "Which channel hosts \"StoryBots | Learn The Shapes and Colors with Fun Songs For Toddlers and Kids | Netflix Jr\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (StoryBots (Netflix Jr.))."
      },
      {
        "id": "vq_ch_storybots_9_2",
        "prompt": "In \"StoryBots | Learn The Shapes and Colors with Fun Songs For Toddlers and Kids | Netflix Jr\", why is paying attention to \"animal\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A living creature such as a lion, bird, frog, or elephant\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A living creature such as a lion, bird, frog, or elephant\" inside the story scene",
        "hint": "Look at \"animal\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybots_9_3",
        "prompt": "After watching \"StoryBots | Learn The Shapes and Colors with Fun Songs For Toddlers and Kids | Netflix Jr\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "animal",
        "keywords": [
          "animal",
          "planet",
          "animal",
          "curious",
          "sound",
          "storybots",
          "learn",
          "shapes",
          "colors",
          "with",
          "songs",
          "toddlers",
          "kids",
          "netflix"
        ],
        "hint": "Try \"animal\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"planet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"animal\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "animal",
      "hint": "A living creature such as a lion, bird, frog, or elephant. (noun, starts with \"A\")",
      "sentence": "Every wild animal needs food, water, and shelter."
    }
  },
  {
    "id": "vid_ch_storybots_4KKEkVrvYVY",
    "title": "StoryBots | Learn The Alphabet from A to Z With Music | Learning Songs for Children | Netflix Jr",
    "videoUrl": "https://www.youtube.com/watch?v=4KKEkVrvYVY",
    "posterImage": "https://i.ytimg.com/vi/4KKEkVrvYVY/hqdefault.jpg",
    "durationLabel": "28:35",
    "theme": "Weather & Nature",
    "cefrBand": "A1-A2",
    "channelName": "StoryBots (Netflix Jr.)",
    "channelId": "ch_storybots",
    "channelUrl": "https://www.youtube.com/@NetflixJr",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Colorful animated curiosity episodes and songs covering planets, animals, sounds, and parts of speech. Episode: \"StoryBots | Learn The Alphabet from A to Z With Music | Learning Songs for Children | Netflix Jr\".",
    "keyVocab": [
      {
        "word": "planet",
        "meaning": "A large round world moving in orbit around a star.",
        "ipaUS": "/ˈplæn.ɪt/",
        "ipaUK": "/ˈplæn.ɪt/",
        "pos": "noun",
        "example": "Earth is a bright blue planet in our solar system."
      },
      {
        "word": "animal",
        "meaning": "A living creature such as a lion, bird, frog, or elephant.",
        "ipaUS": "/ˈæn.ɪ.məl/",
        "ipaUK": "/ˈæn.ɪ.məl/",
        "pos": "noun",
        "example": "Every wild animal needs food, water, and shelter."
      },
      {
        "word": "curious",
        "meaning": "Eager to ask questions and learn how things work.",
        "ipaUS": "/ˈkjʊr.i.əs/",
        "ipaUK": "/ˈkjʊə.ri.əs/",
        "pos": "adjective",
        "example": "Curious learners discover new facts every day."
      },
      {
        "word": "sound",
        "meaning": "Something you hear with your ears, like a song or spoken word.",
        "ipaUS": "/saʊnd/",
        "ipaUK": "/saʊnd/",
        "pos": "noun",
        "example": "Each letter makes a clear sound when we read."
      }
    ],
    "syncedCaptions": [
      {
        "id": "4KKEkVrvYVY_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"StoryBots | Learn The Alphabet from A to Z With Music | Learning Songs for Children | Netflix Jr\" from StoryBots (Netflix Jr.) using clear, slow English."
      },
      {
        "id": "4KKEkVrvYVY_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"planet\" and \"animal\" as the story begins."
      },
      {
        "id": "4KKEkVrvYVY_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters curious ideas and stay sound together."
      },
      {
        "id": "4KKEkVrvYVY_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybots_10_1",
        "prompt": "Which channel hosts \"StoryBots | Learn The Alphabet from A to Z With Music | Learning Songs for Children | Netflix Jr\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (StoryBots (Netflix Jr.))."
      },
      {
        "id": "vq_ch_storybots_10_2",
        "prompt": "In \"StoryBots | Learn The Alphabet from A to Z With Music | Learning Songs for Children | Netflix Jr\", why is paying attention to \"curious\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Eager to ask questions and learn how things work\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Eager to ask questions and learn how things work\" inside the story scene",
        "hint": "Look at \"curious\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybots_10_3",
        "prompt": "After watching \"StoryBots | Learn The Alphabet from A to Z With Music | Learning Songs for Children | Netflix Jr\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "curious",
        "keywords": [
          "curious",
          "planet",
          "animal",
          "curious",
          "sound",
          "storybots",
          "learn",
          "alphabet",
          "from",
          "with",
          "music",
          "learning",
          "songs",
          "children",
          "netflix"
        ],
        "hint": "Try \"curious\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"planet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"curious\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "curious",
      "hint": "Eager to ask questions and learn how things work. (adjective, starts with \"C\")",
      "sentence": "Curious learners discover new facts every day."
    }
  },
  {
    "id": "vid_ch_storybots_v8zHhFI0pmc",
    "title": "StoryBots | Learn the Alphabet | N-Z | Fun Learning Songs for Kids | StoryBots ABCs | Netflix Jr",
    "videoUrl": "https://www.youtube.com/watch?v=v8zHhFI0pmc",
    "posterImage": "https://i.ytimg.com/vi/v8zHhFI0pmc/hqdefault.jpg",
    "durationLabel": "14:24",
    "theme": "Weather & Nature",
    "cefrBand": "A1-A2",
    "channelName": "StoryBots (Netflix Jr.)",
    "channelId": "ch_storybots",
    "channelUrl": "https://www.youtube.com/@NetflixJr",
    "targetTrack": "phonics-starter",
    "ageGroups": [
      "3-7",
      "7-11"
    ],
    "description": "Colorful animated curiosity episodes and songs covering planets, animals, sounds, and parts of speech. Episode: \"StoryBots | Learn the Alphabet | N-Z | Fun Learning Songs for Kids | StoryBots ABCs | Netflix Jr\".",
    "keyVocab": [
      {
        "word": "planet",
        "meaning": "A large round world moving in orbit around a star.",
        "ipaUS": "/ˈplæn.ɪt/",
        "ipaUK": "/ˈplæn.ɪt/",
        "pos": "noun",
        "example": "Earth is a bright blue planet in our solar system."
      },
      {
        "word": "animal",
        "meaning": "A living creature such as a lion, bird, frog, or elephant.",
        "ipaUS": "/ˈæn.ɪ.məl/",
        "ipaUK": "/ˈæn.ɪ.məl/",
        "pos": "noun",
        "example": "Every wild animal needs food, water, and shelter."
      },
      {
        "word": "curious",
        "meaning": "Eager to ask questions and learn how things work.",
        "ipaUS": "/ˈkjʊr.i.əs/",
        "ipaUK": "/ˈkjʊə.ri.əs/",
        "pos": "adjective",
        "example": "Curious learners discover new facts every day."
      },
      {
        "word": "sound",
        "meaning": "Something you hear with your ears, like a song or spoken word.",
        "ipaUS": "/saʊnd/",
        "ipaUK": "/saʊnd/",
        "pos": "noun",
        "example": "Each letter makes a clear sound when we read."
      }
    ],
    "syncedCaptions": [
      {
        "id": "v8zHhFI0pmc_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "Today we watch \"StoryBots | Learn the Alphabet | N-Z | Fun Learning Songs for Kids | StoryBots ABCs | Netflix Jr\" from StoryBots (Netflix Jr.) using clear, slow English."
      },
      {
        "id": "v8zHhFI0pmc_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen closely for key words like \"planet\" and \"animal\" as the story begins."
      },
      {
        "id": "v8zHhFI0pmc_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how the characters curious ideas and stay sound together."
      },
      {
        "id": "v8zHhFI0pmc_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Replay any tricky sentence and tap a word above to hear its US or UK pronunciation!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybots_11_1",
        "prompt": "Which channel hosts \"StoryBots | Learn the Alphabet | N-Z | Fun Learning Songs for Kids | StoryBots ABCs | Netflix Jr\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "StoryBots (Netflix Jr.) (Beginner (A1–A2))",
        "hint": "Check the channel header right above the video player (StoryBots (Netflix Jr.))."
      },
      {
        "id": "vq_ch_storybots_11_2",
        "prompt": "In \"StoryBots | Learn the Alphabet | N-Z | Fun Learning Songs for Kids | StoryBots ABCs | Netflix Jr\", why is paying attention to \"sound\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Something you hear with your ears, like a song or spoken word\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Something you hear with your ears, like a song or spoken word\" inside the story scene",
        "hint": "Look at \"sound\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybots_11_3",
        "prompt": "After watching \"StoryBots | Learn the Alphabet | N-Z | Fun Learning Songs for Kids | StoryBots ABCs | Netflix Jr\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "sound",
        "keywords": [
          "sound",
          "planet",
          "animal",
          "curious",
          "sound",
          "storybots",
          "learn",
          "alphabet",
          "learning",
          "songs",
          "kids",
          "storybots",
          "abcs",
          "netflix"
        ],
        "hint": "Try \"sound\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"planet\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"sound\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "sound",
      "hint": "Something you hear with your ears, like a song or spoken word. (noun, starts with \"S\")",
      "sentence": "Each letter makes a clear sound when we read."
    }
  },
  {
    "id": "vid_ch_storybooth_FGMGMhF9JDc",
    "title": "How I Learned To Be Myself",
    "videoUrl": "https://www.youtube.com/watch?v=FGMGMhF9JDc",
    "posterImage": "https://i.ytimg.com/vi/FGMGMhF9JDc/hqdefault.jpg",
    "durationLabel": "3:16",
    "theme": "Feelings & Emotions",
    "cefrBand": "B1-B2",
    "channelName": "storybooth",
    "channelId": "ch_storybooth",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Moderate-pace animated real-life school, friendship, and personal-growth stories by young narrators. Episode: \"How I Learned To Be Myself\".",
    "keyVocab": [
      {
        "word": "nervous",
        "meaning": "Feeling worried or butterflies inside before something new.",
        "ipaUS": "/ˈnɝː.vəs/",
        "ipaUK": "/ˈnɜː.vəs/",
        "pos": "adjective",
        "example": "Walking into a new classroom felt nervous at first."
      },
      {
        "word": "confident",
        "meaning": "Feeling calm and sure about your own abilities.",
        "ipaUS": "/ˈkɑːn.fə.dənt/",
        "ipaUK": "/ˈkɒn.fɪ.dənt/",
        "pos": "adjective",
        "example": "Practicing with friends made her feel confident."
      },
      {
        "word": "encourage",
        "meaning": "To give someone support, hope, and kind words.",
        "ipaUS": "/ɪnˈkɝː.ɪdʒ/",
        "ipaUK": "/ɪnˈkʌr.ɪdʒ/",
        "pos": "verb",
        "example": "Good teachers encourage students when work feels tough."
      },
      {
        "word": "honest",
        "meaning": "Telling the truth openly and kindly.",
        "ipaUS": "/ˈɑː.nɪst/",
        "ipaUK": "/ˈɒn.ɪst/",
        "pos": "adjective",
        "example": "Being honest helped rebuild their friendship."
      }
    ],
    "syncedCaptions": [
      {
        "id": "FGMGMhF9JDc_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"How I Learned To Be Myself\", storybooth walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "FGMGMhF9JDc_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"nervous\" and \"confident\" to describe feelings and events."
      },
      {
        "id": "FGMGMhF9JDc_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be honest."
      },
      {
        "id": "FGMGMhF9JDc_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_0_1",
        "prompt": "Which channel hosts \"How I Learned To Be Myself\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (storybooth)."
      },
      {
        "id": "vq_ch_storybooth_0_2",
        "prompt": "In \"How I Learned To Be Myself\", why is paying attention to \"nervous\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Feeling worried or butterflies inside before something new\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Feeling worried or butterflies inside before something new\" inside the story scene",
        "hint": "Look at \"nervous\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_0_3",
        "prompt": "After watching \"How I Learned To Be Myself\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "nervous",
        "keywords": [
          "nervous",
          "nervous",
          "confident",
          "encourage",
          "honest",
          "learned",
          "myself"
        ],
        "hint": "Try \"nervous\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"nervous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"nervous\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "nervous",
      "hint": "Feeling worried or butterflies inside before something new. (adjective, starts with \"N\")",
      "sentence": "Walking into a new classroom felt nervous at first."
    }
  },
  {
    "id": "vid_ch_storybooth_Ilx9VdpC1X0",
    "title": "Math Almost Destroyed Me In School",
    "videoUrl": "https://www.youtube.com/watch?v=Ilx9VdpC1X0",
    "posterImage": "https://i.ytimg.com/vi/Ilx9VdpC1X0/hqdefault.jpg",
    "durationLabel": "3:10",
    "theme": "Feelings & Emotions",
    "cefrBand": "B1-B2",
    "channelName": "storybooth",
    "channelId": "ch_storybooth",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Moderate-pace animated real-life school, friendship, and personal-growth stories by young narrators. Episode: \"Math Almost Destroyed Me In School\".",
    "keyVocab": [
      {
        "word": "nervous",
        "meaning": "Feeling worried or butterflies inside before something new.",
        "ipaUS": "/ˈnɝː.vəs/",
        "ipaUK": "/ˈnɜː.vəs/",
        "pos": "adjective",
        "example": "Walking into a new classroom felt nervous at first."
      },
      {
        "word": "confident",
        "meaning": "Feeling calm and sure about your own abilities.",
        "ipaUS": "/ˈkɑːn.fə.dənt/",
        "ipaUK": "/ˈkɒn.fɪ.dənt/",
        "pos": "adjective",
        "example": "Practicing with friends made her feel confident."
      },
      {
        "word": "encourage",
        "meaning": "To give someone support, hope, and kind words.",
        "ipaUS": "/ɪnˈkɝː.ɪdʒ/",
        "ipaUK": "/ɪnˈkʌr.ɪdʒ/",
        "pos": "verb",
        "example": "Good teachers encourage students when work feels tough."
      },
      {
        "word": "honest",
        "meaning": "Telling the truth openly and kindly.",
        "ipaUS": "/ˈɑː.nɪst/",
        "ipaUK": "/ˈɒn.ɪst/",
        "pos": "adjective",
        "example": "Being honest helped rebuild their friendship."
      }
    ],
    "syncedCaptions": [
      {
        "id": "Ilx9VdpC1X0_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"Math Almost Destroyed Me In School\", storybooth walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "Ilx9VdpC1X0_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"nervous\" and \"confident\" to describe feelings and events."
      },
      {
        "id": "Ilx9VdpC1X0_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be honest."
      },
      {
        "id": "Ilx9VdpC1X0_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_1_1",
        "prompt": "Which channel hosts \"Math Almost Destroyed Me In School\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (storybooth)."
      },
      {
        "id": "vq_ch_storybooth_1_2",
        "prompt": "In \"Math Almost Destroyed Me In School\", why is paying attention to \"confident\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Feeling calm and sure about your own abilities\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Feeling calm and sure about your own abilities\" inside the story scene",
        "hint": "Look at \"confident\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_1_3",
        "prompt": "After watching \"Math Almost Destroyed Me In School\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "confident",
        "keywords": [
          "confident",
          "nervous",
          "confident",
          "encourage",
          "honest",
          "math",
          "almost",
          "destroyed",
          "school"
        ],
        "hint": "Try \"confident\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"nervous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"confident\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "confident",
      "hint": "Feeling calm and sure about your own abilities. (adjective, starts with \"C\")",
      "sentence": "Practicing with friends made her feel confident."
    }
  },
  {
    "id": "vid_ch_storybooth_PpPysRXn1Ug",
    "title": "Being the New Kid in School - YouTuber Arnold Telagaarta's Story",
    "videoUrl": "https://www.youtube.com/watch?v=PpPysRXn1Ug",
    "posterImage": "https://i.ytimg.com/vi/PpPysRXn1Ug/hqdefault.jpg",
    "durationLabel": "3:15",
    "theme": "Feelings & Emotions",
    "cefrBand": "B1-B2",
    "channelName": "storybooth",
    "channelId": "ch_storybooth",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Moderate-pace animated real-life school, friendship, and personal-growth stories by young narrators. Episode: \"Being the New Kid in School - YouTuber Arnold Telagaarta's Story\".",
    "keyVocab": [
      {
        "word": "nervous",
        "meaning": "Feeling worried or butterflies inside before something new.",
        "ipaUS": "/ˈnɝː.vəs/",
        "ipaUK": "/ˈnɜː.vəs/",
        "pos": "adjective",
        "example": "Walking into a new classroom felt nervous at first."
      },
      {
        "word": "confident",
        "meaning": "Feeling calm and sure about your own abilities.",
        "ipaUS": "/ˈkɑːn.fə.dənt/",
        "ipaUK": "/ˈkɒn.fɪ.dənt/",
        "pos": "adjective",
        "example": "Practicing with friends made her feel confident."
      },
      {
        "word": "encourage",
        "meaning": "To give someone support, hope, and kind words.",
        "ipaUS": "/ɪnˈkɝː.ɪdʒ/",
        "ipaUK": "/ɪnˈkʌr.ɪdʒ/",
        "pos": "verb",
        "example": "Good teachers encourage students when work feels tough."
      },
      {
        "word": "honest",
        "meaning": "Telling the truth openly and kindly.",
        "ipaUS": "/ˈɑː.nɪst/",
        "ipaUK": "/ˈɒn.ɪst/",
        "pos": "adjective",
        "example": "Being honest helped rebuild their friendship."
      }
    ],
    "syncedCaptions": [
      {
        "id": "PpPysRXn1Ug_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"Being the New Kid in School - YouTuber Arnold Telagaarta's Story\", storybooth walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "PpPysRXn1Ug_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"nervous\" and \"confident\" to describe feelings and events."
      },
      {
        "id": "PpPysRXn1Ug_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be honest."
      },
      {
        "id": "PpPysRXn1Ug_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_2_1",
        "prompt": "Which channel hosts \"Being the New Kid in School - YouTuber Arnold Telagaarta's Story\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (storybooth)."
      },
      {
        "id": "vq_ch_storybooth_2_2",
        "prompt": "In \"Being the New Kid in School - YouTuber Arnold Telagaarta's Story\", why is paying attention to \"encourage\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"To give someone support, hope, and kind words\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"To give someone support, hope, and kind words\" inside the story scene",
        "hint": "Look at \"encourage\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_2_3",
        "prompt": "After watching \"Being the New Kid in School - YouTuber Arnold Telagaarta's Story\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "encourage",
        "keywords": [
          "encourage",
          "nervous",
          "confident",
          "encourage",
          "honest",
          "being",
          "school",
          "youtuber",
          "arnold",
          "telagaarta",
          "story"
        ],
        "hint": "Try \"encourage\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"nervous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"encourage\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "encourage",
      "hint": "To give someone support, hope, and kind words. (verb, starts with \"E\")",
      "sentence": "Good teachers encourage students when work feels tough."
    }
  },
  {
    "id": "vid_ch_storybooth_kxGVtBH1NQY",
    "title": "Lost On The First Day Of High School",
    "videoUrl": "https://www.youtube.com/watch?v=kxGVtBH1NQY",
    "posterImage": "https://i.ytimg.com/vi/kxGVtBH1NQY/hqdefault.jpg",
    "durationLabel": "2:45",
    "theme": "Feelings & Emotions",
    "cefrBand": "B1-B2",
    "channelName": "storybooth",
    "channelId": "ch_storybooth",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Moderate-pace animated real-life school, friendship, and personal-growth stories by young narrators. Episode: \"Lost On The First Day Of High School\".",
    "keyVocab": [
      {
        "word": "nervous",
        "meaning": "Feeling worried or butterflies inside before something new.",
        "ipaUS": "/ˈnɝː.vəs/",
        "ipaUK": "/ˈnɜː.vəs/",
        "pos": "adjective",
        "example": "Walking into a new classroom felt nervous at first."
      },
      {
        "word": "confident",
        "meaning": "Feeling calm and sure about your own abilities.",
        "ipaUS": "/ˈkɑːn.fə.dənt/",
        "ipaUK": "/ˈkɒn.fɪ.dənt/",
        "pos": "adjective",
        "example": "Practicing with friends made her feel confident."
      },
      {
        "word": "encourage",
        "meaning": "To give someone support, hope, and kind words.",
        "ipaUS": "/ɪnˈkɝː.ɪdʒ/",
        "ipaUK": "/ɪnˈkʌr.ɪdʒ/",
        "pos": "verb",
        "example": "Good teachers encourage students when work feels tough."
      },
      {
        "word": "honest",
        "meaning": "Telling the truth openly and kindly.",
        "ipaUS": "/ˈɑː.nɪst/",
        "ipaUK": "/ˈɒn.ɪst/",
        "pos": "adjective",
        "example": "Being honest helped rebuild their friendship."
      }
    ],
    "syncedCaptions": [
      {
        "id": "kxGVtBH1NQY_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"Lost On The First Day Of High School\", storybooth walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "kxGVtBH1NQY_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"nervous\" and \"confident\" to describe feelings and events."
      },
      {
        "id": "kxGVtBH1NQY_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be honest."
      },
      {
        "id": "kxGVtBH1NQY_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_3_1",
        "prompt": "Which channel hosts \"Lost On The First Day Of High School\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (storybooth)."
      },
      {
        "id": "vq_ch_storybooth_3_2",
        "prompt": "In \"Lost On The First Day Of High School\", why is paying attention to \"honest\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Telling the truth openly and kindly\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Telling the truth openly and kindly\" inside the story scene",
        "hint": "Look at \"honest\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_3_3",
        "prompt": "After watching \"Lost On The First Day Of High School\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "honest",
        "keywords": [
          "honest",
          "nervous",
          "confident",
          "encourage",
          "honest",
          "lost",
          "first",
          "high",
          "school"
        ],
        "hint": "Try \"honest\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"nervous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"honest\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "honest",
      "hint": "Telling the truth openly and kindly. (adjective, starts with \"H\")",
      "sentence": "Being honest helped rebuild their friendship."
    }
  },
  {
    "id": "vid_ch_storybooth_hKda3fS_8pc",
    "title": "So What If I Look Different?",
    "videoUrl": "https://www.youtube.com/watch?v=hKda3fS_8pc",
    "posterImage": "https://i.ytimg.com/vi/hKda3fS_8pc/hqdefault.jpg",
    "durationLabel": "2:42",
    "theme": "Feelings & Emotions",
    "cefrBand": "B1-B2",
    "channelName": "storybooth",
    "channelId": "ch_storybooth",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Moderate-pace animated real-life school, friendship, and personal-growth stories by young narrators. Episode: \"So What If I Look Different?\".",
    "keyVocab": [
      {
        "word": "nervous",
        "meaning": "Feeling worried or butterflies inside before something new.",
        "ipaUS": "/ˈnɝː.vəs/",
        "ipaUK": "/ˈnɜː.vəs/",
        "pos": "adjective",
        "example": "Walking into a new classroom felt nervous at first."
      },
      {
        "word": "confident",
        "meaning": "Feeling calm and sure about your own abilities.",
        "ipaUS": "/ˈkɑːn.fə.dənt/",
        "ipaUK": "/ˈkɒn.fɪ.dənt/",
        "pos": "adjective",
        "example": "Practicing with friends made her feel confident."
      },
      {
        "word": "encourage",
        "meaning": "To give someone support, hope, and kind words.",
        "ipaUS": "/ɪnˈkɝː.ɪdʒ/",
        "ipaUK": "/ɪnˈkʌr.ɪdʒ/",
        "pos": "verb",
        "example": "Good teachers encourage students when work feels tough."
      },
      {
        "word": "honest",
        "meaning": "Telling the truth openly and kindly.",
        "ipaUS": "/ˈɑː.nɪst/",
        "ipaUK": "/ˈɒn.ɪst/",
        "pos": "adjective",
        "example": "Being honest helped rebuild their friendship."
      }
    ],
    "syncedCaptions": [
      {
        "id": "hKda3fS_8pc_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"So What If I Look Different?\", storybooth walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "hKda3fS_8pc_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"nervous\" and \"confident\" to describe feelings and events."
      },
      {
        "id": "hKda3fS_8pc_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be honest."
      },
      {
        "id": "hKda3fS_8pc_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_4_1",
        "prompt": "Which channel hosts \"So What If I Look Different?\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (storybooth)."
      },
      {
        "id": "vq_ch_storybooth_4_2",
        "prompt": "In \"So What If I Look Different?\", why is paying attention to \"nervous\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Feeling worried or butterflies inside before something new\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Feeling worried or butterflies inside before something new\" inside the story scene",
        "hint": "Look at \"nervous\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_4_3",
        "prompt": "After watching \"So What If I Look Different?\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "nervous",
        "keywords": [
          "nervous",
          "nervous",
          "confident",
          "encourage",
          "honest",
          "what",
          "look",
          "different"
        ],
        "hint": "Try \"nervous\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"nervous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"nervous\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "nervous",
      "hint": "Feeling worried or butterflies inside before something new. (adjective, starts with \"N\")",
      "sentence": "Walking into a new classroom felt nervous at first."
    }
  },
  {
    "id": "vid_ch_storybooth_qrq6DWZDoIQ",
    "title": "Deaf in a Hearing World",
    "videoUrl": "https://www.youtube.com/watch?v=qrq6DWZDoIQ",
    "posterImage": "https://i.ytimg.com/vi/qrq6DWZDoIQ/hqdefault.jpg",
    "durationLabel": "2:14",
    "theme": "Feelings & Emotions",
    "cefrBand": "B1-B2",
    "channelName": "storybooth",
    "channelId": "ch_storybooth",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Moderate-pace animated real-life school, friendship, and personal-growth stories by young narrators. Episode: \"Deaf in a Hearing World\".",
    "keyVocab": [
      {
        "word": "nervous",
        "meaning": "Feeling worried or butterflies inside before something new.",
        "ipaUS": "/ˈnɝː.vəs/",
        "ipaUK": "/ˈnɜː.vəs/",
        "pos": "adjective",
        "example": "Walking into a new classroom felt nervous at first."
      },
      {
        "word": "confident",
        "meaning": "Feeling calm and sure about your own abilities.",
        "ipaUS": "/ˈkɑːn.fə.dənt/",
        "ipaUK": "/ˈkɒn.fɪ.dənt/",
        "pos": "adjective",
        "example": "Practicing with friends made her feel confident."
      },
      {
        "word": "encourage",
        "meaning": "To give someone support, hope, and kind words.",
        "ipaUS": "/ɪnˈkɝː.ɪdʒ/",
        "ipaUK": "/ɪnˈkʌr.ɪdʒ/",
        "pos": "verb",
        "example": "Good teachers encourage students when work feels tough."
      },
      {
        "word": "honest",
        "meaning": "Telling the truth openly and kindly.",
        "ipaUS": "/ˈɑː.nɪst/",
        "ipaUK": "/ˈɒn.ɪst/",
        "pos": "adjective",
        "example": "Being honest helped rebuild their friendship."
      }
    ],
    "syncedCaptions": [
      {
        "id": "qrq6DWZDoIQ_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"Deaf in a Hearing World\", storybooth walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "qrq6DWZDoIQ_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"nervous\" and \"confident\" to describe feelings and events."
      },
      {
        "id": "qrq6DWZDoIQ_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be honest."
      },
      {
        "id": "qrq6DWZDoIQ_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_5_1",
        "prompt": "Which channel hosts \"Deaf in a Hearing World\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (storybooth)."
      },
      {
        "id": "vq_ch_storybooth_5_2",
        "prompt": "In \"Deaf in a Hearing World\", why is paying attention to \"confident\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Feeling calm and sure about your own abilities\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Feeling calm and sure about your own abilities\" inside the story scene",
        "hint": "Look at \"confident\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_5_3",
        "prompt": "After watching \"Deaf in a Hearing World\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "confident",
        "keywords": [
          "confident",
          "nervous",
          "confident",
          "encourage",
          "honest",
          "deaf",
          "hearing",
          "world"
        ],
        "hint": "Try \"confident\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"nervous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"confident\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "confident",
      "hint": "Feeling calm and sure about your own abilities. (adjective, starts with \"C\")",
      "sentence": "Practicing with friends made her feel confident."
    }
  },
  {
    "id": "vid_ch_storybooth_VkxmCZecGLk",
    "title": "Living with ADHD",
    "videoUrl": "https://www.youtube.com/watch?v=VkxmCZecGLk",
    "posterImage": "https://i.ytimg.com/vi/VkxmCZecGLk/hqdefault.jpg",
    "durationLabel": "2:42",
    "theme": "Feelings & Emotions",
    "cefrBand": "B1-B2",
    "channelName": "storybooth",
    "channelId": "ch_storybooth",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Moderate-pace animated real-life school, friendship, and personal-growth stories by young narrators. Episode: \"Living with ADHD\".",
    "keyVocab": [
      {
        "word": "nervous",
        "meaning": "Feeling worried or butterflies inside before something new.",
        "ipaUS": "/ˈnɝː.vəs/",
        "ipaUK": "/ˈnɜː.vəs/",
        "pos": "adjective",
        "example": "Walking into a new classroom felt nervous at first."
      },
      {
        "word": "confident",
        "meaning": "Feeling calm and sure about your own abilities.",
        "ipaUS": "/ˈkɑːn.fə.dənt/",
        "ipaUK": "/ˈkɒn.fɪ.dənt/",
        "pos": "adjective",
        "example": "Practicing with friends made her feel confident."
      },
      {
        "word": "encourage",
        "meaning": "To give someone support, hope, and kind words.",
        "ipaUS": "/ɪnˈkɝː.ɪdʒ/",
        "ipaUK": "/ɪnˈkʌr.ɪdʒ/",
        "pos": "verb",
        "example": "Good teachers encourage students when work feels tough."
      },
      {
        "word": "honest",
        "meaning": "Telling the truth openly and kindly.",
        "ipaUS": "/ˈɑː.nɪst/",
        "ipaUK": "/ˈɒn.ɪst/",
        "pos": "adjective",
        "example": "Being honest helped rebuild their friendship."
      }
    ],
    "syncedCaptions": [
      {
        "id": "VkxmCZecGLk_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"Living with ADHD\", storybooth walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "VkxmCZecGLk_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"nervous\" and \"confident\" to describe feelings and events."
      },
      {
        "id": "VkxmCZecGLk_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be honest."
      },
      {
        "id": "VkxmCZecGLk_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_6_1",
        "prompt": "Which channel hosts \"Living with ADHD\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (storybooth)."
      },
      {
        "id": "vq_ch_storybooth_6_2",
        "prompt": "In \"Living with ADHD\", why is paying attention to \"encourage\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"To give someone support, hope, and kind words\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"To give someone support, hope, and kind words\" inside the story scene",
        "hint": "Look at \"encourage\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_6_3",
        "prompt": "After watching \"Living with ADHD\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "encourage",
        "keywords": [
          "encourage",
          "nervous",
          "confident",
          "encourage",
          "honest",
          "living",
          "with",
          "adhd"
        ],
        "hint": "Try \"encourage\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"nervous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"encourage\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "encourage",
      "hint": "To give someone support, hope, and kind words. (verb, starts with \"E\")",
      "sentence": "Good teachers encourage students when work feels tough."
    }
  },
  {
    "id": "vid_ch_storybooth_ter__me0FTQ",
    "title": "I Hated To Go Through School As the Tall Girl",
    "videoUrl": "https://www.youtube.com/watch?v=ter__me0FTQ",
    "posterImage": "https://i.ytimg.com/vi/ter__me0FTQ/hqdefault.jpg",
    "durationLabel": "3:09",
    "theme": "Feelings & Emotions",
    "cefrBand": "B1-B2",
    "channelName": "storybooth",
    "channelId": "ch_storybooth",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Moderate-pace animated real-life school, friendship, and personal-growth stories by young narrators. Episode: \"I Hated To Go Through School As the Tall Girl\".",
    "keyVocab": [
      {
        "word": "nervous",
        "meaning": "Feeling worried or butterflies inside before something new.",
        "ipaUS": "/ˈnɝː.vəs/",
        "ipaUK": "/ˈnɜː.vəs/",
        "pos": "adjective",
        "example": "Walking into a new classroom felt nervous at first."
      },
      {
        "word": "confident",
        "meaning": "Feeling calm and sure about your own abilities.",
        "ipaUS": "/ˈkɑːn.fə.dənt/",
        "ipaUK": "/ˈkɒn.fɪ.dənt/",
        "pos": "adjective",
        "example": "Practicing with friends made her feel confident."
      },
      {
        "word": "encourage",
        "meaning": "To give someone support, hope, and kind words.",
        "ipaUS": "/ɪnˈkɝː.ɪdʒ/",
        "ipaUK": "/ɪnˈkʌr.ɪdʒ/",
        "pos": "verb",
        "example": "Good teachers encourage students when work feels tough."
      },
      {
        "word": "honest",
        "meaning": "Telling the truth openly and kindly.",
        "ipaUS": "/ˈɑː.nɪst/",
        "ipaUK": "/ˈɒn.ɪst/",
        "pos": "adjective",
        "example": "Being honest helped rebuild their friendship."
      }
    ],
    "syncedCaptions": [
      {
        "id": "ter__me0FTQ_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"I Hated To Go Through School As the Tall Girl\", storybooth walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "ter__me0FTQ_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"nervous\" and \"confident\" to describe feelings and events."
      },
      {
        "id": "ter__me0FTQ_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be honest."
      },
      {
        "id": "ter__me0FTQ_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_7_1",
        "prompt": "Which channel hosts \"I Hated To Go Through School As the Tall Girl\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (storybooth)."
      },
      {
        "id": "vq_ch_storybooth_7_2",
        "prompt": "In \"I Hated To Go Through School As the Tall Girl\", why is paying attention to \"honest\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Telling the truth openly and kindly\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Telling the truth openly and kindly\" inside the story scene",
        "hint": "Look at \"honest\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_7_3",
        "prompt": "After watching \"I Hated To Go Through School As the Tall Girl\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "honest",
        "keywords": [
          "honest",
          "nervous",
          "confident",
          "encourage",
          "honest",
          "hated",
          "through",
          "school",
          "tall",
          "girl"
        ],
        "hint": "Try \"honest\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"nervous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"honest\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "honest",
      "hint": "Telling the truth openly and kindly. (adjective, starts with \"H\")",
      "sentence": "Being honest helped rebuild their friendship."
    }
  },
  {
    "id": "vid_ch_storybooth_9KtevjVDCAs",
    "title": "Losing a Pet - The Story of My Dog Leo",
    "videoUrl": "https://www.youtube.com/watch?v=9KtevjVDCAs",
    "posterImage": "https://i.ytimg.com/vi/9KtevjVDCAs/hqdefault.jpg",
    "durationLabel": "2:50",
    "theme": "Feelings & Emotions",
    "cefrBand": "B1-B2",
    "channelName": "storybooth",
    "channelId": "ch_storybooth",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Moderate-pace animated real-life school, friendship, and personal-growth stories by young narrators. Episode: \"Losing a Pet - The Story of My Dog Leo\".",
    "keyVocab": [
      {
        "word": "nervous",
        "meaning": "Feeling worried or butterflies inside before something new.",
        "ipaUS": "/ˈnɝː.vəs/",
        "ipaUK": "/ˈnɜː.vəs/",
        "pos": "adjective",
        "example": "Walking into a new classroom felt nervous at first."
      },
      {
        "word": "confident",
        "meaning": "Feeling calm and sure about your own abilities.",
        "ipaUS": "/ˈkɑːn.fə.dənt/",
        "ipaUK": "/ˈkɒn.fɪ.dənt/",
        "pos": "adjective",
        "example": "Practicing with friends made her feel confident."
      },
      {
        "word": "encourage",
        "meaning": "To give someone support, hope, and kind words.",
        "ipaUS": "/ɪnˈkɝː.ɪdʒ/",
        "ipaUK": "/ɪnˈkʌr.ɪdʒ/",
        "pos": "verb",
        "example": "Good teachers encourage students when work feels tough."
      },
      {
        "word": "honest",
        "meaning": "Telling the truth openly and kindly.",
        "ipaUS": "/ˈɑː.nɪst/",
        "ipaUK": "/ˈɒn.ɪst/",
        "pos": "adjective",
        "example": "Being honest helped rebuild their friendship."
      }
    ],
    "syncedCaptions": [
      {
        "id": "9KtevjVDCAs_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"Losing a Pet - The Story of My Dog Leo\", storybooth walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "9KtevjVDCAs_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"nervous\" and \"confident\" to describe feelings and events."
      },
      {
        "id": "9KtevjVDCAs_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be honest."
      },
      {
        "id": "9KtevjVDCAs_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_8_1",
        "prompt": "Which channel hosts \"Losing a Pet - The Story of My Dog Leo\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (storybooth)."
      },
      {
        "id": "vq_ch_storybooth_8_2",
        "prompt": "In \"Losing a Pet - The Story of My Dog Leo\", why is paying attention to \"nervous\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Feeling worried or butterflies inside before something new\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Feeling worried or butterflies inside before something new\" inside the story scene",
        "hint": "Look at \"nervous\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_8_3",
        "prompt": "After watching \"Losing a Pet - The Story of My Dog Leo\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "nervous",
        "keywords": [
          "nervous",
          "nervous",
          "confident",
          "encourage",
          "honest",
          "losing",
          "story"
        ],
        "hint": "Try \"nervous\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"nervous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"nervous\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "nervous",
      "hint": "Feeling worried or butterflies inside before something new. (adjective, starts with \"N\")",
      "sentence": "Walking into a new classroom felt nervous at first."
    }
  },
  {
    "id": "vid_ch_storybooth_ARUIwHoIUlI",
    "title": "Instant Snow Disaster",
    "videoUrl": "https://www.youtube.com/watch?v=ARUIwHoIUlI",
    "posterImage": "https://i.ytimg.com/vi/ARUIwHoIUlI/hqdefault.jpg",
    "durationLabel": "2:30",
    "theme": "Feelings & Emotions",
    "cefrBand": "B1-B2",
    "channelName": "storybooth",
    "channelId": "ch_storybooth",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Moderate-pace animated real-life school, friendship, and personal-growth stories by young narrators. Episode: \"Instant Snow Disaster\".",
    "keyVocab": [
      {
        "word": "nervous",
        "meaning": "Feeling worried or butterflies inside before something new.",
        "ipaUS": "/ˈnɝː.vəs/",
        "ipaUK": "/ˈnɜː.vəs/",
        "pos": "adjective",
        "example": "Walking into a new classroom felt nervous at first."
      },
      {
        "word": "confident",
        "meaning": "Feeling calm and sure about your own abilities.",
        "ipaUS": "/ˈkɑːn.fə.dənt/",
        "ipaUK": "/ˈkɒn.fɪ.dənt/",
        "pos": "adjective",
        "example": "Practicing with friends made her feel confident."
      },
      {
        "word": "encourage",
        "meaning": "To give someone support, hope, and kind words.",
        "ipaUS": "/ɪnˈkɝː.ɪdʒ/",
        "ipaUK": "/ɪnˈkʌr.ɪdʒ/",
        "pos": "verb",
        "example": "Good teachers encourage students when work feels tough."
      },
      {
        "word": "honest",
        "meaning": "Telling the truth openly and kindly.",
        "ipaUS": "/ˈɑː.nɪst/",
        "ipaUK": "/ˈɒn.ɪst/",
        "pos": "adjective",
        "example": "Being honest helped rebuild their friendship."
      }
    ],
    "syncedCaptions": [
      {
        "id": "ARUIwHoIUlI_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"Instant Snow Disaster\", storybooth walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "ARUIwHoIUlI_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"nervous\" and \"confident\" to describe feelings and events."
      },
      {
        "id": "ARUIwHoIUlI_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be honest."
      },
      {
        "id": "ARUIwHoIUlI_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_9_1",
        "prompt": "Which channel hosts \"Instant Snow Disaster\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (storybooth)."
      },
      {
        "id": "vq_ch_storybooth_9_2",
        "prompt": "In \"Instant Snow Disaster\", why is paying attention to \"confident\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Feeling calm and sure about your own abilities\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Feeling calm and sure about your own abilities\" inside the story scene",
        "hint": "Look at \"confident\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_9_3",
        "prompt": "After watching \"Instant Snow Disaster\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "confident",
        "keywords": [
          "confident",
          "nervous",
          "confident",
          "encourage",
          "honest",
          "instant",
          "snow",
          "disaster"
        ],
        "hint": "Try \"confident\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"nervous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"confident\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "confident",
      "hint": "Feeling calm and sure about your own abilities. (adjective, starts with \"C\")",
      "sentence": "Practicing with friends made her feel confident."
    }
  },
  {
    "id": "vid_ch_storybooth_52wofF4kIIc",
    "title": "School Play Drama",
    "videoUrl": "https://www.youtube.com/watch?v=52wofF4kIIc",
    "posterImage": "https://i.ytimg.com/vi/52wofF4kIIc/hqdefault.jpg",
    "durationLabel": "2:58",
    "theme": "Feelings & Emotions",
    "cefrBand": "B1-B2",
    "channelName": "storybooth",
    "channelId": "ch_storybooth",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Moderate-pace animated real-life school, friendship, and personal-growth stories by young narrators. Episode: \"School Play Drama\".",
    "keyVocab": [
      {
        "word": "nervous",
        "meaning": "Feeling worried or butterflies inside before something new.",
        "ipaUS": "/ˈnɝː.vəs/",
        "ipaUK": "/ˈnɜː.vəs/",
        "pos": "adjective",
        "example": "Walking into a new classroom felt nervous at first."
      },
      {
        "word": "confident",
        "meaning": "Feeling calm and sure about your own abilities.",
        "ipaUS": "/ˈkɑːn.fə.dənt/",
        "ipaUK": "/ˈkɒn.fɪ.dənt/",
        "pos": "adjective",
        "example": "Practicing with friends made her feel confident."
      },
      {
        "word": "encourage",
        "meaning": "To give someone support, hope, and kind words.",
        "ipaUS": "/ɪnˈkɝː.ɪdʒ/",
        "ipaUK": "/ɪnˈkʌr.ɪdʒ/",
        "pos": "verb",
        "example": "Good teachers encourage students when work feels tough."
      },
      {
        "word": "honest",
        "meaning": "Telling the truth openly and kindly.",
        "ipaUS": "/ˈɑː.nɪst/",
        "ipaUK": "/ˈɒn.ɪst/",
        "pos": "adjective",
        "example": "Being honest helped rebuild their friendship."
      }
    ],
    "syncedCaptions": [
      {
        "id": "52wofF4kIIc_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"School Play Drama\", storybooth walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "52wofF4kIIc_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"nervous\" and \"confident\" to describe feelings and events."
      },
      {
        "id": "52wofF4kIIc_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be honest."
      },
      {
        "id": "52wofF4kIIc_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_10_1",
        "prompt": "Which channel hosts \"School Play Drama\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (storybooth)."
      },
      {
        "id": "vq_ch_storybooth_10_2",
        "prompt": "In \"School Play Drama\", why is paying attention to \"encourage\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"To give someone support, hope, and kind words\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"To give someone support, hope, and kind words\" inside the story scene",
        "hint": "Look at \"encourage\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_10_3",
        "prompt": "After watching \"School Play Drama\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "encourage",
        "keywords": [
          "encourage",
          "nervous",
          "confident",
          "encourage",
          "honest",
          "school",
          "play",
          "drama"
        ],
        "hint": "Try \"encourage\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"nervous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"encourage\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "encourage",
      "hint": "To give someone support, hope, and kind words. (verb, starts with \"E\")",
      "sentence": "Good teachers encourage students when work feels tough."
    }
  },
  {
    "id": "vid_ch_storybooth_BCr_NEUUPdc",
    "title": "Labeled The Smart Kid In Class Made School Life Difficult",
    "videoUrl": "https://www.youtube.com/watch?v=BCr_NEUUPdc",
    "posterImage": "https://i.ytimg.com/vi/BCr_NEUUPdc/hqdefault.jpg",
    "durationLabel": "3:09",
    "theme": "Feelings & Emotions",
    "cefrBand": "B1-B2",
    "channelName": "storybooth",
    "channelId": "ch_storybooth",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Moderate-pace animated real-life school, friendship, and personal-growth stories by young narrators. Episode: \"Labeled The Smart Kid In Class Made School Life Difficult\".",
    "keyVocab": [
      {
        "word": "nervous",
        "meaning": "Feeling worried or butterflies inside before something new.",
        "ipaUS": "/ˈnɝː.vəs/",
        "ipaUK": "/ˈnɜː.vəs/",
        "pos": "adjective",
        "example": "Walking into a new classroom felt nervous at first."
      },
      {
        "word": "confident",
        "meaning": "Feeling calm and sure about your own abilities.",
        "ipaUS": "/ˈkɑːn.fə.dənt/",
        "ipaUK": "/ˈkɒn.fɪ.dənt/",
        "pos": "adjective",
        "example": "Practicing with friends made her feel confident."
      },
      {
        "word": "encourage",
        "meaning": "To give someone support, hope, and kind words.",
        "ipaUS": "/ɪnˈkɝː.ɪdʒ/",
        "ipaUK": "/ɪnˈkʌr.ɪdʒ/",
        "pos": "verb",
        "example": "Good teachers encourage students when work feels tough."
      },
      {
        "word": "honest",
        "meaning": "Telling the truth openly and kindly.",
        "ipaUS": "/ˈɑː.nɪst/",
        "ipaUK": "/ˈɒn.ɪst/",
        "pos": "adjective",
        "example": "Being honest helped rebuild their friendship."
      }
    ],
    "syncedCaptions": [
      {
        "id": "BCr_NEUUPdc_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"Labeled The Smart Kid In Class Made School Life Difficult\", storybooth walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "BCr_NEUUPdc_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"nervous\" and \"confident\" to describe feelings and events."
      },
      {
        "id": "BCr_NEUUPdc_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be honest."
      },
      {
        "id": "BCr_NEUUPdc_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_11_1",
        "prompt": "Which channel hosts \"Labeled The Smart Kid In Class Made School Life Difficult\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (storybooth)."
      },
      {
        "id": "vq_ch_storybooth_11_2",
        "prompt": "In \"Labeled The Smart Kid In Class Made School Life Difficult\", why is paying attention to \"honest\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Telling the truth openly and kindly\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Telling the truth openly and kindly\" inside the story scene",
        "hint": "Look at \"honest\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_11_3",
        "prompt": "After watching \"Labeled The Smart Kid In Class Made School Life Difficult\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "honest",
        "keywords": [
          "honest",
          "nervous",
          "confident",
          "encourage",
          "honest",
          "labeled",
          "smart",
          "class",
          "made",
          "school",
          "life",
          "difficult"
        ],
        "hint": "Try \"honest\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"nervous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"honest\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "honest",
      "hint": "Telling the truth openly and kindly. (adjective, starts with \"H\")",
      "sentence": "Being honest helped rebuild their friendship."
    }
  },
  {
    "id": "vid_ch_msa_X7ehfpO67v0",
    "title": "They Tried To Bully Me, So I Made Them Fly",
    "videoUrl": "https://www.youtube.com/watch?v=X7ehfpO67v0",
    "posterImage": "https://i.ytimg.com/vi/X7ehfpO67v0/hqdefault.jpg",
    "durationLabel": "12:40",
    "theme": "People & Relationships",
    "cefrBand": "B1-B2",
    "channelName": "MSA (My Story Animated)",
    "channelId": "ch_msa",
    "channelUrl": "https://www.youtube.com/@MSA.official",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Dramatic animated teen and young-adult stories featuring clear voiceovers and rich everyday dialogue. Episode: \"They Tried To Bully Me, So I Made Them Fly\".",
    "keyVocab": [
      {
        "word": "courageous",
        "meaning": "Brave enough to face difficulty calmly.",
        "ipaUS": "/kəˈreɪ.dʒəs/",
        "ipaUK": "/kəˈreɪ.dʒəs/",
        "pos": "adjective",
        "example": "Speaking truthfully took a courageous heart."
      },
      {
        "word": "discover",
        "meaning": "To find out something surprising you did not know before.",
        "ipaUS": "/dɪˈskʌv.ɚ/",
        "ipaUK": "/dɪˈskʌv.ə/",
        "pos": "verb",
        "example": "She began to discover her hidden talent."
      },
      {
        "word": "unexpected",
        "meaning": "Happening suddenly without anyone predicting it.",
        "ipaUS": "/ˌʌn.ɪkˈspek.tɪd/",
        "ipaUK": "/ˌʌn.ɪkˈspek.tɪd/",
        "pos": "adjective",
        "example": "An unexpected twist changed the whole weekend."
      },
      {
        "word": "resilient",
        "meaning": "Able to bounce back steadily after setbacks.",
        "ipaUS": "/rɪˈzɪl.jənt/",
        "ipaUK": "/rɪˈzɪl.jənt/",
        "pos": "adjective",
        "example": "Resilient learners turn mistakes into stepping stones."
      }
    ],
    "syncedCaptions": [
      {
        "id": "X7ehfpO67v0_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"They Tried To Bully Me, So I Made Them Fly\", MSA (My Story Animated) walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "X7ehfpO67v0_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"courageous\" and \"discover\" to describe feelings and events."
      },
      {
        "id": "X7ehfpO67v0_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be resilient."
      },
      {
        "id": "X7ehfpO67v0_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_msa_0_1",
        "prompt": "Which channel hosts \"They Tried To Bully Me, So I Made Them Fly\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "MSA (My Story Animated) (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "MSA (My Story Animated) (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (MSA (My Story Animated))."
      },
      {
        "id": "vq_ch_msa_0_2",
        "prompt": "In \"They Tried To Bully Me, So I Made Them Fly\", why is paying attention to \"courageous\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Brave enough to face difficulty calmly\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Brave enough to face difficulty calmly\" inside the story scene",
        "hint": "Look at \"courageous\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_msa_0_3",
        "prompt": "After watching \"They Tried To Bully Me, So I Made Them Fly\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "courageous",
        "keywords": [
          "courageous",
          "courageous",
          "discover",
          "unexpected",
          "resilient",
          "they",
          "tried",
          "bully",
          "made",
          "them"
        ],
        "hint": "Try \"courageous\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"courageous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"courageous\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "courageous",
      "hint": "Brave enough to face difficulty calmly. (adjective, starts with \"C\")",
      "sentence": "Speaking truthfully took a courageous heart."
    }
  },
  {
    "id": "vid_ch_msa_kpVb1C7R5Fg",
    "title": "I Had My Own Room In An Orphanage",
    "videoUrl": "https://www.youtube.com/watch?v=kpVb1C7R5Fg",
    "posterImage": "https://i.ytimg.com/vi/kpVb1C7R5Fg/hqdefault.jpg",
    "durationLabel": "24:49",
    "theme": "People & Relationships",
    "cefrBand": "B1-B2",
    "channelName": "MSA (My Story Animated)",
    "channelId": "ch_msa",
    "channelUrl": "https://www.youtube.com/@MSA.official",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Dramatic animated teen and young-adult stories featuring clear voiceovers and rich everyday dialogue. Episode: \"I Had My Own Room In An Orphanage\".",
    "keyVocab": [
      {
        "word": "courageous",
        "meaning": "Brave enough to face difficulty calmly.",
        "ipaUS": "/kəˈreɪ.dʒəs/",
        "ipaUK": "/kəˈreɪ.dʒəs/",
        "pos": "adjective",
        "example": "Speaking truthfully took a courageous heart."
      },
      {
        "word": "discover",
        "meaning": "To find out something surprising you did not know before.",
        "ipaUS": "/dɪˈskʌv.ɚ/",
        "ipaUK": "/dɪˈskʌv.ə/",
        "pos": "verb",
        "example": "She began to discover her hidden talent."
      },
      {
        "word": "unexpected",
        "meaning": "Happening suddenly without anyone predicting it.",
        "ipaUS": "/ˌʌn.ɪkˈspek.tɪd/",
        "ipaUK": "/ˌʌn.ɪkˈspek.tɪd/",
        "pos": "adjective",
        "example": "An unexpected twist changed the whole weekend."
      },
      {
        "word": "resilient",
        "meaning": "Able to bounce back steadily after setbacks.",
        "ipaUS": "/rɪˈzɪl.jənt/",
        "ipaUK": "/rɪˈzɪl.jənt/",
        "pos": "adjective",
        "example": "Resilient learners turn mistakes into stepping stones."
      }
    ],
    "syncedCaptions": [
      {
        "id": "kpVb1C7R5Fg_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"I Had My Own Room In An Orphanage\", MSA (My Story Animated) walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "kpVb1C7R5Fg_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"courageous\" and \"discover\" to describe feelings and events."
      },
      {
        "id": "kpVb1C7R5Fg_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be resilient."
      },
      {
        "id": "kpVb1C7R5Fg_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_msa_1_1",
        "prompt": "Which channel hosts \"I Had My Own Room In An Orphanage\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "MSA (My Story Animated) (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "MSA (My Story Animated) (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (MSA (My Story Animated))."
      },
      {
        "id": "vq_ch_msa_1_2",
        "prompt": "In \"I Had My Own Room In An Orphanage\", why is paying attention to \"discover\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"To find out something surprising you did not know before\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"To find out something surprising you did not know before\" inside the story scene",
        "hint": "Look at \"discover\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_msa_1_3",
        "prompt": "After watching \"I Had My Own Room In An Orphanage\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "discover",
        "keywords": [
          "discover",
          "courageous",
          "discover",
          "unexpected",
          "resilient",
          "room",
          "orphanage"
        ],
        "hint": "Try \"discover\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"courageous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"discover\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "discover",
      "hint": "To find out something surprising you did not know before. (verb, starts with \"D\")",
      "sentence": "She began to discover her hidden talent."
    }
  },
  {
    "id": "vid_ch_msa_XZXVZjXYGQY",
    "title": "My Mom Went Back To School",
    "videoUrl": "https://www.youtube.com/watch?v=XZXVZjXYGQY",
    "posterImage": "https://i.ytimg.com/vi/XZXVZjXYGQY/hqdefault.jpg",
    "durationLabel": "25:39",
    "theme": "People & Relationships",
    "cefrBand": "B1-B2",
    "channelName": "MSA (My Story Animated)",
    "channelId": "ch_msa",
    "channelUrl": "https://www.youtube.com/@MSA.official",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Dramatic animated teen and young-adult stories featuring clear voiceovers and rich everyday dialogue. Episode: \"My Mom Went Back To School\".",
    "keyVocab": [
      {
        "word": "courageous",
        "meaning": "Brave enough to face difficulty calmly.",
        "ipaUS": "/kəˈreɪ.dʒəs/",
        "ipaUK": "/kəˈreɪ.dʒəs/",
        "pos": "adjective",
        "example": "Speaking truthfully took a courageous heart."
      },
      {
        "word": "discover",
        "meaning": "To find out something surprising you did not know before.",
        "ipaUS": "/dɪˈskʌv.ɚ/",
        "ipaUK": "/dɪˈskʌv.ə/",
        "pos": "verb",
        "example": "She began to discover her hidden talent."
      },
      {
        "word": "unexpected",
        "meaning": "Happening suddenly without anyone predicting it.",
        "ipaUS": "/ˌʌn.ɪkˈspek.tɪd/",
        "ipaUK": "/ˌʌn.ɪkˈspek.tɪd/",
        "pos": "adjective",
        "example": "An unexpected twist changed the whole weekend."
      },
      {
        "word": "resilient",
        "meaning": "Able to bounce back steadily after setbacks.",
        "ipaUS": "/rɪˈzɪl.jənt/",
        "ipaUK": "/rɪˈzɪl.jənt/",
        "pos": "adjective",
        "example": "Resilient learners turn mistakes into stepping stones."
      }
    ],
    "syncedCaptions": [
      {
        "id": "XZXVZjXYGQY_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"My Mom Went Back To School\", MSA (My Story Animated) walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "XZXVZjXYGQY_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"courageous\" and \"discover\" to describe feelings and events."
      },
      {
        "id": "XZXVZjXYGQY_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be resilient."
      },
      {
        "id": "XZXVZjXYGQY_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_msa_2_1",
        "prompt": "Which channel hosts \"My Mom Went Back To School\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "MSA (My Story Animated) (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "MSA (My Story Animated) (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (MSA (My Story Animated))."
      },
      {
        "id": "vq_ch_msa_2_2",
        "prompt": "In \"My Mom Went Back To School\", why is paying attention to \"unexpected\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Happening suddenly without anyone predicting it\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Happening suddenly without anyone predicting it\" inside the story scene",
        "hint": "Look at \"unexpected\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_msa_2_3",
        "prompt": "After watching \"My Mom Went Back To School\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "unexpected",
        "keywords": [
          "unexpected",
          "courageous",
          "discover",
          "unexpected",
          "resilient",
          "went",
          "back",
          "school"
        ],
        "hint": "Try \"unexpected\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"courageous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"unexpected\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "unexpected",
      "hint": "Happening suddenly without anyone predicting it. (adjective, starts with \"U\")",
      "sentence": "An unexpected twist changed the whole weekend."
    }
  },
  {
    "id": "vid_ch_msa_tLrVriHGzBA",
    "title": "My Dad Hired A Bodyguard For Me",
    "videoUrl": "https://www.youtube.com/watch?v=tLrVriHGzBA",
    "posterImage": "https://i.ytimg.com/vi/tLrVriHGzBA/hqdefault.jpg",
    "durationLabel": "17:20",
    "theme": "People & Relationships",
    "cefrBand": "B1-B2",
    "channelName": "MSA (My Story Animated)",
    "channelId": "ch_msa",
    "channelUrl": "https://www.youtube.com/@MSA.official",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Dramatic animated teen and young-adult stories featuring clear voiceovers and rich everyday dialogue. Episode: \"My Dad Hired A Bodyguard For Me\".",
    "keyVocab": [
      {
        "word": "courageous",
        "meaning": "Brave enough to face difficulty calmly.",
        "ipaUS": "/kəˈreɪ.dʒəs/",
        "ipaUK": "/kəˈreɪ.dʒəs/",
        "pos": "adjective",
        "example": "Speaking truthfully took a courageous heart."
      },
      {
        "word": "discover",
        "meaning": "To find out something surprising you did not know before.",
        "ipaUS": "/dɪˈskʌv.ɚ/",
        "ipaUK": "/dɪˈskʌv.ə/",
        "pos": "verb",
        "example": "She began to discover her hidden talent."
      },
      {
        "word": "unexpected",
        "meaning": "Happening suddenly without anyone predicting it.",
        "ipaUS": "/ˌʌn.ɪkˈspek.tɪd/",
        "ipaUK": "/ˌʌn.ɪkˈspek.tɪd/",
        "pos": "adjective",
        "example": "An unexpected twist changed the whole weekend."
      },
      {
        "word": "resilient",
        "meaning": "Able to bounce back steadily after setbacks.",
        "ipaUS": "/rɪˈzɪl.jənt/",
        "ipaUK": "/rɪˈzɪl.jənt/",
        "pos": "adjective",
        "example": "Resilient learners turn mistakes into stepping stones."
      }
    ],
    "syncedCaptions": [
      {
        "id": "tLrVriHGzBA_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"My Dad Hired A Bodyguard For Me\", MSA (My Story Animated) walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "tLrVriHGzBA_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"courageous\" and \"discover\" to describe feelings and events."
      },
      {
        "id": "tLrVriHGzBA_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be resilient."
      },
      {
        "id": "tLrVriHGzBA_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_msa_3_1",
        "prompt": "Which channel hosts \"My Dad Hired A Bodyguard For Me\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "MSA (My Story Animated) (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "MSA (My Story Animated) (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (MSA (My Story Animated))."
      },
      {
        "id": "vq_ch_msa_3_2",
        "prompt": "In \"My Dad Hired A Bodyguard For Me\", why is paying attention to \"resilient\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Able to bounce back steadily after setbacks\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Able to bounce back steadily after setbacks\" inside the story scene",
        "hint": "Look at \"resilient\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_msa_3_3",
        "prompt": "After watching \"My Dad Hired A Bodyguard For Me\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "resilient",
        "keywords": [
          "resilient",
          "courageous",
          "discover",
          "unexpected",
          "resilient",
          "hired",
          "bodyguard"
        ],
        "hint": "Try \"resilient\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"courageous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"resilient\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "resilient",
      "hint": "Able to bounce back steadily after setbacks. (adjective, starts with \"R\")",
      "sentence": "Resilient learners turn mistakes into stepping stones."
    }
  },
  {
    "id": "vid_ch_msa_GmnFb5eD23E",
    "title": "My Mom Is SO Cheap",
    "videoUrl": "https://www.youtube.com/watch?v=GmnFb5eD23E",
    "posterImage": "https://i.ytimg.com/vi/GmnFb5eD23E/hqdefault.jpg",
    "durationLabel": "11:58",
    "theme": "People & Relationships",
    "cefrBand": "B1-B2",
    "channelName": "MSA (My Story Animated)",
    "channelId": "ch_msa",
    "channelUrl": "https://www.youtube.com/@MSA.official",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Dramatic animated teen and young-adult stories featuring clear voiceovers and rich everyday dialogue. Episode: \"My Mom Is SO Cheap\".",
    "keyVocab": [
      {
        "word": "courageous",
        "meaning": "Brave enough to face difficulty calmly.",
        "ipaUS": "/kəˈreɪ.dʒəs/",
        "ipaUK": "/kəˈreɪ.dʒəs/",
        "pos": "adjective",
        "example": "Speaking truthfully took a courageous heart."
      },
      {
        "word": "discover",
        "meaning": "To find out something surprising you did not know before.",
        "ipaUS": "/dɪˈskʌv.ɚ/",
        "ipaUK": "/dɪˈskʌv.ə/",
        "pos": "verb",
        "example": "She began to discover her hidden talent."
      },
      {
        "word": "unexpected",
        "meaning": "Happening suddenly without anyone predicting it.",
        "ipaUS": "/ˌʌn.ɪkˈspek.tɪd/",
        "ipaUK": "/ˌʌn.ɪkˈspek.tɪd/",
        "pos": "adjective",
        "example": "An unexpected twist changed the whole weekend."
      },
      {
        "word": "resilient",
        "meaning": "Able to bounce back steadily after setbacks.",
        "ipaUS": "/rɪˈzɪl.jənt/",
        "ipaUK": "/rɪˈzɪl.jənt/",
        "pos": "adjective",
        "example": "Resilient learners turn mistakes into stepping stones."
      }
    ],
    "syncedCaptions": [
      {
        "id": "GmnFb5eD23E_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"My Mom Is SO Cheap\", MSA (My Story Animated) walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "GmnFb5eD23E_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"courageous\" and \"discover\" to describe feelings and events."
      },
      {
        "id": "GmnFb5eD23E_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be resilient."
      },
      {
        "id": "GmnFb5eD23E_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_msa_4_1",
        "prompt": "Which channel hosts \"My Mom Is SO Cheap\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "MSA (My Story Animated) (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "MSA (My Story Animated) (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (MSA (My Story Animated))."
      },
      {
        "id": "vq_ch_msa_4_2",
        "prompt": "In \"My Mom Is SO Cheap\", why is paying attention to \"courageous\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Brave enough to face difficulty calmly\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Brave enough to face difficulty calmly\" inside the story scene",
        "hint": "Look at \"courageous\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_msa_4_3",
        "prompt": "After watching \"My Mom Is SO Cheap\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "courageous",
        "keywords": [
          "courageous",
          "courageous",
          "discover",
          "unexpected",
          "resilient",
          "cheap"
        ],
        "hint": "Try \"courageous\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"courageous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"courageous\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "courageous",
      "hint": "Brave enough to face difficulty calmly. (adjective, starts with \"C\")",
      "sentence": "Speaking truthfully took a courageous heart."
    }
  },
  {
    "id": "vid_ch_msa_Ii4Y5lsdWiU",
    "title": "Me And My Dad Traveling The World Together",
    "videoUrl": "https://www.youtube.com/watch?v=Ii4Y5lsdWiU",
    "posterImage": "https://i.ytimg.com/vi/Ii4Y5lsdWiU/hqdefault.jpg",
    "durationLabel": "14:29",
    "theme": "People & Relationships",
    "cefrBand": "B1-B2",
    "channelName": "MSA (My Story Animated)",
    "channelId": "ch_msa",
    "channelUrl": "https://www.youtube.com/@MSA.official",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Dramatic animated teen and young-adult stories featuring clear voiceovers and rich everyday dialogue. Episode: \"Me And My Dad Traveling The World Together\".",
    "keyVocab": [
      {
        "word": "courageous",
        "meaning": "Brave enough to face difficulty calmly.",
        "ipaUS": "/kəˈreɪ.dʒəs/",
        "ipaUK": "/kəˈreɪ.dʒəs/",
        "pos": "adjective",
        "example": "Speaking truthfully took a courageous heart."
      },
      {
        "word": "discover",
        "meaning": "To find out something surprising you did not know before.",
        "ipaUS": "/dɪˈskʌv.ɚ/",
        "ipaUK": "/dɪˈskʌv.ə/",
        "pos": "verb",
        "example": "She began to discover her hidden talent."
      },
      {
        "word": "unexpected",
        "meaning": "Happening suddenly without anyone predicting it.",
        "ipaUS": "/ˌʌn.ɪkˈspek.tɪd/",
        "ipaUK": "/ˌʌn.ɪkˈspek.tɪd/",
        "pos": "adjective",
        "example": "An unexpected twist changed the whole weekend."
      },
      {
        "word": "resilient",
        "meaning": "Able to bounce back steadily after setbacks.",
        "ipaUS": "/rɪˈzɪl.jənt/",
        "ipaUK": "/rɪˈzɪl.jənt/",
        "pos": "adjective",
        "example": "Resilient learners turn mistakes into stepping stones."
      }
    ],
    "syncedCaptions": [
      {
        "id": "Ii4Y5lsdWiU_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"Me And My Dad Traveling The World Together\", MSA (My Story Animated) walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "Ii4Y5lsdWiU_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"courageous\" and \"discover\" to describe feelings and events."
      },
      {
        "id": "Ii4Y5lsdWiU_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be resilient."
      },
      {
        "id": "Ii4Y5lsdWiU_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_msa_5_1",
        "prompt": "Which channel hosts \"Me And My Dad Traveling The World Together\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "MSA (My Story Animated) (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "MSA (My Story Animated) (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (MSA (My Story Animated))."
      },
      {
        "id": "vq_ch_msa_5_2",
        "prompt": "In \"Me And My Dad Traveling The World Together\", why is paying attention to \"discover\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"To find out something surprising you did not know before\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"To find out something surprising you did not know before\" inside the story scene",
        "hint": "Look at \"discover\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_msa_5_3",
        "prompt": "After watching \"Me And My Dad Traveling The World Together\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "discover",
        "keywords": [
          "discover",
          "courageous",
          "discover",
          "unexpected",
          "resilient",
          "traveling",
          "world",
          "together"
        ],
        "hint": "Try \"discover\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"courageous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"discover\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "discover",
      "hint": "To find out something surprising you did not know before. (verb, starts with \"D\")",
      "sentence": "She began to discover her hidden talent."
    }
  },
  {
    "id": "vid_ch_msa_GtVorjKSJdM",
    "title": "I Cut Off My Crazy Long, Shiny Hair to Change My Life",
    "videoUrl": "https://www.youtube.com/watch?v=GtVorjKSJdM",
    "posterImage": "https://i.ytimg.com/vi/GtVorjKSJdM/hqdefault.jpg",
    "durationLabel": "39:06",
    "theme": "People & Relationships",
    "cefrBand": "B1-B2",
    "channelName": "MSA (My Story Animated)",
    "channelId": "ch_msa",
    "channelUrl": "https://www.youtube.com/@MSA.official",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Dramatic animated teen and young-adult stories featuring clear voiceovers and rich everyday dialogue. Episode: \"I Cut Off My Crazy Long, Shiny Hair to Change My Life\".",
    "keyVocab": [
      {
        "word": "courageous",
        "meaning": "Brave enough to face difficulty calmly.",
        "ipaUS": "/kəˈreɪ.dʒəs/",
        "ipaUK": "/kəˈreɪ.dʒəs/",
        "pos": "adjective",
        "example": "Speaking truthfully took a courageous heart."
      },
      {
        "word": "discover",
        "meaning": "To find out something surprising you did not know before.",
        "ipaUS": "/dɪˈskʌv.ɚ/",
        "ipaUK": "/dɪˈskʌv.ə/",
        "pos": "verb",
        "example": "She began to discover her hidden talent."
      },
      {
        "word": "unexpected",
        "meaning": "Happening suddenly without anyone predicting it.",
        "ipaUS": "/ˌʌn.ɪkˈspek.tɪd/",
        "ipaUK": "/ˌʌn.ɪkˈspek.tɪd/",
        "pos": "adjective",
        "example": "An unexpected twist changed the whole weekend."
      },
      {
        "word": "resilient",
        "meaning": "Able to bounce back steadily after setbacks.",
        "ipaUS": "/rɪˈzɪl.jənt/",
        "ipaUK": "/rɪˈzɪl.jənt/",
        "pos": "adjective",
        "example": "Resilient learners turn mistakes into stepping stones."
      }
    ],
    "syncedCaptions": [
      {
        "id": "GtVorjKSJdM_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"I Cut Off My Crazy Long, Shiny Hair to Change My Life\", MSA (My Story Animated) walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "GtVorjKSJdM_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"courageous\" and \"discover\" to describe feelings and events."
      },
      {
        "id": "GtVorjKSJdM_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be resilient."
      },
      {
        "id": "GtVorjKSJdM_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_msa_6_1",
        "prompt": "Which channel hosts \"I Cut Off My Crazy Long, Shiny Hair to Change My Life\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "MSA (My Story Animated) (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "MSA (My Story Animated) (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (MSA (My Story Animated))."
      },
      {
        "id": "vq_ch_msa_6_2",
        "prompt": "In \"I Cut Off My Crazy Long, Shiny Hair to Change My Life\", why is paying attention to \"unexpected\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Happening suddenly without anyone predicting it\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Happening suddenly without anyone predicting it\" inside the story scene",
        "hint": "Look at \"unexpected\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_msa_6_3",
        "prompt": "After watching \"I Cut Off My Crazy Long, Shiny Hair to Change My Life\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "unexpected",
        "keywords": [
          "unexpected",
          "courageous",
          "discover",
          "unexpected",
          "resilient",
          "crazy",
          "long",
          "shiny",
          "hair",
          "change",
          "life"
        ],
        "hint": "Try \"unexpected\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"courageous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"unexpected\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "unexpected",
      "hint": "Happening suddenly without anyone predicting it. (adjective, starts with \"U\")",
      "sentence": "An unexpected twist changed the whole weekend."
    }
  },
  {
    "id": "vid_ch_msa_kLBMLt2-Y0k",
    "title": "I'm A secret Star",
    "videoUrl": "https://www.youtube.com/watch?v=kLBMLt2-Y0k",
    "posterImage": "https://i.ytimg.com/vi/kLBMLt2-Y0k/hqdefault.jpg",
    "durationLabel": "30:09",
    "theme": "People & Relationships",
    "cefrBand": "B1-B2",
    "channelName": "MSA (My Story Animated)",
    "channelId": "ch_msa",
    "channelUrl": "https://www.youtube.com/@MSA.official",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Dramatic animated teen and young-adult stories featuring clear voiceovers and rich everyday dialogue. Episode: \"I'm A secret Star\".",
    "keyVocab": [
      {
        "word": "courageous",
        "meaning": "Brave enough to face difficulty calmly.",
        "ipaUS": "/kəˈreɪ.dʒəs/",
        "ipaUK": "/kəˈreɪ.dʒəs/",
        "pos": "adjective",
        "example": "Speaking truthfully took a courageous heart."
      },
      {
        "word": "discover",
        "meaning": "To find out something surprising you did not know before.",
        "ipaUS": "/dɪˈskʌv.ɚ/",
        "ipaUK": "/dɪˈskʌv.ə/",
        "pos": "verb",
        "example": "She began to discover her hidden talent."
      },
      {
        "word": "unexpected",
        "meaning": "Happening suddenly without anyone predicting it.",
        "ipaUS": "/ˌʌn.ɪkˈspek.tɪd/",
        "ipaUK": "/ˌʌn.ɪkˈspek.tɪd/",
        "pos": "adjective",
        "example": "An unexpected twist changed the whole weekend."
      },
      {
        "word": "resilient",
        "meaning": "Able to bounce back steadily after setbacks.",
        "ipaUS": "/rɪˈzɪl.jənt/",
        "ipaUK": "/rɪˈzɪl.jənt/",
        "pos": "adjective",
        "example": "Resilient learners turn mistakes into stepping stones."
      }
    ],
    "syncedCaptions": [
      {
        "id": "kLBMLt2-Y0k_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"I'm A secret Star\", MSA (My Story Animated) walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "kLBMLt2-Y0k_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"courageous\" and \"discover\" to describe feelings and events."
      },
      {
        "id": "kLBMLt2-Y0k_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be resilient."
      },
      {
        "id": "kLBMLt2-Y0k_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_msa_7_1",
        "prompt": "Which channel hosts \"I'm A secret Star\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "MSA (My Story Animated) (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "MSA (My Story Animated) (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (MSA (My Story Animated))."
      },
      {
        "id": "vq_ch_msa_7_2",
        "prompt": "In \"I'm A secret Star\", why is paying attention to \"resilient\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Able to bounce back steadily after setbacks\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Able to bounce back steadily after setbacks\" inside the story scene",
        "hint": "Look at \"resilient\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_msa_7_3",
        "prompt": "After watching \"I'm A secret Star\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "resilient",
        "keywords": [
          "resilient",
          "courageous",
          "discover",
          "unexpected",
          "resilient",
          "secret",
          "star"
        ],
        "hint": "Try \"resilient\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"courageous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"resilient\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "resilient",
      "hint": "Able to bounce back steadily after setbacks. (adjective, starts with \"R\")",
      "sentence": "Resilient learners turn mistakes into stepping stones."
    }
  },
  {
    "id": "vid_ch_msa_zyNUr4LWfoc",
    "title": "No one has seen my real face",
    "videoUrl": "https://www.youtube.com/watch?v=zyNUr4LWfoc",
    "posterImage": "https://i.ytimg.com/vi/zyNUr4LWfoc/hqdefault.jpg",
    "durationLabel": "19:21",
    "theme": "People & Relationships",
    "cefrBand": "B1-B2",
    "channelName": "MSA (My Story Animated)",
    "channelId": "ch_msa",
    "channelUrl": "https://www.youtube.com/@MSA.official",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Dramatic animated teen and young-adult stories featuring clear voiceovers and rich everyday dialogue. Episode: \"No one has seen my real face\".",
    "keyVocab": [
      {
        "word": "courageous",
        "meaning": "Brave enough to face difficulty calmly.",
        "ipaUS": "/kəˈreɪ.dʒəs/",
        "ipaUK": "/kəˈreɪ.dʒəs/",
        "pos": "adjective",
        "example": "Speaking truthfully took a courageous heart."
      },
      {
        "word": "discover",
        "meaning": "To find out something surprising you did not know before.",
        "ipaUS": "/dɪˈskʌv.ɚ/",
        "ipaUK": "/dɪˈskʌv.ə/",
        "pos": "verb",
        "example": "She began to discover her hidden talent."
      },
      {
        "word": "unexpected",
        "meaning": "Happening suddenly without anyone predicting it.",
        "ipaUS": "/ˌʌn.ɪkˈspek.tɪd/",
        "ipaUK": "/ˌʌn.ɪkˈspek.tɪd/",
        "pos": "adjective",
        "example": "An unexpected twist changed the whole weekend."
      },
      {
        "word": "resilient",
        "meaning": "Able to bounce back steadily after setbacks.",
        "ipaUS": "/rɪˈzɪl.jənt/",
        "ipaUK": "/rɪˈzɪl.jənt/",
        "pos": "adjective",
        "example": "Resilient learners turn mistakes into stepping stones."
      }
    ],
    "syncedCaptions": [
      {
        "id": "zyNUr4LWfoc_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"No one has seen my real face\", MSA (My Story Animated) walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "zyNUr4LWfoc_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"courageous\" and \"discover\" to describe feelings and events."
      },
      {
        "id": "zyNUr4LWfoc_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be resilient."
      },
      {
        "id": "zyNUr4LWfoc_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_msa_8_1",
        "prompt": "Which channel hosts \"No one has seen my real face\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "MSA (My Story Animated) (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "MSA (My Story Animated) (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (MSA (My Story Animated))."
      },
      {
        "id": "vq_ch_msa_8_2",
        "prompt": "In \"No one has seen my real face\", why is paying attention to \"courageous\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Brave enough to face difficulty calmly\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Brave enough to face difficulty calmly\" inside the story scene",
        "hint": "Look at \"courageous\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_msa_8_3",
        "prompt": "After watching \"No one has seen my real face\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "courageous",
        "keywords": [
          "courageous",
          "courageous",
          "discover",
          "unexpected",
          "resilient",
          "seen",
          "real",
          "face"
        ],
        "hint": "Try \"courageous\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"courageous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"courageous\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "courageous",
      "hint": "Brave enough to face difficulty calmly. (adjective, starts with \"C\")",
      "sentence": "Speaking truthfully took a courageous heart."
    }
  },
  {
    "id": "vid_ch_msa_VboZg6a1XFo",
    "title": "They Appeared On My Door After Googling Myself",
    "videoUrl": "https://www.youtube.com/watch?v=VboZg6a1XFo",
    "posterImage": "https://i.ytimg.com/vi/VboZg6a1XFo/hqdefault.jpg",
    "durationLabel": "11:53",
    "theme": "People & Relationships",
    "cefrBand": "B1-B2",
    "channelName": "MSA (My Story Animated)",
    "channelId": "ch_msa",
    "channelUrl": "https://www.youtube.com/@MSA.official",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Dramatic animated teen and young-adult stories featuring clear voiceovers and rich everyday dialogue. Episode: \"They Appeared On My Door After Googling Myself\".",
    "keyVocab": [
      {
        "word": "courageous",
        "meaning": "Brave enough to face difficulty calmly.",
        "ipaUS": "/kəˈreɪ.dʒəs/",
        "ipaUK": "/kəˈreɪ.dʒəs/",
        "pos": "adjective",
        "example": "Speaking truthfully took a courageous heart."
      },
      {
        "word": "discover",
        "meaning": "To find out something surprising you did not know before.",
        "ipaUS": "/dɪˈskʌv.ɚ/",
        "ipaUK": "/dɪˈskʌv.ə/",
        "pos": "verb",
        "example": "She began to discover her hidden talent."
      },
      {
        "word": "unexpected",
        "meaning": "Happening suddenly without anyone predicting it.",
        "ipaUS": "/ˌʌn.ɪkˈspek.tɪd/",
        "ipaUK": "/ˌʌn.ɪkˈspek.tɪd/",
        "pos": "adjective",
        "example": "An unexpected twist changed the whole weekend."
      },
      {
        "word": "resilient",
        "meaning": "Able to bounce back steadily after setbacks.",
        "ipaUS": "/rɪˈzɪl.jənt/",
        "ipaUK": "/rɪˈzɪl.jənt/",
        "pos": "adjective",
        "example": "Resilient learners turn mistakes into stepping stones."
      }
    ],
    "syncedCaptions": [
      {
        "id": "VboZg6a1XFo_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"They Appeared On My Door After Googling Myself\", MSA (My Story Animated) walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "VboZg6a1XFo_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"courageous\" and \"discover\" to describe feelings and events."
      },
      {
        "id": "VboZg6a1XFo_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be resilient."
      },
      {
        "id": "VboZg6a1XFo_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_msa_9_1",
        "prompt": "Which channel hosts \"They Appeared On My Door After Googling Myself\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "MSA (My Story Animated) (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "MSA (My Story Animated) (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (MSA (My Story Animated))."
      },
      {
        "id": "vq_ch_msa_9_2",
        "prompt": "In \"They Appeared On My Door After Googling Myself\", why is paying attention to \"discover\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"To find out something surprising you did not know before\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"To find out something surprising you did not know before\" inside the story scene",
        "hint": "Look at \"discover\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_msa_9_3",
        "prompt": "After watching \"They Appeared On My Door After Googling Myself\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "discover",
        "keywords": [
          "discover",
          "courageous",
          "discover",
          "unexpected",
          "resilient",
          "they",
          "appeared",
          "door",
          "after",
          "googling",
          "myself"
        ],
        "hint": "Try \"discover\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"courageous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"discover\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "discover",
      "hint": "To find out something surprising you did not know before. (verb, starts with \"D\")",
      "sentence": "She began to discover her hidden talent."
    }
  },
  {
    "id": "vid_ch_msa_8qpeQllQ0wA",
    "title": "My Friend Made Me Rich",
    "videoUrl": "https://www.youtube.com/watch?v=8qpeQllQ0wA",
    "posterImage": "https://i.ytimg.com/vi/8qpeQllQ0wA/hqdefault.jpg",
    "durationLabel": "12:45",
    "theme": "People & Relationships",
    "cefrBand": "B1-B2",
    "channelName": "MSA (My Story Animated)",
    "channelId": "ch_msa",
    "channelUrl": "https://www.youtube.com/@MSA.official",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Dramatic animated teen and young-adult stories featuring clear voiceovers and rich everyday dialogue. Episode: \"My Friend Made Me Rich\".",
    "keyVocab": [
      {
        "word": "courageous",
        "meaning": "Brave enough to face difficulty calmly.",
        "ipaUS": "/kəˈreɪ.dʒəs/",
        "ipaUK": "/kəˈreɪ.dʒəs/",
        "pos": "adjective",
        "example": "Speaking truthfully took a courageous heart."
      },
      {
        "word": "discover",
        "meaning": "To find out something surprising you did not know before.",
        "ipaUS": "/dɪˈskʌv.ɚ/",
        "ipaUK": "/dɪˈskʌv.ə/",
        "pos": "verb",
        "example": "She began to discover her hidden talent."
      },
      {
        "word": "unexpected",
        "meaning": "Happening suddenly without anyone predicting it.",
        "ipaUS": "/ˌʌn.ɪkˈspek.tɪd/",
        "ipaUK": "/ˌʌn.ɪkˈspek.tɪd/",
        "pos": "adjective",
        "example": "An unexpected twist changed the whole weekend."
      },
      {
        "word": "resilient",
        "meaning": "Able to bounce back steadily after setbacks.",
        "ipaUS": "/rɪˈzɪl.jənt/",
        "ipaUK": "/rɪˈzɪl.jənt/",
        "pos": "adjective",
        "example": "Resilient learners turn mistakes into stepping stones."
      }
    ],
    "syncedCaptions": [
      {
        "id": "8qpeQllQ0wA_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"My Friend Made Me Rich\", MSA (My Story Animated) walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "8qpeQllQ0wA_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"courageous\" and \"discover\" to describe feelings and events."
      },
      {
        "id": "8qpeQllQ0wA_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be resilient."
      },
      {
        "id": "8qpeQllQ0wA_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_msa_10_1",
        "prompt": "Which channel hosts \"My Friend Made Me Rich\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "MSA (My Story Animated) (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "MSA (My Story Animated) (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (MSA (My Story Animated))."
      },
      {
        "id": "vq_ch_msa_10_2",
        "prompt": "In \"My Friend Made Me Rich\", why is paying attention to \"unexpected\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Happening suddenly without anyone predicting it\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Happening suddenly without anyone predicting it\" inside the story scene",
        "hint": "Look at \"unexpected\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_msa_10_3",
        "prompt": "After watching \"My Friend Made Me Rich\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "unexpected",
        "keywords": [
          "unexpected",
          "courageous",
          "discover",
          "unexpected",
          "resilient",
          "friend",
          "made",
          "rich"
        ],
        "hint": "Try \"unexpected\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"courageous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"unexpected\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "unexpected",
      "hint": "Happening suddenly without anyone predicting it. (adjective, starts with \"U\")",
      "sentence": "An unexpected twist changed the whole weekend."
    }
  },
  {
    "id": "vid_ch_msa_S_REUE9Mow0",
    "title": "The Richest Family In My Town Claims I'm Their Daughter",
    "videoUrl": "https://www.youtube.com/watch?v=S_REUE9Mow0",
    "posterImage": "https://i.ytimg.com/vi/S_REUE9Mow0/hqdefault.jpg",
    "durationLabel": "17:18",
    "theme": "People & Relationships",
    "cefrBand": "B1-B2",
    "channelName": "MSA (My Story Animated)",
    "channelId": "ch_msa",
    "channelUrl": "https://www.youtube.com/@MSA.official",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17"
    ],
    "description": "Dramatic animated teen and young-adult stories featuring clear voiceovers and rich everyday dialogue. Episode: \"The Richest Family In My Town Claims I'm Their Daughter\".",
    "keyVocab": [
      {
        "word": "courageous",
        "meaning": "Brave enough to face difficulty calmly.",
        "ipaUS": "/kəˈreɪ.dʒəs/",
        "ipaUK": "/kəˈreɪ.dʒəs/",
        "pos": "adjective",
        "example": "Speaking truthfully took a courageous heart."
      },
      {
        "word": "discover",
        "meaning": "To find out something surprising you did not know before.",
        "ipaUS": "/dɪˈskʌv.ɚ/",
        "ipaUK": "/dɪˈskʌv.ə/",
        "pos": "verb",
        "example": "She began to discover her hidden talent."
      },
      {
        "word": "unexpected",
        "meaning": "Happening suddenly without anyone predicting it.",
        "ipaUS": "/ˌʌn.ɪkˈspek.tɪd/",
        "ipaUK": "/ˌʌn.ɪkˈspek.tɪd/",
        "pos": "adjective",
        "example": "An unexpected twist changed the whole weekend."
      },
      {
        "word": "resilient",
        "meaning": "Able to bounce back steadily after setbacks.",
        "ipaUS": "/rɪˈzɪl.jənt/",
        "ipaUK": "/rɪˈzɪl.jənt/",
        "pos": "adjective",
        "example": "Resilient learners turn mistakes into stepping stones."
      }
    ],
    "syncedCaptions": [
      {
        "id": "S_REUE9Mow0_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"The Richest Family In My Town Claims I'm Their Daughter\", MSA (My Story Animated) walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "S_REUE9Mow0_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"courageous\" and \"discover\" to describe feelings and events."
      },
      {
        "id": "S_REUE9Mow0_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be resilient."
      },
      {
        "id": "S_REUE9Mow0_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_msa_11_1",
        "prompt": "Which channel hosts \"The Richest Family In My Town Claims I'm Their Daughter\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "MSA (My Story Animated) (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "MSA (My Story Animated) (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (MSA (My Story Animated))."
      },
      {
        "id": "vq_ch_msa_11_2",
        "prompt": "In \"The Richest Family In My Town Claims I'm Their Daughter\", why is paying attention to \"resilient\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Able to bounce back steadily after setbacks\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Able to bounce back steadily after setbacks\" inside the story scene",
        "hint": "Look at \"resilient\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_msa_11_3",
        "prompt": "After watching \"The Richest Family In My Town Claims I'm Their Daughter\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "resilient",
        "keywords": [
          "resilient",
          "courageous",
          "discover",
          "unexpected",
          "resilient",
          "richest",
          "family",
          "town",
          "claims",
          "their",
          "daughter"
        ],
        "hint": "Try \"resilient\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"courageous\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"resilient\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "resilient",
      "hint": "Able to bounce back steadily after setbacks. (adjective, starts with \"R\")",
      "sentence": "Resilient learners turn mistakes into stepping stones."
    }
  },
  {
    "id": "vid_ch_ted_ed_MQu7DEhpr-8",
    "title": "Japan's scariest ghost story - Kit Brooks",
    "videoUrl": "https://www.youtube.com/watch?v=MQu7DEhpr-8",
    "posterImage": "https://i.ytimg.com/vi/MQu7DEhpr-8/hqdefault.jpg",
    "durationLabel": "6:02",
    "theme": "School & Learning",
    "cefrBand": "B1-B2",
    "channelName": "TED-Ed",
    "channelId": "ch_ted_ed",
    "channelUrl": "https://www.youtube.com/@TEDEd",
    "targetTrack": "all",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "High-quality animated short stories about history, science, animals, and culture with richer vocabulary. Episode: \"Japan's scariest ghost story - Kit Brooks\".",
    "keyVocab": [
      {
        "word": "origin",
        "meaning": "The point or time where something first began.",
        "ipaUS": "/ˈɔːr.ə.dʒɪn/",
        "ipaUK": "/ˈɒr.ɪ.dʒɪn/",
        "pos": "noun",
        "example": "Historians traced the origin of chocolate to ancient farms."
      },
      {
        "word": "evidence",
        "meaning": "Real clues and facts that prove an idea is true.",
        "ipaUS": "/ˈev.ə.dəns/",
        "ipaUK": "/ˈev.ɪ.dəns/",
        "pos": "noun",
        "example": "Scientists gathered evidence from ancient artifacts."
      },
      {
        "word": "transform",
        "meaning": "To change the shape, habit, or purpose of something completely.",
        "ipaUS": "/trænsˈfɔːrm/",
        "ipaUK": "/trænsˈfɔːm/",
        "pos": "verb",
        "example": "One clever invention can transform daily life."
      },
      {
        "word": "tradition",
        "meaning": "A custom or story passed down across generations.",
        "ipaUS": "/trəˈdɪʃ.ən/",
        "ipaUK": "/trəˈdɪʃ.ən/",
        "pos": "noun",
        "example": "Oral storytelling remains a treasured tradition worldwide."
      }
    ],
    "syncedCaptions": [
      {
        "id": "MQu7DEhpr-8_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"Japan's scariest ghost story - Kit Brooks\", TED-Ed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "MQu7DEhpr-8_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"origin\" and \"evidence\" to describe feelings and events."
      },
      {
        "id": "MQu7DEhpr-8_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be tradition."
      },
      {
        "id": "MQu7DEhpr-8_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_ted_ed_0_1",
        "prompt": "Which channel hosts \"Japan's scariest ghost story - Kit Brooks\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TED-Ed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TED-Ed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (TED-Ed)."
      },
      {
        "id": "vq_ch_ted_ed_0_2",
        "prompt": "In \"Japan's scariest ghost story - Kit Brooks\", why is paying attention to \"origin\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"The point or time where something first began\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"The point or time where something first began\" inside the story scene",
        "hint": "Look at \"origin\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_ted_ed_0_3",
        "prompt": "After watching \"Japan's scariest ghost story - Kit Brooks\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "origin",
        "keywords": [
          "origin",
          "origin",
          "evidence",
          "transform",
          "tradition",
          "japan",
          "scariest",
          "ghost",
          "story",
          "brooks"
        ],
        "hint": "Try \"origin\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"origin\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"origin\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "origin",
      "hint": "The point or time where something first began. (noun, starts with \"O\")",
      "sentence": "Historians traced the origin of chocolate to ancient farms."
    }
  },
  {
    "id": "vid_ch_ted_ed_JOs-q7rXqdk",
    "title": "4 ways to tell a great story",
    "videoUrl": "https://www.youtube.com/watch?v=JOs-q7rXqdk",
    "posterImage": "https://i.ytimg.com/vi/JOs-q7rXqdk/hqdefault.jpg",
    "durationLabel": "5:06",
    "theme": "School & Learning",
    "cefrBand": "B1-B2",
    "channelName": "TED-Ed",
    "channelId": "ch_ted_ed",
    "channelUrl": "https://www.youtube.com/@TEDEd",
    "targetTrack": "all",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "High-quality animated short stories about history, science, animals, and culture with richer vocabulary. Episode: \"4 ways to tell a great story\".",
    "keyVocab": [
      {
        "word": "origin",
        "meaning": "The point or time where something first began.",
        "ipaUS": "/ˈɔːr.ə.dʒɪn/",
        "ipaUK": "/ˈɒr.ɪ.dʒɪn/",
        "pos": "noun",
        "example": "Historians traced the origin of chocolate to ancient farms."
      },
      {
        "word": "evidence",
        "meaning": "Real clues and facts that prove an idea is true.",
        "ipaUS": "/ˈev.ə.dəns/",
        "ipaUK": "/ˈev.ɪ.dəns/",
        "pos": "noun",
        "example": "Scientists gathered evidence from ancient artifacts."
      },
      {
        "word": "transform",
        "meaning": "To change the shape, habit, or purpose of something completely.",
        "ipaUS": "/trænsˈfɔːrm/",
        "ipaUK": "/trænsˈfɔːm/",
        "pos": "verb",
        "example": "One clever invention can transform daily life."
      },
      {
        "word": "tradition",
        "meaning": "A custom or story passed down across generations.",
        "ipaUS": "/trəˈdɪʃ.ən/",
        "ipaUK": "/trəˈdɪʃ.ən/",
        "pos": "noun",
        "example": "Oral storytelling remains a treasured tradition worldwide."
      }
    ],
    "syncedCaptions": [
      {
        "id": "JOs-q7rXqdk_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"4 ways to tell a great story\", TED-Ed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "JOs-q7rXqdk_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"origin\" and \"evidence\" to describe feelings and events."
      },
      {
        "id": "JOs-q7rXqdk_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be tradition."
      },
      {
        "id": "JOs-q7rXqdk_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_ted_ed_1_1",
        "prompt": "Which channel hosts \"4 ways to tell a great story\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TED-Ed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TED-Ed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (TED-Ed)."
      },
      {
        "id": "vq_ch_ted_ed_1_2",
        "prompt": "In \"4 ways to tell a great story\", why is paying attention to \"evidence\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Real clues and facts that prove an idea is true\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Real clues and facts that prove an idea is true\" inside the story scene",
        "hint": "Look at \"evidence\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_ted_ed_1_3",
        "prompt": "After watching \"4 ways to tell a great story\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "evidence",
        "keywords": [
          "evidence",
          "origin",
          "evidence",
          "transform",
          "tradition",
          "ways",
          "tell",
          "great",
          "story"
        ],
        "hint": "Try \"evidence\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"origin\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"evidence\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "evidence",
      "hint": "Real clues and facts that prove an idea is true. (noun, starts with \"E\")",
      "sentence": "Scientists gathered evidence from ancient artifacts."
    }
  },
  {
    "id": "vid_ch_ted_ed_YeB-1F-UKO0",
    "title": "A brief history of chess - Alex Gendler",
    "videoUrl": "https://www.youtube.com/watch?v=YeB-1F-UKO0",
    "posterImage": "https://i.ytimg.com/vi/YeB-1F-UKO0/hqdefault.jpg",
    "durationLabel": "5:40",
    "theme": "School & Learning",
    "cefrBand": "B1-B2",
    "channelName": "TED-Ed",
    "channelId": "ch_ted_ed",
    "channelUrl": "https://www.youtube.com/@TEDEd",
    "targetTrack": "all",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "High-quality animated short stories about history, science, animals, and culture with richer vocabulary. Episode: \"A brief history of chess - Alex Gendler\".",
    "keyVocab": [
      {
        "word": "origin",
        "meaning": "The point or time where something first began.",
        "ipaUS": "/ˈɔːr.ə.dʒɪn/",
        "ipaUK": "/ˈɒr.ɪ.dʒɪn/",
        "pos": "noun",
        "example": "Historians traced the origin of chocolate to ancient farms."
      },
      {
        "word": "evidence",
        "meaning": "Real clues and facts that prove an idea is true.",
        "ipaUS": "/ˈev.ə.dəns/",
        "ipaUK": "/ˈev.ɪ.dəns/",
        "pos": "noun",
        "example": "Scientists gathered evidence from ancient artifacts."
      },
      {
        "word": "transform",
        "meaning": "To change the shape, habit, or purpose of something completely.",
        "ipaUS": "/trænsˈfɔːrm/",
        "ipaUK": "/trænsˈfɔːm/",
        "pos": "verb",
        "example": "One clever invention can transform daily life."
      },
      {
        "word": "tradition",
        "meaning": "A custom or story passed down across generations.",
        "ipaUS": "/trəˈdɪʃ.ən/",
        "ipaUK": "/trəˈdɪʃ.ən/",
        "pos": "noun",
        "example": "Oral storytelling remains a treasured tradition worldwide."
      }
    ],
    "syncedCaptions": [
      {
        "id": "YeB-1F-UKO0_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"A brief history of chess - Alex Gendler\", TED-Ed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "YeB-1F-UKO0_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"origin\" and \"evidence\" to describe feelings and events."
      },
      {
        "id": "YeB-1F-UKO0_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be tradition."
      },
      {
        "id": "YeB-1F-UKO0_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_ted_ed_2_1",
        "prompt": "Which channel hosts \"A brief history of chess - Alex Gendler\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TED-Ed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TED-Ed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (TED-Ed)."
      },
      {
        "id": "vq_ch_ted_ed_2_2",
        "prompt": "In \"A brief history of chess - Alex Gendler\", why is paying attention to \"transform\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"To change the shape, habit, or purpose of something completely\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"To change the shape, habit, or purpose of something completely\" inside the story scene",
        "hint": "Look at \"transform\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_ted_ed_2_3",
        "prompt": "After watching \"A brief history of chess - Alex Gendler\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "transform",
        "keywords": [
          "transform",
          "origin",
          "evidence",
          "transform",
          "tradition",
          "brief",
          "history",
          "chess",
          "alex",
          "gendler"
        ],
        "hint": "Try \"transform\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"origin\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"transform\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "transform",
      "hint": "To change the shape, habit, or purpose of something completely. (verb, starts with \"T\")",
      "sentence": "One clever invention can transform daily life."
    }
  },
  {
    "id": "vid_ch_ted_ed_i6teBcfKpik",
    "title": "The history of the world according to corn - Chris A. Kniesly",
    "videoUrl": "https://www.youtube.com/watch?v=i6teBcfKpik",
    "posterImage": "https://i.ytimg.com/vi/i6teBcfKpik/hqdefault.jpg",
    "durationLabel": "5:23",
    "theme": "School & Learning",
    "cefrBand": "B1-B2",
    "channelName": "TED-Ed",
    "channelId": "ch_ted_ed",
    "channelUrl": "https://www.youtube.com/@TEDEd",
    "targetTrack": "all",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "High-quality animated short stories about history, science, animals, and culture with richer vocabulary. Episode: \"The history of the world according to corn - Chris A. Kniesly\".",
    "keyVocab": [
      {
        "word": "origin",
        "meaning": "The point or time where something first began.",
        "ipaUS": "/ˈɔːr.ə.dʒɪn/",
        "ipaUK": "/ˈɒr.ɪ.dʒɪn/",
        "pos": "noun",
        "example": "Historians traced the origin of chocolate to ancient farms."
      },
      {
        "word": "evidence",
        "meaning": "Real clues and facts that prove an idea is true.",
        "ipaUS": "/ˈev.ə.dəns/",
        "ipaUK": "/ˈev.ɪ.dəns/",
        "pos": "noun",
        "example": "Scientists gathered evidence from ancient artifacts."
      },
      {
        "word": "transform",
        "meaning": "To change the shape, habit, or purpose of something completely.",
        "ipaUS": "/trænsˈfɔːrm/",
        "ipaUK": "/trænsˈfɔːm/",
        "pos": "verb",
        "example": "One clever invention can transform daily life."
      },
      {
        "word": "tradition",
        "meaning": "A custom or story passed down across generations.",
        "ipaUS": "/trəˈdɪʃ.ən/",
        "ipaUK": "/trəˈdɪʃ.ən/",
        "pos": "noun",
        "example": "Oral storytelling remains a treasured tradition worldwide."
      }
    ],
    "syncedCaptions": [
      {
        "id": "i6teBcfKpik_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"The history of the world according to corn - Chris A. Kniesly\", TED-Ed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "i6teBcfKpik_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"origin\" and \"evidence\" to describe feelings and events."
      },
      {
        "id": "i6teBcfKpik_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be tradition."
      },
      {
        "id": "i6teBcfKpik_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_ted_ed_3_1",
        "prompt": "Which channel hosts \"The history of the world according to corn - Chris A. Kniesly\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TED-Ed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TED-Ed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (TED-Ed)."
      },
      {
        "id": "vq_ch_ted_ed_3_2",
        "prompt": "In \"The history of the world according to corn - Chris A. Kniesly\", why is paying attention to \"tradition\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A custom or story passed down across generations\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A custom or story passed down across generations\" inside the story scene",
        "hint": "Look at \"tradition\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_ted_ed_3_3",
        "prompt": "After watching \"The history of the world according to corn - Chris A. Kniesly\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "tradition",
        "keywords": [
          "tradition",
          "origin",
          "evidence",
          "transform",
          "tradition",
          "history",
          "world",
          "according",
          "corn",
          "chris",
          "kniesly"
        ],
        "hint": "Try \"tradition\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"origin\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"tradition\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "tradition",
      "hint": "A custom or story passed down across generations. (noun, starts with \"T\")",
      "sentence": "Oral storytelling remains a treasured tradition worldwide."
    }
  },
  {
    "id": "vid_ch_ted_ed_Jsj-hDW9bS8",
    "title": "The history of the world according to cats - Eva-Maria Geigl",
    "videoUrl": "https://www.youtube.com/watch?v=Jsj-hDW9bS8",
    "posterImage": "https://i.ytimg.com/vi/Jsj-hDW9bS8/hqdefault.jpg",
    "durationLabel": "4:35",
    "theme": "School & Learning",
    "cefrBand": "B1-B2",
    "channelName": "TED-Ed",
    "channelId": "ch_ted_ed",
    "channelUrl": "https://www.youtube.com/@TEDEd",
    "targetTrack": "all",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "High-quality animated short stories about history, science, animals, and culture with richer vocabulary. Episode: \"The history of the world according to cats - Eva-Maria Geigl\".",
    "keyVocab": [
      {
        "word": "origin",
        "meaning": "The point or time where something first began.",
        "ipaUS": "/ˈɔːr.ə.dʒɪn/",
        "ipaUK": "/ˈɒr.ɪ.dʒɪn/",
        "pos": "noun",
        "example": "Historians traced the origin of chocolate to ancient farms."
      },
      {
        "word": "evidence",
        "meaning": "Real clues and facts that prove an idea is true.",
        "ipaUS": "/ˈev.ə.dəns/",
        "ipaUK": "/ˈev.ɪ.dəns/",
        "pos": "noun",
        "example": "Scientists gathered evidence from ancient artifacts."
      },
      {
        "word": "transform",
        "meaning": "To change the shape, habit, or purpose of something completely.",
        "ipaUS": "/trænsˈfɔːrm/",
        "ipaUK": "/trænsˈfɔːm/",
        "pos": "verb",
        "example": "One clever invention can transform daily life."
      },
      {
        "word": "tradition",
        "meaning": "A custom or story passed down across generations.",
        "ipaUS": "/trəˈdɪʃ.ən/",
        "ipaUK": "/trəˈdɪʃ.ən/",
        "pos": "noun",
        "example": "Oral storytelling remains a treasured tradition worldwide."
      }
    ],
    "syncedCaptions": [
      {
        "id": "Jsj-hDW9bS8_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"The history of the world according to cats - Eva-Maria Geigl\", TED-Ed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "Jsj-hDW9bS8_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"origin\" and \"evidence\" to describe feelings and events."
      },
      {
        "id": "Jsj-hDW9bS8_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be tradition."
      },
      {
        "id": "Jsj-hDW9bS8_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_ted_ed_4_1",
        "prompt": "Which channel hosts \"The history of the world according to cats - Eva-Maria Geigl\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TED-Ed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TED-Ed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (TED-Ed)."
      },
      {
        "id": "vq_ch_ted_ed_4_2",
        "prompt": "In \"The history of the world according to cats - Eva-Maria Geigl\", why is paying attention to \"origin\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"The point or time where something first began\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"The point or time where something first began\" inside the story scene",
        "hint": "Look at \"origin\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_ted_ed_4_3",
        "prompt": "After watching \"The history of the world according to cats - Eva-Maria Geigl\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "origin",
        "keywords": [
          "origin",
          "origin",
          "evidence",
          "transform",
          "tradition",
          "history",
          "world",
          "according",
          "cats",
          "maria",
          "geigl"
        ],
        "hint": "Try \"origin\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"origin\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"origin\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "origin",
      "hint": "The point or time where something first began. (noun, starts with \"O\")",
      "sentence": "Historians traced the origin of chocolate to ancient farms."
    }
  },
  {
    "id": "vid_ch_ted_ed_ibjUpk9Iagk",
    "title": "The history of chocolate - Deanna Pucciarelli",
    "videoUrl": "https://www.youtube.com/watch?v=ibjUpk9Iagk",
    "posterImage": "https://i.ytimg.com/vi/ibjUpk9Iagk/hqdefault.jpg",
    "durationLabel": "4:41",
    "theme": "School & Learning",
    "cefrBand": "B1-B2",
    "channelName": "TED-Ed",
    "channelId": "ch_ted_ed",
    "channelUrl": "https://www.youtube.com/@TEDEd",
    "targetTrack": "all",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "High-quality animated short stories about history, science, animals, and culture with richer vocabulary. Episode: \"The history of chocolate - Deanna Pucciarelli\".",
    "keyVocab": [
      {
        "word": "origin",
        "meaning": "The point or time where something first began.",
        "ipaUS": "/ˈɔːr.ə.dʒɪn/",
        "ipaUK": "/ˈɒr.ɪ.dʒɪn/",
        "pos": "noun",
        "example": "Historians traced the origin of chocolate to ancient farms."
      },
      {
        "word": "evidence",
        "meaning": "Real clues and facts that prove an idea is true.",
        "ipaUS": "/ˈev.ə.dəns/",
        "ipaUK": "/ˈev.ɪ.dəns/",
        "pos": "noun",
        "example": "Scientists gathered evidence from ancient artifacts."
      },
      {
        "word": "transform",
        "meaning": "To change the shape, habit, or purpose of something completely.",
        "ipaUS": "/trænsˈfɔːrm/",
        "ipaUK": "/trænsˈfɔːm/",
        "pos": "verb",
        "example": "One clever invention can transform daily life."
      },
      {
        "word": "tradition",
        "meaning": "A custom or story passed down across generations.",
        "ipaUS": "/trəˈdɪʃ.ən/",
        "ipaUK": "/trəˈdɪʃ.ən/",
        "pos": "noun",
        "example": "Oral storytelling remains a treasured tradition worldwide."
      }
    ],
    "syncedCaptions": [
      {
        "id": "ibjUpk9Iagk_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"The history of chocolate - Deanna Pucciarelli\", TED-Ed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "ibjUpk9Iagk_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"origin\" and \"evidence\" to describe feelings and events."
      },
      {
        "id": "ibjUpk9Iagk_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be tradition."
      },
      {
        "id": "ibjUpk9Iagk_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_ted_ed_5_1",
        "prompt": "Which channel hosts \"The history of chocolate - Deanna Pucciarelli\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TED-Ed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TED-Ed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (TED-Ed)."
      },
      {
        "id": "vq_ch_ted_ed_5_2",
        "prompt": "In \"The history of chocolate - Deanna Pucciarelli\", why is paying attention to \"evidence\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Real clues and facts that prove an idea is true\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Real clues and facts that prove an idea is true\" inside the story scene",
        "hint": "Look at \"evidence\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_ted_ed_5_3",
        "prompt": "After watching \"The history of chocolate - Deanna Pucciarelli\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "evidence",
        "keywords": [
          "evidence",
          "origin",
          "evidence",
          "transform",
          "tradition",
          "history",
          "chocolate",
          "deanna",
          "pucciarelli"
        ],
        "hint": "Try \"evidence\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"origin\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"evidence\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "evidence",
      "hint": "Real clues and facts that prove an idea is true. (noun, starts with \"E\")",
      "sentence": "Scientists gathered evidence from ancient artifacts."
    }
  },
  {
    "id": "vid_ch_ted_ed_8_KWmzLObQ4",
    "title": "A brief history of dogs - David Ian Howe",
    "videoUrl": "https://www.youtube.com/watch?v=8_KWmzLObQ4",
    "posterImage": "https://i.ytimg.com/vi/8_KWmzLObQ4/hqdefault.jpg",
    "durationLabel": "4:59",
    "theme": "School & Learning",
    "cefrBand": "B1-B2",
    "channelName": "TED-Ed",
    "channelId": "ch_ted_ed",
    "channelUrl": "https://www.youtube.com/@TEDEd",
    "targetTrack": "all",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "High-quality animated short stories about history, science, animals, and culture with richer vocabulary. Episode: \"A brief history of dogs - David Ian Howe\".",
    "keyVocab": [
      {
        "word": "origin",
        "meaning": "The point or time where something first began.",
        "ipaUS": "/ˈɔːr.ə.dʒɪn/",
        "ipaUK": "/ˈɒr.ɪ.dʒɪn/",
        "pos": "noun",
        "example": "Historians traced the origin of chocolate to ancient farms."
      },
      {
        "word": "evidence",
        "meaning": "Real clues and facts that prove an idea is true.",
        "ipaUS": "/ˈev.ə.dəns/",
        "ipaUK": "/ˈev.ɪ.dəns/",
        "pos": "noun",
        "example": "Scientists gathered evidence from ancient artifacts."
      },
      {
        "word": "transform",
        "meaning": "To change the shape, habit, or purpose of something completely.",
        "ipaUS": "/trænsˈfɔːrm/",
        "ipaUK": "/trænsˈfɔːm/",
        "pos": "verb",
        "example": "One clever invention can transform daily life."
      },
      {
        "word": "tradition",
        "meaning": "A custom or story passed down across generations.",
        "ipaUS": "/trəˈdɪʃ.ən/",
        "ipaUK": "/trəˈdɪʃ.ən/",
        "pos": "noun",
        "example": "Oral storytelling remains a treasured tradition worldwide."
      }
    ],
    "syncedCaptions": [
      {
        "id": "8_KWmzLObQ4_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"A brief history of dogs - David Ian Howe\", TED-Ed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "8_KWmzLObQ4_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"origin\" and \"evidence\" to describe feelings and events."
      },
      {
        "id": "8_KWmzLObQ4_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be tradition."
      },
      {
        "id": "8_KWmzLObQ4_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_ted_ed_6_1",
        "prompt": "Which channel hosts \"A brief history of dogs - David Ian Howe\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TED-Ed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TED-Ed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (TED-Ed)."
      },
      {
        "id": "vq_ch_ted_ed_6_2",
        "prompt": "In \"A brief history of dogs - David Ian Howe\", why is paying attention to \"transform\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"To change the shape, habit, or purpose of something completely\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"To change the shape, habit, or purpose of something completely\" inside the story scene",
        "hint": "Look at \"transform\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_ted_ed_6_3",
        "prompt": "After watching \"A brief history of dogs - David Ian Howe\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "transform",
        "keywords": [
          "transform",
          "origin",
          "evidence",
          "transform",
          "tradition",
          "brief",
          "history",
          "dogs",
          "david",
          "howe"
        ],
        "hint": "Try \"transform\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"origin\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"transform\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "transform",
      "hint": "To change the shape, habit, or purpose of something completely. (verb, starts with \"T\")",
      "sentence": "One clever invention can transform daily life."
    }
  },
  {
    "id": "vid_ch_ted_ed_KsuesiVJgtI",
    "title": "History through the eyes of a chicken - Chris A. Kniesly",
    "videoUrl": "https://www.youtube.com/watch?v=KsuesiVJgtI",
    "posterImage": "https://i.ytimg.com/vi/KsuesiVJgtI/hqdefault.jpg",
    "durationLabel": "5:12",
    "theme": "School & Learning",
    "cefrBand": "B1-B2",
    "channelName": "TED-Ed",
    "channelId": "ch_ted_ed",
    "channelUrl": "https://www.youtube.com/@TEDEd",
    "targetTrack": "all",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "High-quality animated short stories about history, science, animals, and culture with richer vocabulary. Episode: \"History through the eyes of a chicken - Chris A. Kniesly\".",
    "keyVocab": [
      {
        "word": "origin",
        "meaning": "The point or time where something first began.",
        "ipaUS": "/ˈɔːr.ə.dʒɪn/",
        "ipaUK": "/ˈɒr.ɪ.dʒɪn/",
        "pos": "noun",
        "example": "Historians traced the origin of chocolate to ancient farms."
      },
      {
        "word": "evidence",
        "meaning": "Real clues and facts that prove an idea is true.",
        "ipaUS": "/ˈev.ə.dəns/",
        "ipaUK": "/ˈev.ɪ.dəns/",
        "pos": "noun",
        "example": "Scientists gathered evidence from ancient artifacts."
      },
      {
        "word": "transform",
        "meaning": "To change the shape, habit, or purpose of something completely.",
        "ipaUS": "/trænsˈfɔːrm/",
        "ipaUK": "/trænsˈfɔːm/",
        "pos": "verb",
        "example": "One clever invention can transform daily life."
      },
      {
        "word": "tradition",
        "meaning": "A custom or story passed down across generations.",
        "ipaUS": "/trəˈdɪʃ.ən/",
        "ipaUK": "/trəˈdɪʃ.ən/",
        "pos": "noun",
        "example": "Oral storytelling remains a treasured tradition worldwide."
      }
    ],
    "syncedCaptions": [
      {
        "id": "KsuesiVJgtI_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"History through the eyes of a chicken - Chris A. Kniesly\", TED-Ed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "KsuesiVJgtI_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"origin\" and \"evidence\" to describe feelings and events."
      },
      {
        "id": "KsuesiVJgtI_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be tradition."
      },
      {
        "id": "KsuesiVJgtI_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_ted_ed_7_1",
        "prompt": "Which channel hosts \"History through the eyes of a chicken - Chris A. Kniesly\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TED-Ed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TED-Ed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (TED-Ed)."
      },
      {
        "id": "vq_ch_ted_ed_7_2",
        "prompt": "In \"History through the eyes of a chicken - Chris A. Kniesly\", why is paying attention to \"tradition\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A custom or story passed down across generations\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A custom or story passed down across generations\" inside the story scene",
        "hint": "Look at \"tradition\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_ted_ed_7_3",
        "prompt": "After watching \"History through the eyes of a chicken - Chris A. Kniesly\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "tradition",
        "keywords": [
          "tradition",
          "origin",
          "evidence",
          "transform",
          "tradition",
          "history",
          "through",
          "eyes",
          "chicken",
          "chris",
          "kniesly"
        ],
        "hint": "Try \"tradition\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"origin\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"tradition\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "tradition",
      "hint": "A custom or story passed down across generations. (noun, starts with \"T\")",
      "sentence": "Oral storytelling remains a treasured tradition worldwide."
    }
  },
  {
    "id": "vid_ch_ted_ed_aob7rM5PV5A",
    "title": "What toys have kids played with throughout history?",
    "videoUrl": "https://www.youtube.com/watch?v=aob7rM5PV5A",
    "posterImage": "https://i.ytimg.com/vi/aob7rM5PV5A/hqdefault.jpg",
    "durationLabel": "5:22",
    "theme": "School & Learning",
    "cefrBand": "B1-B2",
    "channelName": "TED-Ed",
    "channelId": "ch_ted_ed",
    "channelUrl": "https://www.youtube.com/@TEDEd",
    "targetTrack": "all",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "High-quality animated short stories about history, science, animals, and culture with richer vocabulary. Episode: \"What toys have kids played with throughout history?\".",
    "keyVocab": [
      {
        "word": "origin",
        "meaning": "The point or time where something first began.",
        "ipaUS": "/ˈɔːr.ə.dʒɪn/",
        "ipaUK": "/ˈɒr.ɪ.dʒɪn/",
        "pos": "noun",
        "example": "Historians traced the origin of chocolate to ancient farms."
      },
      {
        "word": "evidence",
        "meaning": "Real clues and facts that prove an idea is true.",
        "ipaUS": "/ˈev.ə.dəns/",
        "ipaUK": "/ˈev.ɪ.dəns/",
        "pos": "noun",
        "example": "Scientists gathered evidence from ancient artifacts."
      },
      {
        "word": "transform",
        "meaning": "To change the shape, habit, or purpose of something completely.",
        "ipaUS": "/trænsˈfɔːrm/",
        "ipaUK": "/trænsˈfɔːm/",
        "pos": "verb",
        "example": "One clever invention can transform daily life."
      },
      {
        "word": "tradition",
        "meaning": "A custom or story passed down across generations.",
        "ipaUS": "/trəˈdɪʃ.ən/",
        "ipaUK": "/trəˈdɪʃ.ən/",
        "pos": "noun",
        "example": "Oral storytelling remains a treasured tradition worldwide."
      }
    ],
    "syncedCaptions": [
      {
        "id": "aob7rM5PV5A_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"What toys have kids played with throughout history?\", TED-Ed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "aob7rM5PV5A_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"origin\" and \"evidence\" to describe feelings and events."
      },
      {
        "id": "aob7rM5PV5A_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be tradition."
      },
      {
        "id": "aob7rM5PV5A_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_ted_ed_8_1",
        "prompt": "Which channel hosts \"What toys have kids played with throughout history?\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TED-Ed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TED-Ed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (TED-Ed)."
      },
      {
        "id": "vq_ch_ted_ed_8_2",
        "prompt": "In \"What toys have kids played with throughout history?\", why is paying attention to \"origin\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"The point or time where something first began\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"The point or time where something first began\" inside the story scene",
        "hint": "Look at \"origin\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_ted_ed_8_3",
        "prompt": "After watching \"What toys have kids played with throughout history?\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "origin",
        "keywords": [
          "origin",
          "origin",
          "evidence",
          "transform",
          "tradition",
          "what",
          "toys",
          "have",
          "kids",
          "played",
          "with",
          "throughout",
          "history"
        ],
        "hint": "Try \"origin\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"origin\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"origin\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "origin",
      "hint": "The point or time where something first began. (noun, starts with \"O\")",
      "sentence": "Historians traced the origin of chocolate to ancient farms."
    }
  },
  {
    "id": "vid_ch_ted_ed_LaLvVc1sS20",
    "title": "The history of tea - Shunan Teng",
    "videoUrl": "https://www.youtube.com/watch?v=LaLvVc1sS20",
    "posterImage": "https://i.ytimg.com/vi/LaLvVc1sS20/hqdefault.jpg",
    "durationLabel": "4:58",
    "theme": "School & Learning",
    "cefrBand": "B1-B2",
    "channelName": "TED-Ed",
    "channelId": "ch_ted_ed",
    "channelUrl": "https://www.youtube.com/@TEDEd",
    "targetTrack": "all",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "High-quality animated short stories about history, science, animals, and culture with richer vocabulary. Episode: \"The history of tea - Shunan Teng\".",
    "keyVocab": [
      {
        "word": "origin",
        "meaning": "The point or time where something first began.",
        "ipaUS": "/ˈɔːr.ə.dʒɪn/",
        "ipaUK": "/ˈɒr.ɪ.dʒɪn/",
        "pos": "noun",
        "example": "Historians traced the origin of chocolate to ancient farms."
      },
      {
        "word": "evidence",
        "meaning": "Real clues and facts that prove an idea is true.",
        "ipaUS": "/ˈev.ə.dəns/",
        "ipaUK": "/ˈev.ɪ.dəns/",
        "pos": "noun",
        "example": "Scientists gathered evidence from ancient artifacts."
      },
      {
        "word": "transform",
        "meaning": "To change the shape, habit, or purpose of something completely.",
        "ipaUS": "/trænsˈfɔːrm/",
        "ipaUK": "/trænsˈfɔːm/",
        "pos": "verb",
        "example": "One clever invention can transform daily life."
      },
      {
        "word": "tradition",
        "meaning": "A custom or story passed down across generations.",
        "ipaUS": "/trəˈdɪʃ.ən/",
        "ipaUK": "/trəˈdɪʃ.ən/",
        "pos": "noun",
        "example": "Oral storytelling remains a treasured tradition worldwide."
      }
    ],
    "syncedCaptions": [
      {
        "id": "LaLvVc1sS20_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"The history of tea - Shunan Teng\", TED-Ed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "LaLvVc1sS20_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"origin\" and \"evidence\" to describe feelings and events."
      },
      {
        "id": "LaLvVc1sS20_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be tradition."
      },
      {
        "id": "LaLvVc1sS20_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_ted_ed_9_1",
        "prompt": "Which channel hosts \"The history of tea - Shunan Teng\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TED-Ed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TED-Ed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (TED-Ed)."
      },
      {
        "id": "vq_ch_ted_ed_9_2",
        "prompt": "In \"The history of tea - Shunan Teng\", why is paying attention to \"evidence\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Real clues and facts that prove an idea is true\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Real clues and facts that prove an idea is true\" inside the story scene",
        "hint": "Look at \"evidence\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_ted_ed_9_3",
        "prompt": "After watching \"The history of tea - Shunan Teng\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "evidence",
        "keywords": [
          "evidence",
          "origin",
          "evidence",
          "transform",
          "tradition",
          "history",
          "shunan",
          "teng"
        ],
        "hint": "Try \"evidence\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"origin\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"evidence\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "evidence",
      "hint": "Real clues and facts that prove an idea is true. (noun, starts with \"E\")",
      "sentence": "Scientists gathered evidence from ancient artifacts."
    }
  },
  {
    "id": "vid_ch_ted_ed_9LR7Vb6mqts",
    "title": "Write your story, change history - Brad Meltzer",
    "videoUrl": "https://www.youtube.com/watch?v=9LR7Vb6mqts",
    "posterImage": "https://i.ytimg.com/vi/9LR7Vb6mqts/hqdefault.jpg",
    "durationLabel": "8:58",
    "theme": "School & Learning",
    "cefrBand": "B1-B2",
    "channelName": "TED-Ed",
    "channelId": "ch_ted_ed",
    "channelUrl": "https://www.youtube.com/@TEDEd",
    "targetTrack": "all",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "High-quality animated short stories about history, science, animals, and culture with richer vocabulary. Episode: \"Write your story, change history - Brad Meltzer\".",
    "keyVocab": [
      {
        "word": "origin",
        "meaning": "The point or time where something first began.",
        "ipaUS": "/ˈɔːr.ə.dʒɪn/",
        "ipaUK": "/ˈɒr.ɪ.dʒɪn/",
        "pos": "noun",
        "example": "Historians traced the origin of chocolate to ancient farms."
      },
      {
        "word": "evidence",
        "meaning": "Real clues and facts that prove an idea is true.",
        "ipaUS": "/ˈev.ə.dəns/",
        "ipaUK": "/ˈev.ɪ.dəns/",
        "pos": "noun",
        "example": "Scientists gathered evidence from ancient artifacts."
      },
      {
        "word": "transform",
        "meaning": "To change the shape, habit, or purpose of something completely.",
        "ipaUS": "/trænsˈfɔːrm/",
        "ipaUK": "/trænsˈfɔːm/",
        "pos": "verb",
        "example": "One clever invention can transform daily life."
      },
      {
        "word": "tradition",
        "meaning": "A custom or story passed down across generations.",
        "ipaUS": "/trəˈdɪʃ.ən/",
        "ipaUK": "/trəˈdɪʃ.ən/",
        "pos": "noun",
        "example": "Oral storytelling remains a treasured tradition worldwide."
      }
    ],
    "syncedCaptions": [
      {
        "id": "9LR7Vb6mqts_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"Write your story, change history - Brad Meltzer\", TED-Ed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "9LR7Vb6mqts_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"origin\" and \"evidence\" to describe feelings and events."
      },
      {
        "id": "9LR7Vb6mqts_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be tradition."
      },
      {
        "id": "9LR7Vb6mqts_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_ted_ed_10_1",
        "prompt": "Which channel hosts \"Write your story, change history - Brad Meltzer\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TED-Ed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TED-Ed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (TED-Ed)."
      },
      {
        "id": "vq_ch_ted_ed_10_2",
        "prompt": "In \"Write your story, change history - Brad Meltzer\", why is paying attention to \"transform\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"To change the shape, habit, or purpose of something completely\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"To change the shape, habit, or purpose of something completely\" inside the story scene",
        "hint": "Look at \"transform\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_ted_ed_10_3",
        "prompt": "After watching \"Write your story, change history - Brad Meltzer\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "transform",
        "keywords": [
          "transform",
          "origin",
          "evidence",
          "transform",
          "tradition",
          "write",
          "your",
          "story",
          "change",
          "history",
          "brad",
          "meltzer"
        ],
        "hint": "Try \"transform\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"origin\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"transform\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "transform",
      "hint": "To change the shape, habit, or purpose of something completely. (verb, starts with \"T\")",
      "sentence": "One clever invention can transform daily life."
    }
  },
  {
    "id": "vid_ch_ted_ed_aDblEBU41nA",
    "title": "Why is pepper such a popular spice? - Carolyn Beans",
    "videoUrl": "https://www.youtube.com/watch?v=aDblEBU41nA",
    "posterImage": "https://i.ytimg.com/vi/aDblEBU41nA/hqdefault.jpg",
    "durationLabel": "4:45",
    "theme": "School & Learning",
    "cefrBand": "B1-B2",
    "channelName": "TED-Ed",
    "channelId": "ch_ted_ed",
    "channelUrl": "https://www.youtube.com/@TEDEd",
    "targetTrack": "all",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "High-quality animated short stories about history, science, animals, and culture with richer vocabulary. Episode: \"Why is pepper such a popular spice? - Carolyn Beans\".",
    "keyVocab": [
      {
        "word": "origin",
        "meaning": "The point or time where something first began.",
        "ipaUS": "/ˈɔːr.ə.dʒɪn/",
        "ipaUK": "/ˈɒr.ɪ.dʒɪn/",
        "pos": "noun",
        "example": "Historians traced the origin of chocolate to ancient farms."
      },
      {
        "word": "evidence",
        "meaning": "Real clues and facts that prove an idea is true.",
        "ipaUS": "/ˈev.ə.dəns/",
        "ipaUK": "/ˈev.ɪ.dəns/",
        "pos": "noun",
        "example": "Scientists gathered evidence from ancient artifacts."
      },
      {
        "word": "transform",
        "meaning": "To change the shape, habit, or purpose of something completely.",
        "ipaUS": "/trænsˈfɔːrm/",
        "ipaUK": "/trænsˈfɔːm/",
        "pos": "verb",
        "example": "One clever invention can transform daily life."
      },
      {
        "word": "tradition",
        "meaning": "A custom or story passed down across generations.",
        "ipaUS": "/trəˈdɪʃ.ən/",
        "ipaUK": "/trəˈdɪʃ.ən/",
        "pos": "noun",
        "example": "Oral storytelling remains a treasured tradition worldwide."
      }
    ],
    "syncedCaptions": [
      {
        "id": "aDblEBU41nA_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"Why is pepper such a popular spice? - Carolyn Beans\", TED-Ed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "aDblEBU41nA_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"origin\" and \"evidence\" to describe feelings and events."
      },
      {
        "id": "aDblEBU41nA_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be tradition."
      },
      {
        "id": "aDblEBU41nA_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_ted_ed_11_1",
        "prompt": "Which channel hosts \"Why is pepper such a popular spice? - Carolyn Beans\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TED-Ed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TED-Ed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (TED-Ed)."
      },
      {
        "id": "vq_ch_ted_ed_11_2",
        "prompt": "In \"Why is pepper such a popular spice? - Carolyn Beans\", why is paying attention to \"tradition\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A custom or story passed down across generations\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A custom or story passed down across generations\" inside the story scene",
        "hint": "Look at \"tradition\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_ted_ed_11_3",
        "prompt": "After watching \"Why is pepper such a popular spice? - Carolyn Beans\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "tradition",
        "keywords": [
          "tradition",
          "origin",
          "evidence",
          "transform",
          "tradition",
          "pepper",
          "such",
          "popular",
          "spice",
          "carolyn",
          "beans"
        ],
        "hint": "Try \"tradition\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"origin\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"tradition\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "tradition",
      "hint": "A custom or story passed down across generations. (noun, starts with \"T\")",
      "sentence": "Oral storytelling remains a treasured tradition worldwide."
    }
  },
  {
    "id": "vid_ch_english_unleashed_25mgkk4173I",
    "title": "Learn English with Story | Easy English Listening A2–B1 | English Unleashed Podcast for Beginners",
    "videoUrl": "https://www.youtube.com/watch?v=25mgkk4173I",
    "posterImage": "https://i.ytimg.com/vi/25mgkk4173I/hqdefault.jpg",
    "durationLabel": "33:08",
    "theme": "Daily Expressions",
    "cefrBand": "B1-B2",
    "channelName": "English Unleashed",
    "channelId": "ch_english_unleashed",
    "channelUrl": "https://www.youtube.com/@EnglishPodcastUnleashed",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "Clear story adaptations with natural vocabulary breakdowns, expressions, and shadowing practice. Episode: \"Learn English with Story | Easy English Listening A2–B1 | English Unleashed Podcast for Beginners\".",
    "keyVocab": [
      {
        "word": "fluency",
        "meaning": "Speaking and reading smoothly without long hesitations.",
        "ipaUS": "/ˈfluː.ən.si/",
        "ipaUK": "/ˈfluː.ən.si/",
        "pos": "noun",
        "example": "Listening to clear stories builds natural fluency."
      },
      {
        "word": "shadowing",
        "meaning": "Repeating spoken sentences aloud right after hearing them.",
        "ipaUS": "/ˈʃæd.oʊ.ɪŋ/",
        "ipaUK": "/ˈʃæd.əʊ.ɪŋ/",
        "pos": "noun",
        "example": "Five minutes of shadowing improves rhythm and tone."
      },
      {
        "word": "context",
        "meaning": "The surrounding words and scene that explain a word meaning.",
        "ipaUS": "/ˈkɑːn.tekst/",
        "ipaUK": "/ˈkɒn.tekst/",
        "pos": "noun",
        "example": "Guess new vocabulary from the story context first."
      },
      {
        "word": "habit",
        "meaning": "A helpful routine you do regularly almost without thinking.",
        "ipaUS": "/ˈhæb.ɪt/",
        "ipaUK": "/ˈhæb.ɪt/",
        "pos": "noun",
        "example": "Reading ten pages daily is a wonderful habit."
      }
    ],
    "syncedCaptions": [
      {
        "id": "25mgkk4173I_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"Learn English with Story | Easy English Listening A2–B1 | English Unleashed Podcast for Beginners\", English Unleashed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "25mgkk4173I_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"fluency\" and \"shadowing\" to describe feelings and events."
      },
      {
        "id": "25mgkk4173I_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be habit."
      },
      {
        "id": "25mgkk4173I_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_english_unleashed_0_1",
        "prompt": "Which channel hosts \"Learn English with Story | Easy English Listening A2–B1 | English Unleashed Podcast for Beginners\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "English Unleashed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "English Unleashed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (English Unleashed)."
      },
      {
        "id": "vq_ch_english_unleashed_0_2",
        "prompt": "In \"Learn English with Story | Easy English Listening A2–B1 | English Unleashed Podcast for Beginners\", why is paying attention to \"fluency\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Speaking and reading smoothly without long hesitations\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Speaking and reading smoothly without long hesitations\" inside the story scene",
        "hint": "Look at \"fluency\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_english_unleashed_0_3",
        "prompt": "After watching \"Learn English with Story | Easy English Listening A2–B1 | English Unleashed Podcast for Beginners\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "fluency",
        "keywords": [
          "fluency",
          "fluency",
          "shadowing",
          "context",
          "habit",
          "learn",
          "english",
          "with",
          "story",
          "easy",
          "english",
          "listening",
          "english",
          "unleashed",
          "podcast",
          "beginners"
        ],
        "hint": "Try \"fluency\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"fluency\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"fluency\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "fluency",
      "hint": "Speaking and reading smoothly without long hesitations. (noun, starts with \"F\")",
      "sentence": "Listening to clear stories builds natural fluency."
    }
  },
  {
    "id": "vid_ch_english_unleashed_gejjMrJMxYs",
    "title": "Learn English with Stories | Slow English Podcast for Fluency & Shadowing | Speaking Fluency",
    "videoUrl": "https://www.youtube.com/watch?v=gejjMrJMxYs",
    "posterImage": "https://i.ytimg.com/vi/gejjMrJMxYs/hqdefault.jpg",
    "durationLabel": "22:16",
    "theme": "Daily Expressions",
    "cefrBand": "B1-B2",
    "channelName": "English Unleashed",
    "channelId": "ch_english_unleashed",
    "channelUrl": "https://www.youtube.com/@EnglishPodcastUnleashed",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "Clear story adaptations with natural vocabulary breakdowns, expressions, and shadowing practice. Episode: \"Learn English with Stories | Slow English Podcast for Fluency & Shadowing | Speaking Fluency\".",
    "keyVocab": [
      {
        "word": "fluency",
        "meaning": "Speaking and reading smoothly without long hesitations.",
        "ipaUS": "/ˈfluː.ən.si/",
        "ipaUK": "/ˈfluː.ən.si/",
        "pos": "noun",
        "example": "Listening to clear stories builds natural fluency."
      },
      {
        "word": "shadowing",
        "meaning": "Repeating spoken sentences aloud right after hearing them.",
        "ipaUS": "/ˈʃæd.oʊ.ɪŋ/",
        "ipaUK": "/ˈʃæd.əʊ.ɪŋ/",
        "pos": "noun",
        "example": "Five minutes of shadowing improves rhythm and tone."
      },
      {
        "word": "context",
        "meaning": "The surrounding words and scene that explain a word meaning.",
        "ipaUS": "/ˈkɑːn.tekst/",
        "ipaUK": "/ˈkɒn.tekst/",
        "pos": "noun",
        "example": "Guess new vocabulary from the story context first."
      },
      {
        "word": "habit",
        "meaning": "A helpful routine you do regularly almost without thinking.",
        "ipaUS": "/ˈhæb.ɪt/",
        "ipaUK": "/ˈhæb.ɪt/",
        "pos": "noun",
        "example": "Reading ten pages daily is a wonderful habit."
      }
    ],
    "syncedCaptions": [
      {
        "id": "gejjMrJMxYs_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"Learn English with Stories | Slow English Podcast for Fluency & Shadowing | Speaking Fluency\", English Unleashed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "gejjMrJMxYs_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"fluency\" and \"shadowing\" to describe feelings and events."
      },
      {
        "id": "gejjMrJMxYs_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be habit."
      },
      {
        "id": "gejjMrJMxYs_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_english_unleashed_1_1",
        "prompt": "Which channel hosts \"Learn English with Stories | Slow English Podcast for Fluency & Shadowing | Speaking Fluency\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "English Unleashed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "English Unleashed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (English Unleashed)."
      },
      {
        "id": "vq_ch_english_unleashed_1_2",
        "prompt": "In \"Learn English with Stories | Slow English Podcast for Fluency & Shadowing | Speaking Fluency\", why is paying attention to \"shadowing\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Repeating spoken sentences aloud right after hearing them\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Repeating spoken sentences aloud right after hearing them\" inside the story scene",
        "hint": "Look at \"shadowing\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_english_unleashed_1_3",
        "prompt": "After watching \"Learn English with Stories | Slow English Podcast for Fluency & Shadowing | Speaking Fluency\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "shadowing",
        "keywords": [
          "shadowing",
          "fluency",
          "shadowing",
          "context",
          "habit",
          "learn",
          "english",
          "with",
          "stories",
          "slow",
          "english",
          "podcast",
          "fluency",
          "shadowing",
          "speaking",
          "fluency"
        ],
        "hint": "Try \"shadowing\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"fluency\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"shadowing\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "shadowing",
      "hint": "Repeating spoken sentences aloud right after hearing them. (noun, starts with \"S\")",
      "sentence": "Five minutes of shadowing improves rhythm and tone."
    }
  },
  {
    "id": "vid_ch_english_unleashed___gjXph7x0g",
    "title": "Learn English with Harry Potter Story Part 2| Easy English Listening Practice A2–B1 | (Slow English)",
    "videoUrl": "https://www.youtube.com/watch?v=__gjXph7x0g",
    "posterImage": "https://i.ytimg.com/vi/__gjXph7x0g/hqdefault.jpg",
    "durationLabel": "21:19",
    "theme": "Daily Expressions",
    "cefrBand": "B1-B2",
    "channelName": "English Unleashed",
    "channelId": "ch_english_unleashed",
    "channelUrl": "https://www.youtube.com/@EnglishPodcastUnleashed",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "Clear story adaptations with natural vocabulary breakdowns, expressions, and shadowing practice. Episode: \"Learn English with Harry Potter Story Part 2| Easy English Listening Practice A2–B1 | (Slow English)\".",
    "keyVocab": [
      {
        "word": "fluency",
        "meaning": "Speaking and reading smoothly without long hesitations.",
        "ipaUS": "/ˈfluː.ən.si/",
        "ipaUK": "/ˈfluː.ən.si/",
        "pos": "noun",
        "example": "Listening to clear stories builds natural fluency."
      },
      {
        "word": "shadowing",
        "meaning": "Repeating spoken sentences aloud right after hearing them.",
        "ipaUS": "/ˈʃæd.oʊ.ɪŋ/",
        "ipaUK": "/ˈʃæd.əʊ.ɪŋ/",
        "pos": "noun",
        "example": "Five minutes of shadowing improves rhythm and tone."
      },
      {
        "word": "context",
        "meaning": "The surrounding words and scene that explain a word meaning.",
        "ipaUS": "/ˈkɑːn.tekst/",
        "ipaUK": "/ˈkɒn.tekst/",
        "pos": "noun",
        "example": "Guess new vocabulary from the story context first."
      },
      {
        "word": "habit",
        "meaning": "A helpful routine you do regularly almost without thinking.",
        "ipaUS": "/ˈhæb.ɪt/",
        "ipaUK": "/ˈhæb.ɪt/",
        "pos": "noun",
        "example": "Reading ten pages daily is a wonderful habit."
      }
    ],
    "syncedCaptions": [
      {
        "id": "__gjXph7x0g_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"Learn English with Harry Potter Story Part 2| Easy English Listening Practice A2–B1 | (Slow English)\", English Unleashed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "__gjXph7x0g_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"fluency\" and \"shadowing\" to describe feelings and events."
      },
      {
        "id": "__gjXph7x0g_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be habit."
      },
      {
        "id": "__gjXph7x0g_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_english_unleashed_2_1",
        "prompt": "Which channel hosts \"Learn English with Harry Potter Story Part 2| Easy English Listening Practice A2–B1 | (Slow English)\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "English Unleashed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "English Unleashed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (English Unleashed)."
      },
      {
        "id": "vq_ch_english_unleashed_2_2",
        "prompt": "In \"Learn English with Harry Potter Story Part 2| Easy English Listening Practice A2–B1 | (Slow English)\", why is paying attention to \"context\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"The surrounding words and scene that explain a word meaning\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"The surrounding words and scene that explain a word meaning\" inside the story scene",
        "hint": "Look at \"context\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_english_unleashed_2_3",
        "prompt": "After watching \"Learn English with Harry Potter Story Part 2| Easy English Listening Practice A2–B1 | (Slow English)\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "context",
        "keywords": [
          "context",
          "fluency",
          "shadowing",
          "context",
          "habit",
          "learn",
          "english",
          "with",
          "harry",
          "potter",
          "story",
          "part",
          "easy",
          "english",
          "listening",
          "practice",
          "slow",
          "english"
        ],
        "hint": "Try \"context\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"fluency\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"context\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "context",
      "hint": "The surrounding words and scene that explain a word meaning. (noun, starts with \"C\")",
      "sentence": "Guess new vocabulary from the story context first."
    }
  },
  {
    "id": "vid_ch_english_unleashed_6VGTaeYp0qs",
    "title": "Learn English with Short Stories & Cartoons | Easy English Listening Practice A2 B1 Learners",
    "videoUrl": "https://www.youtube.com/watch?v=6VGTaeYp0qs",
    "posterImage": "https://i.ytimg.com/vi/6VGTaeYp0qs/hqdefault.jpg",
    "durationLabel": "4:09",
    "theme": "Daily Expressions",
    "cefrBand": "B1-B2",
    "channelName": "English Unleashed",
    "channelId": "ch_english_unleashed",
    "channelUrl": "https://www.youtube.com/@EnglishPodcastUnleashed",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "Clear story adaptations with natural vocabulary breakdowns, expressions, and shadowing practice. Episode: \"Learn English with Short Stories & Cartoons | Easy English Listening Practice A2 B1 Learners\".",
    "keyVocab": [
      {
        "word": "fluency",
        "meaning": "Speaking and reading smoothly without long hesitations.",
        "ipaUS": "/ˈfluː.ən.si/",
        "ipaUK": "/ˈfluː.ən.si/",
        "pos": "noun",
        "example": "Listening to clear stories builds natural fluency."
      },
      {
        "word": "shadowing",
        "meaning": "Repeating spoken sentences aloud right after hearing them.",
        "ipaUS": "/ˈʃæd.oʊ.ɪŋ/",
        "ipaUK": "/ˈʃæd.əʊ.ɪŋ/",
        "pos": "noun",
        "example": "Five minutes of shadowing improves rhythm and tone."
      },
      {
        "word": "context",
        "meaning": "The surrounding words and scene that explain a word meaning.",
        "ipaUS": "/ˈkɑːn.tekst/",
        "ipaUK": "/ˈkɒn.tekst/",
        "pos": "noun",
        "example": "Guess new vocabulary from the story context first."
      },
      {
        "word": "habit",
        "meaning": "A helpful routine you do regularly almost without thinking.",
        "ipaUS": "/ˈhæb.ɪt/",
        "ipaUK": "/ˈhæb.ɪt/",
        "pos": "noun",
        "example": "Reading ten pages daily is a wonderful habit."
      }
    ],
    "syncedCaptions": [
      {
        "id": "6VGTaeYp0qs_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"Learn English with Short Stories & Cartoons | Easy English Listening Practice A2 B1 Learners\", English Unleashed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "6VGTaeYp0qs_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"fluency\" and \"shadowing\" to describe feelings and events."
      },
      {
        "id": "6VGTaeYp0qs_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be habit."
      },
      {
        "id": "6VGTaeYp0qs_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_english_unleashed_3_1",
        "prompt": "Which channel hosts \"Learn English with Short Stories & Cartoons | Easy English Listening Practice A2 B1 Learners\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "English Unleashed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "English Unleashed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (English Unleashed)."
      },
      {
        "id": "vq_ch_english_unleashed_3_2",
        "prompt": "In \"Learn English with Short Stories & Cartoons | Easy English Listening Practice A2 B1 Learners\", why is paying attention to \"habit\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A helpful routine you do regularly almost without thinking\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A helpful routine you do regularly almost without thinking\" inside the story scene",
        "hint": "Look at \"habit\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_english_unleashed_3_3",
        "prompt": "After watching \"Learn English with Short Stories & Cartoons | Easy English Listening Practice A2 B1 Learners\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "habit",
        "keywords": [
          "habit",
          "fluency",
          "shadowing",
          "context",
          "habit",
          "learn",
          "english",
          "with",
          "short",
          "stories",
          "cartoons",
          "easy",
          "english",
          "listening",
          "practice",
          "learners"
        ],
        "hint": "Try \"habit\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"fluency\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"habit\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "habit",
      "hint": "A helpful routine you do regularly almost without thinking. (noun, starts with \"H\")",
      "sentence": "Reading ten pages daily is a wonderful habit."
    }
  },
  {
    "id": "vid_ch_english_unleashed_sXMMJQKSP-w",
    "title": "Learn English Through Story | English Podcast Listening Practice | Vocabulary in Context A2–B1",
    "videoUrl": "https://www.youtube.com/watch?v=sXMMJQKSP-w",
    "posterImage": "https://i.ytimg.com/vi/sXMMJQKSP-w/hqdefault.jpg",
    "durationLabel": "35:03",
    "theme": "Daily Expressions",
    "cefrBand": "B1-B2",
    "channelName": "English Unleashed",
    "channelId": "ch_english_unleashed",
    "channelUrl": "https://www.youtube.com/@EnglishPodcastUnleashed",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "Clear story adaptations with natural vocabulary breakdowns, expressions, and shadowing practice. Episode: \"Learn English Through Story | English Podcast Listening Practice | Vocabulary in Context A2–B1\".",
    "keyVocab": [
      {
        "word": "fluency",
        "meaning": "Speaking and reading smoothly without long hesitations.",
        "ipaUS": "/ˈfluː.ən.si/",
        "ipaUK": "/ˈfluː.ən.si/",
        "pos": "noun",
        "example": "Listening to clear stories builds natural fluency."
      },
      {
        "word": "shadowing",
        "meaning": "Repeating spoken sentences aloud right after hearing them.",
        "ipaUS": "/ˈʃæd.oʊ.ɪŋ/",
        "ipaUK": "/ˈʃæd.əʊ.ɪŋ/",
        "pos": "noun",
        "example": "Five minutes of shadowing improves rhythm and tone."
      },
      {
        "word": "context",
        "meaning": "The surrounding words and scene that explain a word meaning.",
        "ipaUS": "/ˈkɑːn.tekst/",
        "ipaUK": "/ˈkɒn.tekst/",
        "pos": "noun",
        "example": "Guess new vocabulary from the story context first."
      },
      {
        "word": "habit",
        "meaning": "A helpful routine you do regularly almost without thinking.",
        "ipaUS": "/ˈhæb.ɪt/",
        "ipaUK": "/ˈhæb.ɪt/",
        "pos": "noun",
        "example": "Reading ten pages daily is a wonderful habit."
      }
    ],
    "syncedCaptions": [
      {
        "id": "sXMMJQKSP-w_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"Learn English Through Story | English Podcast Listening Practice | Vocabulary in Context A2–B1\", English Unleashed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "sXMMJQKSP-w_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"fluency\" and \"shadowing\" to describe feelings and events."
      },
      {
        "id": "sXMMJQKSP-w_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be habit."
      },
      {
        "id": "sXMMJQKSP-w_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_english_unleashed_4_1",
        "prompt": "Which channel hosts \"Learn English Through Story | English Podcast Listening Practice | Vocabulary in Context A2–B1\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "English Unleashed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "English Unleashed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (English Unleashed)."
      },
      {
        "id": "vq_ch_english_unleashed_4_2",
        "prompt": "In \"Learn English Through Story | English Podcast Listening Practice | Vocabulary in Context A2–B1\", why is paying attention to \"fluency\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Speaking and reading smoothly without long hesitations\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Speaking and reading smoothly without long hesitations\" inside the story scene",
        "hint": "Look at \"fluency\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_english_unleashed_4_3",
        "prompt": "After watching \"Learn English Through Story | English Podcast Listening Practice | Vocabulary in Context A2–B1\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "fluency",
        "keywords": [
          "fluency",
          "fluency",
          "shadowing",
          "context",
          "habit",
          "learn",
          "english",
          "through",
          "story",
          "english",
          "podcast",
          "listening",
          "practice",
          "vocabulary",
          "context"
        ],
        "hint": "Try \"fluency\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"fluency\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"fluency\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "fluency",
      "hint": "Speaking and reading smoothly without long hesitations. (noun, starts with \"F\")",
      "sentence": "Listening to clear stories builds natural fluency."
    }
  },
  {
    "id": "vid_ch_english_unleashed_8G4jP88gX3A",
    "title": "Learn English with Stories | The Goose That Laid the Golden Eggs | Easy English A2-B1",
    "videoUrl": "https://www.youtube.com/watch?v=8G4jP88gX3A",
    "posterImage": "https://i.ytimg.com/vi/8G4jP88gX3A/hqdefault.jpg",
    "durationLabel": "14:39",
    "theme": "Daily Expressions",
    "cefrBand": "B1-B2",
    "channelName": "English Unleashed",
    "channelId": "ch_english_unleashed",
    "channelUrl": "https://www.youtube.com/@EnglishPodcastUnleashed",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "Clear story adaptations with natural vocabulary breakdowns, expressions, and shadowing practice. Episode: \"Learn English with Stories | The Goose That Laid the Golden Eggs | Easy English A2-B1\".",
    "keyVocab": [
      {
        "word": "fluency",
        "meaning": "Speaking and reading smoothly without long hesitations.",
        "ipaUS": "/ˈfluː.ən.si/",
        "ipaUK": "/ˈfluː.ən.si/",
        "pos": "noun",
        "example": "Listening to clear stories builds natural fluency."
      },
      {
        "word": "shadowing",
        "meaning": "Repeating spoken sentences aloud right after hearing them.",
        "ipaUS": "/ˈʃæd.oʊ.ɪŋ/",
        "ipaUK": "/ˈʃæd.əʊ.ɪŋ/",
        "pos": "noun",
        "example": "Five minutes of shadowing improves rhythm and tone."
      },
      {
        "word": "context",
        "meaning": "The surrounding words and scene that explain a word meaning.",
        "ipaUS": "/ˈkɑːn.tekst/",
        "ipaUK": "/ˈkɒn.tekst/",
        "pos": "noun",
        "example": "Guess new vocabulary from the story context first."
      },
      {
        "word": "habit",
        "meaning": "A helpful routine you do regularly almost without thinking.",
        "ipaUS": "/ˈhæb.ɪt/",
        "ipaUK": "/ˈhæb.ɪt/",
        "pos": "noun",
        "example": "Reading ten pages daily is a wonderful habit."
      }
    ],
    "syncedCaptions": [
      {
        "id": "8G4jP88gX3A_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"Learn English with Stories | The Goose That Laid the Golden Eggs | Easy English A2-B1\", English Unleashed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "8G4jP88gX3A_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"fluency\" and \"shadowing\" to describe feelings and events."
      },
      {
        "id": "8G4jP88gX3A_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be habit."
      },
      {
        "id": "8G4jP88gX3A_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_english_unleashed_5_1",
        "prompt": "Which channel hosts \"Learn English with Stories | The Goose That Laid the Golden Eggs | Easy English A2-B1\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "English Unleashed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "English Unleashed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (English Unleashed)."
      },
      {
        "id": "vq_ch_english_unleashed_5_2",
        "prompt": "In \"Learn English with Stories | The Goose That Laid the Golden Eggs | Easy English A2-B1\", why is paying attention to \"shadowing\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Repeating spoken sentences aloud right after hearing them\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Repeating spoken sentences aloud right after hearing them\" inside the story scene",
        "hint": "Look at \"shadowing\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_english_unleashed_5_3",
        "prompt": "After watching \"Learn English with Stories | The Goose That Laid the Golden Eggs | Easy English A2-B1\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "shadowing",
        "keywords": [
          "shadowing",
          "fluency",
          "shadowing",
          "context",
          "habit",
          "learn",
          "english",
          "with",
          "stories",
          "goose",
          "that",
          "laid",
          "golden",
          "eggs",
          "easy",
          "english"
        ],
        "hint": "Try \"shadowing\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"fluency\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"shadowing\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "shadowing",
      "hint": "Repeating spoken sentences aloud right after hearing them. (noun, starts with \"S\")",
      "sentence": "Five minutes of shadowing improves rhythm and tone."
    }
  },
  {
    "id": "vid_ch_english_unleashed_OrexQtolINY",
    "title": "Learn English Through Story | Easy Listening Practice for A2-B1 to Improve Speaking Fluency Fast",
    "videoUrl": "https://www.youtube.com/watch?v=OrexQtolINY",
    "posterImage": "https://i.ytimg.com/vi/OrexQtolINY/hqdefault.jpg",
    "durationLabel": "19:19",
    "theme": "Daily Expressions",
    "cefrBand": "B1-B2",
    "channelName": "English Unleashed",
    "channelId": "ch_english_unleashed",
    "channelUrl": "https://www.youtube.com/@EnglishPodcastUnleashed",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "Clear story adaptations with natural vocabulary breakdowns, expressions, and shadowing practice. Episode: \"Learn English Through Story | Easy Listening Practice for A2-B1 to Improve Speaking Fluency Fast\".",
    "keyVocab": [
      {
        "word": "fluency",
        "meaning": "Speaking and reading smoothly without long hesitations.",
        "ipaUS": "/ˈfluː.ən.si/",
        "ipaUK": "/ˈfluː.ən.si/",
        "pos": "noun",
        "example": "Listening to clear stories builds natural fluency."
      },
      {
        "word": "shadowing",
        "meaning": "Repeating spoken sentences aloud right after hearing them.",
        "ipaUS": "/ˈʃæd.oʊ.ɪŋ/",
        "ipaUK": "/ˈʃæd.əʊ.ɪŋ/",
        "pos": "noun",
        "example": "Five minutes of shadowing improves rhythm and tone."
      },
      {
        "word": "context",
        "meaning": "The surrounding words and scene that explain a word meaning.",
        "ipaUS": "/ˈkɑːn.tekst/",
        "ipaUK": "/ˈkɒn.tekst/",
        "pos": "noun",
        "example": "Guess new vocabulary from the story context first."
      },
      {
        "word": "habit",
        "meaning": "A helpful routine you do regularly almost without thinking.",
        "ipaUS": "/ˈhæb.ɪt/",
        "ipaUK": "/ˈhæb.ɪt/",
        "pos": "noun",
        "example": "Reading ten pages daily is a wonderful habit."
      }
    ],
    "syncedCaptions": [
      {
        "id": "OrexQtolINY_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"Learn English Through Story | Easy Listening Practice for A2-B1 to Improve Speaking Fluency Fast\", English Unleashed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "OrexQtolINY_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"fluency\" and \"shadowing\" to describe feelings and events."
      },
      {
        "id": "OrexQtolINY_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be habit."
      },
      {
        "id": "OrexQtolINY_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_english_unleashed_6_1",
        "prompt": "Which channel hosts \"Learn English Through Story | Easy Listening Practice for A2-B1 to Improve Speaking Fluency Fast\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "English Unleashed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "English Unleashed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (English Unleashed)."
      },
      {
        "id": "vq_ch_english_unleashed_6_2",
        "prompt": "In \"Learn English Through Story | Easy Listening Practice for A2-B1 to Improve Speaking Fluency Fast\", why is paying attention to \"context\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"The surrounding words and scene that explain a word meaning\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"The surrounding words and scene that explain a word meaning\" inside the story scene",
        "hint": "Look at \"context\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_english_unleashed_6_3",
        "prompt": "After watching \"Learn English Through Story | Easy Listening Practice for A2-B1 to Improve Speaking Fluency Fast\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "context",
        "keywords": [
          "context",
          "fluency",
          "shadowing",
          "context",
          "habit",
          "learn",
          "english",
          "through",
          "story",
          "easy",
          "listening",
          "practice",
          "improve",
          "speaking",
          "fluency",
          "fast"
        ],
        "hint": "Try \"context\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"fluency\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"context\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "context",
      "hint": "The surrounding words and scene that explain a word meaning. (noun, starts with \"C\")",
      "sentence": "Guess new vocabulary from the story context first."
    }
  },
  {
    "id": "vid_ch_english_unleashed_elwDFDeeXAg",
    "title": "Learn English with Harry Potter | Easy Story for Listening & Speaking Practice | English Podcast",
    "videoUrl": "https://www.youtube.com/watch?v=elwDFDeeXAg",
    "posterImage": "https://i.ytimg.com/vi/elwDFDeeXAg/hqdefault.jpg",
    "durationLabel": "21:59",
    "theme": "Daily Expressions",
    "cefrBand": "B1-B2",
    "channelName": "English Unleashed",
    "channelId": "ch_english_unleashed",
    "channelUrl": "https://www.youtube.com/@EnglishPodcastUnleashed",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "Clear story adaptations with natural vocabulary breakdowns, expressions, and shadowing practice. Episode: \"Learn English with Harry Potter | Easy Story for Listening & Speaking Practice | English Podcast\".",
    "keyVocab": [
      {
        "word": "fluency",
        "meaning": "Speaking and reading smoothly without long hesitations.",
        "ipaUS": "/ˈfluː.ən.si/",
        "ipaUK": "/ˈfluː.ən.si/",
        "pos": "noun",
        "example": "Listening to clear stories builds natural fluency."
      },
      {
        "word": "shadowing",
        "meaning": "Repeating spoken sentences aloud right after hearing them.",
        "ipaUS": "/ˈʃæd.oʊ.ɪŋ/",
        "ipaUK": "/ˈʃæd.əʊ.ɪŋ/",
        "pos": "noun",
        "example": "Five minutes of shadowing improves rhythm and tone."
      },
      {
        "word": "context",
        "meaning": "The surrounding words and scene that explain a word meaning.",
        "ipaUS": "/ˈkɑːn.tekst/",
        "ipaUK": "/ˈkɒn.tekst/",
        "pos": "noun",
        "example": "Guess new vocabulary from the story context first."
      },
      {
        "word": "habit",
        "meaning": "A helpful routine you do regularly almost without thinking.",
        "ipaUS": "/ˈhæb.ɪt/",
        "ipaUK": "/ˈhæb.ɪt/",
        "pos": "noun",
        "example": "Reading ten pages daily is a wonderful habit."
      }
    ],
    "syncedCaptions": [
      {
        "id": "elwDFDeeXAg_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"Learn English with Harry Potter | Easy Story for Listening & Speaking Practice | English Podcast\", English Unleashed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "elwDFDeeXAg_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"fluency\" and \"shadowing\" to describe feelings and events."
      },
      {
        "id": "elwDFDeeXAg_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be habit."
      },
      {
        "id": "elwDFDeeXAg_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_english_unleashed_7_1",
        "prompt": "Which channel hosts \"Learn English with Harry Potter | Easy Story for Listening & Speaking Practice | English Podcast\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "English Unleashed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "English Unleashed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (English Unleashed)."
      },
      {
        "id": "vq_ch_english_unleashed_7_2",
        "prompt": "In \"Learn English with Harry Potter | Easy Story for Listening & Speaking Practice | English Podcast\", why is paying attention to \"habit\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A helpful routine you do regularly almost without thinking\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A helpful routine you do regularly almost without thinking\" inside the story scene",
        "hint": "Look at \"habit\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_english_unleashed_7_3",
        "prompt": "After watching \"Learn English with Harry Potter | Easy Story for Listening & Speaking Practice | English Podcast\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "habit",
        "keywords": [
          "habit",
          "fluency",
          "shadowing",
          "context",
          "habit",
          "learn",
          "english",
          "with",
          "harry",
          "potter",
          "easy",
          "story",
          "listening",
          "speaking",
          "practice",
          "english",
          "podcast"
        ],
        "hint": "Try \"habit\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"fluency\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"habit\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "habit",
      "hint": "A helpful routine you do regularly almost without thinking. (noun, starts with \"H\")",
      "sentence": "Reading ten pages daily is a wonderful habit."
    }
  },
  {
    "id": "vid_ch_english_unleashed_4hHJSY0OLOY",
    "title": "Christiano Ronaldo's Story | Learn English with Podcasts | a Legend | Learn English Through Story",
    "videoUrl": "https://www.youtube.com/watch?v=4hHJSY0OLOY",
    "posterImage": "https://i.ytimg.com/vi/4hHJSY0OLOY/hqdefault.jpg",
    "durationLabel": "20:37",
    "theme": "Daily Expressions",
    "cefrBand": "B1-B2",
    "channelName": "English Unleashed",
    "channelId": "ch_english_unleashed",
    "channelUrl": "https://www.youtube.com/@EnglishPodcastUnleashed",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "Clear story adaptations with natural vocabulary breakdowns, expressions, and shadowing practice. Episode: \"Christiano Ronaldo's Story | Learn English with Podcasts | a Legend | Learn English Through Story\".",
    "keyVocab": [
      {
        "word": "fluency",
        "meaning": "Speaking and reading smoothly without long hesitations.",
        "ipaUS": "/ˈfluː.ən.si/",
        "ipaUK": "/ˈfluː.ən.si/",
        "pos": "noun",
        "example": "Listening to clear stories builds natural fluency."
      },
      {
        "word": "shadowing",
        "meaning": "Repeating spoken sentences aloud right after hearing them.",
        "ipaUS": "/ˈʃæd.oʊ.ɪŋ/",
        "ipaUK": "/ˈʃæd.əʊ.ɪŋ/",
        "pos": "noun",
        "example": "Five minutes of shadowing improves rhythm and tone."
      },
      {
        "word": "context",
        "meaning": "The surrounding words and scene that explain a word meaning.",
        "ipaUS": "/ˈkɑːn.tekst/",
        "ipaUK": "/ˈkɒn.tekst/",
        "pos": "noun",
        "example": "Guess new vocabulary from the story context first."
      },
      {
        "word": "habit",
        "meaning": "A helpful routine you do regularly almost without thinking.",
        "ipaUS": "/ˈhæb.ɪt/",
        "ipaUK": "/ˈhæb.ɪt/",
        "pos": "noun",
        "example": "Reading ten pages daily is a wonderful habit."
      }
    ],
    "syncedCaptions": [
      {
        "id": "4hHJSY0OLOY_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"Christiano Ronaldo's Story | Learn English with Podcasts | a Legend | Learn English Through Story\", English Unleashed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "4hHJSY0OLOY_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"fluency\" and \"shadowing\" to describe feelings and events."
      },
      {
        "id": "4hHJSY0OLOY_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be habit."
      },
      {
        "id": "4hHJSY0OLOY_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_english_unleashed_8_1",
        "prompt": "Which channel hosts \"Christiano Ronaldo's Story | Learn English with Podcasts | a Legend | Learn English Through Story\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "English Unleashed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "English Unleashed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (English Unleashed)."
      },
      {
        "id": "vq_ch_english_unleashed_8_2",
        "prompt": "In \"Christiano Ronaldo's Story | Learn English with Podcasts | a Legend | Learn English Through Story\", why is paying attention to \"fluency\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Speaking and reading smoothly without long hesitations\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Speaking and reading smoothly without long hesitations\" inside the story scene",
        "hint": "Look at \"fluency\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_english_unleashed_8_3",
        "prompt": "After watching \"Christiano Ronaldo's Story | Learn English with Podcasts | a Legend | Learn English Through Story\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "fluency",
        "keywords": [
          "fluency",
          "fluency",
          "shadowing",
          "context",
          "habit",
          "christiano",
          "ronaldo",
          "story",
          "learn",
          "english",
          "with",
          "podcasts",
          "legend",
          "learn",
          "english",
          "through",
          "story"
        ],
        "hint": "Try \"fluency\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"fluency\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"fluency\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "fluency",
      "hint": "Speaking and reading smoothly without long hesitations. (noun, starts with \"F\")",
      "sentence": "Listening to clear stories builds natural fluency."
    }
  },
  {
    "id": "vid_ch_english_unleashed_u4W02wZpVrY",
    "title": "English Listening Practice (A2–B1) | Elon Musk Story | Improve Speaking with Easy English Podcast",
    "videoUrl": "https://www.youtube.com/watch?v=u4W02wZpVrY",
    "posterImage": "https://i.ytimg.com/vi/u4W02wZpVrY/hqdefault.jpg",
    "durationLabel": "20:28",
    "theme": "Daily Expressions",
    "cefrBand": "B1-B2",
    "channelName": "English Unleashed",
    "channelId": "ch_english_unleashed",
    "channelUrl": "https://www.youtube.com/@EnglishPodcastUnleashed",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "Clear story adaptations with natural vocabulary breakdowns, expressions, and shadowing practice. Episode: \"English Listening Practice (A2–B1) | Elon Musk Story | Improve Speaking with Easy English Podcast\".",
    "keyVocab": [
      {
        "word": "fluency",
        "meaning": "Speaking and reading smoothly without long hesitations.",
        "ipaUS": "/ˈfluː.ən.si/",
        "ipaUK": "/ˈfluː.ən.si/",
        "pos": "noun",
        "example": "Listening to clear stories builds natural fluency."
      },
      {
        "word": "shadowing",
        "meaning": "Repeating spoken sentences aloud right after hearing them.",
        "ipaUS": "/ˈʃæd.oʊ.ɪŋ/",
        "ipaUK": "/ˈʃæd.əʊ.ɪŋ/",
        "pos": "noun",
        "example": "Five minutes of shadowing improves rhythm and tone."
      },
      {
        "word": "context",
        "meaning": "The surrounding words and scene that explain a word meaning.",
        "ipaUS": "/ˈkɑːn.tekst/",
        "ipaUK": "/ˈkɒn.tekst/",
        "pos": "noun",
        "example": "Guess new vocabulary from the story context first."
      },
      {
        "word": "habit",
        "meaning": "A helpful routine you do regularly almost without thinking.",
        "ipaUS": "/ˈhæb.ɪt/",
        "ipaUK": "/ˈhæb.ɪt/",
        "pos": "noun",
        "example": "Reading ten pages daily is a wonderful habit."
      }
    ],
    "syncedCaptions": [
      {
        "id": "u4W02wZpVrY_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"English Listening Practice (A2–B1) | Elon Musk Story | Improve Speaking with Easy English Podcast\", English Unleashed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "u4W02wZpVrY_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"fluency\" and \"shadowing\" to describe feelings and events."
      },
      {
        "id": "u4W02wZpVrY_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be habit."
      },
      {
        "id": "u4W02wZpVrY_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_english_unleashed_9_1",
        "prompt": "Which channel hosts \"English Listening Practice (A2–B1) | Elon Musk Story | Improve Speaking with Easy English Podcast\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "English Unleashed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "English Unleashed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (English Unleashed)."
      },
      {
        "id": "vq_ch_english_unleashed_9_2",
        "prompt": "In \"English Listening Practice (A2–B1) | Elon Musk Story | Improve Speaking with Easy English Podcast\", why is paying attention to \"shadowing\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Repeating spoken sentences aloud right after hearing them\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Repeating spoken sentences aloud right after hearing them\" inside the story scene",
        "hint": "Look at \"shadowing\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_english_unleashed_9_3",
        "prompt": "After watching \"English Listening Practice (A2–B1) | Elon Musk Story | Improve Speaking with Easy English Podcast\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "shadowing",
        "keywords": [
          "shadowing",
          "fluency",
          "shadowing",
          "context",
          "habit",
          "english",
          "listening",
          "practice",
          "elon",
          "musk",
          "story",
          "improve",
          "speaking",
          "with",
          "easy",
          "english",
          "podcast"
        ],
        "hint": "Try \"shadowing\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"fluency\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"shadowing\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "shadowing",
      "hint": "Repeating spoken sentences aloud right after hearing them. (noun, starts with \"S\")",
      "sentence": "Five minutes of shadowing improves rhythm and tone."
    }
  },
  {
    "id": "vid_ch_english_unleashed_me7m0FA9t3g",
    "title": "English Podcast for Learning English | A Day in My Life with Useful Daily Expressions | A2 B1",
    "videoUrl": "https://www.youtube.com/watch?v=me7m0FA9t3g",
    "posterImage": "https://i.ytimg.com/vi/me7m0FA9t3g/hqdefault.jpg",
    "durationLabel": "17:19",
    "theme": "Daily Expressions",
    "cefrBand": "B1-B2",
    "channelName": "English Unleashed",
    "channelId": "ch_english_unleashed",
    "channelUrl": "https://www.youtube.com/@EnglishPodcastUnleashed",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "Clear story adaptations with natural vocabulary breakdowns, expressions, and shadowing practice. Episode: \"English Podcast for Learning English | A Day in My Life with Useful Daily Expressions | A2 B1\".",
    "keyVocab": [
      {
        "word": "fluency",
        "meaning": "Speaking and reading smoothly without long hesitations.",
        "ipaUS": "/ˈfluː.ən.si/",
        "ipaUK": "/ˈfluː.ən.si/",
        "pos": "noun",
        "example": "Listening to clear stories builds natural fluency."
      },
      {
        "word": "shadowing",
        "meaning": "Repeating spoken sentences aloud right after hearing them.",
        "ipaUS": "/ˈʃæd.oʊ.ɪŋ/",
        "ipaUK": "/ˈʃæd.əʊ.ɪŋ/",
        "pos": "noun",
        "example": "Five minutes of shadowing improves rhythm and tone."
      },
      {
        "word": "context",
        "meaning": "The surrounding words and scene that explain a word meaning.",
        "ipaUS": "/ˈkɑːn.tekst/",
        "ipaUK": "/ˈkɒn.tekst/",
        "pos": "noun",
        "example": "Guess new vocabulary from the story context first."
      },
      {
        "word": "habit",
        "meaning": "A helpful routine you do regularly almost without thinking.",
        "ipaUS": "/ˈhæb.ɪt/",
        "ipaUK": "/ˈhæb.ɪt/",
        "pos": "noun",
        "example": "Reading ten pages daily is a wonderful habit."
      }
    ],
    "syncedCaptions": [
      {
        "id": "me7m0FA9t3g_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"English Podcast for Learning English | A Day in My Life with Useful Daily Expressions | A2 B1\", English Unleashed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "me7m0FA9t3g_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"fluency\" and \"shadowing\" to describe feelings and events."
      },
      {
        "id": "me7m0FA9t3g_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be habit."
      },
      {
        "id": "me7m0FA9t3g_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_english_unleashed_10_1",
        "prompt": "Which channel hosts \"English Podcast for Learning English | A Day in My Life with Useful Daily Expressions | A2 B1\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "English Unleashed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "English Unleashed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (English Unleashed)."
      },
      {
        "id": "vq_ch_english_unleashed_10_2",
        "prompt": "In \"English Podcast for Learning English | A Day in My Life with Useful Daily Expressions | A2 B1\", why is paying attention to \"context\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"The surrounding words and scene that explain a word meaning\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"The surrounding words and scene that explain a word meaning\" inside the story scene",
        "hint": "Look at \"context\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_english_unleashed_10_3",
        "prompt": "After watching \"English Podcast for Learning English | A Day in My Life with Useful Daily Expressions | A2 B1\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "context",
        "keywords": [
          "context",
          "fluency",
          "shadowing",
          "context",
          "habit",
          "english",
          "podcast",
          "learning",
          "english",
          "life",
          "with",
          "useful",
          "daily",
          "expressions"
        ],
        "hint": "Try \"context\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"fluency\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"context\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "context",
      "hint": "The surrounding words and scene that explain a word meaning. (noun, starts with \"C\")",
      "sentence": "Guess new vocabulary from the story context first."
    }
  },
  {
    "id": "vid_ch_english_unleashed_YnWqqmeS3YA",
    "title": "Tom's Story of Learning Spanish: SUPER SLOW, CLEAR English Story for Shadowing & Listening Practice",
    "videoUrl": "https://www.youtube.com/watch?v=YnWqqmeS3YA",
    "posterImage": "https://i.ytimg.com/vi/YnWqqmeS3YA/hqdefault.jpg",
    "durationLabel": "13:55",
    "theme": "Daily Expressions",
    "cefrBand": "B1-B2",
    "channelName": "English Unleashed",
    "channelId": "ch_english_unleashed",
    "channelUrl": "https://www.youtube.com/@EnglishPodcastUnleashed",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "11-13",
      "14-17",
      "18+"
    ],
    "description": "Clear story adaptations with natural vocabulary breakdowns, expressions, and shadowing practice. Episode: \"Tom's Story of Learning Spanish: SUPER SLOW, CLEAR English Story for Shadowing & Listening Practice\".",
    "keyVocab": [
      {
        "word": "fluency",
        "meaning": "Speaking and reading smoothly without long hesitations.",
        "ipaUS": "/ˈfluː.ən.si/",
        "ipaUK": "/ˈfluː.ən.si/",
        "pos": "noun",
        "example": "Listening to clear stories builds natural fluency."
      },
      {
        "word": "shadowing",
        "meaning": "Repeating spoken sentences aloud right after hearing them.",
        "ipaUS": "/ˈʃæd.oʊ.ɪŋ/",
        "ipaUK": "/ˈʃæd.əʊ.ɪŋ/",
        "pos": "noun",
        "example": "Five minutes of shadowing improves rhythm and tone."
      },
      {
        "word": "context",
        "meaning": "The surrounding words and scene that explain a word meaning.",
        "ipaUS": "/ˈkɑːn.tekst/",
        "ipaUK": "/ˈkɒn.tekst/",
        "pos": "noun",
        "example": "Guess new vocabulary from the story context first."
      },
      {
        "word": "habit",
        "meaning": "A helpful routine you do regularly almost without thinking.",
        "ipaUS": "/ˈhæb.ɪt/",
        "ipaUK": "/ˈhæb.ɪt/",
        "pos": "noun",
        "example": "Reading ten pages daily is a wonderful habit."
      }
    ],
    "syncedCaptions": [
      {
        "id": "YnWqqmeS3YA_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "In \"Tom's Story of Learning Spanish: SUPER SLOW, CLEAR English Story for Shadowing & Listening Practice\", English Unleashed walks listeners through an engaging story with real-life lessons."
      },
      {
        "id": "YnWqqmeS3YA_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Pay attention to how the speaker uses \"fluency\" and \"shadowing\" to describe feelings and events."
      },
      {
        "id": "YnWqqmeS3YA_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice cause-and-effect transitions as the main character learns to be habit."
      },
      {
        "id": "YnWqqmeS3YA_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Use the key vocabulary cards and viewing check below to lock new expressions into writing!"
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_english_unleashed_11_1",
        "prompt": "Which channel hosts \"Tom's Story of Learning Spanish: SUPER SLOW, CLEAR English Story for Shadowing & Listening Practice\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "English Unleashed (Intermediate (B1–B2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "English Unleashed (Intermediate (B1–B2))",
        "hint": "Check the channel header right above the video player (English Unleashed)."
      },
      {
        "id": "vq_ch_english_unleashed_11_2",
        "prompt": "In \"Tom's Story of Learning Spanish: SUPER SLOW, CLEAR English Story for Shadowing & Listening Practice\", why is paying attention to \"habit\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A helpful routine you do regularly almost without thinking\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A helpful routine you do regularly almost without thinking\" inside the story scene",
        "hint": "Look at \"habit\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_english_unleashed_11_3",
        "prompt": "After watching \"Tom's Story of Learning Spanish: SUPER SLOW, CLEAR English Story for Shadowing & Listening Practice\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "habit",
        "keywords": [
          "habit",
          "fluency",
          "shadowing",
          "context",
          "habit",
          "story",
          "learning",
          "spanish",
          "super",
          "slow",
          "clear",
          "english",
          "story",
          "shadowing",
          "listening",
          "practice"
        ],
        "hint": "Try \"habit\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"fluency\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"habit\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "habit",
      "hint": "A helpful routine you do regularly almost without thinking. (noun, starts with \"H\")",
      "sentence": "Reading ten pages daily is a wonderful habit."
    }
  },
  {
    "id": "vid_ch_storybooth_adv_4ootrdDrxL4",
    "title": "I Got Fired And It Changed My Life - YouTuber Matthew Santoro's Story",
    "videoUrl": "https://www.youtube.com/watch?v=4ootrdDrxL4",
    "posterImage": "https://i.ytimg.com/vi/4ootrdDrxL4/hqdefault.jpg",
    "durationLabel": "3:19",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "storybooth (Nuanced Teen Narratives)",
    "channelId": "ch_storybooth_adv",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced, emotionally nuanced authentic storytime with idiomatic speech and moral dilemmas. Episode: \"I Got Fired And It Changed My Life - YouTuber Matthew Santoro's Story\".",
    "keyVocab": [
      {
        "word": "regret",
        "meaning": "Wishing you had acted differently after seeing the result.",
        "ipaUS": "/rɪˈɡret/",
        "ipaUK": "/rɪˈɡret/",
        "pos": "noun",
        "example": "Honest reflection helped turn regret into wisdom."
      },
      {
        "word": "reputation",
        "meaning": "How classmates or a community view your character over time.",
        "ipaUS": "/ˌrep.jəˈteɪ.ʃən/",
        "ipaUK": "/ˌrep.jʊˈteɪ.ʃən/",
        "pos": "noun",
        "example": "Kind actions build a trustworthy reputation."
      },
      {
        "word": "consequence",
        "meaning": "The natural result that follows an action or decision.",
        "ipaUS": "/ˈkɑːn.sə.kwəns/",
        "ipaUK": "/ˈkɒn.sɪ.kwəns/",
        "pos": "noun",
        "example": "Thinking ahead avoids painful consequences."
      },
      {
        "word": "perspective",
        "meaning": "A way of understanding a situation from another point of view.",
        "ipaUS": "/pɚˈspek.tɪv/",
        "ipaUK": "/pəˈspek.tɪv/",
        "pos": "noun",
        "example": "Hearing her side gave everyone a fresh perspective."
      }
    ],
    "syncedCaptions": [
      {
        "id": "4ootrdDrxL4_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"I Got Fired And It Changed My Life - YouTuber Matthew Santoro's Story\" showcases natural native-speed storytelling and expressive timing from storybooth (Nuanced Teen Narratives)."
      },
      {
        "id": "4ootrdDrxL4_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"regret\", \"reputation\", and \"consequence\" in flow."
      },
      {
        "id": "4ootrdDrxL4_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "4ootrdDrxL4_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_adv_0_1",
        "prompt": "Which channel hosts \"I Got Fired And It Changed My Life - YouTuber Matthew Santoro's Story\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (storybooth (Nuanced Teen Narratives))."
      },
      {
        "id": "vq_ch_storybooth_adv_0_2",
        "prompt": "In \"I Got Fired And It Changed My Life - YouTuber Matthew Santoro's Story\", why is paying attention to \"regret\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Wishing you had acted differently after seeing the result\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Wishing you had acted differently after seeing the result\" inside the story scene",
        "hint": "Look at \"regret\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_adv_0_3",
        "prompt": "After watching \"I Got Fired And It Changed My Life - YouTuber Matthew Santoro's Story\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "regret",
        "keywords": [
          "regret",
          "regret",
          "reputation",
          "consequence",
          "perspective",
          "fired",
          "changed",
          "life",
          "youtuber",
          "matthew",
          "santoro",
          "story"
        ],
        "hint": "Try \"regret\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"regret\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"regret\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "regret",
      "hint": "Wishing you had acted differently after seeing the result. (noun, starts with \"R\")",
      "sentence": "Honest reflection helped turn regret into wisdom."
    }
  },
  {
    "id": "vid_ch_storybooth_adv_YH6HIRWL5iM",
    "title": "SO EMBARRASSED When My Teacher Read My Note To The Class!",
    "videoUrl": "https://www.youtube.com/watch?v=YH6HIRWL5iM",
    "posterImage": "https://i.ytimg.com/vi/YH6HIRWL5iM/hqdefault.jpg",
    "durationLabel": "3:01",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "storybooth (Nuanced Teen Narratives)",
    "channelId": "ch_storybooth_adv",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced, emotionally nuanced authentic storytime with idiomatic speech and moral dilemmas. Episode: \"SO EMBARRASSED When My Teacher Read My Note To The Class!\".",
    "keyVocab": [
      {
        "word": "regret",
        "meaning": "Wishing you had acted differently after seeing the result.",
        "ipaUS": "/rɪˈɡret/",
        "ipaUK": "/rɪˈɡret/",
        "pos": "noun",
        "example": "Honest reflection helped turn regret into wisdom."
      },
      {
        "word": "reputation",
        "meaning": "How classmates or a community view your character over time.",
        "ipaUS": "/ˌrep.jəˈteɪ.ʃən/",
        "ipaUK": "/ˌrep.jʊˈteɪ.ʃən/",
        "pos": "noun",
        "example": "Kind actions build a trustworthy reputation."
      },
      {
        "word": "consequence",
        "meaning": "The natural result that follows an action or decision.",
        "ipaUS": "/ˈkɑːn.sə.kwəns/",
        "ipaUK": "/ˈkɒn.sɪ.kwəns/",
        "pos": "noun",
        "example": "Thinking ahead avoids painful consequences."
      },
      {
        "word": "perspective",
        "meaning": "A way of understanding a situation from another point of view.",
        "ipaUS": "/pɚˈspek.tɪv/",
        "ipaUK": "/pəˈspek.tɪv/",
        "pos": "noun",
        "example": "Hearing her side gave everyone a fresh perspective."
      }
    ],
    "syncedCaptions": [
      {
        "id": "YH6HIRWL5iM_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"SO EMBARRASSED When My Teacher Read My Note To The Class!\" showcases natural native-speed storytelling and expressive timing from storybooth (Nuanced Teen Narratives)."
      },
      {
        "id": "YH6HIRWL5iM_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"regret\", \"reputation\", and \"consequence\" in flow."
      },
      {
        "id": "YH6HIRWL5iM_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "YH6HIRWL5iM_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_adv_1_1",
        "prompt": "Which channel hosts \"SO EMBARRASSED When My Teacher Read My Note To The Class!\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (storybooth (Nuanced Teen Narratives))."
      },
      {
        "id": "vq_ch_storybooth_adv_1_2",
        "prompt": "In \"SO EMBARRASSED When My Teacher Read My Note To The Class!\", why is paying attention to \"reputation\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"How classmates or a community view your character over time\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"How classmates or a community view your character over time\" inside the story scene",
        "hint": "Look at \"reputation\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_adv_1_3",
        "prompt": "After watching \"SO EMBARRASSED When My Teacher Read My Note To The Class!\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "reputation",
        "keywords": [
          "reputation",
          "regret",
          "reputation",
          "consequence",
          "perspective",
          "embarrassed",
          "when",
          "teacher",
          "read",
          "note",
          "class"
        ],
        "hint": "Try \"reputation\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"regret\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"reputation\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "reputation",
      "hint": "How classmates or a community view your character over time. (noun, starts with \"R\")",
      "sentence": "Kind actions build a trustworthy reputation."
    }
  },
  {
    "id": "vid_ch_storybooth_adv_89e6o4m1RG8",
    "title": "My Biggest Regret Of The School Year",
    "videoUrl": "https://www.youtube.com/watch?v=89e6o4m1RG8",
    "posterImage": "https://i.ytimg.com/vi/89e6o4m1RG8/hqdefault.jpg",
    "durationLabel": "3:14",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "storybooth (Nuanced Teen Narratives)",
    "channelId": "ch_storybooth_adv",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced, emotionally nuanced authentic storytime with idiomatic speech and moral dilemmas. Episode: \"My Biggest Regret Of The School Year\".",
    "keyVocab": [
      {
        "word": "regret",
        "meaning": "Wishing you had acted differently after seeing the result.",
        "ipaUS": "/rɪˈɡret/",
        "ipaUK": "/rɪˈɡret/",
        "pos": "noun",
        "example": "Honest reflection helped turn regret into wisdom."
      },
      {
        "word": "reputation",
        "meaning": "How classmates or a community view your character over time.",
        "ipaUS": "/ˌrep.jəˈteɪ.ʃən/",
        "ipaUK": "/ˌrep.jʊˈteɪ.ʃən/",
        "pos": "noun",
        "example": "Kind actions build a trustworthy reputation."
      },
      {
        "word": "consequence",
        "meaning": "The natural result that follows an action or decision.",
        "ipaUS": "/ˈkɑːn.sə.kwəns/",
        "ipaUK": "/ˈkɒn.sɪ.kwəns/",
        "pos": "noun",
        "example": "Thinking ahead avoids painful consequences."
      },
      {
        "word": "perspective",
        "meaning": "A way of understanding a situation from another point of view.",
        "ipaUS": "/pɚˈspek.tɪv/",
        "ipaUK": "/pəˈspek.tɪv/",
        "pos": "noun",
        "example": "Hearing her side gave everyone a fresh perspective."
      }
    ],
    "syncedCaptions": [
      {
        "id": "89e6o4m1RG8_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"My Biggest Regret Of The School Year\" showcases natural native-speed storytelling and expressive timing from storybooth (Nuanced Teen Narratives)."
      },
      {
        "id": "89e6o4m1RG8_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"regret\", \"reputation\", and \"consequence\" in flow."
      },
      {
        "id": "89e6o4m1RG8_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "89e6o4m1RG8_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_adv_2_1",
        "prompt": "Which channel hosts \"My Biggest Regret Of The School Year\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (storybooth (Nuanced Teen Narratives))."
      },
      {
        "id": "vq_ch_storybooth_adv_2_2",
        "prompt": "In \"My Biggest Regret Of The School Year\", why is paying attention to \"consequence\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"The natural result that follows an action or decision\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"The natural result that follows an action or decision\" inside the story scene",
        "hint": "Look at \"consequence\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_adv_2_3",
        "prompt": "After watching \"My Biggest Regret Of The School Year\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "consequence",
        "keywords": [
          "consequence",
          "regret",
          "reputation",
          "consequence",
          "perspective",
          "biggest",
          "regret",
          "school",
          "year"
        ],
        "hint": "Try \"consequence\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"regret\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"consequence\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "consequence",
      "hint": "The natural result that follows an action or decision. (noun, starts with \"C\")",
      "sentence": "Thinking ahead avoids painful consequences."
    }
  },
  {
    "id": "vid_ch_storybooth_adv_g5NglKjXq3Y",
    "title": "I Cheated On My Final Exam And Regret It",
    "videoUrl": "https://www.youtube.com/watch?v=g5NglKjXq3Y",
    "posterImage": "https://i.ytimg.com/vi/g5NglKjXq3Y/hqdefault.jpg",
    "durationLabel": "3:37",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "storybooth (Nuanced Teen Narratives)",
    "channelId": "ch_storybooth_adv",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced, emotionally nuanced authentic storytime with idiomatic speech and moral dilemmas. Episode: \"I Cheated On My Final Exam And Regret It\".",
    "keyVocab": [
      {
        "word": "regret",
        "meaning": "Wishing you had acted differently after seeing the result.",
        "ipaUS": "/rɪˈɡret/",
        "ipaUK": "/rɪˈɡret/",
        "pos": "noun",
        "example": "Honest reflection helped turn regret into wisdom."
      },
      {
        "word": "reputation",
        "meaning": "How classmates or a community view your character over time.",
        "ipaUS": "/ˌrep.jəˈteɪ.ʃən/",
        "ipaUK": "/ˌrep.jʊˈteɪ.ʃən/",
        "pos": "noun",
        "example": "Kind actions build a trustworthy reputation."
      },
      {
        "word": "consequence",
        "meaning": "The natural result that follows an action or decision.",
        "ipaUS": "/ˈkɑːn.sə.kwəns/",
        "ipaUK": "/ˈkɒn.sɪ.kwəns/",
        "pos": "noun",
        "example": "Thinking ahead avoids painful consequences."
      },
      {
        "word": "perspective",
        "meaning": "A way of understanding a situation from another point of view.",
        "ipaUS": "/pɚˈspek.tɪv/",
        "ipaUK": "/pəˈspek.tɪv/",
        "pos": "noun",
        "example": "Hearing her side gave everyone a fresh perspective."
      }
    ],
    "syncedCaptions": [
      {
        "id": "g5NglKjXq3Y_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"I Cheated On My Final Exam And Regret It\" showcases natural native-speed storytelling and expressive timing from storybooth (Nuanced Teen Narratives)."
      },
      {
        "id": "g5NglKjXq3Y_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"regret\", \"reputation\", and \"consequence\" in flow."
      },
      {
        "id": "g5NglKjXq3Y_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "g5NglKjXq3Y_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_adv_3_1",
        "prompt": "Which channel hosts \"I Cheated On My Final Exam And Regret It\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (storybooth (Nuanced Teen Narratives))."
      },
      {
        "id": "vq_ch_storybooth_adv_3_2",
        "prompt": "In \"I Cheated On My Final Exam And Regret It\", why is paying attention to \"perspective\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A way of understanding a situation from another point of view\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A way of understanding a situation from another point of view\" inside the story scene",
        "hint": "Look at \"perspective\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_adv_3_3",
        "prompt": "After watching \"I Cheated On My Final Exam And Regret It\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "perspective",
        "keywords": [
          "perspective",
          "regret",
          "reputation",
          "consequence",
          "perspective",
          "cheated",
          "final",
          "exam",
          "regret"
        ],
        "hint": "Try \"perspective\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"regret\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"perspective\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "perspective",
      "hint": "A way of understanding a situation from another point of view. (noun, starts with \"P\")",
      "sentence": "Hearing her side gave everyone a fresh perspective."
    }
  },
  {
    "id": "vid_ch_storybooth_adv_ZM_09G7gRQc",
    "title": "I Shouldn’t Have Prank Called My School",
    "videoUrl": "https://www.youtube.com/watch?v=ZM_09G7gRQc",
    "posterImage": "https://i.ytimg.com/vi/ZM_09G7gRQc/hqdefault.jpg",
    "durationLabel": "3:25",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "storybooth (Nuanced Teen Narratives)",
    "channelId": "ch_storybooth_adv",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced, emotionally nuanced authentic storytime with idiomatic speech and moral dilemmas. Episode: \"I Shouldn’t Have Prank Called My School\".",
    "keyVocab": [
      {
        "word": "regret",
        "meaning": "Wishing you had acted differently after seeing the result.",
        "ipaUS": "/rɪˈɡret/",
        "ipaUK": "/rɪˈɡret/",
        "pos": "noun",
        "example": "Honest reflection helped turn regret into wisdom."
      },
      {
        "word": "reputation",
        "meaning": "How classmates or a community view your character over time.",
        "ipaUS": "/ˌrep.jəˈteɪ.ʃən/",
        "ipaUK": "/ˌrep.jʊˈteɪ.ʃən/",
        "pos": "noun",
        "example": "Kind actions build a trustworthy reputation."
      },
      {
        "word": "consequence",
        "meaning": "The natural result that follows an action or decision.",
        "ipaUS": "/ˈkɑːn.sə.kwəns/",
        "ipaUK": "/ˈkɒn.sɪ.kwəns/",
        "pos": "noun",
        "example": "Thinking ahead avoids painful consequences."
      },
      {
        "word": "perspective",
        "meaning": "A way of understanding a situation from another point of view.",
        "ipaUS": "/pɚˈspek.tɪv/",
        "ipaUK": "/pəˈspek.tɪv/",
        "pos": "noun",
        "example": "Hearing her side gave everyone a fresh perspective."
      }
    ],
    "syncedCaptions": [
      {
        "id": "ZM_09G7gRQc_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"I Shouldn’t Have Prank Called My School\" showcases natural native-speed storytelling and expressive timing from storybooth (Nuanced Teen Narratives)."
      },
      {
        "id": "ZM_09G7gRQc_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"regret\", \"reputation\", and \"consequence\" in flow."
      },
      {
        "id": "ZM_09G7gRQc_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "ZM_09G7gRQc_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_adv_4_1",
        "prompt": "Which channel hosts \"I Shouldn’t Have Prank Called My School\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (storybooth (Nuanced Teen Narratives))."
      },
      {
        "id": "vq_ch_storybooth_adv_4_2",
        "prompt": "In \"I Shouldn’t Have Prank Called My School\", why is paying attention to \"regret\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Wishing you had acted differently after seeing the result\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Wishing you had acted differently after seeing the result\" inside the story scene",
        "hint": "Look at \"regret\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_adv_4_3",
        "prompt": "After watching \"I Shouldn’t Have Prank Called My School\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "regret",
        "keywords": [
          "regret",
          "regret",
          "reputation",
          "consequence",
          "perspective",
          "shouldn",
          "have",
          "prank",
          "called",
          "school"
        ],
        "hint": "Try \"regret\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"regret\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"regret\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "regret",
      "hint": "Wishing you had acted differently after seeing the result. (noun, starts with \"R\")",
      "sentence": "Honest reflection helped turn regret into wisdom."
    }
  },
  {
    "id": "vid_ch_storybooth_adv_oJlr3hpH2Gc",
    "title": "Birthday Party Prank",
    "videoUrl": "https://www.youtube.com/watch?v=oJlr3hpH2Gc",
    "posterImage": "https://i.ytimg.com/vi/oJlr3hpH2Gc/hqdefault.jpg",
    "durationLabel": "3:09",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "storybooth (Nuanced Teen Narratives)",
    "channelId": "ch_storybooth_adv",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced, emotionally nuanced authentic storytime with idiomatic speech and moral dilemmas. Episode: \"Birthday Party Prank\".",
    "keyVocab": [
      {
        "word": "regret",
        "meaning": "Wishing you had acted differently after seeing the result.",
        "ipaUS": "/rɪˈɡret/",
        "ipaUK": "/rɪˈɡret/",
        "pos": "noun",
        "example": "Honest reflection helped turn regret into wisdom."
      },
      {
        "word": "reputation",
        "meaning": "How classmates or a community view your character over time.",
        "ipaUS": "/ˌrep.jəˈteɪ.ʃən/",
        "ipaUK": "/ˌrep.jʊˈteɪ.ʃən/",
        "pos": "noun",
        "example": "Kind actions build a trustworthy reputation."
      },
      {
        "word": "consequence",
        "meaning": "The natural result that follows an action or decision.",
        "ipaUS": "/ˈkɑːn.sə.kwəns/",
        "ipaUK": "/ˈkɒn.sɪ.kwəns/",
        "pos": "noun",
        "example": "Thinking ahead avoids painful consequences."
      },
      {
        "word": "perspective",
        "meaning": "A way of understanding a situation from another point of view.",
        "ipaUS": "/pɚˈspek.tɪv/",
        "ipaUK": "/pəˈspek.tɪv/",
        "pos": "noun",
        "example": "Hearing her side gave everyone a fresh perspective."
      }
    ],
    "syncedCaptions": [
      {
        "id": "oJlr3hpH2Gc_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"Birthday Party Prank\" showcases natural native-speed storytelling and expressive timing from storybooth (Nuanced Teen Narratives)."
      },
      {
        "id": "oJlr3hpH2Gc_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"regret\", \"reputation\", and \"consequence\" in flow."
      },
      {
        "id": "oJlr3hpH2Gc_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "oJlr3hpH2Gc_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_adv_5_1",
        "prompt": "Which channel hosts \"Birthday Party Prank\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (storybooth (Nuanced Teen Narratives))."
      },
      {
        "id": "vq_ch_storybooth_adv_5_2",
        "prompt": "In \"Birthday Party Prank\", why is paying attention to \"reputation\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"How classmates or a community view your character over time\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"How classmates or a community view your character over time\" inside the story scene",
        "hint": "Look at \"reputation\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_adv_5_3",
        "prompt": "After watching \"Birthday Party Prank\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "reputation",
        "keywords": [
          "reputation",
          "regret",
          "reputation",
          "consequence",
          "perspective",
          "birthday",
          "party",
          "prank"
        ],
        "hint": "Try \"reputation\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"regret\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"reputation\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "reputation",
      "hint": "How classmates or a community view your character over time. (noun, starts with \"R\")",
      "sentence": "Kind actions build a trustworthy reputation."
    }
  },
  {
    "id": "vid_ch_storybooth_adv_CHfj6DDzymI",
    "title": "My Best Friend Kept A Huge Secret From Me",
    "videoUrl": "https://www.youtube.com/watch?v=CHfj6DDzymI",
    "posterImage": "https://i.ytimg.com/vi/CHfj6DDzymI/hqdefault.jpg",
    "durationLabel": "2:55",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "storybooth (Nuanced Teen Narratives)",
    "channelId": "ch_storybooth_adv",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced, emotionally nuanced authentic storytime with idiomatic speech and moral dilemmas. Episode: \"My Best Friend Kept A Huge Secret From Me\".",
    "keyVocab": [
      {
        "word": "regret",
        "meaning": "Wishing you had acted differently after seeing the result.",
        "ipaUS": "/rɪˈɡret/",
        "ipaUK": "/rɪˈɡret/",
        "pos": "noun",
        "example": "Honest reflection helped turn regret into wisdom."
      },
      {
        "word": "reputation",
        "meaning": "How classmates or a community view your character over time.",
        "ipaUS": "/ˌrep.jəˈteɪ.ʃən/",
        "ipaUK": "/ˌrep.jʊˈteɪ.ʃən/",
        "pos": "noun",
        "example": "Kind actions build a trustworthy reputation."
      },
      {
        "word": "consequence",
        "meaning": "The natural result that follows an action or decision.",
        "ipaUS": "/ˈkɑːn.sə.kwəns/",
        "ipaUK": "/ˈkɒn.sɪ.kwəns/",
        "pos": "noun",
        "example": "Thinking ahead avoids painful consequences."
      },
      {
        "word": "perspective",
        "meaning": "A way of understanding a situation from another point of view.",
        "ipaUS": "/pɚˈspek.tɪv/",
        "ipaUK": "/pəˈspek.tɪv/",
        "pos": "noun",
        "example": "Hearing her side gave everyone a fresh perspective."
      }
    ],
    "syncedCaptions": [
      {
        "id": "CHfj6DDzymI_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"My Best Friend Kept A Huge Secret From Me\" showcases natural native-speed storytelling and expressive timing from storybooth (Nuanced Teen Narratives)."
      },
      {
        "id": "CHfj6DDzymI_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"regret\", \"reputation\", and \"consequence\" in flow."
      },
      {
        "id": "CHfj6DDzymI_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "CHfj6DDzymI_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_adv_6_1",
        "prompt": "Which channel hosts \"My Best Friend Kept A Huge Secret From Me\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (storybooth (Nuanced Teen Narratives))."
      },
      {
        "id": "vq_ch_storybooth_adv_6_2",
        "prompt": "In \"My Best Friend Kept A Huge Secret From Me\", why is paying attention to \"consequence\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"The natural result that follows an action or decision\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"The natural result that follows an action or decision\" inside the story scene",
        "hint": "Look at \"consequence\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_adv_6_3",
        "prompt": "After watching \"My Best Friend Kept A Huge Secret From Me\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "consequence",
        "keywords": [
          "consequence",
          "regret",
          "reputation",
          "consequence",
          "perspective",
          "best",
          "friend",
          "kept",
          "huge",
          "secret",
          "from"
        ],
        "hint": "Try \"consequence\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"regret\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"consequence\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "consequence",
      "hint": "The natural result that follows an action or decision. (noun, starts with \"C\")",
      "sentence": "Thinking ahead avoids painful consequences."
    }
  },
  {
    "id": "vid_ch_storybooth_adv_OvAgTvsEwM8",
    "title": "My Best Friend Was Jealous Of My Popularity",
    "videoUrl": "https://www.youtube.com/watch?v=OvAgTvsEwM8",
    "posterImage": "https://i.ytimg.com/vi/OvAgTvsEwM8/hqdefault.jpg",
    "durationLabel": "2:49",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "storybooth (Nuanced Teen Narratives)",
    "channelId": "ch_storybooth_adv",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced, emotionally nuanced authentic storytime with idiomatic speech and moral dilemmas. Episode: \"My Best Friend Was Jealous Of My Popularity\".",
    "keyVocab": [
      {
        "word": "regret",
        "meaning": "Wishing you had acted differently after seeing the result.",
        "ipaUS": "/rɪˈɡret/",
        "ipaUK": "/rɪˈɡret/",
        "pos": "noun",
        "example": "Honest reflection helped turn regret into wisdom."
      },
      {
        "word": "reputation",
        "meaning": "How classmates or a community view your character over time.",
        "ipaUS": "/ˌrep.jəˈteɪ.ʃən/",
        "ipaUK": "/ˌrep.jʊˈteɪ.ʃən/",
        "pos": "noun",
        "example": "Kind actions build a trustworthy reputation."
      },
      {
        "word": "consequence",
        "meaning": "The natural result that follows an action or decision.",
        "ipaUS": "/ˈkɑːn.sə.kwəns/",
        "ipaUK": "/ˈkɒn.sɪ.kwəns/",
        "pos": "noun",
        "example": "Thinking ahead avoids painful consequences."
      },
      {
        "word": "perspective",
        "meaning": "A way of understanding a situation from another point of view.",
        "ipaUS": "/pɚˈspek.tɪv/",
        "ipaUK": "/pəˈspek.tɪv/",
        "pos": "noun",
        "example": "Hearing her side gave everyone a fresh perspective."
      }
    ],
    "syncedCaptions": [
      {
        "id": "OvAgTvsEwM8_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"My Best Friend Was Jealous Of My Popularity\" showcases natural native-speed storytelling and expressive timing from storybooth (Nuanced Teen Narratives)."
      },
      {
        "id": "OvAgTvsEwM8_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"regret\", \"reputation\", and \"consequence\" in flow."
      },
      {
        "id": "OvAgTvsEwM8_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "OvAgTvsEwM8_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_adv_7_1",
        "prompt": "Which channel hosts \"My Best Friend Was Jealous Of My Popularity\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (storybooth (Nuanced Teen Narratives))."
      },
      {
        "id": "vq_ch_storybooth_adv_7_2",
        "prompt": "In \"My Best Friend Was Jealous Of My Popularity\", why is paying attention to \"perspective\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A way of understanding a situation from another point of view\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A way of understanding a situation from another point of view\" inside the story scene",
        "hint": "Look at \"perspective\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_adv_7_3",
        "prompt": "After watching \"My Best Friend Was Jealous Of My Popularity\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "perspective",
        "keywords": [
          "perspective",
          "regret",
          "reputation",
          "consequence",
          "perspective",
          "best",
          "friend",
          "jealous",
          "popularity"
        ],
        "hint": "Try \"perspective\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"regret\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"perspective\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "perspective",
      "hint": "A way of understanding a situation from another point of view. (noun, starts with \"P\")",
      "sentence": "Hearing her side gave everyone a fresh perspective."
    }
  },
  {
    "id": "vid_ch_storybooth_adv_mvx--sSesNo",
    "title": "My Track Season Was Ruined",
    "videoUrl": "https://www.youtube.com/watch?v=mvx--sSesNo",
    "posterImage": "https://i.ytimg.com/vi/mvx--sSesNo/hqdefault.jpg",
    "durationLabel": "3:25",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "storybooth (Nuanced Teen Narratives)",
    "channelId": "ch_storybooth_adv",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced, emotionally nuanced authentic storytime with idiomatic speech and moral dilemmas. Episode: \"My Track Season Was Ruined\".",
    "keyVocab": [
      {
        "word": "regret",
        "meaning": "Wishing you had acted differently after seeing the result.",
        "ipaUS": "/rɪˈɡret/",
        "ipaUK": "/rɪˈɡret/",
        "pos": "noun",
        "example": "Honest reflection helped turn regret into wisdom."
      },
      {
        "word": "reputation",
        "meaning": "How classmates or a community view your character over time.",
        "ipaUS": "/ˌrep.jəˈteɪ.ʃən/",
        "ipaUK": "/ˌrep.jʊˈteɪ.ʃən/",
        "pos": "noun",
        "example": "Kind actions build a trustworthy reputation."
      },
      {
        "word": "consequence",
        "meaning": "The natural result that follows an action or decision.",
        "ipaUS": "/ˈkɑːn.sə.kwəns/",
        "ipaUK": "/ˈkɒn.sɪ.kwəns/",
        "pos": "noun",
        "example": "Thinking ahead avoids painful consequences."
      },
      {
        "word": "perspective",
        "meaning": "A way of understanding a situation from another point of view.",
        "ipaUS": "/pɚˈspek.tɪv/",
        "ipaUK": "/pəˈspek.tɪv/",
        "pos": "noun",
        "example": "Hearing her side gave everyone a fresh perspective."
      }
    ],
    "syncedCaptions": [
      {
        "id": "mvx--sSesNo_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"My Track Season Was Ruined\" showcases natural native-speed storytelling and expressive timing from storybooth (Nuanced Teen Narratives)."
      },
      {
        "id": "mvx--sSesNo_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"regret\", \"reputation\", and \"consequence\" in flow."
      },
      {
        "id": "mvx--sSesNo_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "mvx--sSesNo_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_adv_8_1",
        "prompt": "Which channel hosts \"My Track Season Was Ruined\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (storybooth (Nuanced Teen Narratives))."
      },
      {
        "id": "vq_ch_storybooth_adv_8_2",
        "prompt": "In \"My Track Season Was Ruined\", why is paying attention to \"regret\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Wishing you had acted differently after seeing the result\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Wishing you had acted differently after seeing the result\" inside the story scene",
        "hint": "Look at \"regret\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_adv_8_3",
        "prompt": "After watching \"My Track Season Was Ruined\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "regret",
        "keywords": [
          "regret",
          "regret",
          "reputation",
          "consequence",
          "perspective",
          "track",
          "season",
          "ruined"
        ],
        "hint": "Try \"regret\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"regret\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"regret\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "regret",
      "hint": "Wishing you had acted differently after seeing the result. (noun, starts with \"R\")",
      "sentence": "Honest reflection helped turn regret into wisdom."
    }
  },
  {
    "id": "vid_ch_storybooth_adv_dQPTwAy9Ixs",
    "title": "I Stood Up to Racist Mean Girls",
    "videoUrl": "https://www.youtube.com/watch?v=dQPTwAy9Ixs",
    "posterImage": "https://i.ytimg.com/vi/dQPTwAy9Ixs/hqdefault.jpg",
    "durationLabel": "2:14",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "storybooth (Nuanced Teen Narratives)",
    "channelId": "ch_storybooth_adv",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced, emotionally nuanced authentic storytime with idiomatic speech and moral dilemmas. Episode: \"I Stood Up to Racist Mean Girls\".",
    "keyVocab": [
      {
        "word": "regret",
        "meaning": "Wishing you had acted differently after seeing the result.",
        "ipaUS": "/rɪˈɡret/",
        "ipaUK": "/rɪˈɡret/",
        "pos": "noun",
        "example": "Honest reflection helped turn regret into wisdom."
      },
      {
        "word": "reputation",
        "meaning": "How classmates or a community view your character over time.",
        "ipaUS": "/ˌrep.jəˈteɪ.ʃən/",
        "ipaUK": "/ˌrep.jʊˈteɪ.ʃən/",
        "pos": "noun",
        "example": "Kind actions build a trustworthy reputation."
      },
      {
        "word": "consequence",
        "meaning": "The natural result that follows an action or decision.",
        "ipaUS": "/ˈkɑːn.sə.kwəns/",
        "ipaUK": "/ˈkɒn.sɪ.kwəns/",
        "pos": "noun",
        "example": "Thinking ahead avoids painful consequences."
      },
      {
        "word": "perspective",
        "meaning": "A way of understanding a situation from another point of view.",
        "ipaUS": "/pɚˈspek.tɪv/",
        "ipaUK": "/pəˈspek.tɪv/",
        "pos": "noun",
        "example": "Hearing her side gave everyone a fresh perspective."
      }
    ],
    "syncedCaptions": [
      {
        "id": "dQPTwAy9Ixs_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"I Stood Up to Racist Mean Girls\" showcases natural native-speed storytelling and expressive timing from storybooth (Nuanced Teen Narratives)."
      },
      {
        "id": "dQPTwAy9Ixs_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"regret\", \"reputation\", and \"consequence\" in flow."
      },
      {
        "id": "dQPTwAy9Ixs_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "dQPTwAy9Ixs_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_adv_9_1",
        "prompt": "Which channel hosts \"I Stood Up to Racist Mean Girls\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (storybooth (Nuanced Teen Narratives))."
      },
      {
        "id": "vq_ch_storybooth_adv_9_2",
        "prompt": "In \"I Stood Up to Racist Mean Girls\", why is paying attention to \"reputation\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"How classmates or a community view your character over time\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"How classmates or a community view your character over time\" inside the story scene",
        "hint": "Look at \"reputation\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_adv_9_3",
        "prompt": "After watching \"I Stood Up to Racist Mean Girls\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "reputation",
        "keywords": [
          "reputation",
          "regret",
          "reputation",
          "consequence",
          "perspective",
          "stood",
          "racist",
          "mean",
          "girls"
        ],
        "hint": "Try \"reputation\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"regret\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"reputation\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "reputation",
      "hint": "How classmates or a community view your character over time. (noun, starts with \"R\")",
      "sentence": "Kind actions build a trustworthy reputation."
    }
  },
  {
    "id": "vid_ch_storybooth_adv_SSkddWj-X7w",
    "title": "My Life In A Wheelchair Doesn’t Stop Me",
    "videoUrl": "https://www.youtube.com/watch?v=SSkddWj-X7w",
    "posterImage": "https://i.ytimg.com/vi/SSkddWj-X7w/hqdefault.jpg",
    "durationLabel": "3:01",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "storybooth (Nuanced Teen Narratives)",
    "channelId": "ch_storybooth_adv",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced, emotionally nuanced authentic storytime with idiomatic speech and moral dilemmas. Episode: \"My Life In A Wheelchair Doesn’t Stop Me\".",
    "keyVocab": [
      {
        "word": "regret",
        "meaning": "Wishing you had acted differently after seeing the result.",
        "ipaUS": "/rɪˈɡret/",
        "ipaUK": "/rɪˈɡret/",
        "pos": "noun",
        "example": "Honest reflection helped turn regret into wisdom."
      },
      {
        "word": "reputation",
        "meaning": "How classmates or a community view your character over time.",
        "ipaUS": "/ˌrep.jəˈteɪ.ʃən/",
        "ipaUK": "/ˌrep.jʊˈteɪ.ʃən/",
        "pos": "noun",
        "example": "Kind actions build a trustworthy reputation."
      },
      {
        "word": "consequence",
        "meaning": "The natural result that follows an action or decision.",
        "ipaUS": "/ˈkɑːn.sə.kwəns/",
        "ipaUK": "/ˈkɒn.sɪ.kwəns/",
        "pos": "noun",
        "example": "Thinking ahead avoids painful consequences."
      },
      {
        "word": "perspective",
        "meaning": "A way of understanding a situation from another point of view.",
        "ipaUS": "/pɚˈspek.tɪv/",
        "ipaUK": "/pəˈspek.tɪv/",
        "pos": "noun",
        "example": "Hearing her side gave everyone a fresh perspective."
      }
    ],
    "syncedCaptions": [
      {
        "id": "SSkddWj-X7w_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"My Life In A Wheelchair Doesn’t Stop Me\" showcases natural native-speed storytelling and expressive timing from storybooth (Nuanced Teen Narratives)."
      },
      {
        "id": "SSkddWj-X7w_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"regret\", \"reputation\", and \"consequence\" in flow."
      },
      {
        "id": "SSkddWj-X7w_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "SSkddWj-X7w_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_adv_10_1",
        "prompt": "Which channel hosts \"My Life In A Wheelchair Doesn’t Stop Me\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (storybooth (Nuanced Teen Narratives))."
      },
      {
        "id": "vq_ch_storybooth_adv_10_2",
        "prompt": "In \"My Life In A Wheelchair Doesn’t Stop Me\", why is paying attention to \"consequence\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"The natural result that follows an action or decision\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"The natural result that follows an action or decision\" inside the story scene",
        "hint": "Look at \"consequence\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_adv_10_3",
        "prompt": "After watching \"My Life In A Wheelchair Doesn’t Stop Me\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "consequence",
        "keywords": [
          "consequence",
          "regret",
          "reputation",
          "consequence",
          "perspective",
          "life",
          "wheelchair",
          "doesn",
          "stop"
        ],
        "hint": "Try \"consequence\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"regret\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"consequence\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "consequence",
      "hint": "The natural result that follows an action or decision. (noun, starts with \"C\")",
      "sentence": "Thinking ahead avoids painful consequences."
    }
  },
  {
    "id": "vid_ch_storybooth_adv_0ag99jKAt-o",
    "title": "Mexico Earthquake Hit My School",
    "videoUrl": "https://www.youtube.com/watch?v=0ag99jKAt-o",
    "posterImage": "https://i.ytimg.com/vi/0ag99jKAt-o/hqdefault.jpg",
    "durationLabel": "3:14",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "storybooth (Nuanced Teen Narratives)",
    "channelId": "ch_storybooth_adv",
    "channelUrl": "https://www.youtube.com/@Storybooth",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced, emotionally nuanced authentic storytime with idiomatic speech and moral dilemmas. Episode: \"Mexico Earthquake Hit My School\".",
    "keyVocab": [
      {
        "word": "regret",
        "meaning": "Wishing you had acted differently after seeing the result.",
        "ipaUS": "/rɪˈɡret/",
        "ipaUK": "/rɪˈɡret/",
        "pos": "noun",
        "example": "Honest reflection helped turn regret into wisdom."
      },
      {
        "word": "reputation",
        "meaning": "How classmates or a community view your character over time.",
        "ipaUS": "/ˌrep.jəˈteɪ.ʃən/",
        "ipaUK": "/ˌrep.jʊˈteɪ.ʃən/",
        "pos": "noun",
        "example": "Kind actions build a trustworthy reputation."
      },
      {
        "word": "consequence",
        "meaning": "The natural result that follows an action or decision.",
        "ipaUS": "/ˈkɑːn.sə.kwəns/",
        "ipaUK": "/ˈkɒn.sɪ.kwəns/",
        "pos": "noun",
        "example": "Thinking ahead avoids painful consequences."
      },
      {
        "word": "perspective",
        "meaning": "A way of understanding a situation from another point of view.",
        "ipaUS": "/pɚˈspek.tɪv/",
        "ipaUK": "/pəˈspek.tɪv/",
        "pos": "noun",
        "example": "Hearing her side gave everyone a fresh perspective."
      }
    ],
    "syncedCaptions": [
      {
        "id": "0ag99jKAt-o_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"Mexico Earthquake Hit My School\" showcases natural native-speed storytelling and expressive timing from storybooth (Nuanced Teen Narratives)."
      },
      {
        "id": "0ag99jKAt-o_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"regret\", \"reputation\", and \"consequence\" in flow."
      },
      {
        "id": "0ag99jKAt-o_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "0ag99jKAt-o_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_storybooth_adv_11_1",
        "prompt": "Which channel hosts \"Mexico Earthquake Hit My School\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "storybooth (Nuanced Teen Narratives) (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (storybooth (Nuanced Teen Narratives))."
      },
      {
        "id": "vq_ch_storybooth_adv_11_2",
        "prompt": "In \"Mexico Earthquake Hit My School\", why is paying attention to \"perspective\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A way of understanding a situation from another point of view\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A way of understanding a situation from another point of view\" inside the story scene",
        "hint": "Look at \"perspective\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_storybooth_adv_11_3",
        "prompt": "After watching \"Mexico Earthquake Hit My School\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "perspective",
        "keywords": [
          "perspective",
          "regret",
          "reputation",
          "consequence",
          "perspective",
          "mexico",
          "earthquake",
          "school"
        ],
        "hint": "Try \"perspective\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"regret\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"perspective\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "perspective",
      "hint": "A way of understanding a situation from another point of view. (noun, starts with \"P\")",
      "sentence": "Hearing her side gave everyone a fresh perspective."
    }
  },
  {
    "id": "vid_ch_theodd1sout_-t8DRaf6l7A",
    "title": "Getting Punched for Free",
    "videoUrl": "https://www.youtube.com/watch?v=-t8DRaf6l7A",
    "posterImage": "https://i.ytimg.com/vi/-t8DRaf6l7A/hqdefault.jpg",
    "durationLabel": "8:50",
    "theme": "Hobbies & Activities",
    "cefrBand": "C1-C2",
    "channelName": "TheOdd1sOut",
    "channelId": "ch_theodd1sout",
    "channelUrl": "https://www.youtube.com/@theodd1sout",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced conversational American English comedy and personal storytime packed with idioms. Episode: \"Getting Punched for Free\".",
    "keyVocab": [
      {
        "word": "sarcasm",
        "meaning": "Humor that says the opposite of what is literally meant.",
        "ipaUS": "/ˈsɑːr.kæz.əm/",
        "ipaUK": "/ˈsɑː.kæz.əm/",
        "pos": "noun",
        "example": "He used playful sarcasm when joking about his chore chart."
      },
      {
        "word": "anecdote",
        "meaning": "A short, amusing real-life story told to illustrate a point.",
        "ipaUS": "/ˈæn.ɪk.doʊt/",
        "ipaUK": "/ˈæn.ɪk.dəʊt/",
        "pos": "noun",
        "example": "James opens every video with a funny childhood anecdote."
      },
      {
        "word": "exaggerate",
        "meaning": "To stretch details dramatically for comedy or emphasis.",
        "ipaUS": "/ɪɡˈzædʒ.ə.reɪt/",
        "ipaUK": "/ɪɡˈzædʒ.ə.reɪt/",
        "pos": "verb",
        "example": "Comedians often exaggerate messy rooms for laughs."
      },
      {
        "word": "inspiration",
        "meaning": "A spark of excitement that drives a creative project.",
        "ipaUS": "/ˌɪn.spəˈreɪ.ʃən/",
        "ipaUK": "/ˌɪn.spɪˈreɪ.ʃən/",
        "pos": "noun",
        "example": "Old comic strips gave him artistic inspiration."
      }
    ],
    "syncedCaptions": [
      {
        "id": "-t8DRaf6l7A_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"Getting Punched for Free\" showcases natural native-speed storytelling and expressive timing from TheOdd1sOut."
      },
      {
        "id": "-t8DRaf6l7A_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"sarcasm\", \"anecdote\", and \"exaggerate\" in flow."
      },
      {
        "id": "-t8DRaf6l7A_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "-t8DRaf6l7A_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_theodd1sout_0_1",
        "prompt": "Which channel hosts \"Getting Punched for Free\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TheOdd1sOut (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TheOdd1sOut (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (TheOdd1sOut)."
      },
      {
        "id": "vq_ch_theodd1sout_0_2",
        "prompt": "In \"Getting Punched for Free\", why is paying attention to \"sarcasm\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Humor that says the opposite of what is literally meant\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Humor that says the opposite of what is literally meant\" inside the story scene",
        "hint": "Look at \"sarcasm\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_theodd1sout_0_3",
        "prompt": "After watching \"Getting Punched for Free\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "sarcasm",
        "keywords": [
          "sarcasm",
          "sarcasm",
          "anecdote",
          "exaggerate",
          "inspiration",
          "getting",
          "punched",
          "free"
        ],
        "hint": "Try \"sarcasm\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"sarcasm\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"sarcasm\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "sarcasm",
      "hint": "Humor that says the opposite of what is literally meant. (noun, starts with \"S\")",
      "sentence": "He used playful sarcasm when joking about his chore chart."
    }
  },
  {
    "id": "vid_ch_theodd1sout_Lo-PFoUhBZk",
    "title": "Why I STILL Love Comics",
    "videoUrl": "https://www.youtube.com/watch?v=Lo-PFoUhBZk",
    "posterImage": "https://i.ytimg.com/vi/Lo-PFoUhBZk/hqdefault.jpg",
    "durationLabel": "5:54",
    "theme": "Hobbies & Activities",
    "cefrBand": "C1-C2",
    "channelName": "TheOdd1sOut",
    "channelId": "ch_theodd1sout",
    "channelUrl": "https://www.youtube.com/@theodd1sout",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced conversational American English comedy and personal storytime packed with idioms. Episode: \"Why I STILL Love Comics\".",
    "keyVocab": [
      {
        "word": "sarcasm",
        "meaning": "Humor that says the opposite of what is literally meant.",
        "ipaUS": "/ˈsɑːr.kæz.əm/",
        "ipaUK": "/ˈsɑː.kæz.əm/",
        "pos": "noun",
        "example": "He used playful sarcasm when joking about his chore chart."
      },
      {
        "word": "anecdote",
        "meaning": "A short, amusing real-life story told to illustrate a point.",
        "ipaUS": "/ˈæn.ɪk.doʊt/",
        "ipaUK": "/ˈæn.ɪk.dəʊt/",
        "pos": "noun",
        "example": "James opens every video with a funny childhood anecdote."
      },
      {
        "word": "exaggerate",
        "meaning": "To stretch details dramatically for comedy or emphasis.",
        "ipaUS": "/ɪɡˈzædʒ.ə.reɪt/",
        "ipaUK": "/ɪɡˈzædʒ.ə.reɪt/",
        "pos": "verb",
        "example": "Comedians often exaggerate messy rooms for laughs."
      },
      {
        "word": "inspiration",
        "meaning": "A spark of excitement that drives a creative project.",
        "ipaUS": "/ˌɪn.spəˈreɪ.ʃən/",
        "ipaUK": "/ˌɪn.spɪˈreɪ.ʃən/",
        "pos": "noun",
        "example": "Old comic strips gave him artistic inspiration."
      }
    ],
    "syncedCaptions": [
      {
        "id": "Lo-PFoUhBZk_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"Why I STILL Love Comics\" showcases natural native-speed storytelling and expressive timing from TheOdd1sOut."
      },
      {
        "id": "Lo-PFoUhBZk_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"sarcasm\", \"anecdote\", and \"exaggerate\" in flow."
      },
      {
        "id": "Lo-PFoUhBZk_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "Lo-PFoUhBZk_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_theodd1sout_1_1",
        "prompt": "Which channel hosts \"Why I STILL Love Comics\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TheOdd1sOut (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TheOdd1sOut (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (TheOdd1sOut)."
      },
      {
        "id": "vq_ch_theodd1sout_1_2",
        "prompt": "In \"Why I STILL Love Comics\", why is paying attention to \"anecdote\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A short, amusing real-life story told to illustrate a point\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A short, amusing real-life story told to illustrate a point\" inside the story scene",
        "hint": "Look at \"anecdote\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_theodd1sout_1_3",
        "prompt": "After watching \"Why I STILL Love Comics\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "anecdote",
        "keywords": [
          "anecdote",
          "sarcasm",
          "anecdote",
          "exaggerate",
          "inspiration",
          "still",
          "love",
          "comics"
        ],
        "hint": "Try \"anecdote\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"sarcasm\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"anecdote\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "anecdote",
      "hint": "A short, amusing real-life story told to illustrate a point. (noun, starts with \"A\")",
      "sentence": "James opens every video with a funny childhood anecdote."
    }
  },
  {
    "id": "vid_ch_theodd1sout_mQbK5ol7qSI",
    "title": "My Thoughts on the Science Fair (I didn't like it)",
    "videoUrl": "https://www.youtube.com/watch?v=mQbK5ol7qSI",
    "posterImage": "https://i.ytimg.com/vi/mQbK5ol7qSI/hqdefault.jpg",
    "durationLabel": "7:18",
    "theme": "Hobbies & Activities",
    "cefrBand": "C1-C2",
    "channelName": "TheOdd1sOut",
    "channelId": "ch_theodd1sout",
    "channelUrl": "https://www.youtube.com/@theodd1sout",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced conversational American English comedy and personal storytime packed with idioms. Episode: \"My Thoughts on the Science Fair (I didn't like it)\".",
    "keyVocab": [
      {
        "word": "sarcasm",
        "meaning": "Humor that says the opposite of what is literally meant.",
        "ipaUS": "/ˈsɑːr.kæz.əm/",
        "ipaUK": "/ˈsɑː.kæz.əm/",
        "pos": "noun",
        "example": "He used playful sarcasm when joking about his chore chart."
      },
      {
        "word": "anecdote",
        "meaning": "A short, amusing real-life story told to illustrate a point.",
        "ipaUS": "/ˈæn.ɪk.doʊt/",
        "ipaUK": "/ˈæn.ɪk.dəʊt/",
        "pos": "noun",
        "example": "James opens every video with a funny childhood anecdote."
      },
      {
        "word": "exaggerate",
        "meaning": "To stretch details dramatically for comedy or emphasis.",
        "ipaUS": "/ɪɡˈzædʒ.ə.reɪt/",
        "ipaUK": "/ɪɡˈzædʒ.ə.reɪt/",
        "pos": "verb",
        "example": "Comedians often exaggerate messy rooms for laughs."
      },
      {
        "word": "inspiration",
        "meaning": "A spark of excitement that drives a creative project.",
        "ipaUS": "/ˌɪn.spəˈreɪ.ʃən/",
        "ipaUK": "/ˌɪn.spɪˈreɪ.ʃən/",
        "pos": "noun",
        "example": "Old comic strips gave him artistic inspiration."
      }
    ],
    "syncedCaptions": [
      {
        "id": "mQbK5ol7qSI_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"My Thoughts on the Science Fair (I didn't like it)\" showcases natural native-speed storytelling and expressive timing from TheOdd1sOut."
      },
      {
        "id": "mQbK5ol7qSI_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"sarcasm\", \"anecdote\", and \"exaggerate\" in flow."
      },
      {
        "id": "mQbK5ol7qSI_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "mQbK5ol7qSI_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_theodd1sout_2_1",
        "prompt": "Which channel hosts \"My Thoughts on the Science Fair (I didn't like it)\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TheOdd1sOut (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TheOdd1sOut (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (TheOdd1sOut)."
      },
      {
        "id": "vq_ch_theodd1sout_2_2",
        "prompt": "In \"My Thoughts on the Science Fair (I didn't like it)\", why is paying attention to \"exaggerate\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"To stretch details dramatically for comedy or emphasis\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"To stretch details dramatically for comedy or emphasis\" inside the story scene",
        "hint": "Look at \"exaggerate\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_theodd1sout_2_3",
        "prompt": "After watching \"My Thoughts on the Science Fair (I didn't like it)\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "exaggerate",
        "keywords": [
          "exaggerate",
          "sarcasm",
          "anecdote",
          "exaggerate",
          "inspiration",
          "thoughts",
          "science",
          "fair",
          "didn",
          "like"
        ],
        "hint": "Try \"exaggerate\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"sarcasm\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"exaggerate\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "exaggerate",
      "hint": "To stretch details dramatically for comedy or emphasis. (verb, starts with \"E\")",
      "sentence": "Comedians often exaggerate messy rooms for laughs."
    }
  },
  {
    "id": "vid_ch_theodd1sout_WfAmK8u0Mx8",
    "title": "The IKEA Experience",
    "videoUrl": "https://www.youtube.com/watch?v=WfAmK8u0Mx8",
    "posterImage": "https://i.ytimg.com/vi/WfAmK8u0Mx8/hqdefault.jpg",
    "durationLabel": "8:50",
    "theme": "Hobbies & Activities",
    "cefrBand": "C1-C2",
    "channelName": "TheOdd1sOut",
    "channelId": "ch_theodd1sout",
    "channelUrl": "https://www.youtube.com/@theodd1sout",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced conversational American English comedy and personal storytime packed with idioms. Episode: \"The IKEA Experience\".",
    "keyVocab": [
      {
        "word": "sarcasm",
        "meaning": "Humor that says the opposite of what is literally meant.",
        "ipaUS": "/ˈsɑːr.kæz.əm/",
        "ipaUK": "/ˈsɑː.kæz.əm/",
        "pos": "noun",
        "example": "He used playful sarcasm when joking about his chore chart."
      },
      {
        "word": "anecdote",
        "meaning": "A short, amusing real-life story told to illustrate a point.",
        "ipaUS": "/ˈæn.ɪk.doʊt/",
        "ipaUK": "/ˈæn.ɪk.dəʊt/",
        "pos": "noun",
        "example": "James opens every video with a funny childhood anecdote."
      },
      {
        "word": "exaggerate",
        "meaning": "To stretch details dramatically for comedy or emphasis.",
        "ipaUS": "/ɪɡˈzædʒ.ə.reɪt/",
        "ipaUK": "/ɪɡˈzædʒ.ə.reɪt/",
        "pos": "verb",
        "example": "Comedians often exaggerate messy rooms for laughs."
      },
      {
        "word": "inspiration",
        "meaning": "A spark of excitement that drives a creative project.",
        "ipaUS": "/ˌɪn.spəˈreɪ.ʃən/",
        "ipaUK": "/ˌɪn.spɪˈreɪ.ʃən/",
        "pos": "noun",
        "example": "Old comic strips gave him artistic inspiration."
      }
    ],
    "syncedCaptions": [
      {
        "id": "WfAmK8u0Mx8_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"The IKEA Experience\" showcases natural native-speed storytelling and expressive timing from TheOdd1sOut."
      },
      {
        "id": "WfAmK8u0Mx8_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"sarcasm\", \"anecdote\", and \"exaggerate\" in flow."
      },
      {
        "id": "WfAmK8u0Mx8_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "WfAmK8u0Mx8_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_theodd1sout_3_1",
        "prompt": "Which channel hosts \"The IKEA Experience\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TheOdd1sOut (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TheOdd1sOut (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (TheOdd1sOut)."
      },
      {
        "id": "vq_ch_theodd1sout_3_2",
        "prompt": "In \"The IKEA Experience\", why is paying attention to \"inspiration\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A spark of excitement that drives a creative project\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A spark of excitement that drives a creative project\" inside the story scene",
        "hint": "Look at \"inspiration\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_theodd1sout_3_3",
        "prompt": "After watching \"The IKEA Experience\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "inspiration",
        "keywords": [
          "inspiration",
          "sarcasm",
          "anecdote",
          "exaggerate",
          "inspiration",
          "ikea",
          "experience"
        ],
        "hint": "Try \"inspiration\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"sarcasm\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"inspiration\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "inspiration",
      "hint": "A spark of excitement that drives a creative project. (noun, starts with \"I\")",
      "sentence": "Old comic strips gave him artistic inspiration."
    }
  },
  {
    "id": "vid_ch_theodd1sout_2jQBTKfH1fk",
    "title": "Movies I Thought Were Weird",
    "videoUrl": "https://www.youtube.com/watch?v=2jQBTKfH1fk",
    "posterImage": "https://i.ytimg.com/vi/2jQBTKfH1fk/hqdefault.jpg",
    "durationLabel": "7:48",
    "theme": "Hobbies & Activities",
    "cefrBand": "C1-C2",
    "channelName": "TheOdd1sOut",
    "channelId": "ch_theodd1sout",
    "channelUrl": "https://www.youtube.com/@theodd1sout",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced conversational American English comedy and personal storytime packed with idioms. Episode: \"Movies I Thought Were Weird\".",
    "keyVocab": [
      {
        "word": "sarcasm",
        "meaning": "Humor that says the opposite of what is literally meant.",
        "ipaUS": "/ˈsɑːr.kæz.əm/",
        "ipaUK": "/ˈsɑː.kæz.əm/",
        "pos": "noun",
        "example": "He used playful sarcasm when joking about his chore chart."
      },
      {
        "word": "anecdote",
        "meaning": "A short, amusing real-life story told to illustrate a point.",
        "ipaUS": "/ˈæn.ɪk.doʊt/",
        "ipaUK": "/ˈæn.ɪk.dəʊt/",
        "pos": "noun",
        "example": "James opens every video with a funny childhood anecdote."
      },
      {
        "word": "exaggerate",
        "meaning": "To stretch details dramatically for comedy or emphasis.",
        "ipaUS": "/ɪɡˈzædʒ.ə.reɪt/",
        "ipaUK": "/ɪɡˈzædʒ.ə.reɪt/",
        "pos": "verb",
        "example": "Comedians often exaggerate messy rooms for laughs."
      },
      {
        "word": "inspiration",
        "meaning": "A spark of excitement that drives a creative project.",
        "ipaUS": "/ˌɪn.spəˈreɪ.ʃən/",
        "ipaUK": "/ˌɪn.spɪˈreɪ.ʃən/",
        "pos": "noun",
        "example": "Old comic strips gave him artistic inspiration."
      }
    ],
    "syncedCaptions": [
      {
        "id": "2jQBTKfH1fk_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"Movies I Thought Were Weird\" showcases natural native-speed storytelling and expressive timing from TheOdd1sOut."
      },
      {
        "id": "2jQBTKfH1fk_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"sarcasm\", \"anecdote\", and \"exaggerate\" in flow."
      },
      {
        "id": "2jQBTKfH1fk_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "2jQBTKfH1fk_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_theodd1sout_4_1",
        "prompt": "Which channel hosts \"Movies I Thought Were Weird\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TheOdd1sOut (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TheOdd1sOut (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (TheOdd1sOut)."
      },
      {
        "id": "vq_ch_theodd1sout_4_2",
        "prompt": "In \"Movies I Thought Were Weird\", why is paying attention to \"sarcasm\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Humor that says the opposite of what is literally meant\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Humor that says the opposite of what is literally meant\" inside the story scene",
        "hint": "Look at \"sarcasm\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_theodd1sout_4_3",
        "prompt": "After watching \"Movies I Thought Were Weird\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "sarcasm",
        "keywords": [
          "sarcasm",
          "sarcasm",
          "anecdote",
          "exaggerate",
          "inspiration",
          "movies",
          "thought",
          "were",
          "weird"
        ],
        "hint": "Try \"sarcasm\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"sarcasm\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"sarcasm\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "sarcasm",
      "hint": "Humor that says the opposite of what is literally meant. (noun, starts with \"S\")",
      "sentence": "He used playful sarcasm when joking about his chore chart."
    }
  },
  {
    "id": "vid_ch_theodd1sout_LtvsdBm0xbs",
    "title": "My Thoughts On Cleaning",
    "videoUrl": "https://www.youtube.com/watch?v=LtvsdBm0xbs",
    "posterImage": "https://i.ytimg.com/vi/LtvsdBm0xbs/hqdefault.jpg",
    "durationLabel": "9:02",
    "theme": "Hobbies & Activities",
    "cefrBand": "C1-C2",
    "channelName": "TheOdd1sOut",
    "channelId": "ch_theodd1sout",
    "channelUrl": "https://www.youtube.com/@theodd1sout",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced conversational American English comedy and personal storytime packed with idioms. Episode: \"My Thoughts On Cleaning\".",
    "keyVocab": [
      {
        "word": "sarcasm",
        "meaning": "Humor that says the opposite of what is literally meant.",
        "ipaUS": "/ˈsɑːr.kæz.əm/",
        "ipaUK": "/ˈsɑː.kæz.əm/",
        "pos": "noun",
        "example": "He used playful sarcasm when joking about his chore chart."
      },
      {
        "word": "anecdote",
        "meaning": "A short, amusing real-life story told to illustrate a point.",
        "ipaUS": "/ˈæn.ɪk.doʊt/",
        "ipaUK": "/ˈæn.ɪk.dəʊt/",
        "pos": "noun",
        "example": "James opens every video with a funny childhood anecdote."
      },
      {
        "word": "exaggerate",
        "meaning": "To stretch details dramatically for comedy or emphasis.",
        "ipaUS": "/ɪɡˈzædʒ.ə.reɪt/",
        "ipaUK": "/ɪɡˈzædʒ.ə.reɪt/",
        "pos": "verb",
        "example": "Comedians often exaggerate messy rooms for laughs."
      },
      {
        "word": "inspiration",
        "meaning": "A spark of excitement that drives a creative project.",
        "ipaUS": "/ˌɪn.spəˈreɪ.ʃən/",
        "ipaUK": "/ˌɪn.spɪˈreɪ.ʃən/",
        "pos": "noun",
        "example": "Old comic strips gave him artistic inspiration."
      }
    ],
    "syncedCaptions": [
      {
        "id": "LtvsdBm0xbs_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"My Thoughts On Cleaning\" showcases natural native-speed storytelling and expressive timing from TheOdd1sOut."
      },
      {
        "id": "LtvsdBm0xbs_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"sarcasm\", \"anecdote\", and \"exaggerate\" in flow."
      },
      {
        "id": "LtvsdBm0xbs_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "LtvsdBm0xbs_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_theodd1sout_5_1",
        "prompt": "Which channel hosts \"My Thoughts On Cleaning\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TheOdd1sOut (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TheOdd1sOut (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (TheOdd1sOut)."
      },
      {
        "id": "vq_ch_theodd1sout_5_2",
        "prompt": "In \"My Thoughts On Cleaning\", why is paying attention to \"anecdote\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A short, amusing real-life story told to illustrate a point\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A short, amusing real-life story told to illustrate a point\" inside the story scene",
        "hint": "Look at \"anecdote\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_theodd1sout_5_3",
        "prompt": "After watching \"My Thoughts On Cleaning\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "anecdote",
        "keywords": [
          "anecdote",
          "sarcasm",
          "anecdote",
          "exaggerate",
          "inspiration",
          "thoughts",
          "cleaning"
        ],
        "hint": "Try \"anecdote\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"sarcasm\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"anecdote\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "anecdote",
      "hint": "A short, amusing real-life story told to illustrate a point. (noun, starts with \"A\")",
      "sentence": "James opens every video with a funny childhood anecdote."
    }
  },
  {
    "id": "vid_ch_theodd1sout_nEQHiJVH79o",
    "title": "My Thoughts on Bluey",
    "videoUrl": "https://www.youtube.com/watch?v=nEQHiJVH79o",
    "posterImage": "https://i.ytimg.com/vi/nEQHiJVH79o/hqdefault.jpg",
    "durationLabel": "16:05",
    "theme": "Hobbies & Activities",
    "cefrBand": "C1-C2",
    "channelName": "TheOdd1sOut",
    "channelId": "ch_theodd1sout",
    "channelUrl": "https://www.youtube.com/@theodd1sout",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced conversational American English comedy and personal storytime packed with idioms. Episode: \"My Thoughts on Bluey\".",
    "keyVocab": [
      {
        "word": "sarcasm",
        "meaning": "Humor that says the opposite of what is literally meant.",
        "ipaUS": "/ˈsɑːr.kæz.əm/",
        "ipaUK": "/ˈsɑː.kæz.əm/",
        "pos": "noun",
        "example": "He used playful sarcasm when joking about his chore chart."
      },
      {
        "word": "anecdote",
        "meaning": "A short, amusing real-life story told to illustrate a point.",
        "ipaUS": "/ˈæn.ɪk.doʊt/",
        "ipaUK": "/ˈæn.ɪk.dəʊt/",
        "pos": "noun",
        "example": "James opens every video with a funny childhood anecdote."
      },
      {
        "word": "exaggerate",
        "meaning": "To stretch details dramatically for comedy or emphasis.",
        "ipaUS": "/ɪɡˈzædʒ.ə.reɪt/",
        "ipaUK": "/ɪɡˈzædʒ.ə.reɪt/",
        "pos": "verb",
        "example": "Comedians often exaggerate messy rooms for laughs."
      },
      {
        "word": "inspiration",
        "meaning": "A spark of excitement that drives a creative project.",
        "ipaUS": "/ˌɪn.spəˈreɪ.ʃən/",
        "ipaUK": "/ˌɪn.spɪˈreɪ.ʃən/",
        "pos": "noun",
        "example": "Old comic strips gave him artistic inspiration."
      }
    ],
    "syncedCaptions": [
      {
        "id": "nEQHiJVH79o_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"My Thoughts on Bluey\" showcases natural native-speed storytelling and expressive timing from TheOdd1sOut."
      },
      {
        "id": "nEQHiJVH79o_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"sarcasm\", \"anecdote\", and \"exaggerate\" in flow."
      },
      {
        "id": "nEQHiJVH79o_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "nEQHiJVH79o_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_theodd1sout_6_1",
        "prompt": "Which channel hosts \"My Thoughts on Bluey\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TheOdd1sOut (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TheOdd1sOut (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (TheOdd1sOut)."
      },
      {
        "id": "vq_ch_theodd1sout_6_2",
        "prompt": "In \"My Thoughts on Bluey\", why is paying attention to \"exaggerate\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"To stretch details dramatically for comedy or emphasis\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"To stretch details dramatically for comedy or emphasis\" inside the story scene",
        "hint": "Look at \"exaggerate\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_theodd1sout_6_3",
        "prompt": "After watching \"My Thoughts on Bluey\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "exaggerate",
        "keywords": [
          "exaggerate",
          "sarcasm",
          "anecdote",
          "exaggerate",
          "inspiration",
          "thoughts",
          "bluey"
        ],
        "hint": "Try \"exaggerate\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"sarcasm\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"exaggerate\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "exaggerate",
      "hint": "To stretch details dramatically for comedy or emphasis. (verb, starts with \"E\")",
      "sentence": "Comedians often exaggerate messy rooms for laughs."
    }
  },
  {
    "id": "vid_ch_theodd1sout_8cLtQLrX8Us",
    "title": "A Book I Made as a Kid",
    "videoUrl": "https://www.youtube.com/watch?v=8cLtQLrX8Us",
    "posterImage": "https://i.ytimg.com/vi/8cLtQLrX8Us/hqdefault.jpg",
    "durationLabel": "6:58",
    "theme": "Hobbies & Activities",
    "cefrBand": "C1-C2",
    "channelName": "TheOdd1sOut",
    "channelId": "ch_theodd1sout",
    "channelUrl": "https://www.youtube.com/@theodd1sout",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced conversational American English comedy and personal storytime packed with idioms. Episode: \"A Book I Made as a Kid\".",
    "keyVocab": [
      {
        "word": "sarcasm",
        "meaning": "Humor that says the opposite of what is literally meant.",
        "ipaUS": "/ˈsɑːr.kæz.əm/",
        "ipaUK": "/ˈsɑː.kæz.əm/",
        "pos": "noun",
        "example": "He used playful sarcasm when joking about his chore chart."
      },
      {
        "word": "anecdote",
        "meaning": "A short, amusing real-life story told to illustrate a point.",
        "ipaUS": "/ˈæn.ɪk.doʊt/",
        "ipaUK": "/ˈæn.ɪk.dəʊt/",
        "pos": "noun",
        "example": "James opens every video with a funny childhood anecdote."
      },
      {
        "word": "exaggerate",
        "meaning": "To stretch details dramatically for comedy or emphasis.",
        "ipaUS": "/ɪɡˈzædʒ.ə.reɪt/",
        "ipaUK": "/ɪɡˈzædʒ.ə.reɪt/",
        "pos": "verb",
        "example": "Comedians often exaggerate messy rooms for laughs."
      },
      {
        "word": "inspiration",
        "meaning": "A spark of excitement that drives a creative project.",
        "ipaUS": "/ˌɪn.spəˈreɪ.ʃən/",
        "ipaUK": "/ˌɪn.spɪˈreɪ.ʃən/",
        "pos": "noun",
        "example": "Old comic strips gave him artistic inspiration."
      }
    ],
    "syncedCaptions": [
      {
        "id": "8cLtQLrX8Us_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"A Book I Made as a Kid\" showcases natural native-speed storytelling and expressive timing from TheOdd1sOut."
      },
      {
        "id": "8cLtQLrX8Us_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"sarcasm\", \"anecdote\", and \"exaggerate\" in flow."
      },
      {
        "id": "8cLtQLrX8Us_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "8cLtQLrX8Us_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_theodd1sout_7_1",
        "prompt": "Which channel hosts \"A Book I Made as a Kid\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TheOdd1sOut (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TheOdd1sOut (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (TheOdd1sOut)."
      },
      {
        "id": "vq_ch_theodd1sout_7_2",
        "prompt": "In \"A Book I Made as a Kid\", why is paying attention to \"inspiration\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A spark of excitement that drives a creative project\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A spark of excitement that drives a creative project\" inside the story scene",
        "hint": "Look at \"inspiration\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_theodd1sout_7_3",
        "prompt": "After watching \"A Book I Made as a Kid\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "inspiration",
        "keywords": [
          "inspiration",
          "sarcasm",
          "anecdote",
          "exaggerate",
          "inspiration",
          "book",
          "made"
        ],
        "hint": "Try \"inspiration\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"sarcasm\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"inspiration\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "inspiration",
      "hint": "A spark of excitement that drives a creative project. (noun, starts with \"I\")",
      "sentence": "Old comic strips gave him artistic inspiration."
    }
  },
  {
    "id": "vid_ch_theodd1sout_RILI90ZIu3A",
    "title": "How to Find Inspiration",
    "videoUrl": "https://www.youtube.com/watch?v=RILI90ZIu3A",
    "posterImage": "https://i.ytimg.com/vi/RILI90ZIu3A/hqdefault.jpg",
    "durationLabel": "8:08",
    "theme": "Hobbies & Activities",
    "cefrBand": "C1-C2",
    "channelName": "TheOdd1sOut",
    "channelId": "ch_theodd1sout",
    "channelUrl": "https://www.youtube.com/@theodd1sout",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced conversational American English comedy and personal storytime packed with idioms. Episode: \"How to Find Inspiration\".",
    "keyVocab": [
      {
        "word": "sarcasm",
        "meaning": "Humor that says the opposite of what is literally meant.",
        "ipaUS": "/ˈsɑːr.kæz.əm/",
        "ipaUK": "/ˈsɑː.kæz.əm/",
        "pos": "noun",
        "example": "He used playful sarcasm when joking about his chore chart."
      },
      {
        "word": "anecdote",
        "meaning": "A short, amusing real-life story told to illustrate a point.",
        "ipaUS": "/ˈæn.ɪk.doʊt/",
        "ipaUK": "/ˈæn.ɪk.dəʊt/",
        "pos": "noun",
        "example": "James opens every video with a funny childhood anecdote."
      },
      {
        "word": "exaggerate",
        "meaning": "To stretch details dramatically for comedy or emphasis.",
        "ipaUS": "/ɪɡˈzædʒ.ə.reɪt/",
        "ipaUK": "/ɪɡˈzædʒ.ə.reɪt/",
        "pos": "verb",
        "example": "Comedians often exaggerate messy rooms for laughs."
      },
      {
        "word": "inspiration",
        "meaning": "A spark of excitement that drives a creative project.",
        "ipaUS": "/ˌɪn.spəˈreɪ.ʃən/",
        "ipaUK": "/ˌɪn.spɪˈreɪ.ʃən/",
        "pos": "noun",
        "example": "Old comic strips gave him artistic inspiration."
      }
    ],
    "syncedCaptions": [
      {
        "id": "RILI90ZIu3A_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"How to Find Inspiration\" showcases natural native-speed storytelling and expressive timing from TheOdd1sOut."
      },
      {
        "id": "RILI90ZIu3A_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"sarcasm\", \"anecdote\", and \"exaggerate\" in flow."
      },
      {
        "id": "RILI90ZIu3A_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "RILI90ZIu3A_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_theodd1sout_8_1",
        "prompt": "Which channel hosts \"How to Find Inspiration\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TheOdd1sOut (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TheOdd1sOut (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (TheOdd1sOut)."
      },
      {
        "id": "vq_ch_theodd1sout_8_2",
        "prompt": "In \"How to Find Inspiration\", why is paying attention to \"sarcasm\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Humor that says the opposite of what is literally meant\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Humor that says the opposite of what is literally meant\" inside the story scene",
        "hint": "Look at \"sarcasm\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_theodd1sout_8_3",
        "prompt": "After watching \"How to Find Inspiration\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "sarcasm",
        "keywords": [
          "sarcasm",
          "sarcasm",
          "anecdote",
          "exaggerate",
          "inspiration",
          "find",
          "inspiration"
        ],
        "hint": "Try \"sarcasm\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"sarcasm\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"sarcasm\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "sarcasm",
      "hint": "Humor that says the opposite of what is literally meant. (noun, starts with \"S\")",
      "sentence": "He used playful sarcasm when joking about his chore chart."
    }
  },
  {
    "id": "vid_ch_theodd1sout_nQaZTzdX7BU",
    "title": "Another Book I Made as a Kid",
    "videoUrl": "https://www.youtube.com/watch?v=nQaZTzdX7BU",
    "posterImage": "https://i.ytimg.com/vi/nQaZTzdX7BU/hqdefault.jpg",
    "durationLabel": "4:18",
    "theme": "Hobbies & Activities",
    "cefrBand": "C1-C2",
    "channelName": "TheOdd1sOut",
    "channelId": "ch_theodd1sout",
    "channelUrl": "https://www.youtube.com/@theodd1sout",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced conversational American English comedy and personal storytime packed with idioms. Episode: \"Another Book I Made as a Kid\".",
    "keyVocab": [
      {
        "word": "sarcasm",
        "meaning": "Humor that says the opposite of what is literally meant.",
        "ipaUS": "/ˈsɑːr.kæz.əm/",
        "ipaUK": "/ˈsɑː.kæz.əm/",
        "pos": "noun",
        "example": "He used playful sarcasm when joking about his chore chart."
      },
      {
        "word": "anecdote",
        "meaning": "A short, amusing real-life story told to illustrate a point.",
        "ipaUS": "/ˈæn.ɪk.doʊt/",
        "ipaUK": "/ˈæn.ɪk.dəʊt/",
        "pos": "noun",
        "example": "James opens every video with a funny childhood anecdote."
      },
      {
        "word": "exaggerate",
        "meaning": "To stretch details dramatically for comedy or emphasis.",
        "ipaUS": "/ɪɡˈzædʒ.ə.reɪt/",
        "ipaUK": "/ɪɡˈzædʒ.ə.reɪt/",
        "pos": "verb",
        "example": "Comedians often exaggerate messy rooms for laughs."
      },
      {
        "word": "inspiration",
        "meaning": "A spark of excitement that drives a creative project.",
        "ipaUS": "/ˌɪn.spəˈreɪ.ʃən/",
        "ipaUK": "/ˌɪn.spɪˈreɪ.ʃən/",
        "pos": "noun",
        "example": "Old comic strips gave him artistic inspiration."
      }
    ],
    "syncedCaptions": [
      {
        "id": "nQaZTzdX7BU_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"Another Book I Made as a Kid\" showcases natural native-speed storytelling and expressive timing from TheOdd1sOut."
      },
      {
        "id": "nQaZTzdX7BU_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"sarcasm\", \"anecdote\", and \"exaggerate\" in flow."
      },
      {
        "id": "nQaZTzdX7BU_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "nQaZTzdX7BU_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_theodd1sout_9_1",
        "prompt": "Which channel hosts \"Another Book I Made as a Kid\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TheOdd1sOut (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TheOdd1sOut (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (TheOdd1sOut)."
      },
      {
        "id": "vq_ch_theodd1sout_9_2",
        "prompt": "In \"Another Book I Made as a Kid\", why is paying attention to \"anecdote\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A short, amusing real-life story told to illustrate a point\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A short, amusing real-life story told to illustrate a point\" inside the story scene",
        "hint": "Look at \"anecdote\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_theodd1sout_9_3",
        "prompt": "After watching \"Another Book I Made as a Kid\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "anecdote",
        "keywords": [
          "anecdote",
          "sarcasm",
          "anecdote",
          "exaggerate",
          "inspiration",
          "another",
          "book",
          "made"
        ],
        "hint": "Try \"anecdote\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"sarcasm\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"anecdote\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "anecdote",
      "hint": "A short, amusing real-life story told to illustrate a point. (noun, starts with \"A\")",
      "sentence": "James opens every video with a funny childhood anecdote."
    }
  },
  {
    "id": "vid_ch_theodd1sout_ntHMsyr3R6w",
    "title": "My Thoughts on Roommates",
    "videoUrl": "https://www.youtube.com/watch?v=ntHMsyr3R6w",
    "posterImage": "https://i.ytimg.com/vi/ntHMsyr3R6w/hqdefault.jpg",
    "durationLabel": "6:26",
    "theme": "Hobbies & Activities",
    "cefrBand": "C1-C2",
    "channelName": "TheOdd1sOut",
    "channelId": "ch_theodd1sout",
    "channelUrl": "https://www.youtube.com/@theodd1sout",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced conversational American English comedy and personal storytime packed with idioms. Episode: \"My Thoughts on Roommates\".",
    "keyVocab": [
      {
        "word": "sarcasm",
        "meaning": "Humor that says the opposite of what is literally meant.",
        "ipaUS": "/ˈsɑːr.kæz.əm/",
        "ipaUK": "/ˈsɑː.kæz.əm/",
        "pos": "noun",
        "example": "He used playful sarcasm when joking about his chore chart."
      },
      {
        "word": "anecdote",
        "meaning": "A short, amusing real-life story told to illustrate a point.",
        "ipaUS": "/ˈæn.ɪk.doʊt/",
        "ipaUK": "/ˈæn.ɪk.dəʊt/",
        "pos": "noun",
        "example": "James opens every video with a funny childhood anecdote."
      },
      {
        "word": "exaggerate",
        "meaning": "To stretch details dramatically for comedy or emphasis.",
        "ipaUS": "/ɪɡˈzædʒ.ə.reɪt/",
        "ipaUK": "/ɪɡˈzædʒ.ə.reɪt/",
        "pos": "verb",
        "example": "Comedians often exaggerate messy rooms for laughs."
      },
      {
        "word": "inspiration",
        "meaning": "A spark of excitement that drives a creative project.",
        "ipaUS": "/ˌɪn.spəˈreɪ.ʃən/",
        "ipaUK": "/ˌɪn.spɪˈreɪ.ʃən/",
        "pos": "noun",
        "example": "Old comic strips gave him artistic inspiration."
      }
    ],
    "syncedCaptions": [
      {
        "id": "ntHMsyr3R6w_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"My Thoughts on Roommates\" showcases natural native-speed storytelling and expressive timing from TheOdd1sOut."
      },
      {
        "id": "ntHMsyr3R6w_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"sarcasm\", \"anecdote\", and \"exaggerate\" in flow."
      },
      {
        "id": "ntHMsyr3R6w_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "ntHMsyr3R6w_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_theodd1sout_10_1",
        "prompt": "Which channel hosts \"My Thoughts on Roommates\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TheOdd1sOut (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TheOdd1sOut (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (TheOdd1sOut)."
      },
      {
        "id": "vq_ch_theodd1sout_10_2",
        "prompt": "In \"My Thoughts on Roommates\", why is paying attention to \"exaggerate\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"To stretch details dramatically for comedy or emphasis\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"To stretch details dramatically for comedy or emphasis\" inside the story scene",
        "hint": "Look at \"exaggerate\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_theodd1sout_10_3",
        "prompt": "After watching \"My Thoughts on Roommates\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "exaggerate",
        "keywords": [
          "exaggerate",
          "sarcasm",
          "anecdote",
          "exaggerate",
          "inspiration",
          "thoughts",
          "roommates"
        ],
        "hint": "Try \"exaggerate\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"sarcasm\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"exaggerate\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "exaggerate",
      "hint": "To stretch details dramatically for comedy or emphasis. (verb, starts with \"E\")",
      "sentence": "Comedians often exaggerate messy rooms for laughs."
    }
  },
  {
    "id": "vid_ch_theodd1sout_b1EXJoIntlk",
    "title": "My Thoughts on ASMR",
    "videoUrl": "https://www.youtube.com/watch?v=b1EXJoIntlk",
    "posterImage": "https://i.ytimg.com/vi/b1EXJoIntlk/hqdefault.jpg",
    "durationLabel": "9:26",
    "theme": "Hobbies & Activities",
    "cefrBand": "C1-C2",
    "channelName": "TheOdd1sOut",
    "channelId": "ch_theodd1sout",
    "channelUrl": "https://www.youtube.com/@theodd1sout",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Fast-paced conversational American English comedy and personal storytime packed with idioms. Episode: \"My Thoughts on ASMR\".",
    "keyVocab": [
      {
        "word": "sarcasm",
        "meaning": "Humor that says the opposite of what is literally meant.",
        "ipaUS": "/ˈsɑːr.kæz.əm/",
        "ipaUK": "/ˈsɑː.kæz.əm/",
        "pos": "noun",
        "example": "He used playful sarcasm when joking about his chore chart."
      },
      {
        "word": "anecdote",
        "meaning": "A short, amusing real-life story told to illustrate a point.",
        "ipaUS": "/ˈæn.ɪk.doʊt/",
        "ipaUK": "/ˈæn.ɪk.dəʊt/",
        "pos": "noun",
        "example": "James opens every video with a funny childhood anecdote."
      },
      {
        "word": "exaggerate",
        "meaning": "To stretch details dramatically for comedy or emphasis.",
        "ipaUS": "/ɪɡˈzædʒ.ə.reɪt/",
        "ipaUK": "/ɪɡˈzædʒ.ə.reɪt/",
        "pos": "verb",
        "example": "Comedians often exaggerate messy rooms for laughs."
      },
      {
        "word": "inspiration",
        "meaning": "A spark of excitement that drives a creative project.",
        "ipaUS": "/ˌɪn.spəˈreɪ.ʃən/",
        "ipaUK": "/ˌɪn.spɪˈreɪ.ʃən/",
        "pos": "noun",
        "example": "Old comic strips gave him artistic inspiration."
      }
    ],
    "syncedCaptions": [
      {
        "id": "b1EXJoIntlk_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"My Thoughts on ASMR\" showcases natural native-speed storytelling and expressive timing from TheOdd1sOut."
      },
      {
        "id": "b1EXJoIntlk_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"sarcasm\", \"anecdote\", and \"exaggerate\" in flow."
      },
      {
        "id": "b1EXJoIntlk_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "b1EXJoIntlk_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_theodd1sout_11_1",
        "prompt": "Which channel hosts \"My Thoughts on ASMR\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "TheOdd1sOut (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "TheOdd1sOut (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (TheOdd1sOut)."
      },
      {
        "id": "vq_ch_theodd1sout_11_2",
        "prompt": "In \"My Thoughts on ASMR\", why is paying attention to \"inspiration\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A spark of excitement that drives a creative project\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A spark of excitement that drives a creative project\" inside the story scene",
        "hint": "Look at \"inspiration\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_theodd1sout_11_3",
        "prompt": "After watching \"My Thoughts on ASMR\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "inspiration",
        "keywords": [
          "inspiration",
          "sarcasm",
          "anecdote",
          "exaggerate",
          "inspiration",
          "thoughts",
          "asmr"
        ],
        "hint": "Try \"inspiration\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"sarcasm\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"inspiration\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "inspiration",
      "hint": "A spark of excitement that drives a creative project. (noun, starts with \"I\")",
      "sentence": "Old comic strips gave him artistic inspiration."
    }
  },
  {
    "id": "vid_ch_jaiden_DBXxfrb-Q5E",
    "title": "I got into Weight Lifting",
    "videoUrl": "https://www.youtube.com/watch?v=DBXxfrb-Q5E",
    "posterImage": "https://i.ytimg.com/vi/DBXxfrb-Q5E/hqdefault.jpg",
    "durationLabel": "14:54",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "Jaiden Animations",
    "channelId": "ch_jaiden",
    "channelUrl": "https://www.youtube.com/@jaidenanimations",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Native-speed personal storytelling filled with expressive timing, idioms, and relatable humor. Episode: \"I got into Weight Lifting\".",
    "keyVocab": [
      {
        "word": "awkward",
        "meaning": "Socially uncomfortable or slightly clumsy in an amusing way.",
        "ipaUS": "/ˈɑː.kwɚd/",
        "ipaUK": "/ˈɔː.kwəd/",
        "pos": "adjective",
        "example": "Forgetting someone’s name led to an awkward pause."
      },
      {
        "word": "spontaneous",
        "meaning": "Happening naturally on the spur of the moment without rigid planning.",
        "ipaUS": "/spɑːnˈteɪ.ni.əs/",
        "ipaUK": "/spɒnˈteɪ.ni.əs/",
        "pos": "adjective",
        "example": "A spontaneous trip turned into her favorite memory."
      },
      {
        "word": "overwhelmed",
        "meaning": "Having too many thoughts or tasks hitting at once.",
        "ipaUS": "/ˌoʊ.vɚˈwelmd/",
        "ipaUK": "/ˌəʊ.vəˈwelmd/",
        "pos": "adjective",
        "example": "Busy airports make tired travelers feel overwhelmed."
      },
      {
        "word": "determination",
        "meaning": "Firm resolve to keep pushing toward a tough goal.",
        "ipaUS": "/dɪˌtɝː.məˈneɪ.ʃən/",
        "ipaUK": "/dɪˌtɜː.mɪˈneɪ.ʃən/",
        "pos": "noun",
        "example": "With quiet determination she completed the marathon."
      }
    ],
    "syncedCaptions": [
      {
        "id": "DBXxfrb-Q5E_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"I got into Weight Lifting\" showcases natural native-speed storytelling and expressive timing from Jaiden Animations."
      },
      {
        "id": "DBXxfrb-Q5E_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"awkward\", \"spontaneous\", and \"overwhelmed\" in flow."
      },
      {
        "id": "DBXxfrb-Q5E_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "DBXxfrb-Q5E_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_jaiden_0_1",
        "prompt": "Which channel hosts \"I got into Weight Lifting\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Jaiden Animations (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Jaiden Animations (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Jaiden Animations)."
      },
      {
        "id": "vq_ch_jaiden_0_2",
        "prompt": "In \"I got into Weight Lifting\", why is paying attention to \"awkward\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Socially uncomfortable or slightly clumsy in an amusing way\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Socially uncomfortable or slightly clumsy in an amusing way\" inside the story scene",
        "hint": "Look at \"awkward\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_jaiden_0_3",
        "prompt": "After watching \"I got into Weight Lifting\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "awkward",
        "keywords": [
          "awkward",
          "awkward",
          "spontaneous",
          "overwhelmed",
          "determination",
          "into",
          "weight",
          "lifting"
        ],
        "hint": "Try \"awkward\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"awkward\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"awkward\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "awkward",
      "hint": "Socially uncomfortable or slightly clumsy in an amusing way. (adjective, starts with \"A\")",
      "sentence": "Forgetting someone’s name led to an awkward pause."
    }
  },
  {
    "id": "vid_ch_jaiden_Oc91iOxcB3c",
    "title": "I got a cat.",
    "videoUrl": "https://www.youtube.com/watch?v=Oc91iOxcB3c",
    "posterImage": "https://i.ytimg.com/vi/Oc91iOxcB3c/hqdefault.jpg",
    "durationLabel": "16:03",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "Jaiden Animations",
    "channelId": "ch_jaiden",
    "channelUrl": "https://www.youtube.com/@jaidenanimations",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Native-speed personal storytelling filled with expressive timing, idioms, and relatable humor. Episode: \"I got a cat.\".",
    "keyVocab": [
      {
        "word": "awkward",
        "meaning": "Socially uncomfortable or slightly clumsy in an amusing way.",
        "ipaUS": "/ˈɑː.kwɚd/",
        "ipaUK": "/ˈɔː.kwəd/",
        "pos": "adjective",
        "example": "Forgetting someone’s name led to an awkward pause."
      },
      {
        "word": "spontaneous",
        "meaning": "Happening naturally on the spur of the moment without rigid planning.",
        "ipaUS": "/spɑːnˈteɪ.ni.əs/",
        "ipaUK": "/spɒnˈteɪ.ni.əs/",
        "pos": "adjective",
        "example": "A spontaneous trip turned into her favorite memory."
      },
      {
        "word": "overwhelmed",
        "meaning": "Having too many thoughts or tasks hitting at once.",
        "ipaUS": "/ˌoʊ.vɚˈwelmd/",
        "ipaUK": "/ˌəʊ.vəˈwelmd/",
        "pos": "adjective",
        "example": "Busy airports make tired travelers feel overwhelmed."
      },
      {
        "word": "determination",
        "meaning": "Firm resolve to keep pushing toward a tough goal.",
        "ipaUS": "/dɪˌtɝː.məˈneɪ.ʃən/",
        "ipaUK": "/dɪˌtɜː.mɪˈneɪ.ʃən/",
        "pos": "noun",
        "example": "With quiet determination she completed the marathon."
      }
    ],
    "syncedCaptions": [
      {
        "id": "Oc91iOxcB3c_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"I got a cat.\" showcases natural native-speed storytelling and expressive timing from Jaiden Animations."
      },
      {
        "id": "Oc91iOxcB3c_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"awkward\", \"spontaneous\", and \"overwhelmed\" in flow."
      },
      {
        "id": "Oc91iOxcB3c_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "Oc91iOxcB3c_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_jaiden_1_1",
        "prompt": "Which channel hosts \"I got a cat.\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Jaiden Animations (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Jaiden Animations (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Jaiden Animations)."
      },
      {
        "id": "vq_ch_jaiden_1_2",
        "prompt": "In \"I got a cat.\", why is paying attention to \"spontaneous\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Happening naturally on the spur of the moment without rigid planning\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Happening naturally on the spur of the moment without rigid planning\" inside the story scene",
        "hint": "Look at \"spontaneous\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_jaiden_1_3",
        "prompt": "After watching \"I got a cat.\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "spontaneous",
        "keywords": [
          "spontaneous",
          "awkward",
          "spontaneous",
          "overwhelmed",
          "determination"
        ],
        "hint": "Try \"spontaneous\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"awkward\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"spontaneous\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "spontaneous",
      "hint": "Happening naturally on the spur of the moment without rigid planning. (adjective, starts with \"S\")",
      "sentence": "A spontaneous trip turned into her favorite memory."
    }
  },
  {
    "id": "vid_ch_jaiden_8gKJ9mMPuIQ",
    "title": "How I ended up Vegetarian.",
    "videoUrl": "https://www.youtube.com/watch?v=8gKJ9mMPuIQ",
    "posterImage": "https://i.ytimg.com/vi/8gKJ9mMPuIQ/hqdefault.jpg",
    "durationLabel": "17:06",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "Jaiden Animations",
    "channelId": "ch_jaiden",
    "channelUrl": "https://www.youtube.com/@jaidenanimations",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Native-speed personal storytelling filled with expressive timing, idioms, and relatable humor. Episode: \"How I ended up Vegetarian.\".",
    "keyVocab": [
      {
        "word": "awkward",
        "meaning": "Socially uncomfortable or slightly clumsy in an amusing way.",
        "ipaUS": "/ˈɑː.kwɚd/",
        "ipaUK": "/ˈɔː.kwəd/",
        "pos": "adjective",
        "example": "Forgetting someone’s name led to an awkward pause."
      },
      {
        "word": "spontaneous",
        "meaning": "Happening naturally on the spur of the moment without rigid planning.",
        "ipaUS": "/spɑːnˈteɪ.ni.əs/",
        "ipaUK": "/spɒnˈteɪ.ni.əs/",
        "pos": "adjective",
        "example": "A spontaneous trip turned into her favorite memory."
      },
      {
        "word": "overwhelmed",
        "meaning": "Having too many thoughts or tasks hitting at once.",
        "ipaUS": "/ˌoʊ.vɚˈwelmd/",
        "ipaUK": "/ˌəʊ.vəˈwelmd/",
        "pos": "adjective",
        "example": "Busy airports make tired travelers feel overwhelmed."
      },
      {
        "word": "determination",
        "meaning": "Firm resolve to keep pushing toward a tough goal.",
        "ipaUS": "/dɪˌtɝː.məˈneɪ.ʃən/",
        "ipaUK": "/dɪˌtɜː.mɪˈneɪ.ʃən/",
        "pos": "noun",
        "example": "With quiet determination she completed the marathon."
      }
    ],
    "syncedCaptions": [
      {
        "id": "8gKJ9mMPuIQ_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"How I ended up Vegetarian.\" showcases natural native-speed storytelling and expressive timing from Jaiden Animations."
      },
      {
        "id": "8gKJ9mMPuIQ_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"awkward\", \"spontaneous\", and \"overwhelmed\" in flow."
      },
      {
        "id": "8gKJ9mMPuIQ_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "8gKJ9mMPuIQ_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_jaiden_2_1",
        "prompt": "Which channel hosts \"How I ended up Vegetarian.\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Jaiden Animations (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Jaiden Animations (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Jaiden Animations)."
      },
      {
        "id": "vq_ch_jaiden_2_2",
        "prompt": "In \"How I ended up Vegetarian.\", why is paying attention to \"overwhelmed\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Having too many thoughts or tasks hitting at once\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Having too many thoughts or tasks hitting at once\" inside the story scene",
        "hint": "Look at \"overwhelmed\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_jaiden_2_3",
        "prompt": "After watching \"How I ended up Vegetarian.\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "overwhelmed",
        "keywords": [
          "overwhelmed",
          "awkward",
          "spontaneous",
          "overwhelmed",
          "determination",
          "ended",
          "vegetarian"
        ],
        "hint": "Try \"overwhelmed\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"awkward\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"overwhelmed\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "overwhelmed",
      "hint": "Having too many thoughts or tasks hitting at once. (adjective, starts with \"O\")",
      "sentence": "Busy airports make tired travelers feel overwhelmed."
    }
  },
  {
    "id": "vid_ch_jaiden_-U8-cSX1pHQ",
    "title": "I went to Japan for CHIIKAWA PARK",
    "videoUrl": "https://www.youtube.com/watch?v=-U8-cSX1pHQ",
    "posterImage": "https://i.ytimg.com/vi/-U8-cSX1pHQ/hqdefault.jpg",
    "durationLabel": "19:51",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "Jaiden Animations",
    "channelId": "ch_jaiden",
    "channelUrl": "https://www.youtube.com/@jaidenanimations",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Native-speed personal storytelling filled with expressive timing, idioms, and relatable humor. Episode: \"I went to Japan for CHIIKAWA PARK\".",
    "keyVocab": [
      {
        "word": "awkward",
        "meaning": "Socially uncomfortable or slightly clumsy in an amusing way.",
        "ipaUS": "/ˈɑː.kwɚd/",
        "ipaUK": "/ˈɔː.kwəd/",
        "pos": "adjective",
        "example": "Forgetting someone’s name led to an awkward pause."
      },
      {
        "word": "spontaneous",
        "meaning": "Happening naturally on the spur of the moment without rigid planning.",
        "ipaUS": "/spɑːnˈteɪ.ni.əs/",
        "ipaUK": "/spɒnˈteɪ.ni.əs/",
        "pos": "adjective",
        "example": "A spontaneous trip turned into her favorite memory."
      },
      {
        "word": "overwhelmed",
        "meaning": "Having too many thoughts or tasks hitting at once.",
        "ipaUS": "/ˌoʊ.vɚˈwelmd/",
        "ipaUK": "/ˌəʊ.vəˈwelmd/",
        "pos": "adjective",
        "example": "Busy airports make tired travelers feel overwhelmed."
      },
      {
        "word": "determination",
        "meaning": "Firm resolve to keep pushing toward a tough goal.",
        "ipaUS": "/dɪˌtɝː.məˈneɪ.ʃən/",
        "ipaUK": "/dɪˌtɜː.mɪˈneɪ.ʃən/",
        "pos": "noun",
        "example": "With quiet determination she completed the marathon."
      }
    ],
    "syncedCaptions": [
      {
        "id": "-U8-cSX1pHQ_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"I went to Japan for CHIIKAWA PARK\" showcases natural native-speed storytelling and expressive timing from Jaiden Animations."
      },
      {
        "id": "-U8-cSX1pHQ_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"awkward\", \"spontaneous\", and \"overwhelmed\" in flow."
      },
      {
        "id": "-U8-cSX1pHQ_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "-U8-cSX1pHQ_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_jaiden_3_1",
        "prompt": "Which channel hosts \"I went to Japan for CHIIKAWA PARK\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Jaiden Animations (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Jaiden Animations (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Jaiden Animations)."
      },
      {
        "id": "vq_ch_jaiden_3_2",
        "prompt": "In \"I went to Japan for CHIIKAWA PARK\", why is paying attention to \"determination\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Firm resolve to keep pushing toward a tough goal\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Firm resolve to keep pushing toward a tough goal\" inside the story scene",
        "hint": "Look at \"determination\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_jaiden_3_3",
        "prompt": "After watching \"I went to Japan for CHIIKAWA PARK\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "determination",
        "keywords": [
          "determination",
          "awkward",
          "spontaneous",
          "overwhelmed",
          "determination",
          "went",
          "japan",
          "chiikawa",
          "park"
        ],
        "hint": "Try \"determination\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"awkward\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"determination\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "determination",
      "hint": "Firm resolve to keep pushing toward a tough goal. (noun, starts with \"D\")",
      "sentence": "With quiet determination she completed the marathon."
    }
  },
  {
    "id": "vid_ch_jaiden_fZzB6kTXbrU",
    "title": "I was almost in Squid Game.",
    "videoUrl": "https://www.youtube.com/watch?v=fZzB6kTXbrU",
    "posterImage": "https://i.ytimg.com/vi/fZzB6kTXbrU/hqdefault.jpg",
    "durationLabel": "14:28",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "Jaiden Animations",
    "channelId": "ch_jaiden",
    "channelUrl": "https://www.youtube.com/@jaidenanimations",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Native-speed personal storytelling filled with expressive timing, idioms, and relatable humor. Episode: \"I was almost in Squid Game.\".",
    "keyVocab": [
      {
        "word": "awkward",
        "meaning": "Socially uncomfortable or slightly clumsy in an amusing way.",
        "ipaUS": "/ˈɑː.kwɚd/",
        "ipaUK": "/ˈɔː.kwəd/",
        "pos": "adjective",
        "example": "Forgetting someone’s name led to an awkward pause."
      },
      {
        "word": "spontaneous",
        "meaning": "Happening naturally on the spur of the moment without rigid planning.",
        "ipaUS": "/spɑːnˈteɪ.ni.əs/",
        "ipaUK": "/spɒnˈteɪ.ni.əs/",
        "pos": "adjective",
        "example": "A spontaneous trip turned into her favorite memory."
      },
      {
        "word": "overwhelmed",
        "meaning": "Having too many thoughts or tasks hitting at once.",
        "ipaUS": "/ˌoʊ.vɚˈwelmd/",
        "ipaUK": "/ˌəʊ.vəˈwelmd/",
        "pos": "adjective",
        "example": "Busy airports make tired travelers feel overwhelmed."
      },
      {
        "word": "determination",
        "meaning": "Firm resolve to keep pushing toward a tough goal.",
        "ipaUS": "/dɪˌtɝː.məˈneɪ.ʃən/",
        "ipaUK": "/dɪˌtɜː.mɪˈneɪ.ʃən/",
        "pos": "noun",
        "example": "With quiet determination she completed the marathon."
      }
    ],
    "syncedCaptions": [
      {
        "id": "fZzB6kTXbrU_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"I was almost in Squid Game.\" showcases natural native-speed storytelling and expressive timing from Jaiden Animations."
      },
      {
        "id": "fZzB6kTXbrU_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"awkward\", \"spontaneous\", and \"overwhelmed\" in flow."
      },
      {
        "id": "fZzB6kTXbrU_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "fZzB6kTXbrU_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_jaiden_4_1",
        "prompt": "Which channel hosts \"I was almost in Squid Game.\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Jaiden Animations (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Jaiden Animations (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Jaiden Animations)."
      },
      {
        "id": "vq_ch_jaiden_4_2",
        "prompt": "In \"I was almost in Squid Game.\", why is paying attention to \"awkward\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Socially uncomfortable or slightly clumsy in an amusing way\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Socially uncomfortable or slightly clumsy in an amusing way\" inside the story scene",
        "hint": "Look at \"awkward\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_jaiden_4_3",
        "prompt": "After watching \"I was almost in Squid Game.\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "awkward",
        "keywords": [
          "awkward",
          "awkward",
          "spontaneous",
          "overwhelmed",
          "determination",
          "almost",
          "squid",
          "game"
        ],
        "hint": "Try \"awkward\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"awkward\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"awkward\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "awkward",
      "hint": "Socially uncomfortable or slightly clumsy in an amusing way. (adjective, starts with \"A\")",
      "sentence": "Forgetting someone’s name led to an awkward pause."
    }
  },
  {
    "id": "vid_ch_jaiden_pFr9k378yiM",
    "title": "I went to the Pokemon Cafe!",
    "videoUrl": "https://www.youtube.com/watch?v=pFr9k378yiM",
    "posterImage": "https://i.ytimg.com/vi/pFr9k378yiM/hqdefault.jpg",
    "durationLabel": "7:41",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "Jaiden Animations",
    "channelId": "ch_jaiden",
    "channelUrl": "https://www.youtube.com/@jaidenanimations",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Native-speed personal storytelling filled with expressive timing, idioms, and relatable humor. Episode: \"I went to the Pokemon Cafe!\".",
    "keyVocab": [
      {
        "word": "awkward",
        "meaning": "Socially uncomfortable or slightly clumsy in an amusing way.",
        "ipaUS": "/ˈɑː.kwɚd/",
        "ipaUK": "/ˈɔː.kwəd/",
        "pos": "adjective",
        "example": "Forgetting someone’s name led to an awkward pause."
      },
      {
        "word": "spontaneous",
        "meaning": "Happening naturally on the spur of the moment without rigid planning.",
        "ipaUS": "/spɑːnˈteɪ.ni.əs/",
        "ipaUK": "/spɒnˈteɪ.ni.əs/",
        "pos": "adjective",
        "example": "A spontaneous trip turned into her favorite memory."
      },
      {
        "word": "overwhelmed",
        "meaning": "Having too many thoughts or tasks hitting at once.",
        "ipaUS": "/ˌoʊ.vɚˈwelmd/",
        "ipaUK": "/ˌəʊ.vəˈwelmd/",
        "pos": "adjective",
        "example": "Busy airports make tired travelers feel overwhelmed."
      },
      {
        "word": "determination",
        "meaning": "Firm resolve to keep pushing toward a tough goal.",
        "ipaUS": "/dɪˌtɝː.məˈneɪ.ʃən/",
        "ipaUK": "/dɪˌtɜː.mɪˈneɪ.ʃən/",
        "pos": "noun",
        "example": "With quiet determination she completed the marathon."
      }
    ],
    "syncedCaptions": [
      {
        "id": "pFr9k378yiM_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"I went to the Pokemon Cafe!\" showcases natural native-speed storytelling and expressive timing from Jaiden Animations."
      },
      {
        "id": "pFr9k378yiM_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"awkward\", \"spontaneous\", and \"overwhelmed\" in flow."
      },
      {
        "id": "pFr9k378yiM_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "pFr9k378yiM_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_jaiden_5_1",
        "prompt": "Which channel hosts \"I went to the Pokemon Cafe!\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Jaiden Animations (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Jaiden Animations (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Jaiden Animations)."
      },
      {
        "id": "vq_ch_jaiden_5_2",
        "prompt": "In \"I went to the Pokemon Cafe!\", why is paying attention to \"spontaneous\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Happening naturally on the spur of the moment without rigid planning\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Happening naturally on the spur of the moment without rigid planning\" inside the story scene",
        "hint": "Look at \"spontaneous\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_jaiden_5_3",
        "prompt": "After watching \"I went to the Pokemon Cafe!\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "spontaneous",
        "keywords": [
          "spontaneous",
          "awkward",
          "spontaneous",
          "overwhelmed",
          "determination",
          "went",
          "pokemon",
          "cafe"
        ],
        "hint": "Try \"spontaneous\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"awkward\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"spontaneous\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "spontaneous",
      "hint": "Happening naturally on the spur of the moment without rigid planning. (adjective, starts with \"S\")",
      "sentence": "A spontaneous trip turned into her favorite memory."
    }
  },
  {
    "id": "vid_ch_jaiden_32Xb-Js4KH4",
    "title": "I'm too Awkward for My Own Good",
    "videoUrl": "https://www.youtube.com/watch?v=32Xb-Js4KH4",
    "posterImage": "https://i.ytimg.com/vi/32Xb-Js4KH4/hqdefault.jpg",
    "durationLabel": "6:28",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "Jaiden Animations",
    "channelId": "ch_jaiden",
    "channelUrl": "https://www.youtube.com/@jaidenanimations",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Native-speed personal storytelling filled with expressive timing, idioms, and relatable humor. Episode: \"I'm too Awkward for My Own Good\".",
    "keyVocab": [
      {
        "word": "awkward",
        "meaning": "Socially uncomfortable or slightly clumsy in an amusing way.",
        "ipaUS": "/ˈɑː.kwɚd/",
        "ipaUK": "/ˈɔː.kwəd/",
        "pos": "adjective",
        "example": "Forgetting someone’s name led to an awkward pause."
      },
      {
        "word": "spontaneous",
        "meaning": "Happening naturally on the spur of the moment without rigid planning.",
        "ipaUS": "/spɑːnˈteɪ.ni.əs/",
        "ipaUK": "/spɒnˈteɪ.ni.əs/",
        "pos": "adjective",
        "example": "A spontaneous trip turned into her favorite memory."
      },
      {
        "word": "overwhelmed",
        "meaning": "Having too many thoughts or tasks hitting at once.",
        "ipaUS": "/ˌoʊ.vɚˈwelmd/",
        "ipaUK": "/ˌəʊ.vəˈwelmd/",
        "pos": "adjective",
        "example": "Busy airports make tired travelers feel overwhelmed."
      },
      {
        "word": "determination",
        "meaning": "Firm resolve to keep pushing toward a tough goal.",
        "ipaUS": "/dɪˌtɝː.məˈneɪ.ʃən/",
        "ipaUK": "/dɪˌtɜː.mɪˈneɪ.ʃən/",
        "pos": "noun",
        "example": "With quiet determination she completed the marathon."
      }
    ],
    "syncedCaptions": [
      {
        "id": "32Xb-Js4KH4_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"I'm too Awkward for My Own Good\" showcases natural native-speed storytelling and expressive timing from Jaiden Animations."
      },
      {
        "id": "32Xb-Js4KH4_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"awkward\", \"spontaneous\", and \"overwhelmed\" in flow."
      },
      {
        "id": "32Xb-Js4KH4_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "32Xb-Js4KH4_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_jaiden_6_1",
        "prompt": "Which channel hosts \"I'm too Awkward for My Own Good\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Jaiden Animations (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Jaiden Animations (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Jaiden Animations)."
      },
      {
        "id": "vq_ch_jaiden_6_2",
        "prompt": "In \"I'm too Awkward for My Own Good\", why is paying attention to \"overwhelmed\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Having too many thoughts or tasks hitting at once\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Having too many thoughts or tasks hitting at once\" inside the story scene",
        "hint": "Look at \"overwhelmed\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_jaiden_6_3",
        "prompt": "After watching \"I'm too Awkward for My Own Good\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "overwhelmed",
        "keywords": [
          "overwhelmed",
          "awkward",
          "spontaneous",
          "overwhelmed",
          "determination",
          "awkward",
          "good"
        ],
        "hint": "Try \"overwhelmed\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"awkward\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"overwhelmed\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "overwhelmed",
      "hint": "Having too many thoughts or tasks hitting at once. (adjective, starts with \"O\")",
      "sentence": "Busy airports make tired travelers feel overwhelmed."
    }
  },
  {
    "id": "vid_ch_jaiden__XyHn2bpEFI",
    "title": "If you don't like reading, I've got the book for you",
    "videoUrl": "https://www.youtube.com/watch?v=_XyHn2bpEFI",
    "posterImage": "https://i.ytimg.com/vi/_XyHn2bpEFI/hqdefault.jpg",
    "durationLabel": "7:11",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "Jaiden Animations",
    "channelId": "ch_jaiden",
    "channelUrl": "https://www.youtube.com/@jaidenanimations",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Native-speed personal storytelling filled with expressive timing, idioms, and relatable humor. Episode: \"If you don't like reading, I've got the book for you\".",
    "keyVocab": [
      {
        "word": "awkward",
        "meaning": "Socially uncomfortable or slightly clumsy in an amusing way.",
        "ipaUS": "/ˈɑː.kwɚd/",
        "ipaUK": "/ˈɔː.kwəd/",
        "pos": "adjective",
        "example": "Forgetting someone’s name led to an awkward pause."
      },
      {
        "word": "spontaneous",
        "meaning": "Happening naturally on the spur of the moment without rigid planning.",
        "ipaUS": "/spɑːnˈteɪ.ni.əs/",
        "ipaUK": "/spɒnˈteɪ.ni.əs/",
        "pos": "adjective",
        "example": "A spontaneous trip turned into her favorite memory."
      },
      {
        "word": "overwhelmed",
        "meaning": "Having too many thoughts or tasks hitting at once.",
        "ipaUS": "/ˌoʊ.vɚˈwelmd/",
        "ipaUK": "/ˌəʊ.vəˈwelmd/",
        "pos": "adjective",
        "example": "Busy airports make tired travelers feel overwhelmed."
      },
      {
        "word": "determination",
        "meaning": "Firm resolve to keep pushing toward a tough goal.",
        "ipaUS": "/dɪˌtɝː.məˈneɪ.ʃən/",
        "ipaUK": "/dɪˌtɜː.mɪˈneɪ.ʃən/",
        "pos": "noun",
        "example": "With quiet determination she completed the marathon."
      }
    ],
    "syncedCaptions": [
      {
        "id": "_XyHn2bpEFI_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"If you don't like reading, I've got the book for you\" showcases natural native-speed storytelling and expressive timing from Jaiden Animations."
      },
      {
        "id": "_XyHn2bpEFI_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"awkward\", \"spontaneous\", and \"overwhelmed\" in flow."
      },
      {
        "id": "_XyHn2bpEFI_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "_XyHn2bpEFI_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_jaiden_7_1",
        "prompt": "Which channel hosts \"If you don't like reading, I've got the book for you\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Jaiden Animations (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Jaiden Animations (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Jaiden Animations)."
      },
      {
        "id": "vq_ch_jaiden_7_2",
        "prompt": "In \"If you don't like reading, I've got the book for you\", why is paying attention to \"determination\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Firm resolve to keep pushing toward a tough goal\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Firm resolve to keep pushing toward a tough goal\" inside the story scene",
        "hint": "Look at \"determination\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_jaiden_7_3",
        "prompt": "After watching \"If you don't like reading, I've got the book for you\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "determination",
        "keywords": [
          "determination",
          "awkward",
          "spontaneous",
          "overwhelmed",
          "determination",
          "like",
          "reading",
          "book"
        ],
        "hint": "Try \"determination\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"awkward\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"determination\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "determination",
      "hint": "Firm resolve to keep pushing toward a tough goal. (noun, starts with \"D\")",
      "sentence": "With quiet determination she completed the marathon."
    }
  },
  {
    "id": "vid_ch_jaiden_mD4jp2HHu0g",
    "title": "I tried to go to Canada but got stuck in Minneapolis",
    "videoUrl": "https://www.youtube.com/watch?v=mD4jp2HHu0g",
    "posterImage": "https://i.ytimg.com/vi/mD4jp2HHu0g/hqdefault.jpg",
    "durationLabel": "9:52",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "Jaiden Animations",
    "channelId": "ch_jaiden",
    "channelUrl": "https://www.youtube.com/@jaidenanimations",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Native-speed personal storytelling filled with expressive timing, idioms, and relatable humor. Episode: \"I tried to go to Canada but got stuck in Minneapolis\".",
    "keyVocab": [
      {
        "word": "awkward",
        "meaning": "Socially uncomfortable or slightly clumsy in an amusing way.",
        "ipaUS": "/ˈɑː.kwɚd/",
        "ipaUK": "/ˈɔː.kwəd/",
        "pos": "adjective",
        "example": "Forgetting someone’s name led to an awkward pause."
      },
      {
        "word": "spontaneous",
        "meaning": "Happening naturally on the spur of the moment without rigid planning.",
        "ipaUS": "/spɑːnˈteɪ.ni.əs/",
        "ipaUK": "/spɒnˈteɪ.ni.əs/",
        "pos": "adjective",
        "example": "A spontaneous trip turned into her favorite memory."
      },
      {
        "word": "overwhelmed",
        "meaning": "Having too many thoughts or tasks hitting at once.",
        "ipaUS": "/ˌoʊ.vɚˈwelmd/",
        "ipaUK": "/ˌəʊ.vəˈwelmd/",
        "pos": "adjective",
        "example": "Busy airports make tired travelers feel overwhelmed."
      },
      {
        "word": "determination",
        "meaning": "Firm resolve to keep pushing toward a tough goal.",
        "ipaUS": "/dɪˌtɝː.məˈneɪ.ʃən/",
        "ipaUK": "/dɪˌtɜː.mɪˈneɪ.ʃən/",
        "pos": "noun",
        "example": "With quiet determination she completed the marathon."
      }
    ],
    "syncedCaptions": [
      {
        "id": "mD4jp2HHu0g_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"I tried to go to Canada but got stuck in Minneapolis\" showcases natural native-speed storytelling and expressive timing from Jaiden Animations."
      },
      {
        "id": "mD4jp2HHu0g_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"awkward\", \"spontaneous\", and \"overwhelmed\" in flow."
      },
      {
        "id": "mD4jp2HHu0g_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "mD4jp2HHu0g_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_jaiden_8_1",
        "prompt": "Which channel hosts \"I tried to go to Canada but got stuck in Minneapolis\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Jaiden Animations (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Jaiden Animations (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Jaiden Animations)."
      },
      {
        "id": "vq_ch_jaiden_8_2",
        "prompt": "In \"I tried to go to Canada but got stuck in Minneapolis\", why is paying attention to \"awkward\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Socially uncomfortable or slightly clumsy in an amusing way\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Socially uncomfortable or slightly clumsy in an amusing way\" inside the story scene",
        "hint": "Look at \"awkward\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_jaiden_8_3",
        "prompt": "After watching \"I tried to go to Canada but got stuck in Minneapolis\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "awkward",
        "keywords": [
          "awkward",
          "awkward",
          "spontaneous",
          "overwhelmed",
          "determination",
          "tried",
          "canada",
          "stuck",
          "minneapolis"
        ],
        "hint": "Try \"awkward\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"awkward\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"awkward\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "awkward",
      "hint": "Socially uncomfortable or slightly clumsy in an amusing way. (adjective, starts with \"A\")",
      "sentence": "Forgetting someone’s name led to an awkward pause."
    }
  },
  {
    "id": "vid_ch_jaiden_uoTIcwHK_aw",
    "title": "Things I Feel Guilty About",
    "videoUrl": "https://www.youtube.com/watch?v=uoTIcwHK_aw",
    "posterImage": "https://i.ytimg.com/vi/uoTIcwHK_aw/hqdefault.jpg",
    "durationLabel": "7:35",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "Jaiden Animations",
    "channelId": "ch_jaiden",
    "channelUrl": "https://www.youtube.com/@jaidenanimations",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Native-speed personal storytelling filled with expressive timing, idioms, and relatable humor. Episode: \"Things I Feel Guilty About\".",
    "keyVocab": [
      {
        "word": "awkward",
        "meaning": "Socially uncomfortable or slightly clumsy in an amusing way.",
        "ipaUS": "/ˈɑː.kwɚd/",
        "ipaUK": "/ˈɔː.kwəd/",
        "pos": "adjective",
        "example": "Forgetting someone’s name led to an awkward pause."
      },
      {
        "word": "spontaneous",
        "meaning": "Happening naturally on the spur of the moment without rigid planning.",
        "ipaUS": "/spɑːnˈteɪ.ni.əs/",
        "ipaUK": "/spɒnˈteɪ.ni.əs/",
        "pos": "adjective",
        "example": "A spontaneous trip turned into her favorite memory."
      },
      {
        "word": "overwhelmed",
        "meaning": "Having too many thoughts or tasks hitting at once.",
        "ipaUS": "/ˌoʊ.vɚˈwelmd/",
        "ipaUK": "/ˌəʊ.vəˈwelmd/",
        "pos": "adjective",
        "example": "Busy airports make tired travelers feel overwhelmed."
      },
      {
        "word": "determination",
        "meaning": "Firm resolve to keep pushing toward a tough goal.",
        "ipaUS": "/dɪˌtɝː.məˈneɪ.ʃən/",
        "ipaUK": "/dɪˌtɜː.mɪˈneɪ.ʃən/",
        "pos": "noun",
        "example": "With quiet determination she completed the marathon."
      }
    ],
    "syncedCaptions": [
      {
        "id": "uoTIcwHK_aw_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"Things I Feel Guilty About\" showcases natural native-speed storytelling and expressive timing from Jaiden Animations."
      },
      {
        "id": "uoTIcwHK_aw_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"awkward\", \"spontaneous\", and \"overwhelmed\" in flow."
      },
      {
        "id": "uoTIcwHK_aw_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "uoTIcwHK_aw_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_jaiden_9_1",
        "prompt": "Which channel hosts \"Things I Feel Guilty About\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Jaiden Animations (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Jaiden Animations (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Jaiden Animations)."
      },
      {
        "id": "vq_ch_jaiden_9_2",
        "prompt": "In \"Things I Feel Guilty About\", why is paying attention to \"spontaneous\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Happening naturally on the spur of the moment without rigid planning\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Happening naturally on the spur of the moment without rigid planning\" inside the story scene",
        "hint": "Look at \"spontaneous\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_jaiden_9_3",
        "prompt": "After watching \"Things I Feel Guilty About\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "spontaneous",
        "keywords": [
          "spontaneous",
          "awkward",
          "spontaneous",
          "overwhelmed",
          "determination",
          "things",
          "feel",
          "guilty",
          "about"
        ],
        "hint": "Try \"spontaneous\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"awkward\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"spontaneous\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "spontaneous",
      "hint": "Happening naturally on the spur of the moment without rigid planning. (adjective, starts with \"S\")",
      "sentence": "A spontaneous trip turned into her favorite memory."
    }
  },
  {
    "id": "vid_ch_jaiden_XFr0dk6Ca7o",
    "title": "Things that Happened While I Grew up",
    "videoUrl": "https://www.youtube.com/watch?v=XFr0dk6Ca7o",
    "posterImage": "https://i.ytimg.com/vi/XFr0dk6Ca7o/hqdefault.jpg",
    "durationLabel": "7:35",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "Jaiden Animations",
    "channelId": "ch_jaiden",
    "channelUrl": "https://www.youtube.com/@jaidenanimations",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Native-speed personal storytelling filled with expressive timing, idioms, and relatable humor. Episode: \"Things that Happened While I Grew up\".",
    "keyVocab": [
      {
        "word": "awkward",
        "meaning": "Socially uncomfortable or slightly clumsy in an amusing way.",
        "ipaUS": "/ˈɑː.kwɚd/",
        "ipaUK": "/ˈɔː.kwəd/",
        "pos": "adjective",
        "example": "Forgetting someone’s name led to an awkward pause."
      },
      {
        "word": "spontaneous",
        "meaning": "Happening naturally on the spur of the moment without rigid planning.",
        "ipaUS": "/spɑːnˈteɪ.ni.əs/",
        "ipaUK": "/spɒnˈteɪ.ni.əs/",
        "pos": "adjective",
        "example": "A spontaneous trip turned into her favorite memory."
      },
      {
        "word": "overwhelmed",
        "meaning": "Having too many thoughts or tasks hitting at once.",
        "ipaUS": "/ˌoʊ.vɚˈwelmd/",
        "ipaUK": "/ˌəʊ.vəˈwelmd/",
        "pos": "adjective",
        "example": "Busy airports make tired travelers feel overwhelmed."
      },
      {
        "word": "determination",
        "meaning": "Firm resolve to keep pushing toward a tough goal.",
        "ipaUS": "/dɪˌtɝː.məˈneɪ.ʃən/",
        "ipaUK": "/dɪˌtɜː.mɪˈneɪ.ʃən/",
        "pos": "noun",
        "example": "With quiet determination she completed the marathon."
      }
    ],
    "syncedCaptions": [
      {
        "id": "XFr0dk6Ca7o_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"Things that Happened While I Grew up\" showcases natural native-speed storytelling and expressive timing from Jaiden Animations."
      },
      {
        "id": "XFr0dk6Ca7o_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"awkward\", \"spontaneous\", and \"overwhelmed\" in flow."
      },
      {
        "id": "XFr0dk6Ca7o_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "XFr0dk6Ca7o_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_jaiden_10_1",
        "prompt": "Which channel hosts \"Things that Happened While I Grew up\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Jaiden Animations (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Jaiden Animations (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Jaiden Animations)."
      },
      {
        "id": "vq_ch_jaiden_10_2",
        "prompt": "In \"Things that Happened While I Grew up\", why is paying attention to \"overwhelmed\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Having too many thoughts or tasks hitting at once\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Having too many thoughts or tasks hitting at once\" inside the story scene",
        "hint": "Look at \"overwhelmed\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_jaiden_10_3",
        "prompt": "After watching \"Things that Happened While I Grew up\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "overwhelmed",
        "keywords": [
          "overwhelmed",
          "awkward",
          "spontaneous",
          "overwhelmed",
          "determination",
          "things",
          "that",
          "happened",
          "while",
          "grew"
        ],
        "hint": "Try \"overwhelmed\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"awkward\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"overwhelmed\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "overwhelmed",
      "hint": "Having too many thoughts or tasks hitting at once. (adjective, starts with \"O\")",
      "sentence": "Busy airports make tired travelers feel overwhelmed."
    }
  },
  {
    "id": "vid_ch_jaiden_6E94j0Goo8A",
    "title": "My Childhood Obsession with Animals",
    "videoUrl": "https://www.youtube.com/watch?v=6E94j0Goo8A",
    "posterImage": "https://i.ytimg.com/vi/6E94j0Goo8A/hqdefault.jpg",
    "durationLabel": "8:29",
    "theme": "Feelings & Emotions",
    "cefrBand": "C1-C2",
    "channelName": "Jaiden Animations",
    "channelId": "ch_jaiden",
    "channelUrl": "https://www.youtube.com/@jaidenanimations",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Native-speed personal storytelling filled with expressive timing, idioms, and relatable humor. Episode: \"My Childhood Obsession with Animals\".",
    "keyVocab": [
      {
        "word": "awkward",
        "meaning": "Socially uncomfortable or slightly clumsy in an amusing way.",
        "ipaUS": "/ˈɑː.kwɚd/",
        "ipaUK": "/ˈɔː.kwəd/",
        "pos": "adjective",
        "example": "Forgetting someone’s name led to an awkward pause."
      },
      {
        "word": "spontaneous",
        "meaning": "Happening naturally on the spur of the moment without rigid planning.",
        "ipaUS": "/spɑːnˈteɪ.ni.əs/",
        "ipaUK": "/spɒnˈteɪ.ni.əs/",
        "pos": "adjective",
        "example": "A spontaneous trip turned into her favorite memory."
      },
      {
        "word": "overwhelmed",
        "meaning": "Having too many thoughts or tasks hitting at once.",
        "ipaUS": "/ˌoʊ.vɚˈwelmd/",
        "ipaUK": "/ˌəʊ.vəˈwelmd/",
        "pos": "adjective",
        "example": "Busy airports make tired travelers feel overwhelmed."
      },
      {
        "word": "determination",
        "meaning": "Firm resolve to keep pushing toward a tough goal.",
        "ipaUS": "/dɪˌtɝː.məˈneɪ.ʃən/",
        "ipaUK": "/dɪˌtɜː.mɪˈneɪ.ʃən/",
        "pos": "noun",
        "example": "With quiet determination she completed the marathon."
      }
    ],
    "syncedCaptions": [
      {
        "id": "6E94j0Goo8A_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"My Childhood Obsession with Animals\" showcases natural native-speed storytelling and expressive timing from Jaiden Animations."
      },
      {
        "id": "6E94j0Goo8A_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"awkward\", \"spontaneous\", and \"overwhelmed\" in flow."
      },
      {
        "id": "6E94j0Goo8A_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "6E94j0Goo8A_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_jaiden_11_1",
        "prompt": "Which channel hosts \"My Childhood Obsession with Animals\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Jaiden Animations (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Jaiden Animations (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Jaiden Animations)."
      },
      {
        "id": "vq_ch_jaiden_11_2",
        "prompt": "In \"My Childhood Obsession with Animals\", why is paying attention to \"determination\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Firm resolve to keep pushing toward a tough goal\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Firm resolve to keep pushing toward a tough goal\" inside the story scene",
        "hint": "Look at \"determination\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_jaiden_11_3",
        "prompt": "After watching \"My Childhood Obsession with Animals\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "determination",
        "keywords": [
          "determination",
          "awkward",
          "spontaneous",
          "overwhelmed",
          "determination",
          "childhood",
          "obsession",
          "with",
          "animals"
        ],
        "hint": "Try \"determination\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"awkward\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"determination\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "determination",
      "hint": "Firm resolve to keep pushing toward a tough goal. (noun, starts with \"D\")",
      "sentence": "With quiet determination she completed the marathon."
    }
  },
  {
    "id": "vid_ch_domics_6TuaphP2658",
    "title": "Passport",
    "videoUrl": "https://www.youtube.com/watch?v=6TuaphP2658",
    "posterImage": "https://i.ytimg.com/vi/6TuaphP2658/hqdefault.jpg",
    "durationLabel": "8:52",
    "theme": "Daily Expressions",
    "cefrBand": "C1-C2",
    "channelName": "Domics",
    "channelId": "ch_domics",
    "channelUrl": "https://www.youtube.com/@Domics",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Humorous animated anecdotes exploring social habits, school projects, idioms, and work life. Episode: \"Passport\".",
    "keyVocab": [
      {
        "word": "idiom",
        "meaning": "A common phrase whose meaning cannot be guessed word-for-word.",
        "ipaUS": "/ˈɪd.i.əm/",
        "ipaUK": "/ˈɪd.i.əm/",
        "pos": "noun",
        "example": "\"Break a leg\" is an English theater idiom meaning good luck."
      },
      {
        "word": "commute",
        "meaning": "Traveling regularly between home and school or an office.",
        "ipaUS": "/kəˈmjuːt/",
        "ipaUK": "/kəˈmjuːt/",
        "pos": "verb",
        "example": "He listened to podcasts during his morning commute."
      },
      {
        "word": "procrastinate",
        "meaning": "To delay finishing an important assignment until the last minute.",
        "ipaUS": "/proʊˈkræs.tə.neɪt/",
        "ipaUK": "/prəʊˈkræs.tɪ.neɪt/",
        "pos": "verb",
        "example": "Group partners panic when they procrastinate too long."
      },
      {
        "word": "etiquette",
        "meaning": "Polite unwritten rules for behaving kindly in shared spaces.",
        "ipaUS": "/ˈet̬.ɪ.kət/",
        "ipaUK": "/ˈet.ɪ.ket/",
        "pos": "noun",
        "example": "Good classroom etiquette keeps group discussions respectful."
      }
    ],
    "syncedCaptions": [
      {
        "id": "6TuaphP2658_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"Passport\" showcases natural native-speed storytelling and expressive timing from Domics."
      },
      {
        "id": "6TuaphP2658_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"idiom\", \"commute\", and \"procrastinate\" in flow."
      },
      {
        "id": "6TuaphP2658_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "6TuaphP2658_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_domics_0_1",
        "prompt": "Which channel hosts \"Passport\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Domics (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Domics (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Domics)."
      },
      {
        "id": "vq_ch_domics_0_2",
        "prompt": "In \"Passport\", why is paying attention to \"idiom\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A common phrase whose meaning cannot be guessed word-for-word\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A common phrase whose meaning cannot be guessed word-for-word\" inside the story scene",
        "hint": "Look at \"idiom\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_domics_0_3",
        "prompt": "After watching \"Passport\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "idiom",
        "keywords": [
          "idiom",
          "idiom",
          "commute",
          "procrastinate",
          "etiquette",
          "passport"
        ],
        "hint": "Try \"idiom\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"idiom\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"idiom\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "idiom",
      "hint": "A common phrase whose meaning cannot be guessed word-for-word. (noun, starts with \"I\")",
      "sentence": "\"Break a leg\" is an English theater idiom meaning good luck."
    }
  },
  {
    "id": "vid_ch_domics_EU-eQpCqBXQ",
    "title": "Buying Used Things",
    "videoUrl": "https://www.youtube.com/watch?v=EU-eQpCqBXQ",
    "posterImage": "https://i.ytimg.com/vi/EU-eQpCqBXQ/hqdefault.jpg",
    "durationLabel": "7:35",
    "theme": "Daily Expressions",
    "cefrBand": "C1-C2",
    "channelName": "Domics",
    "channelId": "ch_domics",
    "channelUrl": "https://www.youtube.com/@Domics",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Humorous animated anecdotes exploring social habits, school projects, idioms, and work life. Episode: \"Buying Used Things\".",
    "keyVocab": [
      {
        "word": "idiom",
        "meaning": "A common phrase whose meaning cannot be guessed word-for-word.",
        "ipaUS": "/ˈɪd.i.əm/",
        "ipaUK": "/ˈɪd.i.əm/",
        "pos": "noun",
        "example": "\"Break a leg\" is an English theater idiom meaning good luck."
      },
      {
        "word": "commute",
        "meaning": "Traveling regularly between home and school or an office.",
        "ipaUS": "/kəˈmjuːt/",
        "ipaUK": "/kəˈmjuːt/",
        "pos": "verb",
        "example": "He listened to podcasts during his morning commute."
      },
      {
        "word": "procrastinate",
        "meaning": "To delay finishing an important assignment until the last minute.",
        "ipaUS": "/proʊˈkræs.tə.neɪt/",
        "ipaUK": "/prəʊˈkræs.tɪ.neɪt/",
        "pos": "verb",
        "example": "Group partners panic when they procrastinate too long."
      },
      {
        "word": "etiquette",
        "meaning": "Polite unwritten rules for behaving kindly in shared spaces.",
        "ipaUS": "/ˈet̬.ɪ.kət/",
        "ipaUK": "/ˈet.ɪ.ket/",
        "pos": "noun",
        "example": "Good classroom etiquette keeps group discussions respectful."
      }
    ],
    "syncedCaptions": [
      {
        "id": "EU-eQpCqBXQ_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"Buying Used Things\" showcases natural native-speed storytelling and expressive timing from Domics."
      },
      {
        "id": "EU-eQpCqBXQ_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"idiom\", \"commute\", and \"procrastinate\" in flow."
      },
      {
        "id": "EU-eQpCqBXQ_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "EU-eQpCqBXQ_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_domics_1_1",
        "prompt": "Which channel hosts \"Buying Used Things\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Domics (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Domics (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Domics)."
      },
      {
        "id": "vq_ch_domics_1_2",
        "prompt": "In \"Buying Used Things\", why is paying attention to \"commute\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Traveling regularly between home and school or an office\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Traveling regularly between home and school or an office\" inside the story scene",
        "hint": "Look at \"commute\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_domics_1_3",
        "prompt": "After watching \"Buying Used Things\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "commute",
        "keywords": [
          "commute",
          "idiom",
          "commute",
          "procrastinate",
          "etiquette",
          "buying",
          "used",
          "things"
        ],
        "hint": "Try \"commute\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"idiom\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"commute\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "commute",
      "hint": "Traveling regularly between home and school or an office. (verb, starts with \"C\")",
      "sentence": "He listened to podcasts during his morning commute."
    }
  },
  {
    "id": "vid_ch_domics_lHdUFJCkAfQ",
    "title": "Growing Up Asian",
    "videoUrl": "https://www.youtube.com/watch?v=lHdUFJCkAfQ",
    "posterImage": "https://i.ytimg.com/vi/lHdUFJCkAfQ/hqdefault.jpg",
    "durationLabel": "14:03",
    "theme": "Daily Expressions",
    "cefrBand": "C1-C2",
    "channelName": "Domics",
    "channelId": "ch_domics",
    "channelUrl": "https://www.youtube.com/@Domics",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Humorous animated anecdotes exploring social habits, school projects, idioms, and work life. Episode: \"Growing Up Asian\".",
    "keyVocab": [
      {
        "word": "idiom",
        "meaning": "A common phrase whose meaning cannot be guessed word-for-word.",
        "ipaUS": "/ˈɪd.i.əm/",
        "ipaUK": "/ˈɪd.i.əm/",
        "pos": "noun",
        "example": "\"Break a leg\" is an English theater idiom meaning good luck."
      },
      {
        "word": "commute",
        "meaning": "Traveling regularly between home and school or an office.",
        "ipaUS": "/kəˈmjuːt/",
        "ipaUK": "/kəˈmjuːt/",
        "pos": "verb",
        "example": "He listened to podcasts during his morning commute."
      },
      {
        "word": "procrastinate",
        "meaning": "To delay finishing an important assignment until the last minute.",
        "ipaUS": "/proʊˈkræs.tə.neɪt/",
        "ipaUK": "/prəʊˈkræs.tɪ.neɪt/",
        "pos": "verb",
        "example": "Group partners panic when they procrastinate too long."
      },
      {
        "word": "etiquette",
        "meaning": "Polite unwritten rules for behaving kindly in shared spaces.",
        "ipaUS": "/ˈet̬.ɪ.kət/",
        "ipaUK": "/ˈet.ɪ.ket/",
        "pos": "noun",
        "example": "Good classroom etiquette keeps group discussions respectful."
      }
    ],
    "syncedCaptions": [
      {
        "id": "lHdUFJCkAfQ_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"Growing Up Asian\" showcases natural native-speed storytelling and expressive timing from Domics."
      },
      {
        "id": "lHdUFJCkAfQ_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"idiom\", \"commute\", and \"procrastinate\" in flow."
      },
      {
        "id": "lHdUFJCkAfQ_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "lHdUFJCkAfQ_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_domics_2_1",
        "prompt": "Which channel hosts \"Growing Up Asian\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Domics (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Domics (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Domics)."
      },
      {
        "id": "vq_ch_domics_2_2",
        "prompt": "In \"Growing Up Asian\", why is paying attention to \"procrastinate\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"To delay finishing an important assignment until the last minute\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"To delay finishing an important assignment until the last minute\" inside the story scene",
        "hint": "Look at \"procrastinate\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_domics_2_3",
        "prompt": "After watching \"Growing Up Asian\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "procrastinate",
        "keywords": [
          "procrastinate",
          "idiom",
          "commute",
          "procrastinate",
          "etiquette",
          "growing",
          "asian"
        ],
        "hint": "Try \"procrastinate\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"idiom\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"procrastinate\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "procrastinate",
      "hint": "To delay finishing an important assignment until the last minute. (verb, starts with \"P\")",
      "sentence": "Group partners panic when they procrastinate too long."
    }
  },
  {
    "id": "vid_ch_domics_ZBzhl4xKqe4",
    "title": "Getting My Driver's License",
    "videoUrl": "https://www.youtube.com/watch?v=ZBzhl4xKqe4",
    "posterImage": "https://i.ytimg.com/vi/ZBzhl4xKqe4/hqdefault.jpg",
    "durationLabel": "9:01",
    "theme": "Daily Expressions",
    "cefrBand": "C1-C2",
    "channelName": "Domics",
    "channelId": "ch_domics",
    "channelUrl": "https://www.youtube.com/@Domics",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Humorous animated anecdotes exploring social habits, school projects, idioms, and work life. Episode: \"Getting My Driver's License\".",
    "keyVocab": [
      {
        "word": "idiom",
        "meaning": "A common phrase whose meaning cannot be guessed word-for-word.",
        "ipaUS": "/ˈɪd.i.əm/",
        "ipaUK": "/ˈɪd.i.əm/",
        "pos": "noun",
        "example": "\"Break a leg\" is an English theater idiom meaning good luck."
      },
      {
        "word": "commute",
        "meaning": "Traveling regularly between home and school or an office.",
        "ipaUS": "/kəˈmjuːt/",
        "ipaUK": "/kəˈmjuːt/",
        "pos": "verb",
        "example": "He listened to podcasts during his morning commute."
      },
      {
        "word": "procrastinate",
        "meaning": "To delay finishing an important assignment until the last minute.",
        "ipaUS": "/proʊˈkræs.tə.neɪt/",
        "ipaUK": "/prəʊˈkræs.tɪ.neɪt/",
        "pos": "verb",
        "example": "Group partners panic when they procrastinate too long."
      },
      {
        "word": "etiquette",
        "meaning": "Polite unwritten rules for behaving kindly in shared spaces.",
        "ipaUS": "/ˈet̬.ɪ.kət/",
        "ipaUK": "/ˈet.ɪ.ket/",
        "pos": "noun",
        "example": "Good classroom etiquette keeps group discussions respectful."
      }
    ],
    "syncedCaptions": [
      {
        "id": "ZBzhl4xKqe4_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"Getting My Driver's License\" showcases natural native-speed storytelling and expressive timing from Domics."
      },
      {
        "id": "ZBzhl4xKqe4_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"idiom\", \"commute\", and \"procrastinate\" in flow."
      },
      {
        "id": "ZBzhl4xKqe4_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "ZBzhl4xKqe4_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_domics_3_1",
        "prompt": "Which channel hosts \"Getting My Driver's License\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Domics (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Domics (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Domics)."
      },
      {
        "id": "vq_ch_domics_3_2",
        "prompt": "In \"Getting My Driver's License\", why is paying attention to \"etiquette\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Polite unwritten rules for behaving kindly in shared spaces\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Polite unwritten rules for behaving kindly in shared spaces\" inside the story scene",
        "hint": "Look at \"etiquette\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_domics_3_3",
        "prompt": "After watching \"Getting My Driver's License\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "etiquette",
        "keywords": [
          "etiquette",
          "idiom",
          "commute",
          "procrastinate",
          "etiquette",
          "getting",
          "driver",
          "license"
        ],
        "hint": "Try \"etiquette\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"idiom\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"etiquette\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "etiquette",
      "hint": "Polite unwritten rules for behaving kindly in shared spaces. (noun, starts with \"E\")",
      "sentence": "Good classroom etiquette keeps group discussions respectful."
    }
  },
  {
    "id": "vid_ch_domics_limrI_1IQBk",
    "title": "Moving Out",
    "videoUrl": "https://www.youtube.com/watch?v=limrI_1IQBk",
    "posterImage": "https://i.ytimg.com/vi/limrI_1IQBk/hqdefault.jpg",
    "durationLabel": "7:14",
    "theme": "Daily Expressions",
    "cefrBand": "C1-C2",
    "channelName": "Domics",
    "channelId": "ch_domics",
    "channelUrl": "https://www.youtube.com/@Domics",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Humorous animated anecdotes exploring social habits, school projects, idioms, and work life. Episode: \"Moving Out\".",
    "keyVocab": [
      {
        "word": "idiom",
        "meaning": "A common phrase whose meaning cannot be guessed word-for-word.",
        "ipaUS": "/ˈɪd.i.əm/",
        "ipaUK": "/ˈɪd.i.əm/",
        "pos": "noun",
        "example": "\"Break a leg\" is an English theater idiom meaning good luck."
      },
      {
        "word": "commute",
        "meaning": "Traveling regularly between home and school or an office.",
        "ipaUS": "/kəˈmjuːt/",
        "ipaUK": "/kəˈmjuːt/",
        "pos": "verb",
        "example": "He listened to podcasts during his morning commute."
      },
      {
        "word": "procrastinate",
        "meaning": "To delay finishing an important assignment until the last minute.",
        "ipaUS": "/proʊˈkræs.tə.neɪt/",
        "ipaUK": "/prəʊˈkræs.tɪ.neɪt/",
        "pos": "verb",
        "example": "Group partners panic when they procrastinate too long."
      },
      {
        "word": "etiquette",
        "meaning": "Polite unwritten rules for behaving kindly in shared spaces.",
        "ipaUS": "/ˈet̬.ɪ.kət/",
        "ipaUK": "/ˈet.ɪ.ket/",
        "pos": "noun",
        "example": "Good classroom etiquette keeps group discussions respectful."
      }
    ],
    "syncedCaptions": [
      {
        "id": "limrI_1IQBk_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"Moving Out\" showcases natural native-speed storytelling and expressive timing from Domics."
      },
      {
        "id": "limrI_1IQBk_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"idiom\", \"commute\", and \"procrastinate\" in flow."
      },
      {
        "id": "limrI_1IQBk_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "limrI_1IQBk_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_domics_4_1",
        "prompt": "Which channel hosts \"Moving Out\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Domics (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Domics (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Domics)."
      },
      {
        "id": "vq_ch_domics_4_2",
        "prompt": "In \"Moving Out\", why is paying attention to \"idiom\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A common phrase whose meaning cannot be guessed word-for-word\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A common phrase whose meaning cannot be guessed word-for-word\" inside the story scene",
        "hint": "Look at \"idiom\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_domics_4_3",
        "prompt": "After watching \"Moving Out\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "idiom",
        "keywords": [
          "idiom",
          "idiom",
          "commute",
          "procrastinate",
          "etiquette",
          "moving"
        ],
        "hint": "Try \"idiom\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"idiom\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"idiom\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "idiom",
      "hint": "A common phrase whose meaning cannot be guessed word-for-word. (noun, starts with \"I\")",
      "sentence": "\"Break a leg\" is an English theater idiom meaning good luck."
    }
  },
  {
    "id": "vid_ch_domics_u3KEGFmpfSQ",
    "title": "My Video Making Process",
    "videoUrl": "https://www.youtube.com/watch?v=u3KEGFmpfSQ",
    "posterImage": "https://i.ytimg.com/vi/u3KEGFmpfSQ/hqdefault.jpg",
    "durationLabel": "9:09",
    "theme": "Daily Expressions",
    "cefrBand": "C1-C2",
    "channelName": "Domics",
    "channelId": "ch_domics",
    "channelUrl": "https://www.youtube.com/@Domics",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Humorous animated anecdotes exploring social habits, school projects, idioms, and work life. Episode: \"My Video Making Process\".",
    "keyVocab": [
      {
        "word": "idiom",
        "meaning": "A common phrase whose meaning cannot be guessed word-for-word.",
        "ipaUS": "/ˈɪd.i.əm/",
        "ipaUK": "/ˈɪd.i.əm/",
        "pos": "noun",
        "example": "\"Break a leg\" is an English theater idiom meaning good luck."
      },
      {
        "word": "commute",
        "meaning": "Traveling regularly between home and school or an office.",
        "ipaUS": "/kəˈmjuːt/",
        "ipaUK": "/kəˈmjuːt/",
        "pos": "verb",
        "example": "He listened to podcasts during his morning commute."
      },
      {
        "word": "procrastinate",
        "meaning": "To delay finishing an important assignment until the last minute.",
        "ipaUS": "/proʊˈkræs.tə.neɪt/",
        "ipaUK": "/prəʊˈkræs.tɪ.neɪt/",
        "pos": "verb",
        "example": "Group partners panic when they procrastinate too long."
      },
      {
        "word": "etiquette",
        "meaning": "Polite unwritten rules for behaving kindly in shared spaces.",
        "ipaUS": "/ˈet̬.ɪ.kət/",
        "ipaUK": "/ˈet.ɪ.ket/",
        "pos": "noun",
        "example": "Good classroom etiquette keeps group discussions respectful."
      }
    ],
    "syncedCaptions": [
      {
        "id": "u3KEGFmpfSQ_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"My Video Making Process\" showcases natural native-speed storytelling and expressive timing from Domics."
      },
      {
        "id": "u3KEGFmpfSQ_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"idiom\", \"commute\", and \"procrastinate\" in flow."
      },
      {
        "id": "u3KEGFmpfSQ_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "u3KEGFmpfSQ_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_domics_5_1",
        "prompt": "Which channel hosts \"My Video Making Process\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Domics (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Domics (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Domics)."
      },
      {
        "id": "vq_ch_domics_5_2",
        "prompt": "In \"My Video Making Process\", why is paying attention to \"commute\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Traveling regularly between home and school or an office\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Traveling regularly between home and school or an office\" inside the story scene",
        "hint": "Look at \"commute\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_domics_5_3",
        "prompt": "After watching \"My Video Making Process\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "commute",
        "keywords": [
          "commute",
          "idiom",
          "commute",
          "procrastinate",
          "etiquette",
          "video",
          "making",
          "process"
        ],
        "hint": "Try \"commute\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"idiom\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"commute\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "commute",
      "hint": "Traveling regularly between home and school or an office. (verb, starts with \"C\")",
      "sentence": "He listened to podcasts during his morning commute."
    }
  },
  {
    "id": "vid_ch_domics_pP5Bufm1dSg",
    "title": "Back To School",
    "videoUrl": "https://www.youtube.com/watch?v=pP5Bufm1dSg",
    "posterImage": "https://i.ytimg.com/vi/pP5Bufm1dSg/hqdefault.jpg",
    "durationLabel": "11:06",
    "theme": "Daily Expressions",
    "cefrBand": "C1-C2",
    "channelName": "Domics",
    "channelId": "ch_domics",
    "channelUrl": "https://www.youtube.com/@Domics",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Humorous animated anecdotes exploring social habits, school projects, idioms, and work life. Episode: \"Back To School\".",
    "keyVocab": [
      {
        "word": "idiom",
        "meaning": "A common phrase whose meaning cannot be guessed word-for-word.",
        "ipaUS": "/ˈɪd.i.əm/",
        "ipaUK": "/ˈɪd.i.əm/",
        "pos": "noun",
        "example": "\"Break a leg\" is an English theater idiom meaning good luck."
      },
      {
        "word": "commute",
        "meaning": "Traveling regularly between home and school or an office.",
        "ipaUS": "/kəˈmjuːt/",
        "ipaUK": "/kəˈmjuːt/",
        "pos": "verb",
        "example": "He listened to podcasts during his morning commute."
      },
      {
        "word": "procrastinate",
        "meaning": "To delay finishing an important assignment until the last minute.",
        "ipaUS": "/proʊˈkræs.tə.neɪt/",
        "ipaUK": "/prəʊˈkræs.tɪ.neɪt/",
        "pos": "verb",
        "example": "Group partners panic when they procrastinate too long."
      },
      {
        "word": "etiquette",
        "meaning": "Polite unwritten rules for behaving kindly in shared spaces.",
        "ipaUS": "/ˈet̬.ɪ.kət/",
        "ipaUK": "/ˈet.ɪ.ket/",
        "pos": "noun",
        "example": "Good classroom etiquette keeps group discussions respectful."
      }
    ],
    "syncedCaptions": [
      {
        "id": "pP5Bufm1dSg_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"Back To School\" showcases natural native-speed storytelling and expressive timing from Domics."
      },
      {
        "id": "pP5Bufm1dSg_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"idiom\", \"commute\", and \"procrastinate\" in flow."
      },
      {
        "id": "pP5Bufm1dSg_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "pP5Bufm1dSg_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_domics_6_1",
        "prompt": "Which channel hosts \"Back To School\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Domics (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Domics (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Domics)."
      },
      {
        "id": "vq_ch_domics_6_2",
        "prompt": "In \"Back To School\", why is paying attention to \"procrastinate\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"To delay finishing an important assignment until the last minute\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"To delay finishing an important assignment until the last minute\" inside the story scene",
        "hint": "Look at \"procrastinate\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_domics_6_3",
        "prompt": "After watching \"Back To School\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "procrastinate",
        "keywords": [
          "procrastinate",
          "idiom",
          "commute",
          "procrastinate",
          "etiquette",
          "back",
          "school"
        ],
        "hint": "Try \"procrastinate\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"idiom\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"procrastinate\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "procrastinate",
      "hint": "To delay finishing an important assignment until the last minute. (verb, starts with \"P\")",
      "sentence": "Group partners panic when they procrastinate too long."
    }
  },
  {
    "id": "vid_ch_domics_a4A2xyoUAf8",
    "title": "My Art Teacher",
    "videoUrl": "https://www.youtube.com/watch?v=a4A2xyoUAf8",
    "posterImage": "https://i.ytimg.com/vi/a4A2xyoUAf8/hqdefault.jpg",
    "durationLabel": "5:47",
    "theme": "Daily Expressions",
    "cefrBand": "C1-C2",
    "channelName": "Domics",
    "channelId": "ch_domics",
    "channelUrl": "https://www.youtube.com/@Domics",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Humorous animated anecdotes exploring social habits, school projects, idioms, and work life. Episode: \"My Art Teacher\".",
    "keyVocab": [
      {
        "word": "idiom",
        "meaning": "A common phrase whose meaning cannot be guessed word-for-word.",
        "ipaUS": "/ˈɪd.i.əm/",
        "ipaUK": "/ˈɪd.i.əm/",
        "pos": "noun",
        "example": "\"Break a leg\" is an English theater idiom meaning good luck."
      },
      {
        "word": "commute",
        "meaning": "Traveling regularly between home and school or an office.",
        "ipaUS": "/kəˈmjuːt/",
        "ipaUK": "/kəˈmjuːt/",
        "pos": "verb",
        "example": "He listened to podcasts during his morning commute."
      },
      {
        "word": "procrastinate",
        "meaning": "To delay finishing an important assignment until the last minute.",
        "ipaUS": "/proʊˈkræs.tə.neɪt/",
        "ipaUK": "/prəʊˈkræs.tɪ.neɪt/",
        "pos": "verb",
        "example": "Group partners panic when they procrastinate too long."
      },
      {
        "word": "etiquette",
        "meaning": "Polite unwritten rules for behaving kindly in shared spaces.",
        "ipaUS": "/ˈet̬.ɪ.kət/",
        "ipaUK": "/ˈet.ɪ.ket/",
        "pos": "noun",
        "example": "Good classroom etiquette keeps group discussions respectful."
      }
    ],
    "syncedCaptions": [
      {
        "id": "a4A2xyoUAf8_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"My Art Teacher\" showcases natural native-speed storytelling and expressive timing from Domics."
      },
      {
        "id": "a4A2xyoUAf8_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"idiom\", \"commute\", and \"procrastinate\" in flow."
      },
      {
        "id": "a4A2xyoUAf8_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "a4A2xyoUAf8_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_domics_7_1",
        "prompt": "Which channel hosts \"My Art Teacher\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Domics (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Domics (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Domics)."
      },
      {
        "id": "vq_ch_domics_7_2",
        "prompt": "In \"My Art Teacher\", why is paying attention to \"etiquette\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Polite unwritten rules for behaving kindly in shared spaces\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Polite unwritten rules for behaving kindly in shared spaces\" inside the story scene",
        "hint": "Look at \"etiquette\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_domics_7_3",
        "prompt": "After watching \"My Art Teacher\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "etiquette",
        "keywords": [
          "etiquette",
          "idiom",
          "commute",
          "procrastinate",
          "etiquette",
          "teacher"
        ],
        "hint": "Try \"etiquette\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"idiom\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"etiquette\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "etiquette",
      "hint": "Polite unwritten rules for behaving kindly in shared spaces. (noun, starts with \"E\")",
      "sentence": "Good classroom etiquette keeps group discussions respectful."
    }
  },
  {
    "id": "vid_ch_domics_XvsopmnMfg8",
    "title": "Idioms",
    "videoUrl": "https://www.youtube.com/watch?v=XvsopmnMfg8",
    "posterImage": "https://i.ytimg.com/vi/XvsopmnMfg8/hqdefault.jpg",
    "durationLabel": "7:38",
    "theme": "Daily Expressions",
    "cefrBand": "C1-C2",
    "channelName": "Domics",
    "channelId": "ch_domics",
    "channelUrl": "https://www.youtube.com/@Domics",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Humorous animated anecdotes exploring social habits, school projects, idioms, and work life. Episode: \"Idioms\".",
    "keyVocab": [
      {
        "word": "idiom",
        "meaning": "A common phrase whose meaning cannot be guessed word-for-word.",
        "ipaUS": "/ˈɪd.i.əm/",
        "ipaUK": "/ˈɪd.i.əm/",
        "pos": "noun",
        "example": "\"Break a leg\" is an English theater idiom meaning good luck."
      },
      {
        "word": "commute",
        "meaning": "Traveling regularly between home and school or an office.",
        "ipaUS": "/kəˈmjuːt/",
        "ipaUK": "/kəˈmjuːt/",
        "pos": "verb",
        "example": "He listened to podcasts during his morning commute."
      },
      {
        "word": "procrastinate",
        "meaning": "To delay finishing an important assignment until the last minute.",
        "ipaUS": "/proʊˈkræs.tə.neɪt/",
        "ipaUK": "/prəʊˈkræs.tɪ.neɪt/",
        "pos": "verb",
        "example": "Group partners panic when they procrastinate too long."
      },
      {
        "word": "etiquette",
        "meaning": "Polite unwritten rules for behaving kindly in shared spaces.",
        "ipaUS": "/ˈet̬.ɪ.kət/",
        "ipaUK": "/ˈet.ɪ.ket/",
        "pos": "noun",
        "example": "Good classroom etiquette keeps group discussions respectful."
      }
    ],
    "syncedCaptions": [
      {
        "id": "XvsopmnMfg8_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"Idioms\" showcases natural native-speed storytelling and expressive timing from Domics."
      },
      {
        "id": "XvsopmnMfg8_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"idiom\", \"commute\", and \"procrastinate\" in flow."
      },
      {
        "id": "XvsopmnMfg8_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "XvsopmnMfg8_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_domics_8_1",
        "prompt": "Which channel hosts \"Idioms\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Domics (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Domics (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Domics)."
      },
      {
        "id": "vq_ch_domics_8_2",
        "prompt": "In \"Idioms\", why is paying attention to \"idiom\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"A common phrase whose meaning cannot be guessed word-for-word\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"A common phrase whose meaning cannot be guessed word-for-word\" inside the story scene",
        "hint": "Look at \"idiom\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_domics_8_3",
        "prompt": "After watching \"Idioms\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "idiom",
        "keywords": [
          "idiom",
          "idiom",
          "commute",
          "procrastinate",
          "etiquette",
          "idioms"
        ],
        "hint": "Try \"idiom\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"idiom\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"idiom\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "idiom",
      "hint": "A common phrase whose meaning cannot be guessed word-for-word. (noun, starts with \"I\")",
      "sentence": "\"Break a leg\" is an English theater idiom meaning good luck."
    }
  },
  {
    "id": "vid_ch_domics_c2XuqcuT4MI",
    "title": "Speeding Ticket",
    "videoUrl": "https://www.youtube.com/watch?v=c2XuqcuT4MI",
    "posterImage": "https://i.ytimg.com/vi/c2XuqcuT4MI/hqdefault.jpg",
    "durationLabel": "7:54",
    "theme": "Daily Expressions",
    "cefrBand": "C1-C2",
    "channelName": "Domics",
    "channelId": "ch_domics",
    "channelUrl": "https://www.youtube.com/@Domics",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Humorous animated anecdotes exploring social habits, school projects, idioms, and work life. Episode: \"Speeding Ticket\".",
    "keyVocab": [
      {
        "word": "idiom",
        "meaning": "A common phrase whose meaning cannot be guessed word-for-word.",
        "ipaUS": "/ˈɪd.i.əm/",
        "ipaUK": "/ˈɪd.i.əm/",
        "pos": "noun",
        "example": "\"Break a leg\" is an English theater idiom meaning good luck."
      },
      {
        "word": "commute",
        "meaning": "Traveling regularly between home and school or an office.",
        "ipaUS": "/kəˈmjuːt/",
        "ipaUK": "/kəˈmjuːt/",
        "pos": "verb",
        "example": "He listened to podcasts during his morning commute."
      },
      {
        "word": "procrastinate",
        "meaning": "To delay finishing an important assignment until the last minute.",
        "ipaUS": "/proʊˈkræs.tə.neɪt/",
        "ipaUK": "/prəʊˈkræs.tɪ.neɪt/",
        "pos": "verb",
        "example": "Group partners panic when they procrastinate too long."
      },
      {
        "word": "etiquette",
        "meaning": "Polite unwritten rules for behaving kindly in shared spaces.",
        "ipaUS": "/ˈet̬.ɪ.kət/",
        "ipaUK": "/ˈet.ɪ.ket/",
        "pos": "noun",
        "example": "Good classroom etiquette keeps group discussions respectful."
      }
    ],
    "syncedCaptions": [
      {
        "id": "c2XuqcuT4MI_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"Speeding Ticket\" showcases natural native-speed storytelling and expressive timing from Domics."
      },
      {
        "id": "c2XuqcuT4MI_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"idiom\", \"commute\", and \"procrastinate\" in flow."
      },
      {
        "id": "c2XuqcuT4MI_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "c2XuqcuT4MI_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_domics_9_1",
        "prompt": "Which channel hosts \"Speeding Ticket\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Domics (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Domics (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Domics)."
      },
      {
        "id": "vq_ch_domics_9_2",
        "prompt": "In \"Speeding Ticket\", why is paying attention to \"commute\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Traveling regularly between home and school or an office\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Traveling regularly between home and school or an office\" inside the story scene",
        "hint": "Look at \"commute\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_domics_9_3",
        "prompt": "After watching \"Speeding Ticket\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "commute",
        "keywords": [
          "commute",
          "idiom",
          "commute",
          "procrastinate",
          "etiquette",
          "speeding",
          "ticket"
        ],
        "hint": "Try \"commute\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"idiom\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"commute\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "commute",
      "hint": "Traveling regularly between home and school or an office. (verb, starts with \"C\")",
      "sentence": "He listened to podcasts during his morning commute."
    }
  },
  {
    "id": "vid_ch_domics_U0zOqSRzR-s",
    "title": "Group Assignments",
    "videoUrl": "https://www.youtube.com/watch?v=U0zOqSRzR-s",
    "posterImage": "https://i.ytimg.com/vi/U0zOqSRzR-s/hqdefault.jpg",
    "durationLabel": "4:29",
    "theme": "Daily Expressions",
    "cefrBand": "C1-C2",
    "channelName": "Domics",
    "channelId": "ch_domics",
    "channelUrl": "https://www.youtube.com/@Domics",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Humorous animated anecdotes exploring social habits, school projects, idioms, and work life. Episode: \"Group Assignments\".",
    "keyVocab": [
      {
        "word": "idiom",
        "meaning": "A common phrase whose meaning cannot be guessed word-for-word.",
        "ipaUS": "/ˈɪd.i.əm/",
        "ipaUK": "/ˈɪd.i.əm/",
        "pos": "noun",
        "example": "\"Break a leg\" is an English theater idiom meaning good luck."
      },
      {
        "word": "commute",
        "meaning": "Traveling regularly between home and school or an office.",
        "ipaUS": "/kəˈmjuːt/",
        "ipaUK": "/kəˈmjuːt/",
        "pos": "verb",
        "example": "He listened to podcasts during his morning commute."
      },
      {
        "word": "procrastinate",
        "meaning": "To delay finishing an important assignment until the last minute.",
        "ipaUS": "/proʊˈkræs.tə.neɪt/",
        "ipaUK": "/prəʊˈkræs.tɪ.neɪt/",
        "pos": "verb",
        "example": "Group partners panic when they procrastinate too long."
      },
      {
        "word": "etiquette",
        "meaning": "Polite unwritten rules for behaving kindly in shared spaces.",
        "ipaUS": "/ˈet̬.ɪ.kət/",
        "ipaUK": "/ˈet.ɪ.ket/",
        "pos": "noun",
        "example": "Good classroom etiquette keeps group discussions respectful."
      }
    ],
    "syncedCaptions": [
      {
        "id": "U0zOqSRzR-s_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"Group Assignments\" showcases natural native-speed storytelling and expressive timing from Domics."
      },
      {
        "id": "U0zOqSRzR-s_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"idiom\", \"commute\", and \"procrastinate\" in flow."
      },
      {
        "id": "U0zOqSRzR-s_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "U0zOqSRzR-s_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_domics_10_1",
        "prompt": "Which channel hosts \"Group Assignments\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Domics (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Domics (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Domics)."
      },
      {
        "id": "vq_ch_domics_10_2",
        "prompt": "In \"Group Assignments\", why is paying attention to \"procrastinate\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"To delay finishing an important assignment until the last minute\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"To delay finishing an important assignment until the last minute\" inside the story scene",
        "hint": "Look at \"procrastinate\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_domics_10_3",
        "prompt": "After watching \"Group Assignments\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "procrastinate",
        "keywords": [
          "procrastinate",
          "idiom",
          "commute",
          "procrastinate",
          "etiquette",
          "group",
          "assignments"
        ],
        "hint": "Try \"procrastinate\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"idiom\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"procrastinate\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "procrastinate",
      "hint": "To delay finishing an important assignment until the last minute. (verb, starts with \"P\")",
      "sentence": "Group partners panic when they procrastinate too long."
    }
  },
  {
    "id": "vid_ch_domics_uNdgDYA1F6g",
    "title": "Childhood Memories",
    "videoUrl": "https://www.youtube.com/watch?v=uNdgDYA1F6g",
    "posterImage": "https://i.ytimg.com/vi/uNdgDYA1F6g/hqdefault.jpg",
    "durationLabel": "8:48",
    "theme": "Daily Expressions",
    "cefrBand": "C1-C2",
    "channelName": "Domics",
    "channelId": "ch_domics",
    "channelUrl": "https://www.youtube.com/@Domics",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Humorous animated anecdotes exploring social habits, school projects, idioms, and work life. Episode: \"Childhood Memories\".",
    "keyVocab": [
      {
        "word": "idiom",
        "meaning": "A common phrase whose meaning cannot be guessed word-for-word.",
        "ipaUS": "/ˈɪd.i.əm/",
        "ipaUK": "/ˈɪd.i.əm/",
        "pos": "noun",
        "example": "\"Break a leg\" is an English theater idiom meaning good luck."
      },
      {
        "word": "commute",
        "meaning": "Traveling regularly between home and school or an office.",
        "ipaUS": "/kəˈmjuːt/",
        "ipaUK": "/kəˈmjuːt/",
        "pos": "verb",
        "example": "He listened to podcasts during his morning commute."
      },
      {
        "word": "procrastinate",
        "meaning": "To delay finishing an important assignment until the last minute.",
        "ipaUS": "/proʊˈkræs.tə.neɪt/",
        "ipaUK": "/prəʊˈkræs.tɪ.neɪt/",
        "pos": "verb",
        "example": "Group partners panic when they procrastinate too long."
      },
      {
        "word": "etiquette",
        "meaning": "Polite unwritten rules for behaving kindly in shared spaces.",
        "ipaUS": "/ˈet̬.ɪ.kət/",
        "ipaUK": "/ˈet.ɪ.ket/",
        "pos": "noun",
        "example": "Good classroom etiquette keeps group discussions respectful."
      }
    ],
    "syncedCaptions": [
      {
        "id": "uNdgDYA1F6g_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"Childhood Memories\" showcases natural native-speed storytelling and expressive timing from Domics."
      },
      {
        "id": "uNdgDYA1F6g_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"idiom\", \"commute\", and \"procrastinate\" in flow."
      },
      {
        "id": "uNdgDYA1F6g_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "uNdgDYA1F6g_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_domics_11_1",
        "prompt": "Which channel hosts \"Childhood Memories\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Domics (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Domics (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Domics)."
      },
      {
        "id": "vq_ch_domics_11_2",
        "prompt": "In \"Childhood Memories\", why is paying attention to \"etiquette\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Polite unwritten rules for behaving kindly in shared spaces\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Polite unwritten rules for behaving kindly in shared spaces\" inside the story scene",
        "hint": "Look at \"etiquette\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_domics_11_3",
        "prompt": "After watching \"Childhood Memories\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "etiquette",
        "keywords": [
          "etiquette",
          "idiom",
          "commute",
          "procrastinate",
          "etiquette",
          "childhood",
          "memories"
        ],
        "hint": "Try \"etiquette\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"idiom\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"etiquette\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "etiquette",
      "hint": "Polite unwritten rules for behaving kindly in shared spaces. (noun, starts with \"E\")",
      "sentence": "Good classroom etiquette keeps group discussions respectful."
    }
  },
  {
    "id": "vid_ch_kurzgesagt_h6fcK_fRYaI",
    "title": "The Egg - A Short Story",
    "videoUrl": "https://www.youtube.com/watch?v=h6fcK_fRYaI",
    "posterImage": "https://i.ytimg.com/vi/h6fcK_fRYaI/hqdefault.jpg",
    "durationLabel": "7:55",
    "theme": "School & Learning",
    "cefrBand": "C1-C2",
    "channelName": "Kurzgesagt – In a Nutshell",
    "channelId": "ch_kurzgesagt",
    "channelUrl": "https://www.youtube.com/@kurzgesagt",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Narrative-driven deep dives into science, cosmic wonders, and philosophy with rich C1–C2 vocabulary. Episode: \"The Egg - A Short Story\".",
    "keyVocab": [
      {
        "word": "empathy",
        "meaning": "Deeply feeling and understanding another person’s experience.",
        "ipaUS": "/ˈem.pə.θi/",
        "ipaUK": "/ˈem.pə.θi/",
        "pos": "noun",
        "example": "Great science storytelling builds empathy for humanity."
      },
      {
        "word": "phenomenon",
        "meaning": "An extraordinary observable event in nature or space.",
        "ipaUS": "/fəˈnɑː.mə.nɑːn/",
        "ipaUK": "/fəˈnɒm.ɪ.nən/",
        "pos": "noun",
        "example": "A black hole is an astonishing cosmic phenomenon."
      },
      {
        "word": "inevitable",
        "meaning": "Certain to happen sooner or later regardless of plans.",
        "ipaUS": "/ɪˈnev.ə.t̬ə.bəl/",
        "ipaUK": "/ɪˈnev.ɪ.tə.bəl/",
        "pos": "adjective",
        "example": "Curious questions lead to inevitable breakthroughs."
      },
      {
        "word": "complexity",
        "meaning": "Having many interconnected layers and parts working together.",
        "ipaUS": "/kəmˈplek.sə.t̬i/",
        "ipaUK": "/kəmˈplek.sə.ti/",
        "pos": "noun",
        "example": "Living cells operate with breathtaking complexity."
      }
    ],
    "syncedCaptions": [
      {
        "id": "h6fcK_fRYaI_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"The Egg - A Short Story\" showcases natural native-speed storytelling and expressive timing from Kurzgesagt – In a Nutshell."
      },
      {
        "id": "h6fcK_fRYaI_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"empathy\", \"phenomenon\", and \"inevitable\" in flow."
      },
      {
        "id": "h6fcK_fRYaI_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "h6fcK_fRYaI_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_kurzgesagt_0_1",
        "prompt": "Which channel hosts \"The Egg - A Short Story\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Kurzgesagt – In a Nutshell)."
      },
      {
        "id": "vq_ch_kurzgesagt_0_2",
        "prompt": "In \"The Egg - A Short Story\", why is paying attention to \"empathy\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Deeply feeling and understanding another person’s experience\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Deeply feeling and understanding another person’s experience\" inside the story scene",
        "hint": "Look at \"empathy\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_kurzgesagt_0_3",
        "prompt": "After watching \"The Egg - A Short Story\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "empathy",
        "keywords": [
          "empathy",
          "empathy",
          "phenomenon",
          "inevitable",
          "complexity",
          "short",
          "story"
        ],
        "hint": "Try \"empathy\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"empathy\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"empathy\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "empathy",
      "hint": "Deeply feeling and understanding another person’s experience. (noun, starts with \"E\")",
      "sentence": "Great science storytelling builds empathy for humanity."
    }
  },
  {
    "id": "vid_ch_kurzgesagt_gLZJlf5rHVs",
    "title": "What If Earth got Kicked Out of the Solar System? Rogue Earth",
    "videoUrl": "https://www.youtube.com/watch?v=gLZJlf5rHVs",
    "posterImage": "https://i.ytimg.com/vi/gLZJlf5rHVs/hqdefault.jpg",
    "durationLabel": "10:00",
    "theme": "School & Learning",
    "cefrBand": "C1-C2",
    "channelName": "Kurzgesagt – In a Nutshell",
    "channelId": "ch_kurzgesagt",
    "channelUrl": "https://www.youtube.com/@kurzgesagt",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Narrative-driven deep dives into science, cosmic wonders, and philosophy with rich C1–C2 vocabulary. Episode: \"What If Earth got Kicked Out of the Solar System? Rogue Earth\".",
    "keyVocab": [
      {
        "word": "empathy",
        "meaning": "Deeply feeling and understanding another person’s experience.",
        "ipaUS": "/ˈem.pə.θi/",
        "ipaUK": "/ˈem.pə.θi/",
        "pos": "noun",
        "example": "Great science storytelling builds empathy for humanity."
      },
      {
        "word": "phenomenon",
        "meaning": "An extraordinary observable event in nature or space.",
        "ipaUS": "/fəˈnɑː.mə.nɑːn/",
        "ipaUK": "/fəˈnɒm.ɪ.nən/",
        "pos": "noun",
        "example": "A black hole is an astonishing cosmic phenomenon."
      },
      {
        "word": "inevitable",
        "meaning": "Certain to happen sooner or later regardless of plans.",
        "ipaUS": "/ɪˈnev.ə.t̬ə.bəl/",
        "ipaUK": "/ɪˈnev.ɪ.tə.bəl/",
        "pos": "adjective",
        "example": "Curious questions lead to inevitable breakthroughs."
      },
      {
        "word": "complexity",
        "meaning": "Having many interconnected layers and parts working together.",
        "ipaUS": "/kəmˈplek.sə.t̬i/",
        "ipaUK": "/kəmˈplek.sə.ti/",
        "pos": "noun",
        "example": "Living cells operate with breathtaking complexity."
      }
    ],
    "syncedCaptions": [
      {
        "id": "gLZJlf5rHVs_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"What If Earth got Kicked Out of the Solar System? Rogue Earth\" showcases natural native-speed storytelling and expressive timing from Kurzgesagt – In a Nutshell."
      },
      {
        "id": "gLZJlf5rHVs_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"empathy\", \"phenomenon\", and \"inevitable\" in flow."
      },
      {
        "id": "gLZJlf5rHVs_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "gLZJlf5rHVs_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_kurzgesagt_1_1",
        "prompt": "Which channel hosts \"What If Earth got Kicked Out of the Solar System? Rogue Earth\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Kurzgesagt – In a Nutshell)."
      },
      {
        "id": "vq_ch_kurzgesagt_1_2",
        "prompt": "In \"What If Earth got Kicked Out of the Solar System? Rogue Earth\", why is paying attention to \"phenomenon\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"An extraordinary observable event in nature or space\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"An extraordinary observable event in nature or space\" inside the story scene",
        "hint": "Look at \"phenomenon\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_kurzgesagt_1_3",
        "prompt": "After watching \"What If Earth got Kicked Out of the Solar System? Rogue Earth\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "phenomenon",
        "keywords": [
          "phenomenon",
          "empathy",
          "phenomenon",
          "inevitable",
          "complexity",
          "what",
          "earth",
          "kicked",
          "solar",
          "system",
          "rogue",
          "earth"
        ],
        "hint": "Try \"phenomenon\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"empathy\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"phenomenon\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "phenomenon",
      "hint": "An extraordinary observable event in nature or space. (noun, starts with \"P\")",
      "sentence": "A black hole is an astonishing cosmic phenomenon."
    }
  },
  {
    "id": "vid_ch_kurzgesagt_QqsLTNkzvaY",
    "title": "What If You Fall into a Black Hole?",
    "videoUrl": "https://www.youtube.com/watch?v=QqsLTNkzvaY",
    "posterImage": "https://i.ytimg.com/vi/QqsLTNkzvaY/hqdefault.jpg",
    "durationLabel": "12:15",
    "theme": "School & Learning",
    "cefrBand": "C1-C2",
    "channelName": "Kurzgesagt – In a Nutshell",
    "channelId": "ch_kurzgesagt",
    "channelUrl": "https://www.youtube.com/@kurzgesagt",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Narrative-driven deep dives into science, cosmic wonders, and philosophy with rich C1–C2 vocabulary. Episode: \"What If You Fall into a Black Hole?\".",
    "keyVocab": [
      {
        "word": "empathy",
        "meaning": "Deeply feeling and understanding another person’s experience.",
        "ipaUS": "/ˈem.pə.θi/",
        "ipaUK": "/ˈem.pə.θi/",
        "pos": "noun",
        "example": "Great science storytelling builds empathy for humanity."
      },
      {
        "word": "phenomenon",
        "meaning": "An extraordinary observable event in nature or space.",
        "ipaUS": "/fəˈnɑː.mə.nɑːn/",
        "ipaUK": "/fəˈnɒm.ɪ.nən/",
        "pos": "noun",
        "example": "A black hole is an astonishing cosmic phenomenon."
      },
      {
        "word": "inevitable",
        "meaning": "Certain to happen sooner or later regardless of plans.",
        "ipaUS": "/ɪˈnev.ə.t̬ə.bəl/",
        "ipaUK": "/ɪˈnev.ɪ.tə.bəl/",
        "pos": "adjective",
        "example": "Curious questions lead to inevitable breakthroughs."
      },
      {
        "word": "complexity",
        "meaning": "Having many interconnected layers and parts working together.",
        "ipaUS": "/kəmˈplek.sə.t̬i/",
        "ipaUK": "/kəmˈplek.sə.ti/",
        "pos": "noun",
        "example": "Living cells operate with breathtaking complexity."
      }
    ],
    "syncedCaptions": [
      {
        "id": "QqsLTNkzvaY_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"What If You Fall into a Black Hole?\" showcases natural native-speed storytelling and expressive timing from Kurzgesagt – In a Nutshell."
      },
      {
        "id": "QqsLTNkzvaY_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"empathy\", \"phenomenon\", and \"inevitable\" in flow."
      },
      {
        "id": "QqsLTNkzvaY_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "QqsLTNkzvaY_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_kurzgesagt_2_1",
        "prompt": "Which channel hosts \"What If You Fall into a Black Hole?\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Kurzgesagt – In a Nutshell)."
      },
      {
        "id": "vq_ch_kurzgesagt_2_2",
        "prompt": "In \"What If You Fall into a Black Hole?\", why is paying attention to \"inevitable\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Certain to happen sooner or later regardless of plans\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Certain to happen sooner or later regardless of plans\" inside the story scene",
        "hint": "Look at \"inevitable\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_kurzgesagt_2_3",
        "prompt": "After watching \"What If You Fall into a Black Hole?\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "inevitable",
        "keywords": [
          "inevitable",
          "empathy",
          "phenomenon",
          "inevitable",
          "complexity",
          "what",
          "fall",
          "into",
          "black",
          "hole"
        ],
        "hint": "Try \"inevitable\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"empathy\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"inevitable\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "inevitable",
      "hint": "Certain to happen sooner or later regardless of plans. (adjective, starts with \"I\")",
      "sentence": "Curious questions lead to inevitable breakthroughs."
    }
  },
  {
    "id": "vid_ch_kurzgesagt_ck4RGeoHFko",
    "title": "What Is Intelligence? Where Does it Begin?",
    "videoUrl": "https://www.youtube.com/watch?v=ck4RGeoHFko",
    "posterImage": "https://i.ytimg.com/vi/ck4RGeoHFko/hqdefault.jpg",
    "durationLabel": "9:45",
    "theme": "School & Learning",
    "cefrBand": "C1-C2",
    "channelName": "Kurzgesagt – In a Nutshell",
    "channelId": "ch_kurzgesagt",
    "channelUrl": "https://www.youtube.com/@kurzgesagt",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Narrative-driven deep dives into science, cosmic wonders, and philosophy with rich C1–C2 vocabulary. Episode: \"What Is Intelligence? Where Does it Begin?\".",
    "keyVocab": [
      {
        "word": "empathy",
        "meaning": "Deeply feeling and understanding another person’s experience.",
        "ipaUS": "/ˈem.pə.θi/",
        "ipaUK": "/ˈem.pə.θi/",
        "pos": "noun",
        "example": "Great science storytelling builds empathy for humanity."
      },
      {
        "word": "phenomenon",
        "meaning": "An extraordinary observable event in nature or space.",
        "ipaUS": "/fəˈnɑː.mə.nɑːn/",
        "ipaUK": "/fəˈnɒm.ɪ.nən/",
        "pos": "noun",
        "example": "A black hole is an astonishing cosmic phenomenon."
      },
      {
        "word": "inevitable",
        "meaning": "Certain to happen sooner or later regardless of plans.",
        "ipaUS": "/ɪˈnev.ə.t̬ə.bəl/",
        "ipaUK": "/ɪˈnev.ɪ.tə.bəl/",
        "pos": "adjective",
        "example": "Curious questions lead to inevitable breakthroughs."
      },
      {
        "word": "complexity",
        "meaning": "Having many interconnected layers and parts working together.",
        "ipaUS": "/kəmˈplek.sə.t̬i/",
        "ipaUK": "/kəmˈplek.sə.ti/",
        "pos": "noun",
        "example": "Living cells operate with breathtaking complexity."
      }
    ],
    "syncedCaptions": [
      {
        "id": "ck4RGeoHFko_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"What Is Intelligence? Where Does it Begin?\" showcases natural native-speed storytelling and expressive timing from Kurzgesagt – In a Nutshell."
      },
      {
        "id": "ck4RGeoHFko_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"empathy\", \"phenomenon\", and \"inevitable\" in flow."
      },
      {
        "id": "ck4RGeoHFko_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "ck4RGeoHFko_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_kurzgesagt_3_1",
        "prompt": "Which channel hosts \"What Is Intelligence? Where Does it Begin?\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Kurzgesagt – In a Nutshell)."
      },
      {
        "id": "vq_ch_kurzgesagt_3_2",
        "prompt": "In \"What Is Intelligence? Where Does it Begin?\", why is paying attention to \"complexity\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Having many interconnected layers and parts working together\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Having many interconnected layers and parts working together\" inside the story scene",
        "hint": "Look at \"complexity\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_kurzgesagt_3_3",
        "prompt": "After watching \"What Is Intelligence? Where Does it Begin?\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "complexity",
        "keywords": [
          "complexity",
          "empathy",
          "phenomenon",
          "inevitable",
          "complexity",
          "what",
          "intelligence",
          "where",
          "does",
          "begin"
        ],
        "hint": "Try \"complexity\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"empathy\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"complexity\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "complexity",
      "hint": "Having many interconnected layers and parts working together. (noun, starts with \"C\")",
      "sentence": "Living cells operate with breathtaking complexity."
    }
  },
  {
    "id": "vid_ch_kurzgesagt_lheapd7bgLA",
    "title": "What Happens if the Moon Crashes into Earth?",
    "videoUrl": "https://www.youtube.com/watch?v=lheapd7bgLA",
    "posterImage": "https://i.ytimg.com/vi/lheapd7bgLA/hqdefault.jpg",
    "durationLabel": "10:28",
    "theme": "School & Learning",
    "cefrBand": "C1-C2",
    "channelName": "Kurzgesagt – In a Nutshell",
    "channelId": "ch_kurzgesagt",
    "channelUrl": "https://www.youtube.com/@kurzgesagt",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Narrative-driven deep dives into science, cosmic wonders, and philosophy with rich C1–C2 vocabulary. Episode: \"What Happens if the Moon Crashes into Earth?\".",
    "keyVocab": [
      {
        "word": "empathy",
        "meaning": "Deeply feeling and understanding another person’s experience.",
        "ipaUS": "/ˈem.pə.θi/",
        "ipaUK": "/ˈem.pə.θi/",
        "pos": "noun",
        "example": "Great science storytelling builds empathy for humanity."
      },
      {
        "word": "phenomenon",
        "meaning": "An extraordinary observable event in nature or space.",
        "ipaUS": "/fəˈnɑː.mə.nɑːn/",
        "ipaUK": "/fəˈnɒm.ɪ.nən/",
        "pos": "noun",
        "example": "A black hole is an astonishing cosmic phenomenon."
      },
      {
        "word": "inevitable",
        "meaning": "Certain to happen sooner or later regardless of plans.",
        "ipaUS": "/ɪˈnev.ə.t̬ə.bəl/",
        "ipaUK": "/ɪˈnev.ɪ.tə.bəl/",
        "pos": "adjective",
        "example": "Curious questions lead to inevitable breakthroughs."
      },
      {
        "word": "complexity",
        "meaning": "Having many interconnected layers and parts working together.",
        "ipaUS": "/kəmˈplek.sə.t̬i/",
        "ipaUK": "/kəmˈplek.sə.ti/",
        "pos": "noun",
        "example": "Living cells operate with breathtaking complexity."
      }
    ],
    "syncedCaptions": [
      {
        "id": "lheapd7bgLA_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"What Happens if the Moon Crashes into Earth?\" showcases natural native-speed storytelling and expressive timing from Kurzgesagt – In a Nutshell."
      },
      {
        "id": "lheapd7bgLA_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"empathy\", \"phenomenon\", and \"inevitable\" in flow."
      },
      {
        "id": "lheapd7bgLA_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "lheapd7bgLA_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_kurzgesagt_4_1",
        "prompt": "Which channel hosts \"What Happens if the Moon Crashes into Earth?\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Kurzgesagt – In a Nutshell)."
      },
      {
        "id": "vq_ch_kurzgesagt_4_2",
        "prompt": "In \"What Happens if the Moon Crashes into Earth?\", why is paying attention to \"empathy\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Deeply feeling and understanding another person’s experience\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Deeply feeling and understanding another person’s experience\" inside the story scene",
        "hint": "Look at \"empathy\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_kurzgesagt_4_3",
        "prompt": "After watching \"What Happens if the Moon Crashes into Earth?\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "empathy",
        "keywords": [
          "empathy",
          "empathy",
          "phenomenon",
          "inevitable",
          "complexity",
          "what",
          "happens",
          "moon",
          "crashes",
          "into",
          "earth"
        ],
        "hint": "Try \"empathy\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"empathy\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"empathy\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "empathy",
      "hint": "Deeply feeling and understanding another person’s experience. (noun, starts with \"E\")",
      "sentence": "Great science storytelling builds empathy for humanity."
    }
  },
  {
    "id": "vid_ch_kurzgesagt_xaQJbozY_Is",
    "title": "What Dinosaurs ACTUALLY Looked Like?",
    "videoUrl": "https://www.youtube.com/watch?v=xaQJbozY_Is",
    "posterImage": "https://i.ytimg.com/vi/xaQJbozY_Is/hqdefault.jpg",
    "durationLabel": "9:53",
    "theme": "School & Learning",
    "cefrBand": "C1-C2",
    "channelName": "Kurzgesagt – In a Nutshell",
    "channelId": "ch_kurzgesagt",
    "channelUrl": "https://www.youtube.com/@kurzgesagt",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Narrative-driven deep dives into science, cosmic wonders, and philosophy with rich C1–C2 vocabulary. Episode: \"What Dinosaurs ACTUALLY Looked Like?\".",
    "keyVocab": [
      {
        "word": "empathy",
        "meaning": "Deeply feeling and understanding another person’s experience.",
        "ipaUS": "/ˈem.pə.θi/",
        "ipaUK": "/ˈem.pə.θi/",
        "pos": "noun",
        "example": "Great science storytelling builds empathy for humanity."
      },
      {
        "word": "phenomenon",
        "meaning": "An extraordinary observable event in nature or space.",
        "ipaUS": "/fəˈnɑː.mə.nɑːn/",
        "ipaUK": "/fəˈnɒm.ɪ.nən/",
        "pos": "noun",
        "example": "A black hole is an astonishing cosmic phenomenon."
      },
      {
        "word": "inevitable",
        "meaning": "Certain to happen sooner or later regardless of plans.",
        "ipaUS": "/ɪˈnev.ə.t̬ə.bəl/",
        "ipaUK": "/ɪˈnev.ɪ.tə.bəl/",
        "pos": "adjective",
        "example": "Curious questions lead to inevitable breakthroughs."
      },
      {
        "word": "complexity",
        "meaning": "Having many interconnected layers and parts working together.",
        "ipaUS": "/kəmˈplek.sə.t̬i/",
        "ipaUK": "/kəmˈplek.sə.ti/",
        "pos": "noun",
        "example": "Living cells operate with breathtaking complexity."
      }
    ],
    "syncedCaptions": [
      {
        "id": "xaQJbozY_Is_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"What Dinosaurs ACTUALLY Looked Like?\" showcases natural native-speed storytelling and expressive timing from Kurzgesagt – In a Nutshell."
      },
      {
        "id": "xaQJbozY_Is_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"empathy\", \"phenomenon\", and \"inevitable\" in flow."
      },
      {
        "id": "xaQJbozY_Is_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "xaQJbozY_Is_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_kurzgesagt_5_1",
        "prompt": "Which channel hosts \"What Dinosaurs ACTUALLY Looked Like?\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Kurzgesagt – In a Nutshell)."
      },
      {
        "id": "vq_ch_kurzgesagt_5_2",
        "prompt": "In \"What Dinosaurs ACTUALLY Looked Like?\", why is paying attention to \"phenomenon\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"An extraordinary observable event in nature or space\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"An extraordinary observable event in nature or space\" inside the story scene",
        "hint": "Look at \"phenomenon\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_kurzgesagt_5_3",
        "prompt": "After watching \"What Dinosaurs ACTUALLY Looked Like?\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "phenomenon",
        "keywords": [
          "phenomenon",
          "empathy",
          "phenomenon",
          "inevitable",
          "complexity",
          "what",
          "dinosaurs",
          "actually",
          "looked",
          "like"
        ],
        "hint": "Try \"phenomenon\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"empathy\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"phenomenon\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "phenomenon",
      "hint": "An extraordinary observable event in nature or space. (noun, starts with \"P\")",
      "sentence": "A black hole is an astonishing cosmic phenomenon."
    }
  },
  {
    "id": "vid_ch_kurzgesagt_M-K7mxdN62M",
    "title": "What Actually Happens When You Are Sick?",
    "videoUrl": "https://www.youtube.com/watch?v=M-K7mxdN62M",
    "posterImage": "https://i.ytimg.com/vi/M-K7mxdN62M/hqdefault.jpg",
    "durationLabel": "11:12",
    "theme": "School & Learning",
    "cefrBand": "C1-C2",
    "channelName": "Kurzgesagt – In a Nutshell",
    "channelId": "ch_kurzgesagt",
    "channelUrl": "https://www.youtube.com/@kurzgesagt",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Narrative-driven deep dives into science, cosmic wonders, and philosophy with rich C1–C2 vocabulary. Episode: \"What Actually Happens When You Are Sick?\".",
    "keyVocab": [
      {
        "word": "empathy",
        "meaning": "Deeply feeling and understanding another person’s experience.",
        "ipaUS": "/ˈem.pə.θi/",
        "ipaUK": "/ˈem.pə.θi/",
        "pos": "noun",
        "example": "Great science storytelling builds empathy for humanity."
      },
      {
        "word": "phenomenon",
        "meaning": "An extraordinary observable event in nature or space.",
        "ipaUS": "/fəˈnɑː.mə.nɑːn/",
        "ipaUK": "/fəˈnɒm.ɪ.nən/",
        "pos": "noun",
        "example": "A black hole is an astonishing cosmic phenomenon."
      },
      {
        "word": "inevitable",
        "meaning": "Certain to happen sooner or later regardless of plans.",
        "ipaUS": "/ɪˈnev.ə.t̬ə.bəl/",
        "ipaUK": "/ɪˈnev.ɪ.tə.bəl/",
        "pos": "adjective",
        "example": "Curious questions lead to inevitable breakthroughs."
      },
      {
        "word": "complexity",
        "meaning": "Having many interconnected layers and parts working together.",
        "ipaUS": "/kəmˈplek.sə.t̬i/",
        "ipaUK": "/kəmˈplek.sə.ti/",
        "pos": "noun",
        "example": "Living cells operate with breathtaking complexity."
      }
    ],
    "syncedCaptions": [
      {
        "id": "M-K7mxdN62M_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"What Actually Happens When You Are Sick?\" showcases natural native-speed storytelling and expressive timing from Kurzgesagt – In a Nutshell."
      },
      {
        "id": "M-K7mxdN62M_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"empathy\", \"phenomenon\", and \"inevitable\" in flow."
      },
      {
        "id": "M-K7mxdN62M_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "M-K7mxdN62M_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_kurzgesagt_6_1",
        "prompt": "Which channel hosts \"What Actually Happens When You Are Sick?\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Kurzgesagt – In a Nutshell)."
      },
      {
        "id": "vq_ch_kurzgesagt_6_2",
        "prompt": "In \"What Actually Happens When You Are Sick?\", why is paying attention to \"inevitable\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Certain to happen sooner or later regardless of plans\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Certain to happen sooner or later regardless of plans\" inside the story scene",
        "hint": "Look at \"inevitable\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_kurzgesagt_6_3",
        "prompt": "After watching \"What Actually Happens When You Are Sick?\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "inevitable",
        "keywords": [
          "inevitable",
          "empathy",
          "phenomenon",
          "inevitable",
          "complexity",
          "what",
          "actually",
          "happens",
          "when",
          "sick"
        ],
        "hint": "Try \"inevitable\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"empathy\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"inevitable\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "inevitable",
      "hint": "Certain to happen sooner or later regardless of plans. (adjective, starts with \"I\")",
      "sentence": "Curious questions lead to inevitable breakthroughs."
    }
  },
  {
    "id": "vid_ch_kurzgesagt_IXxZRZxafEQ",
    "title": "What Is Light?",
    "videoUrl": "https://www.youtube.com/watch?v=IXxZRZxafEQ",
    "posterImage": "https://i.ytimg.com/vi/IXxZRZxafEQ/hqdefault.jpg",
    "durationLabel": "4:39",
    "theme": "School & Learning",
    "cefrBand": "C1-C2",
    "channelName": "Kurzgesagt – In a Nutshell",
    "channelId": "ch_kurzgesagt",
    "channelUrl": "https://www.youtube.com/@kurzgesagt",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Narrative-driven deep dives into science, cosmic wonders, and philosophy with rich C1–C2 vocabulary. Episode: \"What Is Light?\".",
    "keyVocab": [
      {
        "word": "empathy",
        "meaning": "Deeply feeling and understanding another person’s experience.",
        "ipaUS": "/ˈem.pə.θi/",
        "ipaUK": "/ˈem.pə.θi/",
        "pos": "noun",
        "example": "Great science storytelling builds empathy for humanity."
      },
      {
        "word": "phenomenon",
        "meaning": "An extraordinary observable event in nature or space.",
        "ipaUS": "/fəˈnɑː.mə.nɑːn/",
        "ipaUK": "/fəˈnɒm.ɪ.nən/",
        "pos": "noun",
        "example": "A black hole is an astonishing cosmic phenomenon."
      },
      {
        "word": "inevitable",
        "meaning": "Certain to happen sooner or later regardless of plans.",
        "ipaUS": "/ɪˈnev.ə.t̬ə.bəl/",
        "ipaUK": "/ɪˈnev.ɪ.tə.bəl/",
        "pos": "adjective",
        "example": "Curious questions lead to inevitable breakthroughs."
      },
      {
        "word": "complexity",
        "meaning": "Having many interconnected layers and parts working together.",
        "ipaUS": "/kəmˈplek.sə.t̬i/",
        "ipaUK": "/kəmˈplek.sə.ti/",
        "pos": "noun",
        "example": "Living cells operate with breathtaking complexity."
      }
    ],
    "syncedCaptions": [
      {
        "id": "IXxZRZxafEQ_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"What Is Light?\" showcases natural native-speed storytelling and expressive timing from Kurzgesagt – In a Nutshell."
      },
      {
        "id": "IXxZRZxafEQ_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"empathy\", \"phenomenon\", and \"inevitable\" in flow."
      },
      {
        "id": "IXxZRZxafEQ_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "IXxZRZxafEQ_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_kurzgesagt_7_1",
        "prompt": "Which channel hosts \"What Is Light?\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Kurzgesagt – In a Nutshell)."
      },
      {
        "id": "vq_ch_kurzgesagt_7_2",
        "prompt": "In \"What Is Light?\", why is paying attention to \"complexity\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Having many interconnected layers and parts working together\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Having many interconnected layers and parts working together\" inside the story scene",
        "hint": "Look at \"complexity\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_kurzgesagt_7_3",
        "prompt": "After watching \"What Is Light?\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "complexity",
        "keywords": [
          "complexity",
          "empathy",
          "phenomenon",
          "inevitable",
          "complexity",
          "what",
          "light"
        ],
        "hint": "Try \"complexity\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"empathy\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"complexity\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "complexity",
      "hint": "Having many interconnected layers and parts working together. (noun, starts with \"C\")",
      "sentence": "Living cells operate with breathtaking complexity."
    }
  },
  {
    "id": "vid_ch_kurzgesagt_QAa2O_8wBUQ",
    "title": "What is Dark Matter and Dark Energy?",
    "videoUrl": "https://www.youtube.com/watch?v=QAa2O_8wBUQ",
    "posterImage": "https://i.ytimg.com/vi/QAa2O_8wBUQ/hqdefault.jpg",
    "durationLabel": "6:21",
    "theme": "School & Learning",
    "cefrBand": "C1-C2",
    "channelName": "Kurzgesagt – In a Nutshell",
    "channelId": "ch_kurzgesagt",
    "channelUrl": "https://www.youtube.com/@kurzgesagt",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Narrative-driven deep dives into science, cosmic wonders, and philosophy with rich C1–C2 vocabulary. Episode: \"What is Dark Matter and Dark Energy?\".",
    "keyVocab": [
      {
        "word": "empathy",
        "meaning": "Deeply feeling and understanding another person’s experience.",
        "ipaUS": "/ˈem.pə.θi/",
        "ipaUK": "/ˈem.pə.θi/",
        "pos": "noun",
        "example": "Great science storytelling builds empathy for humanity."
      },
      {
        "word": "phenomenon",
        "meaning": "An extraordinary observable event in nature or space.",
        "ipaUS": "/fəˈnɑː.mə.nɑːn/",
        "ipaUK": "/fəˈnɒm.ɪ.nən/",
        "pos": "noun",
        "example": "A black hole is an astonishing cosmic phenomenon."
      },
      {
        "word": "inevitable",
        "meaning": "Certain to happen sooner or later regardless of plans.",
        "ipaUS": "/ɪˈnev.ə.t̬ə.bəl/",
        "ipaUK": "/ɪˈnev.ɪ.tə.bəl/",
        "pos": "adjective",
        "example": "Curious questions lead to inevitable breakthroughs."
      },
      {
        "word": "complexity",
        "meaning": "Having many interconnected layers and parts working together.",
        "ipaUS": "/kəmˈplek.sə.t̬i/",
        "ipaUK": "/kəmˈplek.sə.ti/",
        "pos": "noun",
        "example": "Living cells operate with breathtaking complexity."
      }
    ],
    "syncedCaptions": [
      {
        "id": "QAa2O_8wBUQ_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"What is Dark Matter and Dark Energy?\" showcases natural native-speed storytelling and expressive timing from Kurzgesagt – In a Nutshell."
      },
      {
        "id": "QAa2O_8wBUQ_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"empathy\", \"phenomenon\", and \"inevitable\" in flow."
      },
      {
        "id": "QAa2O_8wBUQ_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "QAa2O_8wBUQ_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_kurzgesagt_8_1",
        "prompt": "Which channel hosts \"What is Dark Matter and Dark Energy?\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Kurzgesagt – In a Nutshell)."
      },
      {
        "id": "vq_ch_kurzgesagt_8_2",
        "prompt": "In \"What is Dark Matter and Dark Energy?\", why is paying attention to \"empathy\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Deeply feeling and understanding another person’s experience\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Deeply feeling and understanding another person’s experience\" inside the story scene",
        "hint": "Look at \"empathy\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_kurzgesagt_8_3",
        "prompt": "After watching \"What is Dark Matter and Dark Energy?\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "empathy",
        "keywords": [
          "empathy",
          "empathy",
          "phenomenon",
          "inevitable",
          "complexity",
          "what",
          "dark",
          "matter",
          "dark",
          "energy"
        ],
        "hint": "Try \"empathy\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"empathy\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"empathy\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "empathy",
      "hint": "Deeply feeling and understanding another person’s experience. (noun, starts with \"E\")",
      "sentence": "Great science storytelling builds empathy for humanity."
    }
  },
  {
    "id": "vid_ch_kurzgesagt_PaErPyEnDvk",
    "title": "What’s Hiding at the Most Solitary Place on Earth? The Deep Sea",
    "videoUrl": "https://www.youtube.com/watch?v=PaErPyEnDvk",
    "posterImage": "https://i.ytimg.com/vi/PaErPyEnDvk/hqdefault.jpg",
    "durationLabel": "11:20",
    "theme": "School & Learning",
    "cefrBand": "C1-C2",
    "channelName": "Kurzgesagt – In a Nutshell",
    "channelId": "ch_kurzgesagt",
    "channelUrl": "https://www.youtube.com/@kurzgesagt",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Narrative-driven deep dives into science, cosmic wonders, and philosophy with rich C1–C2 vocabulary. Episode: \"What’s Hiding at the Most Solitary Place on Earth? The Deep Sea\".",
    "keyVocab": [
      {
        "word": "empathy",
        "meaning": "Deeply feeling and understanding another person’s experience.",
        "ipaUS": "/ˈem.pə.θi/",
        "ipaUK": "/ˈem.pə.θi/",
        "pos": "noun",
        "example": "Great science storytelling builds empathy for humanity."
      },
      {
        "word": "phenomenon",
        "meaning": "An extraordinary observable event in nature or space.",
        "ipaUS": "/fəˈnɑː.mə.nɑːn/",
        "ipaUK": "/fəˈnɒm.ɪ.nən/",
        "pos": "noun",
        "example": "A black hole is an astonishing cosmic phenomenon."
      },
      {
        "word": "inevitable",
        "meaning": "Certain to happen sooner or later regardless of plans.",
        "ipaUS": "/ɪˈnev.ə.t̬ə.bəl/",
        "ipaUK": "/ɪˈnev.ɪ.tə.bəl/",
        "pos": "adjective",
        "example": "Curious questions lead to inevitable breakthroughs."
      },
      {
        "word": "complexity",
        "meaning": "Having many interconnected layers and parts working together.",
        "ipaUS": "/kəmˈplek.sə.t̬i/",
        "ipaUK": "/kəmˈplek.sə.ti/",
        "pos": "noun",
        "example": "Living cells operate with breathtaking complexity."
      }
    ],
    "syncedCaptions": [
      {
        "id": "PaErPyEnDvk_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"What’s Hiding at the Most Solitary Place on Earth? The Deep Sea\" showcases natural native-speed storytelling and expressive timing from Kurzgesagt – In a Nutshell."
      },
      {
        "id": "PaErPyEnDvk_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"empathy\", \"phenomenon\", and \"inevitable\" in flow."
      },
      {
        "id": "PaErPyEnDvk_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "PaErPyEnDvk_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_kurzgesagt_9_1",
        "prompt": "Which channel hosts \"What’s Hiding at the Most Solitary Place on Earth? The Deep Sea\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Kurzgesagt – In a Nutshell)."
      },
      {
        "id": "vq_ch_kurzgesagt_9_2",
        "prompt": "In \"What’s Hiding at the Most Solitary Place on Earth? The Deep Sea\", why is paying attention to \"phenomenon\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"An extraordinary observable event in nature or space\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"An extraordinary observable event in nature or space\" inside the story scene",
        "hint": "Look at \"phenomenon\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_kurzgesagt_9_3",
        "prompt": "After watching \"What’s Hiding at the Most Solitary Place on Earth? The Deep Sea\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "phenomenon",
        "keywords": [
          "phenomenon",
          "empathy",
          "phenomenon",
          "inevitable",
          "complexity",
          "what",
          "hiding",
          "most",
          "solitary",
          "place",
          "earth",
          "deep"
        ],
        "hint": "Try \"phenomenon\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"empathy\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"phenomenon\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "phenomenon",
      "hint": "An extraordinary observable event in nature or space. (noun, starts with \"P\")",
      "sentence": "A black hole is an astonishing cosmic phenomenon."
    }
  },
  {
    "id": "vid_ch_kurzgesagt_dGiQaabX3_o",
    "title": "What Happened Before History? Human Origins",
    "videoUrl": "https://www.youtube.com/watch?v=dGiQaabX3_o",
    "posterImage": "https://i.ytimg.com/vi/dGiQaabX3_o/hqdefault.jpg",
    "durationLabel": "9:39",
    "theme": "School & Learning",
    "cefrBand": "C1-C2",
    "channelName": "Kurzgesagt – In a Nutshell",
    "channelId": "ch_kurzgesagt",
    "channelUrl": "https://www.youtube.com/@kurzgesagt",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Narrative-driven deep dives into science, cosmic wonders, and philosophy with rich C1–C2 vocabulary. Episode: \"What Happened Before History? Human Origins\".",
    "keyVocab": [
      {
        "word": "empathy",
        "meaning": "Deeply feeling and understanding another person’s experience.",
        "ipaUS": "/ˈem.pə.θi/",
        "ipaUK": "/ˈem.pə.θi/",
        "pos": "noun",
        "example": "Great science storytelling builds empathy for humanity."
      },
      {
        "word": "phenomenon",
        "meaning": "An extraordinary observable event in nature or space.",
        "ipaUS": "/fəˈnɑː.mə.nɑːn/",
        "ipaUK": "/fəˈnɒm.ɪ.nən/",
        "pos": "noun",
        "example": "A black hole is an astonishing cosmic phenomenon."
      },
      {
        "word": "inevitable",
        "meaning": "Certain to happen sooner or later regardless of plans.",
        "ipaUS": "/ɪˈnev.ə.t̬ə.bəl/",
        "ipaUK": "/ɪˈnev.ɪ.tə.bəl/",
        "pos": "adjective",
        "example": "Curious questions lead to inevitable breakthroughs."
      },
      {
        "word": "complexity",
        "meaning": "Having many interconnected layers and parts working together.",
        "ipaUS": "/kəmˈplek.sə.t̬i/",
        "ipaUK": "/kəmˈplek.sə.ti/",
        "pos": "noun",
        "example": "Living cells operate with breathtaking complexity."
      }
    ],
    "syncedCaptions": [
      {
        "id": "dGiQaabX3_o_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"What Happened Before History? Human Origins\" showcases natural native-speed storytelling and expressive timing from Kurzgesagt – In a Nutshell."
      },
      {
        "id": "dGiQaabX3_o_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"empathy\", \"phenomenon\", and \"inevitable\" in flow."
      },
      {
        "id": "dGiQaabX3_o_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "dGiQaabX3_o_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_kurzgesagt_10_1",
        "prompt": "Which channel hosts \"What Happened Before History? Human Origins\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Kurzgesagt – In a Nutshell)."
      },
      {
        "id": "vq_ch_kurzgesagt_10_2",
        "prompt": "In \"What Happened Before History? Human Origins\", why is paying attention to \"inevitable\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Certain to happen sooner or later regardless of plans\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Certain to happen sooner or later regardless of plans\" inside the story scene",
        "hint": "Look at \"inevitable\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_kurzgesagt_10_3",
        "prompt": "After watching \"What Happened Before History? Human Origins\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "inevitable",
        "keywords": [
          "inevitable",
          "empathy",
          "phenomenon",
          "inevitable",
          "complexity",
          "what",
          "happened",
          "before",
          "history",
          "human",
          "origins"
        ],
        "hint": "Try \"inevitable\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"empathy\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"inevitable\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "inevitable",
      "hint": "Certain to happen sooner or later regardless of plans. (adjective, starts with \"I\")",
      "sentence": "Curious questions lead to inevitable breakthroughs."
    }
  },
  {
    "id": "vid_ch_kurzgesagt_tRXy-b6_lBc",
    "title": "What If It Rains Bananas For A Single Day? (Spoiler: It's Bad)",
    "videoUrl": "https://www.youtube.com/watch?v=tRXy-b6_lBc",
    "posterImage": "https://i.ytimg.com/vi/tRXy-b6_lBc/hqdefault.jpg",
    "durationLabel": "11:16",
    "theme": "School & Learning",
    "cefrBand": "C1-C2",
    "channelName": "Kurzgesagt – In a Nutshell",
    "channelId": "ch_kurzgesagt",
    "channelUrl": "https://www.youtube.com/@kurzgesagt",
    "targetTrack": "retrieval-writer",
    "ageGroups": [
      "14-17",
      "18+"
    ],
    "description": "Narrative-driven deep dives into science, cosmic wonders, and philosophy with rich C1–C2 vocabulary. Episode: \"What If It Rains Bananas For A Single Day? (Spoiler: It's Bad)\".",
    "keyVocab": [
      {
        "word": "empathy",
        "meaning": "Deeply feeling and understanding another person’s experience.",
        "ipaUS": "/ˈem.pə.θi/",
        "ipaUK": "/ˈem.pə.θi/",
        "pos": "noun",
        "example": "Great science storytelling builds empathy for humanity."
      },
      {
        "word": "phenomenon",
        "meaning": "An extraordinary observable event in nature or space.",
        "ipaUS": "/fəˈnɑː.mə.nɑːn/",
        "ipaUK": "/fəˈnɒm.ɪ.nən/",
        "pos": "noun",
        "example": "A black hole is an astonishing cosmic phenomenon."
      },
      {
        "word": "inevitable",
        "meaning": "Certain to happen sooner or later regardless of plans.",
        "ipaUS": "/ɪˈnev.ə.t̬ə.bəl/",
        "ipaUK": "/ɪˈnev.ɪ.tə.bəl/",
        "pos": "adjective",
        "example": "Curious questions lead to inevitable breakthroughs."
      },
      {
        "word": "complexity",
        "meaning": "Having many interconnected layers and parts working together.",
        "ipaUS": "/kəmˈplek.sə.t̬i/",
        "ipaUK": "/kəmˈplek.sə.ti/",
        "pos": "noun",
        "example": "Living cells operate with breathtaking complexity."
      }
    ],
    "syncedCaptions": [
      {
        "id": "tRXy-b6_lBc_c1",
        "startSec": 0,
        "endSec": 6,
        "text": "\"What If It Rains Bananas For A Single Day? (Spoiler: It's Bad)\" showcases natural native-speed storytelling and expressive timing from Kurzgesagt – In a Nutshell."
      },
      {
        "id": "tRXy-b6_lBc_c2",
        "startSec": 6,
        "endSec": 12,
        "text": "Listen for nuanced vocabulary such as \"empathy\", \"phenomenon\", and \"inevitable\" in flow."
      },
      {
        "id": "tRXy-b6_lBc_c3",
        "startSec": 12,
        "endSec": 18,
        "text": "Notice how humor, perspective shifts, and rhetorical pauses keep listeners hooked from start to finish."
      },
      {
        "id": "tRXy-b6_lBc_c4",
        "startSec": 18,
        "endSec": 25,
        "text": "Tap any word in the caption bar to inspect IPA stress and save C1–C2 expressions directly to Word Cards."
      }
    ],
    "comprehensionQuestions": [
      {
        "id": "vq_ch_kurzgesagt_11_1",
        "prompt": "Which channel hosts \"What If It Rains Bananas For A Single Day? (Spoiler: It's Bad)\" and what CEFR pacing does it offer?",
        "type": "choice",
        "options": [
          "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
          "A silent slideshow with zero spoken English",
          "An unrelated math tutorial channel",
          "A wordless background music track"
        ],
        "correctAnswer": "Kurzgesagt – In a Nutshell (Advanced (C1–C2))",
        "hint": "Check the channel header right above the video player (Kurzgesagt – In a Nutshell)."
      },
      {
        "id": "vq_ch_kurzgesagt_11_2",
        "prompt": "In \"What If It Rains Bananas For A Single Day? (Spoiler: It's Bad)\", why is paying attention to \"complexity\" helpful when retelling the story?",
        "type": "choice",
        "options": [
          "It clearly expresses \"Having many interconnected layers and parts working together\" inside the story scene",
          "It is a random code number with no real meaning",
          "It only describes outer space rocks",
          "It means turning off the audio player"
        ],
        "correctAnswer": "It clearly expresses \"Having many interconnected layers and parts working together\" inside the story scene",
        "hint": "Look at \"complexity\" in Key Vocabulary Cards on the right!"
      },
      {
        "id": "vq_ch_kurzgesagt_11_3",
        "prompt": "After watching \"What If It Rains Bananas For A Single Day? (Spoiler: It's Bad)\", type one key English word or main idea you noticed from this story:",
        "type": "short-answer",
        "correctAnswer": "complexity",
        "keywords": [
          "complexity",
          "empathy",
          "phenomenon",
          "inevitable",
          "complexity",
          "what",
          "rains",
          "bananas",
          "single",
          "spoiler"
        ],
        "hint": "Try \"complexity\" or any main word from the story title."
      }
    ],
    "focusPrompts": [
      {
        "timeLabel": "0:35",
        "prompt": "Listen for who the main characters are and notice how \"empathy\" sets the scene."
      },
      {
        "timeLabel": "1:45",
        "prompt": "Track what problem or turning point happens next and how \"complexity\" fits the action."
      }
    ],
    "pauseAndSpell": {
      "word": "complexity",
      "hint": "Having many interconnected layers and parts working together. (noun, starts with \"C\")",
      "sentence": "Living cells operate with breathtaking complexity."
    }
  }
];
