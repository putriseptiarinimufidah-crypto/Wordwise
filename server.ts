import express from 'express';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '15mb' }));

// Initialize GoogleGenAI SDK on server-side only
const apiKey = process.env.GEMINI_API_KEY || '';
const ai = apiKey
  ? new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

// Helper: Grammarly-style offline rule-based scanner
function scanWritingErrorsGrammarlyStyle(text: string) {
  const issues: any[] = [];

  // 1. Initial sentence or post-terminal punctuation lowercase capitalization
  const sentencesWithIndices = [];
  const regexSentence = /(?:^|[.!?]\s+)([a-z])/g;
  let match;
  while ((match = regexSentence.exec(text)) !== null) {
    const char = match[1];
    const index = match.index + match[0].length - 1;
    issues.push({
      id: `cap_${index}`,
      type: 'capitalization',
      token: char,
      startIndex: index,
      endIndex: index + 1,
      category: 'Sentence Capitalization',
      title: 'Missing Capital Letter',
      studentHint: `Every new sentence must begin with an uppercase letter. Try changing '${char}' to '${char.toUpperCase()}'.`,
      teacherAnalysis: 'Orthographic conventions: student omits uppercase letter at the beginning of sentence.',
      suggestedCorrection: char.toUpperCase(),
      rule: 'Capitalize the first letter of each sentence.'
    });
  }

  // 2. Verb morphology: 'goed' -> 'went'
  const goedRegex = /\bgoed\b/gi;
  while ((match = goedRegex.exec(text)) !== null) {
    issues.push({
      id: `verb_goed_${match.index}`,
      type: 'verb',
      token: match[0],
      startIndex: match.index,
      endIndex: match.index + match[0].length,
      category: 'Past Tense Irregular Verb',
      title: 'Irregular Past Form of "Go"',
      studentHint: `You wrote '${match[0]}'. The action happened in the past. What does 'go' turn into? Is it regular or irregular?`,
      teacherAnalysis: 'Morphological overregularization of irregular past verb (go -> went). CEFR A1 error.',
      suggestedCorrection: match[0][0] === match[0][0].toUpperCase() ? 'Went' : 'went',
      rule: 'The simple past tense of "go" is "went".'
    });
  }

  // 3. Suffix spelling: 'beautifull' -> 'beautiful'
  const beautifullRegex = /\bbeautifull\b/gi;
  while ((match = beautifullRegex.exec(text)) !== null) {
    issues.push({
      id: `spell_beauty_${match.index}`,
      type: 'spelling',
      token: match[0],
      startIndex: match.index,
      endIndex: match.index + match[0].length,
      category: 'Suffix Orthography',
      title: "Suffix '-ful' Single L Rule",
      studentHint: `Notice the ending of '${match[0]}'. The suffix '-ful' only ever has one 'L' when attached to words!`,
      teacherAnalysis: "Orthographic suffix error: redundant 'l' in suffix '-ful'.",
      suggestedCorrection: match[0][0] === match[0][0].toUpperCase() ? 'Beautiful' : 'beautiful',
      rule: 'The suffix -ful ends with a single letter l.'
    });
  }

  // 4. Phonetic spelling: 'laft' -> 'laughed'
  const laftRegex = /\blaft\b/gi;
  while ((match = laftRegex.exec(text)) !== null) {
    issues.push({
      id: `spell_laft_${match.index}`,
      type: 'spelling',
      token: match[0],
      startIndex: match.index,
      endIndex: match.index + match[0].length,
      category: 'Phonics & Digraphs',
      title: "Secret Letters in 'laugh'",
      studentHint: `It sounds like 'laft', but English spelling loves secret letters! 'laugh' uses 'GH' for the /f/ sound, plus '-ed'.`,
      teacherAnalysis: "Phonetic spelling approximation (/læft/). Omission of 'augh' digraph.",
      suggestedCorrection: match[0][0] === match[0][0].toUpperCase() ? 'Laughed' : 'laughed',
      rule: '-gh- makes the /f/ sound in laughter words.'
    });
  }

  // 5. Subject-verb agreement: 'we was' -> 'we were'
  const weWasRegex = /\bwe\s+was\b/gi;
  while ((match = weWasRegex.exec(text)) !== null) {
    issues.push({
      id: `subj_wewas_${match.index}`,
      type: 'grammar',
      token: match[0],
      startIndex: match.index,
      endIndex: match.index + match[0].length,
      category: 'Subject-Verb Agreement',
      title: 'Plural Past Copula',
      studentHint: `Team check! 'We' means more than one person. In the past, do we say 'we was' or 'we were'?`,
      teacherAnalysis: 'Syntactic agreement: plural subject paired with singular past copula.',
      suggestedCorrection: match[0].startsWith('We') ? 'We were' : 'we were',
      rule: 'Plural subjects require plural past verbs (we were, they were).'
    });
  }

  // 6. Missing terminal punctuation
  const trimmed = text.trim();
  if (trimmed.length > 5 && !/[.!?]$/.test(trimmed)) {
    issues.push({
      id: 'punct_end',
      type: 'punctuation',
      token: trimmed.slice(-1),
      startIndex: text.lastIndexOf(trimmed.slice(-1)),
      endIndex: text.lastIndexOf(trimmed.slice(-1)) + 1,
      category: 'Terminal Punctuation',
      title: 'Add a Full Stop at the End',
      studentHint: 'Your sentence looks finished! Remember to close it with a period (.) or exclamation mark (!).',
      teacherAnalysis: 'Omission of terminal punctuation mark.',
      suggestedCorrection: trimmed.slice(-1) + '.',
      rule: 'Sentences must end with a punctuation mark (., ?, !).'
    });
  }

  return issues;
}

