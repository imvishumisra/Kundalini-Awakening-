export interface Chakra {
  id: string;
  name: string;
  hindiName: string;
  mantra: string;
  color: string;
  element: string;
  location: string;
  description: string;
  effects: string[];
  petals: number;
  symbol: string;
}

export interface VideoGenerationState {
  status: 'idle' | 'loading' | 'completed' | 'error';
  videoUrl?: string;
  error?: string;
}
