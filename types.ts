export enum Gender {
  Male = '男性',
  Female = '女性',
  Other = '其他'
}

export interface UserProfile {
  age: number;
  gender: Gender;
  healthNeeds: string; // Changed from array to free text string
  knownHealthIssues: string; // New field
}

export interface SearchSource {
  title: string;
  uri: string;
}

export interface RecommendationResult {
  markdownText: string;
  sources: SearchSource[];
}

export type LoadingStep = 'idle' | 'analyzing' | 'searching' | 'compiling' | 'complete';