// Endpoint: AI Writing Assistant Diagnostic & Grammarly-style evaluation
app.post('/api/ai/analyze-writing', async (req, res) => {
  try {
    const { text, studentLevel = 'Elementary (A1-A2)', topic = 'General' } = req.body;

    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return res.status(400).json({ error: 'Text prompt is required.' });
    }

    const offlineIssues = scanWritingErrorsGrammarlyStyle(text);

    if (!ai) {
      return res.json({
        isLiveAI: false,
        overallSummary:
          "Your story has wonderful creative energy! Look through the colorful Grammarly-style highlighted cards below to polish your spelling, capital letters, and action verbs.",
        strengths: [
          'Strong narrative enthusiasm and authentic child voice',
          'Good descriptive detail about outdoor fun and family time'
        ],
        pedagogicalRecommendation:
          "Reinforce sentence beginning capitalization, irregular past verbs (go -> went), and the single 'l' suffix in -ful.",
        issues: offlineIssues
      });
    }

    const prompt = `You are WordWise AI, a compassionate and expert elementary English literacy specialist for children aged 7-12 (CEFR Level: ${studentLevel}).
Analyze this student's writing draft just like an interactive Grammarly editor for young children:
"""${text}"""
Topic / Context: ${topic}

CRITICAL RULES:
- Identify EVERY error clearly categorized into: 'spelling', 'grammar', 'punctuation', 'capitalization', or 'verb'.
- Ensure each error contains:
  1. 'token': The EXACT problematic substring in the text.
  2. 'type': One of ('spelling' | 'grammar' | 'punctuation' | 'capitalization' | 'verb' | 'syntax').
  3. 'category': Specific linguistic label (e.g. 'Sentence Capitalization', 'Past Tense Irregular Verb', 'Suffix Rule').
  4. 'studentHint': Friendly, encouraging question that allows the child to understand WHY and self-correct.
  5. 'suggestedCorrection': Exact corrected word or phrase.
  6. 'rule': Clear, short rule in plain English.
  7. 'teacherAnalysis': Pedagogical explanation for the teacher.
- Do NOT rewrite the student's whole paragraph; highlight and target individual tokens so students can click to see errors clearly.

Return your analysis strictly in the requested JSON structure.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction:
          "You are an educational literacy analyzer for children's English writing with Grammarly-style precision.",
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallSummary: {
              type: Type.STRING,
              description: 'Warm, encouraging 1-2 sentence overall feedback to the child.'
            },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "2 positive strengths in the child's writing."
            },
            pedagogicalRecommendation: {
              type: Type.STRING,
              description: "A recommendation for the teacher's next lesson target."
            },
            issues: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  type: {
                    type: Type.STRING,
                    description: "'spelling', 'grammar', 'punctuation', 'capitalization', or 'verb'"
                  },
                  token: {
                    type: Type.STRING,
                    description: 'The exact problematic substring in the student text'
                  },
                  category: {
                    type: Type.STRING,
                    description: "Linguistic category like 'Sentence Capitalization' or 'Phonetic Spelling'"
                  },
                  title: { type: Type.STRING, description: 'Short title of the rule' },
                  studentHint: {
                    type: Type.STRING,
                    description: 'Child-friendly guiding question that encourages self-correction'
                  },
                  teacherAnalysis: {
                    type: Type.STRING,
                    description: 'Rigorous linguistic classification for the educator'
                  },
                  suggestedCorrection: {
                    type: Type.STRING,
                    description: 'The correct target word or phrase'
                  },
                  rule: { type: Type.STRING, description: 'The underlying English rule in plain language' }
                },
                required: ['id', 'type', 'token', 'studentHint', 'teacherAnalysis', 'suggestedCorrection']
              }
            }
          },
          required: ['overallSummary', 'strengths', 'pedagogicalRecommendation', 'issues']
        }
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    
    // Supplement with index positioning if missing
    const enhancedIssues = (parsed.issues || offlineIssues).map((iss: any, idx: number) => {
      const idxInText = text.indexOf(iss.token);
      return {
        ...iss,
        id: iss.id || `issue_${idx}`,
        startIndex: idxInText !== -1 ? idxInText : 0,
        endIndex: idxInText !== -1 ? idxInText + iss.token.length : 0
      };
    });

    return res.json({
      isLiveAI: true,
      overallSummary: parsed.overallSummary,
      strengths: parsed.strengths,
      pedagogicalRecommendation: parsed.pedagogicalRecommendation,
      issues: enhancedIssues
    });
  } catch (error: any) {
    console.error('Error analyzing writing:', error);
    // Graceful fallback to rich local scanner
    const offlineIssues = scanWritingErrorsGrammarlyStyle(req.body.text || '');
    return res.json({
      isLiveAI: false,
      overallSummary:
        "Your draft is full of great ideas! Review the highlighted grammar, punctuation, and spelling marks below to self-correct.",
      strengths: ['Great storytelling imagination', 'Clear chronological progression of events'],
      pedagogicalRecommendation: 'Focus on capitalization and irregular past verb morphology.',
      issues: offlineIssues
    });
  }
});

// Built-in educational dictionary for instant, accurate definitions and examples
const EDUCATIONAL_DICTIONARY: Record<string, {
  ipaUS: string;
  ipaUK: string;
  pos: string;
  theme: string;
  meaning: string;
  example: string;
  commonMistake: string;
  usVsUkNote: string;
}> = {
  cheetah: {
    ipaUS: '/ˈtʃiː.tə/',
    ipaUK: '/ˈtʃiː.tə/',
    pos: 'noun',
    theme: 'Weather & Nature',
    meaning: 'The fastest land animal on Earth, a wild cat with a slender body, tan coat covered in black spots, and tear lines under its eyes.',
    example: 'The swift cheetah sprinted across the sunny grassy savanna to catch its lunch.',
    commonMistake: "Remember the double 'e' in ch-ee-tah, not chetah.",
    usVsUkNote: "Both US and UK pronounce the initial 'ch' identically (/tʃ/), with slight difference in vowel length."
  },
  dolphin: {
    ipaUS: '/ˈdɑːl.fɪn/',
    ipaUK: '/ˈdɒl.fɪn/',
    pos: 'noun',
    theme: 'Weather & Nature',
    meaning: 'A very clever marine mammal with a streamlined body and curved snout that breathes air through a blowhole and communicates with clicks and whistles.',
    example: 'A friendly dolphin leaped high into the air beside the sailboat.',
    commonMistake: "'ph' makes the /f/ sound, not dol-fin.",
    usVsUkNote: "US pronounces the first vowel as /ɑː/ (dahl-fin), while UK uses rounded short /ɒ/ (dol-fin)."
  },
  waterfall: {
    ipaUS: '/ˈwɑː.t̬ɚ.fɑːl/',
    ipaUK: '/ˈwɔː.tə.fɔːl/',
    pos: 'noun',
    theme: 'Weather & Nature',
    meaning: 'A cascading stream of river water that drops steeply down over a rocky cliff into a pool below.',
    example: 'We listened to the roaring sound of the sparkling waterfall deep in the mountain forest.',
    commonMistake: "Compound word: waterfall is one word with double 'l' at the end.",
    usVsUkNote: "US uses a flap 't' and rhotic 'er' (/wɑːt̬ər/), whereas UK has crisp unvoiced 't' and soft ending /wɔːtə/."
  },
  glacier: {
    ipaUS: '/ˈɡleɪ.ʃɚ/',
    ipaUK: '/ˈɡlæs.i.ər/',
    pos: 'noun',
    theme: 'Weather & Nature',
    meaning: 'A massive, slow-moving river of dense blue ice formed from compacted snow over centuries.',
    example: 'The majestic glacier carved a deep canyon through the snowy peaks.',
    commonMistake: "Remember the 'i-e-r' ending: g-l-a-c-i-e-r.",
    usVsUkNote: "US says 'GLAY-sher' (/ˈɡleɪ.ʃɚ/), while UK says 'GLASS-ee-er' (/ˈɡlæs.i.ər/). A great accent comparison!"
  },
  whisper: {
    ipaUS: '/ˈwɪs.pɚ/',
    ipaUK: '/ˈwɪs.pə/',
    pos: 'verb',
    theme: 'Feelings & Emotions',
    meaning: 'To speak very softly using breath rather than the vocal cords so that only people very close can hear.',
    example: 'The children had to whisper quietly so they would not disturb anyone in the library.',
    commonMistake: "Begins with 'wh' digraph: w-h-i-s-p-e-r.",
    usVsUkNote: "US pronounces the ending 'r' clearly, whereas UK softens it to a neutral schwa /ə/."
  },
  astronaut: {
    ipaUS: '/ˈæs.trə.nɑːt/',
    ipaUK: '/ˈæs.trə.nɔːt/',
    pos: 'noun',
    theme: 'School & Learning',
    meaning: 'A trained scientist and explorer who travels and works in outer space aboard a spacecraft.',
    example: 'The brave astronaut floated weightlessly outside the space station to fix a solar panel.',
    commonMistake: "'au' makes the /ɔː/ sound in naut, like caution.",
    usVsUkNote: "US sounds like 'AST-ruh-naht', whereas UK has rounded vowel 'AST-ruh-nawt'."
  },
  castle: {
    ipaUS: '/ˈkæs.əl/',
    ipaUK: '/ˈkɑː.səl/',
    pos: 'noun',
    theme: 'Places & Transportation',
    meaning: 'A large medieval stone fortress with towers, battlements, and a moat built for defense and royalty.',
    example: 'The stone castle stood guard on top of the green hill.',
    commonMistake: "Silent 't' in cas-tle (pronounced cas-sul).",
    usVsUkNote: "US uses short flat 'a' (/æ/ as in cat), while UK uses broad long 'a' (/ɑː/ as in car)!"
  },
  tomato: {
    ipaUS: '/təˈmeɪ.t̬oʊ/',
    ipaUK: '/təˈmɑː.təʊ/',
    pos: 'noun',
    theme: 'Food & Drinks',
    meaning: 'A glossy red, juicy fruit commonly eaten in salads, sauces, and cooking as a vegetable.',
    example: 'She picked a ripe red tomato from the backyard garden.',
    commonMistake: "Ends with single 'o' in singular (tomato), but adds 'es' in plural (tomatoes).",
    usVsUkNote: "Classic accent difference! US: /təˈmeɪ.toʊ/ (tuh-MAY-toe) vs UK: /təˈmɑː.təʊ/ (tuh-MAH-toe)."
  },
  neighbor: {
    ipaUS: '/ˈneɪ.bɚ/',
    ipaUK: '/ˈneɪ.bə/',
    pos: 'noun',
    theme: 'People & Relationships',
    meaning: 'A friendly person who lives next door to you or on the same street.',
    example: 'Our kind neighbor shared fresh oranges from her backyard tree.',
    commonMistake: "'eigh' makes the long /ay/ sound: N-E-I-G-H-B-O-R (UK spells it neighbour).",
    usVsUkNote: "US spells neighbor without 'u' and pronounces /ɚ/, while UK spells neighbour and ends with /ə/."
  },
  morning: {
    ipaUS: '/ˈmɔːr.nɪŋ/',
    ipaUK: '/ˈmɔː.nɪŋ/',
    pos: 'noun',
    theme: 'Daily Routines',
    meaning: 'The early part of the day from sunrise until noon when people wake up and eat breakfast.',
    example: 'Every morning I brush my teeth and pack my school bag.',
    commonMistake: "Keep the 'r' in m-o-R-n-i-n-g (different from 'moaning').",
    usVsUkNote: "US pronounces the 'r' in mor-, while UK keeps a smooth open /ɔː/."
  },
  refrigerator: {
    ipaUS: '/rɪˈfrɪdʒ.ə.reɪ.t̬ɚ/',
    ipaUK: '/rɪˈfrɪdʒ.ə.reɪ.tə/',
    pos: 'noun',
    theme: 'Home & Household',
    meaning: 'A kitchen appliance that stays cold inside to keep milk, fruit, and vegetables fresh.',
    example: 'Please put the orange juice back inside the refrigerator after breakfast.',
    commonMistake: "No 'd' in refrigerator (unlike the short nickname 'fridge'!).",
    usVsUkNote: "US uses a flap 't' and rhotic ending (/t̬ɚ/), while UK uses crisp /tə/."
  },
  cheerful: {
    ipaUS: '/ˈtʃɪr.fəl/',
    ipaUK: '/ˈtʃɪə.fəl/',
    pos: 'adjective',
    theme: 'Feelings & Emotions',
    meaning: 'Noticeably happy, bright, and smiling in mood or appearance.',
    example: 'Our teacher greeted every student with a cheerful smile.',
    commonMistake: "Suffix '-ful' only has ONE 'L': cheer + ful.",
    usVsUkNote: "US pronounces the 'r' in cheer (/tʃɪr/), while UK glides softly (/tʃɪə/)."
  },
  painting: {
    ipaUS: '/ˈpeɪn.t̬ɪŋ/',
    ipaUK: '/ˈpeɪn.tɪŋ/',
    pos: 'noun / verb',
    theme: 'Hobbies & Activities',
    meaning: 'Creating colorful pictures with brushes and paint, or a finished picture made with paint.',
    example: 'She enjoys painting sunny landscapes on weekends.',
    commonMistake: "'ai' vowel team makes the long /a/ sound in paint + ing.",
    usVsUkNote: "US softens the middle 't' slightly, while UK articulates a crisp /t/."
  },
  vitamin: {
    ipaUS: '/ˈvaɪ.t̬ə.mɪn/',
    ipaUK: '/ˈvɪt.ə.mɪn/',
    pos: 'noun',
    theme: 'Health & Body',
    meaning: 'A natural nutrient found in healthy foods like fruits and vegetables that helps your body grow strong.',
    example: 'Oranges are full of vitamin C to keep our bodies healthy.',
    commonMistake: "One 't', one 'm': V-I-T-A-M-I-N.",
    usVsUkNote: "Major accent difference! US says 'VY-tuh-min' (/ˈvaɪ/), while UK says 'VIT-uh-min' (/ˈvɪt/)."
  },
  walk: {
    ipaUS: '/wɔːk/',
    ipaUK: '/wɔːk/',
    pos: 'verb',
    theme: 'Action Verbs',
    meaning: 'To move forward on foot at a steady, normal pace by placing one foot ahead of the other.',
    example: 'My friends and I walk together to the school library every morning.',
    commonMistake: "Silent 'l' in walk: w-a-L-k.",
    usVsUkNote: "US uses a slightly open /ɔː/ or /ɑː/, while UK keeps a rounded /ɔː/."
  },
  sit: {
    ipaUS: '/sɪt/',
    ipaUK: '/sɪt/',
    pos: 'verb',
    theme: 'Action Verbs',
    meaning: 'To rest your body on a chair, bench, or floor with your weight supported by your hips.',
    example: 'Please sit quietly at your desk before the story begins.',
    commonMistake: "Short /ɪ/ vowel (s-I-t), different from long /iː/ in 'seat'.",
    usVsUkNote: "Crisp final /t/ in UK, slightly softer final /t/ in casual US speech."
  },
  stand: {
    ipaUS: '/stænd/',
    ipaUK: '/stænd/',
    pos: 'verb',
    theme: 'Action Verbs',
    meaning: 'To rise onto your feet and keep your body upright without sitting down.',
    example: 'Please stand in a neat line beside the classroom door.',
    commonMistake: "Starts with 'st-' blend and ends with '-nd': s-t-a-n-d.",
    usVsUkNote: "Both US and UK pronounce the flat short /æ/ vowel similarly."
  },
  jump: {
    ipaUS: '/dʒʌmp/',
    ipaUK: '/dʒʌmp/',
    pos: 'verb',
    theme: 'Action Verbs',
    meaning: 'To push yourself off the ground into the air using both legs.',
    example: 'The playful frogs jump from lily pad to lily pad across the pond.',
    commonMistake: "Starts with 'j' and ends with '-mp' blend: j-u-m-p.",
    usVsUkNote: "Pronounced identically in US and UK with short /ʌ/."
  },
  run: {
    ipaUS: '/rʌn/',
    ipaUK: '/rʌn/',
    pos: 'verb',
    theme: 'Action Verbs',
    meaning: 'To move very quickly on foot faster than walking.',
    example: 'The children run happily across the grassy soccer field during recess.',
    commonMistake: "Double the 'n' when adding '-ing': running.",
    usVsUkNote: "US curls the initial /r/ slightly stronger than UK."
  },
  fly: {
    ipaUS: '/flaɪ/',
    ipaUK: '/flaɪ/',
    pos: 'verb',
    theme: 'Action Verbs',
    meaning: 'To move smoothly through the air using wings or travel in an airplane.',
    example: 'Bright birds fly south together every autumn.',
    commonMistake: "Final 'y' makes the long /i/ sound: f-l-Y.",
    usVsUkNote: "Both US and UK blend 'fl-' smoothly into /aɪ/."
  },
  kick: {
    ipaUS: '/kɪk/',
    ipaUK: '/kɪk/',
    pos: 'verb',
    theme: 'Action Verbs',
    meaning: 'To hit or strike something with your foot, such as a soccer ball.',
    example: 'Watch Leo kick the soccer ball straight toward the open goal!',
    commonMistake: "Ends with '-ck' right after short vowel /ɪ/: k-i-C-K.",
    usVsUkNote: "Crisp /k/ sound at both the start and end in US and UK."
  },
  write: {
    ipaUS: '/raɪt/',
    ipaUK: '/raɪt/',
    pos: 'verb',
    theme: 'Action Verbs',
    meaning: 'To form letters, words, or stories on paper or a screen.',
    example: 'We write three creative sentences in our notebooks every morning.',
    commonMistake: "Silent 'w' at the start: W-r-i-t-e.",
    usVsUkNote: "Both US and UK drop the silent 'w' and say /raɪt/."
  },
  draw: {
    ipaUS: '/drɔː/',
    ipaUK: '/drɔː/',
    pos: 'verb',
    theme: 'Action Verbs',
    meaning: 'To make a picture or sketch with a pencil, pen, or crayon.',
    example: 'Nayyira loves to draw colorful butterflies in her sketchbook.',
    commonMistake: "Uses 'aw' at the end: d-r-a-w.",
    usVsUkNote: "UK uses a slightly rounder /ɔː/ vowel than many US speakers."
  },
  drink: {
    ipaUS: '/drɪŋk/',
    ipaUK: '/drɪŋk/',
    pos: 'verb',
    theme: 'Action Verbs',
    meaning: 'To swallow water, milk, juice, or another liquid.',
    example: 'Always drink plenty of cool fresh water after playing outside.',
    commonMistake: "Combines 'dr-' blend and '-nk' ending: d-r-i-n-k.",
    usVsUkNote: "Both US and UK articulate the '-nk' ending clearly."
  },
  clap: {
    ipaUS: '/klæp/',
    ipaUK: '/klæp/',
    pos: 'verb',
    theme: 'Action Verbs',
    meaning: 'To hit the palms of your hands together loudly to applaud or keep beat.',
    example: 'The proud parents began to clap loudly after the school choir sang.',
    commonMistake: "Starts with 'cl-' blend: c-l-a-p.",
    usVsUkNote: "Short flat /æ/ in both US and UK accents."
  },
  eat: {
    ipaUS: '/iːt/',
    ipaUK: '/iːt/',
    pos: 'verb',
    theme: 'Action Verbs',
    meaning: 'To put food into your mouth, chew it, and swallow it for energy and nutrition.',
    example: 'We eat fresh fruit and warm oatmeal before walking to school.',
    commonMistake: "'ea' makes the long /ee/ sound: E-A-T.",
    usVsUkNote: "Pronounced with a clean long /iː/ in both US and UK."
  },
  'take a bath': {
    ipaUS: '/teɪk ə bæθ/',
    ipaUK: '/teɪk ə bɑːθ/',
    pos: 'verb phrase',
    theme: 'Action Verbs',
    meaning: 'To wash and relax your body inside a bathtub filled with warm soapy water.',
    example: 'After playing muddy soccer, I take a bath before putting on clean pajamas.',
    commonMistake: "Remember the unvoiced '-th' ending in 'bath': b-a-T-H.",
    usVsUkNote: "Great accent contrast! US says short /æ/ ('bath' like cat), while UK says broad /ɑː/ ('bahth' like car)."
  },
  jog: {
    ipaUS: '/dʒɑːɡ/',
    ipaUK: '/dʒɒɡ/',
    pos: 'verb',
    theme: 'Action Verbs',
    meaning: 'To run at a slow, steady, gentle pace for exercise and fitness.',
    example: 'Every morning my father and I jog slowly around the park pond.',
    commonMistake: "Double the 'g' when adding '-ing': jog -> joGGing.",
    usVsUkNote: "US opens to /ɑː/ ('jahg'), while UK rounds to short /ɒ/ ('jog')."
  },
  'good morning': {
    ipaUS: '/ɡʊd ˈmɔːr.nɪŋ/',
    ipaUK: '/ɡʊd ˈmɔː.nɪŋ/',
    pos: 'daily expression',
    theme: 'Daily Expressions',
    meaning: 'A warm, polite greeting you say to people when you first see them before noon.',
    example: '"Good morning, Ms. Maya!" the students smiled as they walked into class.',
    commonMistake: "Two separate words: 'good' (double o) + 'morning' (keep the 'r').",
    usVsUkNote: "US voices the 'r' in mor-ning, while UK glides smoothly /ˈmɔː.nɪŋ/."
  },
  'thank you': {
    ipaUS: '/θæŋk juː/',
    ipaUK: '/θæŋk juː/',
    pos: 'daily expression',
    theme: 'Daily Expressions',
    meaning: 'A polite expression used to show gratitude when someone helps you or gives you something.',
    example: 'Thank you for helping me carry these heavy library books upstairs!',
    commonMistake: "Written as TWO separate words: 'thank' + 'you' (never 'thankyou').",
    usVsUkNote: "Starts with soft unvoiced 'th' /θ/ and '-nk' blend in both US and UK."
  },
  'in my opinion': {
    ipaUS: '/ɪn maɪ əˈpɪn.jən/',
    ipaUK: '/ɪn maɪ əˈpɪn.jən/',
    pos: 'writing expression',
    theme: 'Daily Expressions',
    meaning: 'A strong writing phrase used to introduce what you personally think or believe about a topic.',
    example: 'In my opinion, reading together every evening helps students write better stories.',
    commonMistake: "Watch the single 'p' and 'i-o-n' in o-p-i-n-i-o-n.",
    usVsUkNote: "Notice the gentle comma pause right after 'opinion' when speaking."
  },
  'for example': {
    ipaUS: '/fɔːr ɪɡˈzæm.pəl/',
    ipaUK: '/fɔːr ɪɡˈzɑːm.pəl/',
    pos: 'writing expression',
    theme: 'Daily Expressions',
    meaning: 'A helpful writing phrase used to give a specific detail or real case that explains your point.',
    example: 'Many healthy hobbies keep us active; for example, you can jog, swim, or ride a bike.',
    commonMistake: "Always place a comma after 'for example,' at the start of a sentence.",
    usVsUkNote: "US says /ɪɡˈzæm.pəl/ (short a), while UK says /ɪɡˈzɑːm.pəl/ (broad ah)!"
  },
  'take a shower': {
    ipaUS: '/teɪk ə ˈʃaʊ.ɚ/',
    ipaUK: '/teɪk ə ˈʃaʊ.ə/',
    pos: 'verb phrase',
    theme: 'Action Verbs',
    meaning: 'To wash your body standing under a warm spray of clean water from a shower head.',
    example: 'After soccer practice, I take a shower and put on a clean shirt.',
    commonMistake: "Uses 'sh' digraph and 'ow' (/ow/ sound): s-h-o-w-e-r.",
    usVsUkNote: "US pronounces the final 'r' (/ˈʃaʊ.ɚ/), while UK ends with a soft schwa (/ˈʃaʊ.ə/)."
  },
  'take shower': {
    ipaUS: '/teɪk ə ˈʃaʊ.ɚ/',
    ipaUK: '/teɪk ə ˈʃaʊ.ə/',
    pos: 'verb phrase',
    theme: 'Action Verbs',
    meaning: 'Commonly written as "take a shower": to wash your body standing under a warm spray of water.',
    example: 'Remember to include "a" when writing: "I take a shower every morning."',
    commonMistake: "In natural English, always include the article 'a': take A shower.",
    usVsUkNote: "US pronounces the ending /ɚ/, while UK softens to /ə/."
  },
  clapping: {
    ipaUS: '/ˈklæp.ɪŋ/',
    ipaUK: '/ˈklæp.ɪŋ/',
    pos: 'verb (present continuous)',
    theme: 'Present Continuous',
    meaning: 'Hitting your palms together right now to applaud, cheer, or keep rhythm.',
    example: 'The audience is clapping loudly because the school play was wonderful!',
    commonMistake: "Double the 'p' before adding '-ing': clap -> claPPing!",
    usVsUkNote: "Both US and UK pronounce short flat /æ/ with a crisp double-p break."
  },
  eating: {
    ipaUS: '/ˈiː.t̬ɪŋ/',
    ipaUK: '/ˈiː.tɪŋ/',
    pos: 'verb (present continuous)',
    theme: 'Present Continuous',
    meaning: 'Chewing and swallowing food right now.',
    example: 'Look at the squirrels eating crunchy acorns under the oak tree.',
    commonMistake: "Do NOT double the 't' after vowel team 'ea': eat -> eating (one t!).",
    usVsUkNote: "US taps the 't' softly (/ˈiː.t̬ɪŋ/), while UK articulates crisp /t/ (/ˈiː.tɪŋ/)."
  },
  writing: {
    ipaUS: '/ˈraɪ.t̬ɪŋ/',
    ipaUK: '/ˈraɪ.tɪŋ/',
    pos: 'verb (present continuous)',
    theme: 'Present Continuous',
    meaning: 'Forming letters, words, or stories on paper or a screen right now.',
    example: 'Nayyira is writing a creative story about a friendly dolphin in her notebook.',
    commonMistake: "Drop the silent 'e' on 'write' before adding '-ing' (ONE t: w-r-i-t-i-n-g!).",
    usVsUkNote: "US softens the middle 't' (/t̬/), while UK speaks a crisp /t/."
  },
  running: {
    ipaUS: '/ˈrʌn.ɪŋ/',
    ipaUK: '/ˈrʌn.ɪŋ/',
    pos: 'verb (present continuous)',
    theme: 'Present Continuous',
    meaning: 'Moving fast on foot right now so both feet leave the ground briefly.',
    example: 'The cheerful puppies are running across the green lawn right now.',
    commonMistake: "Double the 'n' in 'run' before '-ing': r-u-N-N-i-n-g!",
    usVsUkNote: "Short /ʌ/ vowel and doubled /n/ sound identical in US and UK."
  },
  sitting: {
    ipaUS: '/ˈsɪt̬.ɪŋ/',
    ipaUK: '/ˈsɪt.ɪŋ/',
    pos: 'verb (present continuous)',
    theme: 'Present Continuous',
    meaning: 'Resting on a chair, bench, or floor right now.',
    example: 'Our class is sitting quietly in a circle listening to a fairy tale.',
    commonMistake: "Double the 't' after short vowel 'i': sit -> siTTing!",
    usVsUkNote: "US flaps the double 't' (/d/-like tap), whereas UK pronounces a crisp /t/."
  },
  jogging: {
    ipaUS: '/ˈdʒɑː.ɡɪŋ/',
    ipaUK: '/ˈdʒɒɡ.ɪŋ/',
    pos: 'verb (present continuous)',
    theme: 'Present Continuous',
    meaning: 'Running at a slow, steady exercise pace right now.',
    example: 'Look! My parents are jogging along the sunny park path.',
    commonMistake: "Double the 'g' before '-ing': jog -> joGGing!",
    usVsUkNote: "US uses open /ɑː/, while UK rounds the first vowel to /ɒ/."
  },
  'taking a bath': {
    ipaUS: '/ˈteɪ.kɪŋ ə bæθ/',
    ipaUK: '/ˈteɪ.kɪŋ ə bɑːθ/',
    pos: 'verb phrase (present continuous)',
    theme: 'Present Continuous',
    meaning: 'Washing inside a warm bathtub right now.',
    example: 'Our muddy puppy is taking a bath in the big tub right now!',
    commonMistake: "Drop silent 'e' from 'take' before '-ing': t-a-k-I-N-G + a + bath.",
    usVsUkNote: "US says /bæθ/, while UK uses broad /bɑːθ/!"
  },
  'taking a shower': {
    ipaUS: '/ˈteɪ.kɪŋ ə ˈʃaʊ.ɚ/',
    ipaUK: '/ˈteɪ.kɪŋ ə ˈʃaʊ.ə/',
    pos: 'verb phrase (present continuous)',
    theme: 'Present Continuous',
    meaning: 'Washing under a warm shower spray right now.',
    example: 'Leo is taking a shower after playing soccer on the muddy field.',
    commonMistake: "Drop silent 'e' on 'take' -> taking + a + shower.",
    usVsUkNote: "US ends shower with /ɚ/, while UK ends smoothly with /ə/."
  }
};

// Endpoint: AI Word Explorer Generator with mandatory real definitions, examples, and US/UK accents
app.post('/api/ai/explore-word', async (req, res) => {
  try {
    const { word, theme = 'Auto' } = req.body;
    if (!word || typeof word !== 'string') {
      return res.status(400).json({ error: 'Word is required.' });
    }

    const cleanWord = word.trim().toLowerCase().replace(/[.,!?;:]/g, '');

    // Check built-in educational dictionary first for instantaneous precision
    const localWord = EDUCATIONAL_DICTIONARY[cleanWord];

    if (!ai) {
      if (localWord) {
        return res.json({
          isLiveAI: false,
          word: cleanWord,
          ipa: localWord.ipaUS,
          ipaUS: localWord.ipaUS,
          ipaUK: localWord.ipaUK,
          pos: localWord.pos,
          theme: theme !== 'Auto' && theme !== 'General' ? theme : localWord.theme,
          meaning: localWord.meaning,
          example: localWord.example,
          wordFamily: [cleanWord, `${cleanWord}s`],
          commonMistake: localWord.commonMistake,
          usVsUkNote: localWord.usVsUkNote
        });
      }

      const fallbackTheme = theme !== 'Auto' && theme !== 'General' ? theme : 'School & Learning';
      return res.json({
        isLiveAI: false,
        word: cleanWord,
        ipa: `/${cleanWord}/`,
        ipaUS: `/${cleanWord}/`,
        ipaUK: `/${cleanWord}/`,
        pos: 'noun',
        theme: fallbackTheme,
        meaning: `An everyday English vocabulary word used to describe or talk about ${fallbackTheme.toLowerCase()}.`,
        example: `I practiced using the word "${cleanWord}" in a clear English sentence today.`,
        wordFamily: [cleanWord, `${cleanWord}s`],
        commonMistake: `Pay careful attention to letter combinations and vowel sounds in ${cleanWord}.`,
        usVsUkNote: `Listen to both US and UK pronunciations to observe how vowel length and syllable stress differ.`
      });
    }

    const prompt = `You are WordWise AI, an expert elementary school English lexicographer for children aged 7-12.
Provide complete, child-friendly educational details in clear English for the English word: "${cleanWord}".
Requested theme preference: ${theme}

CRITICAL REQUIREMENTS:
1. 'meaning': A full, clear, child-friendly ENGLISH definition (1-2 simple, accurate sentences). Never output non-English text.
2. 'example': An engaging, natural everyday example sentence showing how the word is used correctly in context.
3. 'ipaUS': Standard American English IPA (e.g. /ˈwɑː.t̬ɚ/).
4. 'ipaUK': Standard British English IPA (e.g. /ˈwɔː.tə/).
5. 'pos': Part of speech ('noun', 'verb', 'adjective', 'adverb', or 'connector').
6. 'theme': Must be EXACTLY ONE of:
['People & Relationships', 'Daily Routines', 'Home & Household', 'Food & Drinks', 'School & Learning', 'Feelings & Emotions', 'Places & Transportation', 'Weather & Nature', 'Hobbies & Activities', 'Health & Body', 'Action Verbs', 'Present Continuous', 'Daily Expressions', 'Sports', 'Grammar Power Words'].
7. 'commonMistake': Common spelling pitfall, silent letter, or vowel confusion.
8. 'usVsUkNote': 1 friendly sentence explaining the acoustic or phonetic difference between American (US) and British (UK) pronunciation.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            word: { type: Type.STRING },
            ipaUS: { type: Type.STRING, description: 'Standard US English IPA transcription' },
            ipaUK: { type: Type.STRING, description: 'Standard UK English IPA transcription' },
            pos: { type: Type.STRING, description: 'Part of speech (noun, verb, adjective, adverb, connector, expression)' },
            theme: {
              type: Type.STRING,
              description: 'Must be one of: People & Relationships, Daily Routines, Home & Household, Food & Drinks, School & Learning, Feelings & Emotions, Places & Transportation, Weather & Nature, Hobbies & Activities, Health & Body, Action Verbs, Present Continuous, Daily Expressions, Sports, Grammar Power Words'
            },
            meaning: { type: Type.STRING, description: 'Clear child-friendly English definition of the word' },
            example: { type: Type.STRING, description: 'Engaging real-life example sentence' },
            wordFamily: { type: Type.ARRAY, items: { type: Type.STRING } },
            commonMistake: { type: Type.STRING, description: 'Common spelling mistake children make with this word' },
            usVsUkNote: { type: Type.STRING, description: 'Accent difference between US and UK English' }
          },
          required: ['word', 'ipaUS', 'ipaUK', 'pos', 'theme', 'meaning', 'example', 'commonMistake', 'usVsUkNote']
        }
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json({
      isLiveAI: true,
      ipa: parsed.ipaUS || parsed.ipa || `/${cleanWord}/`,
      ...parsed
    });
  } catch (err: any) {
    console.error('Word explore error:', err);
    const fallbackWord = req.body.word ? req.body.word.trim().toLowerCase() : 'word';
    const dictEntry = EDUCATIONAL_DICTIONARY[fallbackWord];
    if (dictEntry) {
      return res.json({ isLiveAI: false, word: fallbackWord, ipa: dictEntry.ipaUS, ...dictEntry });
    }
    const fallbackTheme =
      req.body.theme && req.body.theme !== 'Auto' && req.body.theme !== 'General'
        ? req.body.theme
        : 'School & Learning';
    return res.json({
      isLiveAI: false,
      word: fallbackWord,
      ipa: `/${fallbackWord}/`,
      ipaUS: `/${fallbackWord}/`,
      ipaUK: `/${fallbackWord}/`,
      pos: 'noun',
      theme: fallbackTheme,
      meaning: `An everyday English vocabulary word explored in class.`,
      example: `She practiced spelling and reading the word "${fallbackWord}" in a clear sentence.`,
      commonMistake: `Take care with double letters and silent sounds.`,
      usVsUkNote: `Listen to both US and UK accents to hear the difference in vowel clarity.`
    });
  }
});

