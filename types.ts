export type Page = 
  'home' 
  | 'vocabulary' 
  | 'grammar' 
  | 'quiz' 
  | 'ai-practice' 
  | 'music' 
  | 'flashcard' 
  | 'games' 
  | 'fruit-match' 
  | 'settings' 
  | 'word-match-game'
  | 'announcements'
  | 'grammar-exercise'
  | 'reading'
  | 'pronunciation-practice'
  | 'stats'
  | 'ai-conversation';

export interface VocabularyItem {
  word: string;
  meaning: string;
  example: string;
}

export interface VocabularyTopic {
  id: string;
  name: string;
  items: VocabularyItem[];
}

export interface PhrasalVerbItem {
  verb: string;
  meaning: string;
  example: string;
}

export interface PhrasalVerbTopic {
  id: string;
  name: string;
  items: PhrasalVerbItem[];
}

export interface CollocationItem {
  collocation: string;
  meaning: string;
  example: string;
}

export interface CollocationTopic {
  id: string;
  name: string;
  items: CollocationItem[];
}

export interface GrammarExample {
  sentence: string;
  type: string;
}

export interface ExerciseQuestion {
  q: string;
  a: string;
  options: string[];
}

export interface GrammarExercise {
  questions: ExerciseQuestion[];
}

export interface GrammarLessonContent {
  title: string;
  theory: string;
  examples: GrammarExample[];
  tips: string;
}

export interface GrammarLesson {
  id: string;
  name: string;
  content: GrammarLessonContent;
  exercise: GrammarExercise;
}

export interface CommunicationPhrase {
  english: string;
  vietnamese: string;
}

export interface CommunicationTopic {
  id: string;
  name: string;
  phrases: CommunicationPhrase[];
}

export interface QuizQuestion {
  q: string;
  a: string;
  options?: string[];
}

export interface Quiz {
  id: string;
  name: string;
  type: 'vocabulary' | 'grammar' | 'fill_in_blank';
  questions: QuizQuestion[];
}

export interface AIPracticeHistoryItem {
    original: string;
    correction: string;
    timestamp: number;
}

export interface UserProgress {
  level: number;
  xp: number;
  progress: {
    [topicId: string]: {
      learned: number;
      learnedWords: { [wordIndex: string]: boolean };
    };
  };
  ttsVoice: 'en-US' | 'en-GB';
  interfaceMode: 'mobile' | 'desktop';
  dailyGoal: number;
  streak: number;
  lastStudiedDate: string | null;
  xpToday: number;
  fruitMatchLevel: 'easy' | 'medium' | 'hard';
  xpHistory: { date: string, xp: number }[];
  aiPracticeHistory: AIPracticeHistoryItem[];
}

export interface Song {
  title: string;
  artist: string;
  youtubeVideoId: string;
  lyrics: string;
}

export interface Announcement {
    id: number;
    title: string;
    date: string;
    content: string;
}

export interface Notification {
    id: number;
    message: string;
    type: 'success' | 'info' | 'error';
}

export interface ReadingArticle {
    id: string;
    title: string;
    level: 'Beginner' | 'Intermediate' | 'Advanced';
    content: string;
    questions: ExerciseQuestion[];
}
