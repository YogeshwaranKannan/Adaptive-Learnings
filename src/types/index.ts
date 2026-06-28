export interface LearningComponent {
  id: number;
  title: string;
  description: string;
  type: string;
  duration: number;
  difficulty: string;
  questionCount: number;
}

export interface LearningNode {
  id: string;
  componentId?: number;
  title: string;
  description: string;
  type: string;
  position: {
    x: number;
    y: number;
  };
  duration: number;
  difficulty: string;
  questionCount: number;
}

export interface LearningEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  conditionType?: string;
  operator?: string;
  threshold?: number;
}

export interface LearningPath {
  id?: number;
  title: string;
  description: string;
  nodes: LearningNode[];
  edges: LearningEdge[];
}