// In-memory server-side audio cache to prevent repeating TTS calls for the same sounds/words
const serverAudioCache = new Map<string, string>();

// Endpoint: High-Quality Human Voice Synthesis (Gemini 3.8 Flash Lite TTS)
// Produces 24kHz studio-quality natural human WAV audio for accurate phonemes, blends, and stories in US or UK accent
app.post('/api/ai/synthesize-speech', async (req, res) => {
  try {
    const { text, phoneme, isolated = false, accent = 'US', voice, style, teacherTone = false } = req.body;
    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Text is required.' });
    }

    const isUK = accent === 'UK';
    const chosenVoice = voice || (isUK ? 'Puck' : 'Kore');

    // Phonetic scripts crafted so voices pronounce the true blend/digraph phoneme rather than alphabet letter names
    const PHONICS_TTS_SCRIPTS: Record<string, { isolated: string; teaching: string }> = {
      bl: { isolated: 'Bluh.', teaching: 'Bluh! Like in blue and black. Bluh, blue!' },
      cl: { isolated: 'Kluh.', teaching: 'Kluh! Like in clap and cloud. Kluh, clap!' },
      fl: { isolated: 'Fluh.', teaching: 'Fluh! Like in fly and flag. Fluh, fly!' },
      gl: { isolated: 'Gluh.', teaching: 'Gluh! Like in glad and glow. Gluh, glad!' },
      pl: { isolated: 'Pluh.', teaching: 'Pluh! Like in play and plan. Pluh, play!' },
      br: { isolated: 'Bruh.', teaching: 'Bruh! Like in brown and broom. Bruh, brown!' },
      cr: { isolated: 'Kruh.', teaching: 'Kruh! Like in crow and crab. Kruh, crow!' },
      dr: { isolated: 'Druh.', teaching: 'Druh! Like in draw and drum. Druh, draw!' },
      fr: { isolated: 'Fruh.', teaching: 'Fruh! Like in fry and frog. Fruh, fry!' },
      gr: { isolated: 'Gruh.', teaching: 'Gruh! Like in grow and green. Gruh, grow!' },
      pr: { isolated: 'Pruh.', teaching: 'Pruh! Like in pray and prize. Pruh, pray!' },
      tr: { isolated: 'Truh.', teaching: 'Truh! Like in tree and train. Truh, tree!' },
      sk: { isolated: 'Skuh.', teaching: 'Skuh! Like in sky and skate. Skuh, sky!' },
      sl: { isolated: 'Sluh.', teaching: 'Sluh! Like in slip and slide. Sluh, slip!' },
      sp: { isolated: 'Spuh.', teaching: 'Spuh! Like in spot and spoon. Spuh, spot!' },
      st: { isolated: 'Stuh.', teaching: 'Stuh! Like in stop and star. Stuh, stop!' },
      sw: { isolated: 'Swuh.', teaching: 'Swuh! Like in swing and sweet. Swuh, swing!' },
      spr: { isolated: 'Spruh.', teaching: 'Spruh! Like in spring and spray. Spruh, spring!' },
      scr: { isolated: 'Skruh.', teaching: 'Skruh! Like in scrap and screen. Skruh, scrap!' },
      str: { isolated: 'Struh.', teaching: 'Struh! Like in string and street. Struh, string!' },
      ch: { isolated: 'Chuh.', teaching: 'Chuh! Like in chin and ouch. Chuh, chin!' },
      sh: { isolated: 'Shhh.', teaching: 'Shhh! Like in ship and push. Shhh, ship!' },
      th: { isolated: 'Thuh.', teaching: 'Thuh! Like in thing and this. Thuh, thing!' },
      wh: { isolated: 'Wuh.', teaching: 'Wuh! Like in when and wheel. Wuh, when!' },
      ng: { isolated: 'Ing.', teaching: 'Ing! Like in ring and sing. Ing, ring!' },
      nk: { isolated: 'Ink.', teaching: 'Ink! Like in rink and pink. Ink, rink!' }
    };

    let speechText = text.trim();
    if (phoneme) {
      const clean = phoneme.toLowerCase().replace(/[\/\[\]]/g, '').trim();
      const entry = PHONICS_TTS_SCRIPTS[clean];
      if (entry) {
        speechText = isolated ? entry.isolated : entry.teaching;
      }
    } else if (!isolated && !/[.!?]$/.test(speechText)) {
      // Give single words and short daily expressions natural human declarative intonation
      speechText = `${speechText.charAt(0).toUpperCase() + speechText.slice(1)}.`;
    }

    const toneTag = teacherTone ? 'teacher_' : '';
    const cacheKey = `${accent}_${toneTag}${phoneme ? `ph_${phoneme.toLowerCase()}_${isolated ? 'iso' : 'full'}` : text.toLowerCase().trim()}_${chosenVoice}`;
    const cachedAudio = serverAudioCache.get(cacheKey);
    if (cachedAudio) {
      return res.json({
        success: true,
        audioBase64: cachedAudio,
        format: 'audio/wav',
        spokenText: speechText,
        accent,
        fromCache: true
      });
    }

    if (!ai) {
      return res.status(503).json({ error: 'Gemini AI not initialized.', fallback: true });
    }

    const accentStyle =
      style ||
      (teacherTone
        ? isUK
          ? 'Warm, patient, encouraging British English teacher explaining grammar rules clearly with expressive phrasing, gentle pauses, and natural conversational cadence (UK accent)'
          : 'Warm, patient, encouraging American English teacher explaining grammar rules clearly with expressive phrasing, gentle pauses, and natural General American cadence (US accent)'
        : isUK
        ? 'Warm, friendly, natural human British English elementary teacher speaking clearly with authentic Received Pronunciation (UK accent)'
        : 'Warm, friendly, natural human American English elementary teacher speaking clearly with natural General American (US accent)');

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash-lite-tts',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: speechText,
              speechMetadata: {
                style: accentStyle,
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: chosenVoice },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      return res.status(500).json({ error: 'No audio generated by TTS model.' });
    }

    if (serverAudioCache.size < 400) {
      serverAudioCache.set(cacheKey, base64Audio);
    }

    return res.json({
      success: true,
      audioBase64: base64Audio,
      format: 'audio/wav',
      spokenText: speechText,
      accent
    });
  } catch (err: any) {
    const isRateLimit =
      err?.status === 429 ||
      err?.message?.includes('429') ||
      err?.message?.includes('quota') ||
      err?.message?.includes('RESOURCE_EXHAUSTED');

    if (isRateLimit) {
      console.warn('[TTS API] Free tier quota (3 RPM) temporarily reached. Client will automatically use high-fidelity phonics synthesizer.');
      return res.status(429).json({
        error: 'Free tier TTS quota limit reached (3 RPM). Using high-quality speech synthesis fallback.',
        fallback: true,
        retryAfter: 30
      });
    }

    console.error('TTS generation error:', err?.message || err);
    return res.status(500).json({ error: 'TTS synthesis failed.', details: err?.message, fallback: true });
  }
});

