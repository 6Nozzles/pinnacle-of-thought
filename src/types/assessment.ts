export type SectionType = "IQ" | "Aptitude" | "Personality";

export type ReasoningDomain = "logical" | "numerical" | "pattern" | "verbal";

export type ClusterId =
  | "analytical"
  | "creative"
  | "technical"
  | "social"
  | "business"
  | "outdoor"
  | "medical"
  | "education"
  | "it_software"
  | "law_safety";

export type PersonalityTag =
  | "people"
  | "things"
  | "intro"
  | "extro"
  | "structure"
  | "flex"
  | "lead"
  | "support"
  | "logical"
  | "emotional"
  | "creative"
  | "practical"
  | "indoor"
  | "outdoor"
  | "fast"
  | "calm"
  | "solo"
  | "group"
  | "problem"
  | "helping";

export interface BaseQuestion {
  id: string;
  section: SectionType;
  text: string;
  options: string[];
}

export interface IQQuestion extends BaseQuestion {
  section: "IQ";
  domain: ReasoningDomain;
  correct: number;
  iqValue: number;
}

export interface AptitudeQuestion extends BaseQuestion {
  section: "Aptitude";
  weights: ClusterId[][];
}

export interface PersonalityQuestion extends BaseQuestion {
  section: "Personality";
  personality: PersonalityTag[];
}

export type AssessmentQuestion = IQQuestion | AptitudeQuestion | PersonalityQuestion;

export interface DomainResult {
  domain: ReasoningDomain;
  label: string;
  score: number;
  maxScore: number;
  strengths: string[];
  bestFields: string[];
  sampleRoles: string[];
}

export interface PersonalityAxisSummary {
  axis: string;
  label: string;
  description: string;
}

export interface RankedCluster {
  id: ClusterId;
  name: string;
  score: number;
  careers: string[];
}

export interface AssessmentResult {
  iqScore: number;
  maxIqScore: number;
  domains: DomainResult[];
  topDomain: DomainResult;
  personalityProfile: PersonalityAxisSummary[];
  rankedClusters: RankedCluster[];
  topClusters: RankedCluster[];
  tailoredSummary: string;
}