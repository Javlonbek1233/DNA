export interface UserProfile {
  uid: string;
  displayName: string;
  credits: number;
  rank: string;
  unlockedGenes: string[];
  createdAt: string;
}

export interface Species {
  id: string;
  ownerId: string;
  name: string;
  description: string;
  dnaSequence: string;
  stats: {
    adaptability: number;
    intelligence: number;
    survival: number;
    energy: number;
  };
  traits: string[];
  imageUrl?: string;
  isPublic: boolean;
  createdAt: string;
}

export interface BattleRecord {
  id: string;
  players: string[];
  species: string[];
  status: 'waiting' | 'active' | 'completed';
  winnerId?: string;
  logs: string[];
  updatedAt: string;
}