// Endpoint: Dual-Speaker Natural Human Dialogue Synthesis (Gemini 3.8 Flash TTS)
// Produces 24kHz conversational human WAV audio with two distinct speakers (US or UK accent)
app.post('/api/ai/synthesize-dialogue', async (req, res) => {
  try {
    const { lines, accent = 'US' } = req.body;
    if (!Array.isArray(lines) || lines.length === 0) {
      return res.status(400).json({ error: 'Dialogue lines array is required.' });
    }

    const sanitizedLines = lines
      .filter((l: any) => l && typeof l.text === 'string' && l.text.trim().length > 0)
      .slice(0, 8)
      .map((l: any, idx: number) => ({
        speaker: (l.speaker && String(l.speaker).trim()) || (idx % 2 === 0 ? 'Maya' : 'Leo'),
        text: String(l.text).trim()
      }));

    if (sanitizedLines.length === 0) {
      return res.status(400).json({ error: 'At least one non-empty dialogue line is required.' });
    }

    const uniqueSpeakers = Array.from(new Set(sanitizedLines.map((l) => l.speaker)));
    const speakerA = uniqueSpeakers[0] || 'Maya';
    const speakerB = uniqueSpeakers[1] || (speakerA === 'Leo' ? 'Maya' : 'Leo');

    const isUK = accent === 'UK';
    const cacheKey = `dlg_${accent}_${sanitizedLines.map((l) => `${l.speaker}:${l.text.toLowerCase()}`).join('|')}`;
    const cachedAudio = serverAudioCache.get(cacheKey);
    if (cachedAudio) {
      return res.json({
        success: true,
        audioBase64: cachedAudio,
        format: 'audio/wav',
        accent,
        fromCache: true
      });
    }

    if (!ai) {
      return res.status(503).json({ error: 'Gemini AI not initialized.', fallback: true });
    }

    const styleA = isUK
      ? 'Warm, cheerful, natural human British English female speaker having an everyday conversation'
      : 'Warm, cheerful, natural human American English female speaker having an everyday conversation';
    const styleB = isUK
      ? 'Friendly, expressive, natural human British English male speaker having an everyday conversation'
      : 'Friendly, expressive, natural human American English male speaker having an everyday conversation';

    const parts = sanitizedLines.map((line, idx) => {
      const mappedSpeaker = line.speaker === speakerA ? speakerA : idx % 2 === 1 && uniqueSpeakers.length === 1 ? speakerB : (line.speaker === speakerB ? speakerB : speakerA);
      return {
        text: `${mappedSpeaker}: ${line.text}`,
        speechMetadata: {
          speaker: mappedSpeaker,
          style: mappedSpeaker === speakerA ? styleA : styleB,
        },
      };
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash-tts',
      contents: [
        {
          role: 'user',
          parts,
        },
      ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          multiSpeakerVoiceConfig: {
            speakerVoiceConfigs: [
              {
                speaker: speakerA,
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: 'Kore' },
                },
              },
              {
                speaker: speakerB,
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: 'Puck' },
                },
              },
            ],
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      return res.status(500).json({ error: 'No dialogue audio generated.', fallback: true });
    }

    if (serverAudioCache.size < 400) {
      serverAudioCache.set(cacheKey, base64Audio);
    }

    return res.json({
      success: true,
      audioBase64: base64Audio,
      format: 'audio/wav',
      accent,
    });
  } catch (err: any) {
    const isRateLimit =
      err?.status === 429 ||
      err?.message?.includes('429') ||
      err?.message?.includes('quota') ||
      err?.message?.includes('RESOURCE_EXHAUSTED');

    if (isRateLimit) {
      console.warn('[Dialogue TTS API] Free tier quota reached. Client will use dual-voice natural SpeechSynthesis.');
      return res.status(429).json({
        error: 'Free tier TTS quota limit reached. Using dual-voice SpeechSynthesis fallback.',
        fallback: true,
        retryAfter: 30
      });
    }

    console.error('Dialogue TTS error:', err?.message || err);
    return res.status(500).json({ error: 'Dialogue TTS failed.', details: err?.message, fallback: true });
  }
});

