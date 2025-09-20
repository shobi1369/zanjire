// FIX: Added full content for types.ts, defining all necessary types for the application like GameState, GameStatus, UserProfile, etc. This resolves numerous "Cannot find name" and "is not a module" errors throughout the project.

export enum GameStatus {
  NOT_STARTED = 'NOT_STARTED',
  PLAYING = 'PLAYING',
  AWAITING_BANK_DECISION = 'AWAITING_BANK_DECISION',
  GAME_OVER = 'GAME_OVER',
}

export type GameMode = 'SOLO' | 'DUEL';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface DifficultySettings {
  timerDuration: number;
}

export interface Move {
  target: string;
  answer: string;
  score: number;
}

export interface AnswerFeedback {
  isValid: boolean;
  isRare: boolean;
  reason: string;
  message: string;
  nextTarget: string;
  score: number;
  rarityPercentage: number;
}

export interface GameState {
  status: GameStatus;
  mode: GameMode;
  scores: { p1: number; p2: number };
  bankedScore: number;
  chain: Move[];
  currentTarget: string;
  lastAnswerFeedback: AnswerFeedback | null;
  gameOverReason: string;
  currentPlayer: 1 | 2;
  isRisking: boolean;
  difficulty: Difficulty | null;
}

export interface DailyChallenge {
    target: string;
    description: string;
}

export interface GameConfig {
  $id: string;
  startingWords: Record<Difficulty, string[]>;
  difficultySettings: Record<Difficulty, DifficultySettings>;
  systemPrompt: string;
  duelTokenCost: number;
  dailyChallenge?: DailyChallenge;
}

export interface UserProfile {
  $id: string; // This will be the Appwrite document ID, same as userId
  userId: string; // Appwrite user ID
  username: string;
  tokens: number;
  isAdmin?: boolean;
}

export interface GameSession {
    $id: string;
    userId: string;
    mode: GameMode;
    finalScore: number;
    chainLength: number;
    moves: string; // JSON string of Move[]
    createdAt: string;
}

export interface BlogPost {
    $id: string;
    title: string;
    content: string;
    createdAt: string;
}

export interface Tournament {
    id: string;
    title: string;
    description: string;
    startDate: string;
    status: 'Upcoming' | 'Active' | 'Finished';
}

export interface AuthContextType {
    user: import('appwrite').Models.User<import('appwrite').Models.Preferences> | null;
    userProfile: UserProfile | null;
    isGuest: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    register: (email: string, password: string, name: string) => Promise<void>;
    loginAsGuest: () => void;
    isLoading: boolean;
}