// Mock data for the Morphogenic Drug Repurposing Engine

export interface AgentStatus {
  id: string;
  name: string;
  status: 'idle' | 'running' | 'completed';
  progress: number;
  description: string;
}

export const agents: AgentStatus[] = [
  {
    id: 'master',
    name: 'Master Agent',
    status: 'idle',
    progress: 0,
    description: 'Orchestrates the entire pipeline'
  },
  {
    id: 'side-effect',
    name: 'Side-Effect Agent',
    status: 'idle',
    progress: 0,
    description: 'Analyzes adverse drug reactions'
  },
  {
    id: 'nlp',
    name: 'NLP Agent',
    status: 'idle',
    progress: 0,
    description: 'Processes biomedical literature'
  },
  {
    id: 'disease',
    name: 'Disease Similarity Agent',
    status: 'idle',
    progress: 0,
    description: 'Computes disease-disease similarity'
  },
  {
    id: 'evidence',
    name: 'Evidence Agent',
    status: 'idle',
    progress: 0,
    description: 'Aggregates clinical evidence'
  },
  {
    id: 'patent',
    name: 'Patent Agent',
    status: 'idle',
    progress: 0,
    description: 'Checks patent freedom'
  },
  {
    id: 'foresight',
    name: 'Foresight Agent',
    status: 'idle',
    progress: 0,
    description: 'Runs PROMETHEON simulation'
  },
  {
    id: 'morphogenic',
    name: 'Morphogenic Agent',
    status: 'idle',
    progress: 0,
    description: 'Diffuses evidence across network'
  },
  {
    id: 'scoring',
    name: 'Scoring & Reporting Agent',
    status: 'idle',
    progress: 0,
    description: 'Generates final scores and PDF'
  }
];

export const drugSuggestions = [
  'Metformin',
  'Sildenafil',
  'Aspirin',
  'Rapamycin',
  'Thalidomide',
  'Valproic Acid'
];

export interface ForesightData {
  scenario: string;
  meanScore: number;
  stdDev: number;
  riskValue: number;
}

export const foresightConeData: ForesightData[] = [
  { scenario: 'Best Case', meanScore: 0.85, stdDev: 0.05, riskValue: 0.12 },
  { scenario: 'Likely Case', meanScore: 0.72, stdDev: 0.08, riskValue: 0.24 },
  { scenario: 'Conservative', meanScore: 0.63, stdDev: 0.10, riskValue: 0.35 },
  { scenario: 'Worst Case', meanScore: 0.48, stdDev: 0.15, riskValue: 0.52 }
];

export interface MemoryCell {
  drugClass: string;
  diseaseArea: string;
  trust: number;
  fear: number;
}

export const memoryMapData: MemoryCell[] = [
  { drugClass: 'Diabetes', diseaseArea: 'NAFLD', trust: 0.82, fear: 0.15 },
  { drugClass: 'Diabetes', diseaseArea: 'Cancer', trust: 0.45, fear: 0.38 },
  { drugClass: 'Diabetes', diseaseArea: 'Alzheimer', trust: 0.68, fear: 0.22 },
  { drugClass: 'Cardiovascular', diseaseArea: 'NAFLD', trust: 0.35, fear: 0.48 },
  { drugClass: 'Cardiovascular', diseaseArea: 'Cancer', trust: 0.28, fear: 0.62 },
  { drugClass: 'Cardiovascular', diseaseArea: 'Alzheimer', trust: 0.52, fear: 0.31 },
  { drugClass: 'Immunology', diseaseArea: 'NAFLD', trust: 0.40, fear: 0.42 },
  { drugClass: 'Immunology', diseaseArea: 'Cancer', trust: 0.75, fear: 0.18 },
  { drugClass: 'Immunology', diseaseArea: 'Alzheimer', trust: 0.58, fear: 0.28 }
];

export interface GraphNode {
  id: string;
  name: string;
  type: 'drug' | 'disease' | 'mechanism';
  stress: number;
  val?: number;
}

export interface GraphLink {
  source: string;
  target: string;
  value: number;
}

export const morphogenicGraphData = {
  nodes: [
    { id: 'metformin', name: 'Metformin', type: 'drug' as const, stress: 0.15, val: 30 },
    { id: 'nafld', name: 'NAFLD', type: 'disease' as const, stress: 0.22, val: 25 },
    { id: 'ampk', name: 'AMPK Activation', type: 'mechanism' as const, stress: 0.18, val: 20 },
    { id: 'lipid', name: 'Lipid Metabolism', type: 'mechanism' as const, stress: 0.25, val: 20 },
    { id: 'inflam', name: 'Inflammation', type: 'mechanism' as const, stress: 0.42, val: 18 },
    { id: 'insulin', name: 'Insulin Sensitivity', type: 'mechanism' as const, stress: 0.12, val: 22 },
    { id: 'fibrosis', name: 'Hepatic Fibrosis', type: 'mechanism' as const, stress: 0.35, val: 15 }
  ],
  links: [
    { source: 'metformin', target: 'ampk', value: 5 },
    { source: 'metformin', target: 'insulin', value: 4 },
    { source: 'ampk', target: 'lipid', value: 3 },
    { source: 'ampk', target: 'nafld', value: 4 },
    { source: 'lipid', target: 'nafld', value: 5 },
    { source: 'insulin', target: 'lipid', value: 3 },
    { source: 'inflam', target: 'nafld', value: 4 },
    { source: 'fibrosis', target: 'nafld', value: 3 },
    { source: 'lipid', target: 'inflam', value: 2 }
  ]
};

export interface RepurposingCandidate {
  drug: string;
  targetDisease: string;
  semanticScore: number;
  evidenceScore: number;
  patentScore: number;
  clinicalScore: number;
  overallScore: number;
  confidence: string;
}

export const topCandidate: RepurposingCandidate = {
  drug: 'Metformin',
  targetDisease: 'Non-Alcoholic Fatty Liver Disease (NAFLD)',
  semanticScore: 0.84,
  evidenceScore: 0.78,
  patentScore: 0.92,
  clinicalScore: 0.71,
  overallScore: 0.81,
  confidence: 'High'
};