// Deterministic goal analyzer fallback (mirrors client goalAnalyzer rules)
function analyzeLearnerGoalFallback(
  ageGroup: string,
  customGoalNote: string,
  learningStyle: string = 'balanced'
) {
  const text = (customGoalNote || '').toLowerCase();
  const wantsRetrieval = /retriev|recall|remember|forget|word-finding|speaking.*writ|oral.*writ/.test(text);
  const wantsSpelling = /spell|orthograph|silent letter|double|suffix|phonetic trap/.test(text);
  const wantsPhonics = /phonic|blend|digraph|sound out|decode|letter sound|alphabet|pre-reader/.test(text);
  const wantsWriting = /writ|essay|paragraph|story|recount|grammar|verb|sentence|draft/.test(text);
  const wantsListening = /listen|audio|podcast|pronounc|accent|hear|comprehension|speak|fluen/.test(text);
  const wantsAcademic = /ielts|toefl|academic|college|university|work|business|professional|precision|collocation/.test(text);

  let difficultyTier: 'early' | 'elementary' | 'intermediate' | 'advanced' = 'elementary';
  if (ageGroup === '3-7' || ageGroup === '3-6') difficultyTier = 'early';
  else if (ageGroup === '7-11' || ageGroup === '7-10') difficultyTier = 'elementary';
  else if (ageGroup === '11-13') difficultyTier = wantsAcademic ? 'advanced' : 'intermediate';
  else if (ageGroup === '14-17' || ageGroup === '18+') difficultyTier = wantsPhonics ? 'intermediate' : 'advanced';

  const tags: string[] = [];
  let primaryFocus = 'Balanced Literacy & Vocabulary';
  let sharedPatternSummary =
    'Combines visual flashcards, audio-synced stories, adaptive spelling drills, and guided writing.';
  let recommendedModuleOrder: string[] = [
    'word-explorer',
    'reading-hub',
    'spelling-lab',
    'listen-read',
    'grammar-hub',
    'podcast-dictation',
    'dialogues',
    'diagraph-blending',
    'subway-game',
    'writing-studio',
  ];

  if (wantsAcademic || ageGroup === '18+' || (ageGroup === '14-17' && !wantsPhonics)) {
    tags.push(wantsAcademic || ageGroup === '18+' ? 'Academic & IELTS Vocabulary' : 'Precision Vocabulary');
    if (wantsWriting || wantsAcademic) tags.push('Structured Writing');
    if (wantsRetrieval || wantsSpelling) tags.push('Active Word Retrieval');
    if (wantsListening) tags.push('Listening & Pronunciation');
    if (tags.length < 3) tags.push('Collocations & Nuance');
    primaryFocus = wantsAcademic
      ? 'Academic / IELTS Vocabulary & Writing'
      : 'Fluency, Collocations & Writing Precision';
    sharedPatternSummary =
      'Adapts Word Cards with collocations, register nuance, and spelling traps; prioritizes active recall, Podcast & Dictation, Grammar Hub, and structured writing feedback.';
    recommendedModuleOrder = [
      'word-explorer',
      'writing-studio',
      'podcast-dictation',
      'grammar-hub',
      'spelling-lab',
      'dialogues',
      'listen-read',
      'subway-game',
      'diagraph-blending',
    ];
  } else if (wantsRetrieval || (wantsSpelling && wantsWriting)) {
    tags.push('Word Retrieval', 'Spelling Accuracy');
    if (wantsWriting) tags.push('Writing Fluency');
    if (wantsListening) tags.push('Oral-to-Written Bridge');
    primaryFocus = 'Word Retrieval & Spelling';
    sharedPatternSummary =
      'Bridges strong spoken fluency to written spelling using meaning-to-word retrieval drills, Grammar Hub clarity, Podcast dictation, and guided writing checks.';
    recommendedModuleOrder = [
      'spelling-lab',
      'writing-studio',
      'word-explorer',
      'grammar-hub',
      'podcast-dictation',
      'listen-read',
      'dialogues',
      'subway-game',
      'diagraph-blending',
    ];
  } else if (ageGroup === '3-7' || ageGroup === '3-6' || wantsPhonics) {
    tags.push('Phonics & Letter Sounds', 'Picture Vocabulary', 'Listening Readiness');
    primaryFocus = 'Phonics & Picture Vocabulary';
    sharedPatternSummary =
      'Emphasizes large visual/audio word cards, blend & digraph sound training, illustrated Storyberries books, Dialogues, and playful letter tiles.';
    recommendedModuleOrder = [
      'diagraph-blending',
      'word-explorer',
      'listen-read',
      'dialogues',
      'spelling-lab',
      'subway-game',
      'grammar-hub',
      'podcast-dictation',
      'writing-studio',
    ];
  } else {
    tags.push('Everyday Vocabulary', 'Guided Spelling', 'Reading Fluency');
    primaryFocus = 'Everyday Vocabulary & Spelling Patterns';
    sharedPatternSummary =
      'Balances picture-rich Word Cards and storybooks with Grammar Hub, Dialogues, shuffled letter tiles, and Word Dash practice.';
  }

  if (learningStyle === 'auditory') {
    recommendedModuleOrder = ['podcast-dictation', ...recommendedModuleOrder.filter((m) => m !== 'podcast-dictation')];
  } else if (learningStyle === 'visual') {
    recommendedModuleOrder = ['word-explorer', ...recommendedModuleOrder.filter((m) => m !== 'word-explorer')];
  } else if (learningStyle === 'interactive') {
    const rest = recommendedModuleOrder.filter((m) => m !== 'subway-game');
    recommendedModuleOrder = [rest[0], 'subway-game', ...rest.slice(1)];
  }

  return {
    isLiveAI: false,
    analyzedBy: 'rules',
    detectedFocusTags: Array.from(new Set(tags)).slice(0, 4),
    primaryFocus,
    sharedPatternSummary,
    recommendedModuleOrder,
    difficultyTier,
  };
}

