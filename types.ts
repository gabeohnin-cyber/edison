
export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}

export interface TrendMetric {
  topic: string;
  score: number;
}

export interface MetricDetail {
  value: number;
  label: string;
  color?: 'red' | 'orange' | 'green' | 'blue';
}

export interface MarketInsight {
  title: string;
  description: string;
  painPoints: MetricDetail;
  solutionGaps: MetricDetail;
  communities: {
    count: number;
    platformCount: number;
  };
  revenuePotential: MetricDetail;
  imagePrompt: string;
  imageUrl?: string;
}

export interface GeneratedReport {
  insights: MarketInsight[];
  globalTrends: TrendMetric[];
  rawGroundingChunks?: GroundingChunk[];
}

export enum AppState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}