// Endpoint: AI + Rule-Based Learner Goal Analyzer
app.post('/api/ai/analyze-learner-goal', async (req, res) => {
  try {
    const rawAgeGroup = String(req.body?.ageGroup || '7-11').trim();
    const mappedAgeGroup = rawAgeGroup === '3-6' ? '3-7' : rawAgeGroup === '7-10' ? '7-11' : rawAgeGroup;
    const validAgeGroups = ['3-7', '7-11', '11-13', '14-17', '18+'];
    const ageGroup = validAgeGroups.includes(mappedAgeGroup) ? mappedAgeGroup : '7-11';
    const customGoalNote = String(req.body?.customGoalNote || '').trim();
    const learningStyle = String(req.body?.learningStyle || 'balanced').trim();

    if (!customGoalNote) {
      return res.status(400).json({ error: 'Learner goal description is required.' });
    }

    const fallbackResult = analyzeLearnerGoalFallback(ageGroup, customGoalNote, learningStyle);

    if (!ai) {
      return res.json(fallbackResult);
    }

    const prompt = `Analyze this English learner profile and return a structured LearningFocusProfile.
Age Band: ${ageGroup}
Learning Style Preference: ${learningStyle}
Learner Goal & Description: "${customGoalNote.slice(0, 800)}"

Valid module IDs for recommendedModuleOrder (include all 9 ordered from highest priority to lowest):
["listen-read", "podcast-dictation", "dialogues", "word-explorer", "grammar-hub", "diagraph-blending", "spelling-lab", "subway-game", "writing-studio"]

Valid difficultyTier values: "early" | "elementary" | "intermediate" | "advanced".
Rules:
- Keep all core features accessible; recommendedModuleOrder just prioritizes them.
- For learners with strong oral/speaking skills who struggle with word retrieval or spelling in writing, prioritize "spelling-lab", "writing-studio", "word-explorer", and "grammar-hub" with tags like "Word Retrieval", "Spelling Accuracy", "Writing Fluency".
- For ages 3-7 (Dasher) or early phonics beginners, use difficultyTier "early" and prioritize "diagraph-blending", "word-explorer", "listen-read".
- For 14-17 or 18+ IELTS/academic/adult learners, use difficultyTier "advanced" (unless beginner) and include academic/collocation/precision focus tags.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction:
          'You are an expert English literacy curriculum designer mapping learner age and natural-language goals into adaptive WordWise learning profiles.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            detectedFocusTags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '2 to 4 short normalized focus area tags.',
            },
            primaryFocus: {
              type: Type.STRING,
              description: 'The #1 concise focus title (2-5 words).',
            },
            sharedPatternSummary: {
              type: Type.STRING,
              description: '1-2 sentence explanation of what the learner needs most and how WordWise adapts.',
            },
            recommendedModuleOrder: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'All 9 WordWise module IDs ordered by priority for this learner.',
            },
            difficultyTier: {
              type: Type.STRING,
              description: 'One of: early, elementary, intermediate, advanced.',
            },
          },
          required: [
            'detectedFocusTags',
            'primaryFocus',
            'sharedPatternSummary',
            'recommendedModuleOrder',
            'difficultyTier',
          ],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    const validModules = [
      'listen-read',
      'reading-hub',
      'podcast-dictation',
      'dialogues',
      'word-explorer',
      'grammar-hub',
      'diagraph-blending',
      'spelling-lab',
      'subway-game',
      'writing-studio',
    ];
    const validTiers = ['early', 'elementary', 'intermediate', 'advanced'];
    const ordered: string[] = Array.isArray(parsed.recommendedModuleOrder)
      ? parsed.recommendedModuleOrder.filter((m: unknown) =>
          validModules.includes(String(m))
        )
      : [];
    for (const m of validModules) {
      if (!ordered.includes(m)) ordered.push(m);
    }

    return res.json({
      isLiveAI: true,
      analyzedBy: 'ai',
      detectedFocusTags:
        Array.isArray(parsed.detectedFocusTags) && parsed.detectedFocusTags.length > 0
          ? parsed.detectedFocusTags.slice(0, 4)
          : fallbackResult.detectedFocusTags,
      primaryFocus:
        typeof parsed.primaryFocus === 'string' && parsed.primaryFocus.trim()
          ? parsed.primaryFocus.trim()
          : fallbackResult.primaryFocus,
      sharedPatternSummary:
        typeof parsed.sharedPatternSummary === 'string' && parsed.sharedPatternSummary.trim()
          ? parsed.sharedPatternSummary.trim()
          : fallbackResult.sharedPatternSummary,
      recommendedModuleOrder: ordered,
      difficultyTier: validTiers.includes(parsed.difficultyTier)
        ? parsed.difficultyTier
        : fallbackResult.difficultyTier,
    });
  } catch (err: any) {
    console.error('Analyze learner goal error:', err?.message || err);
    const ageGroup = String(req.body?.ageGroup || '7-11');
    const customGoalNote = String(req.body?.customGoalNote || '');
    const learningStyle = String(req.body?.learningStyle || 'balanced');
    return res.json(analyzeLearnerGoalFallback(ageGroup, customGoalNote, learningStyle));
  }
});

// Live YouTube Channel Feed Connector (uses official public YouTube RSS feeds — no API key required)
app.get('/api/youtube/channel-videos', async (req, res) => {
  try {
    const channelId = String(req.query.channelId || '').trim();
    const channelName = String(req.query.channelName || 'Connected YouTube Channel').trim();
    const channelKey = String(req.query.channelKey || channelId).trim();
    const cefrBand = String(req.query.cefrBand || 'B1-B2').trim();
    const validCefr = ['A1-A2', 'B1-B2', 'C1-C2'].includes(cefrBand) ? cefrBand : 'B1-B2';

    if (!/^UC[\w-]{10,}$/.test(channelId)) {
      return res.status(400).json({ error: 'Valid YouTube channelId (UC...) is required.' });
    }

    const rssUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`;
    const rssRes = await fetch(rssUrl, {
      headers: {
        'User-Agent': 'WordWise-Educational-Client/1.0',
        'Accept': 'application/atom+xml,application/xml,text/xml',
      },
    });

    if (!rssRes.ok) {
      return res.status(502).json({ error: `YouTube feed returned ${rssRes.status}` });
    }

    const xml = await rssRes.text();
    const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)];
    const decodeXml = (s: string) =>
      s
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .trim();

    const parsedVideos: any[] = [];
    for (const m of entries) {
      const block = m[1];
      const videoId = block.match(/<yt:videoId>(.*?)<\/yt:videoId>/)?.[1]?.trim();
      const rawTitle = block.match(/<title>([\s\S]*?)<\/title>/)?.[1] || '';
      const published = block.match(/<published>(.*?)<\/published>/)?.[1]?.trim() || '';
      const rawDesc = block.match(/<media:description>([\s\S]*?)<\/media:description>/)?.[1] || '';
      if (!videoId) continue;
      const title = decodeXml(rawTitle);
      // Skip non-English Cyrillic/Vietnamese stream titles or Shorts tags on mixed channels
      if (/[\u0400-\u04FF]/.test(title) || /sự kiện trực tiếp/i.test(title) || /#shorts/i.test(title)) {
        continue;
      }
      const descSnippet = decodeXml(rawDesc).split(/\n+/).slice(0, 2).join(' ').slice(0, 220);
      const firstWord =
        title
          .toLowerCase()
          .replace(/[^a-z\s]/g, ' ')
          .split(/\s+/)
          .find((w) => w.length >= 4 && !['with', 'that', 'this', 'from', 'your', 'about', 'story', 'english'].includes(w)) ||
        'story';

      parsedVideos.push({
        id: `vid_live_${channelKey}_${videoId}`,
        title,
        videoUrl: `https://www.youtube.com/watch?v=${videoId}`,
        posterImage: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        durationLabel: 'YouTube',
        theme: 'School & Learning',
        cefrBand: validCefr,
        channelName,
        channelId: channelKey,
        channelUrl: `https://www.youtube.com/channel/${channelId}`,
        publishedAt: published,
        targetTrack: 'all',
        ageGroups:
          validCefr === 'A1-A2'
            ? ['3-7', '7-11']
            : validCefr === 'B1-B2'
            ? ['11-13', '14-17']
            : ['14-17', '18+'],
        description: descSnippet || `${channelName} story synced live from YouTube (${validCefr}).`,
        keyVocab: [
          {
            word: firstWord,
            meaning: `Key vocabulary word highlighted in "${title}".`,
            example: `Listen for "${firstWord}" while watching this ${channelName} episode.`,
          },
        ],
        syncedCaptions: [
          {
            id: `live_c1_${videoId}`,
            startSec: 0,
            endSec: 6,
            text: `Live YouTube story from ${channelName}: "${title}".`,
          },
          {
            id: `live_c2_${videoId}`,
            startSec: 6,
            endSec: 12,
            text: descSnippet || `Listen for "${firstWord}", main characters, and key story details.`,
          },
        ],
        comprehensionQuestions: [
          {
            id: `live_q1_${videoId}`,
            prompt: `Who are the main speakers or characters in "${title}"?`,
            type: 'short-answer',
            correctAnswer: firstWord,
            keywords: [firstWord, 'character', 'story', 'narrator', 'they', 'he', 'she'],
            hint: `Think about the narrator or characters featured in ${channelName}.`,
          },
        ],
        focusPrompts: [
          { timeLabel: '0:30', prompt: `Listen for how ${channelName} introduces the setting and characters.` },
          { timeLabel: '1:30', prompt: `Notice any clear target words like "${firstWord}" in natural context.` },
        ],
        pauseAndSpell: {
          word: firstWord,
          hint: `Word featured in "${title}".`,
          sentence: `We practiced hearing and spelling _____ from this story.`,
        },
      });
    }

    return res.json({
      success: true,
      channelId,
      channelName,
      count: parsedVideos.length,
      videos: parsedVideos.slice(0, 15),
    });
  } catch (err: any) {
    console.error('YouTube channel sync error:', err?.message || err);
    return res.status(500).json({ error: 'Unable to reach YouTube feed right now.' });
  }
});

// Live YouTube Single Video oEmbed Lookup (resolves real title & channel when pasting a URL)
app.get('/api/youtube/video-info', async (req, res) => {
  try {
    const rawUrl = String(req.query.url || '').trim();
    if (!rawUrl) {
      return res.status(400).json({ error: 'YouTube URL is required.' });
    }
    const oembedRes = await fetch(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(rawUrl)}&format=json`
    );
    if (!oembedRes.ok) {
      return res.status(oembedRes.status).json({ error: 'Video unavailable or embedding disabled.' });
    }
    const data: any = await oembedRes.json();
    return res.json({
      success: true,
      title: data.title || '',
      authorName: data.author_name || '',
      authorUrl: data.author_url || '',
      thumbnailUrl: data.thumbnail_url || '',
    });
  } catch (err: any) {
    return res.status(500).json({ error: 'Unable to fetch video details from YouTube.' });
  }
});

// Deterministic reading alignment helper (Levenshtein + phonetic closeness)
function normalizeReadingToken(raw: string): string {
  return raw.toLowerCase().replace(/[^a-z0-9']/g, '').trim();
}

function tokenEditDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const dp: number[] = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[b.length];
}

function buildPronunciationTipForWord(target: string, spoken?: string): string {
  const w = target.toLowerCase();
  if (w.endsWith('ed')) {
    return `Be sure to voice the "-ed" ending clearly in "${target}" so listeners hear past tense.`;
  }
  if (w.endsWith('s') || w.endsWith('es')) {
    return `Crisply finish the final "-s" sound in "${target}"${spoken ? ` (heard closer to "${spoken}")` : ''}.`;
  }
  if (w.includes('th')) {
    return `Place your tongue lightly behind your top teeth for the "th" sound in "${target}".`;
  }
  if (w.includes('gh')) {
    return `Remember the "gh" spelling rule in "${target}" (like /f/ in "laughed" or silent in "bright").`;
  }
  if (w.length >= 7) {
    return `Slow down slightly to give every syllable in "${target}" equal clarity${spoken ? ` (heard "${spoken}")` : ''}.`;
  }
  return spoken
    ? `Articulate "${target}" distinctly—your voice sounded close to "${spoken}".`
    : `Take a steady breath and pronounce every consonant and vowel in "${target}".`;
}

function evaluateReadingDeterministically(
  targetText: string,
  transcript: string,
  studentName: string = 'Learner'
) {
  const targetDisplayTokens = targetText.trim().split(/\s+/).filter(Boolean);
  const spokenNormTokens = transcript
    .trim()
    .split(/\s+/)
    .map(normalizeReadingToken)
    .filter(Boolean);

  const wordAnalysis: {
    word: string;
    normalized: string;
    status: 'accurate' | 'missed' | 'pronunciation';
    spokenAs?: string;
    tip?: string;
  }[] = [];

  const missedWords: string[] = [];
  const pronunciationIssues: { word: string; spokenAs?: string; tip: string }[] = [];

  let cursor = 0;
  let accurateCount = 0;
  let closeCount = 0;

  for (const displayWord of targetDisplayTokens) {
    const norm = normalizeReadingToken(displayWord);
    if (!norm) {
      wordAnalysis.push({ word: displayWord, normalized: '', status: 'accurate' });
      continue;
    }

    // Search a forward window inside spoken tokens for exact match
    let matchedIdx = -1;
    const windowEnd = Math.min(spokenNormTokens.length, cursor + 5);
    for (let j = cursor; j < windowEnd; j++) {
      if (spokenNormTokens[j] === norm) {
        matchedIdx = j;
        break;
      }
    }

    if (matchedIdx !== -1) {
      accurateCount += 1;
      wordAnalysis.push({
        word: displayWord,
        normalized: norm,
        status: 'accurate',
      });
      cursor = matchedIdx + 1;
      continue;
    }

    // Check near-match / possible mispronunciation or dropped suffix around cursor
    let bestNearIdx = -1;
    let bestDist = Infinity;
    for (let j = Math.max(0, cursor - 1); j < Math.min(spokenNormTokens.length, cursor + 3); j++) {
      const candidate = spokenNormTokens[j];
      const dist = tokenEditDistance(norm, candidate);
      const maxAllowed = norm.length <= 4 ? 1 : Math.max(2, Math.floor(norm.length * 0.4));
      if (dist <= maxAllowed && dist < bestDist) {
        bestDist = dist;
        bestNearIdx = j;
      }
    }

    if (bestNearIdx !== -1) {
      const heard = spokenNormTokens[bestNearIdx];
      const tip = buildPronunciationTipForWord(displayWord.replace(/[.,!?;:"'()]/g, ''), heard);
      closeCount += 1;
      pronunciationIssues.push({
        word: displayWord.replace(/[.,!?;:"'()]/g, ''),
        spokenAs: heard,
        tip,
      });
      wordAnalysis.push({
        word: displayWord,
        normalized: norm,
        status: 'pronunciation',
        spokenAs: heard,
        tip,
      });
      cursor = bestNearIdx + 1;
    } else {
      const cleanWord = displayWord.replace(/[.,!?;:"'()]/g, '');
      missedWords.push(cleanWord);
      wordAnalysis.push({
        word: displayWord,
        normalized: norm,
        status: 'missed',
        tip: `Notice "${cleanWord}" in this sentence and speak it aloud at a comfortable pace.`,
      });
    }
  }

  const totalCount = Math.max(1, targetDisplayTokens.filter((w) => normalizeReadingToken(w)).length);
  const readingAccuracy = Math.round(((accurateCount + closeCount * 0.65) / totalCount) * 100);
  const pronunciationAccuracy = Math.round(((accurateCount + closeCount * 0.35) / totalCount) * 100);
  const overallScore = Math.max(
    0,
    Math.min(100, Math.round(readingAccuracy * 0.5 + pronunciationAccuracy * 0.5))
  );
  const ratingBadge: 'Great Job' | 'Good' | 'Needs Practice' =
    overallScore >= 85 ? 'Great Job' : overallScore >= 65 ? 'Good' : 'Needs Practice';

  const firstName = (studentName || 'Learner').split(' ')[0];
  const topMissed = missedWords.slice(0, 3);
  const topPron = pronunciationIssues.slice(0, 3).map((p) => p.word);

  let teacherFeedbackText = '';
  let teacherFeedbackSpokenScript = '';

  if (topMissed.length === 0 && topPron.length === 0) {
    teacherFeedbackText = `Wonderful reading, ${firstName}! You articulated every single word accurately with smooth, natural pacing. Try adding a tiny bit more rise-and-fall expression on key descriptive words as you move to the next part.`;
    teacherFeedbackSpokenScript = `Great job, ${firstName}! You read every word smoothly and clearly. Keep up that confident voice as you continue!`;
  } else {
    const partsNotice: string[] = [];
    if (topPron.length > 0) {
      partsNotice.push(
        `slowing down slightly for pronunciation clarity on ${topPron.map((w) => `"${w}"`).join(', ')}`
      );
    }
    if (topMissed.length > 0) {
      partsNotice.push(
        `catching missed words such as ${topMissed.map((w) => `"${w}"`).join(', ')}`
      );
    }
    const improvementClause = partsNotice.join(' and ');
    const leadPraise = overallScore >= 80 ? `Great job, ${firstName}!` : overallScore >= 60 ? `Good effort, ${firstName}!` : `Nice start, ${firstName}!`;
    teacherFeedbackText = `${leadPraise} Your voice has a warm, steady flow. However, you can improve your pronunciation and reading accuracy by ${improvementClause}. Notice how pausing briefly at punctuation helps every ending sound come through crisply.`;
    teacherFeedbackSpokenScript = `${leadPraise} However, you can improve your pronunciation or reading by ${improvementClause}. Tap any highlighted red word to hear it clearly, then try reading again!`;
  }

  return {
    isLiveAI: false,
    overallScore,
    readingAccuracy,
    pronunciationAccuracy,
    ratingBadge,
    transcript,
    wordAnalysis,
    missedWords,
    pronunciationIssues,
    teacherFeedbackText,
    teacherFeedbackSpokenScript,
    naturalConversationTip:
      pronunciationIssues[0]?.tip ||
      'Keep your shoulders relaxed, breathe at commas, and give final consonant sounds a crisp finish.',
  };
}

// Endpoint: AI Pronunciation & Reading Accuracy Evaluator (Gemini Audio + Transcript Analysis)
app.post('/api/ai/evaluate-reading', async (req, res) => {
  try {
    const {
      targetText,
      transcript = '',
      audioBase64 = '',
      audioMimeType = 'audio/webm',
      accent = 'US',
      ageGroup = '7-11',
      studentName = 'Learner',
      partTitle = '',
    } = req.body || {};

    if (!targetText || typeof targetText !== 'string' || !targetText.trim()) {
      return res.status(400).json({ error: 'Target passage text is required.' });
    }

    const trimmedTranscript = String(transcript || '').trim();
    const trimmedAudio = String(audioBase64 || '').trim();

    if (!trimmedTranscript && !trimmedAudio) {
      return res.status(400).json({
        error: 'No spoken speech or audio recording was detected. Please press Speak Now and read aloud.',
      });
    }

    if (!ai) {
      if (!trimmedTranscript) {
        return res.status(400).json({
          error:
            'Speech recognition transcript was empty and live AI audio analysis is not active. Try typing what you said or use a browser with microphone speech recognition.',
        });
      }
      return res.json(evaluateReadingDeterministically(targetText, trimmedTranscript, studentName));
    }

    const prompt = `You are a world-class, warm, encouraging English Speaking & Conversation Coach evaluating a learner reading aloud.

Learner First Name: ${(String(studentName) || 'Learner').split(' ')[0]}
Learner Age Band: ${ageGroup}
Target Accent Reference: ${accent === 'UK' ? 'British English (RP)' : 'American English (General American)'}
Passage Part: ${partTitle || 'Reading Passage'}
TARGET PASSAGE TEXT:
"""${targetText.trim()}"""

${trimmedTranscript ? `BROWSER SPEECH-TO-TEXT TRANSCRIPT:\n"""${trimmedTranscript}"""` : 'NO BROWSER TRANSCRIPT PROVIDED — transcribe directly from the attached audio.'}

INSTRUCTIONS:
1. Evaluate EVERY word in TARGET PASSAGE TEXT in exact order and label each word's status as:
   - "accurate": clearly spoken / matched cleanly.
   - "missed": skipped or omitted by the reader.
   - "pronunciation": spoken with noticeable mispronunciation, dropped ending (-ed, -s, -ing), blended consonant slip (e.g. "fog" for "frog"), or vowel distortion.
2. Calculate realistic integers (0-100) for readingAccuracy, pronunciationAccuracy, and overallScore, plus ratingBadge ("Great Job" | "Good" | "Needs Practice").
3. Return the cleaned transcript of what the learner actually said.
4. Provide actionable, encouraging pro speaking teacher feedback:
   - teacherFeedbackText: 2-3 specific sentences naming exact missed/mispronounced words, explaining WHY the mouth/tongue/ending sound adjusts, and encouraging conversation confidence.
   - teacherFeedbackSpokenScript: Natural 2-sentence spoken teacher message starting like "Great job! However, you can improve your pronunciation or reading by..." (or "Good effort! ...").
   - naturalConversationTip: 1 practical tip for sounding smooth and natural in real conversation.

Return ONLY valid JSON matching the schema.`;

    const parts: any[] = [];
    if (trimmedAudio) {
      parts.push({
        inlineData: {
          mimeType: String(audioMimeType || 'audio/webm').split(';')[0],
          data: trimmedAudio,
        },
      });
    }
    parts.push({ text: prompt });

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: trimmedAudio ? { parts } : prompt,
      config: {
        systemInstruction:
          'You are an expert English pronunciation and fluency coach giving accurate word-level alignment and warm conversation feedback.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallScore: { type: Type.INTEGER },
            readingAccuracy: { type: Type.INTEGER },
            pronunciationAccuracy: { type: Type.INTEGER },
            ratingBadge: { type: Type.STRING },
            transcript: { type: Type.STRING },
            wordStatuses: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  targetWord: { type: Type.STRING },
                  status: { type: Type.STRING },
                  spokenAs: { type: Type.STRING },
                  tip: { type: Type.STRING },
                },
                required: ['targetWord', 'status'],
              },
            },
            missedWords: { type: Type.ARRAY, items: { type: Type.STRING } },
            pronunciationIssues: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  word: { type: Type.STRING },
                  spokenAs: { type: Type.STRING },
                  tip: { type: Type.STRING },
                },
                required: ['word', 'tip'],
              },
            },
            teacherFeedbackText: { type: Type.STRING },
            teacherFeedbackSpokenScript: { type: Type.STRING },
            naturalConversationTip: { type: Type.STRING },
          },
          required: [
            'overallScore',
            'readingAccuracy',
            'pronunciationAccuracy',
            'ratingBadge',
            'transcript',
            'wordStatuses',
            'missedWords',
            'pronunciationIssues',
            'teacherFeedbackText',
            'teacherFeedbackSpokenScript',
            'naturalConversationTip',
          ],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    const rawTargetTokens = targetText.trim().split(/\s+/).filter(Boolean);
    const aiStatuses: any[] = Array.isArray(parsed.wordStatuses) ? parsed.wordStatuses : [];

    // Align AI word statuses cleanly back onto exact display tokens so every punctuation mark is preserved
    const alignedAnalysis = rawTargetTokens.map((displayWord, idx) => {
      const norm = normalizeReadingToken(displayWord);
      const match =
        aiStatuses[idx] &&
        normalizeReadingToken(String(aiStatuses[idx].targetWord || '')) === norm
          ? aiStatuses[idx]
          : aiStatuses.find(
              (item) => normalizeReadingToken(String(item.targetWord || '')) === norm
            );
      const rawStatus = match?.status;
      const status: 'accurate' | 'missed' | 'pronunciation' =
        rawStatus === 'missed'
          ? 'missed'
          : rawStatus === 'pronunciation'
          ? 'pronunciation'
          : 'accurate';
      return {
        word: displayWord,
        normalized: norm,
        status,
        spokenAs: typeof match?.spokenAs === 'string' ? match.spokenAs : undefined,
        tip: typeof match?.tip === 'string' ? match.tip : undefined,
      };
    });

    const clampScore = (v: unknown, def: number) =>
      typeof v === 'number' && Number.isFinite(v)
        ? Math.max(0, Math.min(100, Math.round(v)))
        : def;

    const overallScore = clampScore(parsed.overallScore, 80);
    const validBadge =
      parsed.ratingBadge === 'Great Job' ||
      parsed.ratingBadge === 'Good' ||
      parsed.ratingBadge === 'Needs Practice'
        ? parsed.ratingBadge
        : overallScore >= 85
        ? 'Great Job'
        : overallScore >= 65
        ? 'Good'
        : 'Needs Practice';

    return res.json({
      isLiveAI: true,
      overallScore,
      readingAccuracy: clampScore(parsed.readingAccuracy, overallScore),
      pronunciationAccuracy: clampScore(parsed.pronunciationAccuracy, overallScore),
      ratingBadge: validBadge,
      transcript: String(parsed.transcript || trimmedTranscript || '').trim(),
      wordAnalysis: alignedAnalysis,
      missedWords: Array.isArray(parsed.missedWords)
        ? parsed.missedWords.map(String)
        : alignedAnalysis.filter((w) => w.status === 'missed').map((w) => w.word),
      pronunciationIssues: Array.isArray(parsed.pronunciationIssues)
        ? parsed.pronunciationIssues
        : [],
      teacherFeedbackText: String(parsed.teacherFeedbackText || '').trim(),
      teacherFeedbackSpokenScript: String(parsed.teacherFeedbackSpokenScript || '').trim(),
      naturalConversationTip: String(parsed.naturalConversationTip || '').trim(),
    });
  } catch (err: any) {
    console.error('Evaluate reading error:', err?.message || err);
    const trimmedTranscript = String(req.body?.transcript || '').trim();
    if (trimmedTranscript && typeof req.body?.targetText === 'string') {
      const deterministic = evaluateReadingDeterministically(
        req.body.targetText,
        trimmedTranscript,
        req.body?.studentName
      );
      return res.json({
        ...deterministic,
        apiNotice:
          err?.status === 429
            ? 'Live AI rate limit reached; showing instant transcript alignment.'
            : 'Used instant word alignment while live AI was unavailable.',
      });
    }
    return res.status(502).json({
      error:
        err?.message ||
        'Unable to evaluate reading audio right now. Check Settings > Secrets for your Gemini API key or retry.',
    });
  }
});

// Setup Vite middleware in dev or static files in production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`WordWise AI platform running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
