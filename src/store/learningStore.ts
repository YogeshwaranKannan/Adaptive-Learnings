import { create } from "zustand";
import type { LearningComponent, LearningEdge, LearningNode } from "../types";
 

interface LearningStore {
  components: LearningComponent[];
  nodes: LearningNode[];
  edges: LearningEdge[];

  selectedNode: LearningNode | null;

  setComponents: (components: LearningComponent[]) => void;

  setNodes: (nodes: LearningNode[]) => void;

  addNode: (node: LearningNode) => void;

  updateNode: (node: LearningNode) => void;

  removeNode: (id: string) => void;

  setEdges: (edges: LearningEdge[]) => void;

  addEdge: (edge: LearningEdge) => void;

  removeEdge: (id: string) => void;

  setSelectedNode: (node: LearningNode | null) => void;
}

export const useLearningStore = create<LearningStore>((set) => ({

  components: [],

  nodes: [],

  edges: [],

  selectedNode: null,

  setComponents: (components) =>
    set({ components }),

  setNodes: (nodes) =>
    set({ nodes }),

  addNode: (node) =>
    set((state) => ({
      nodes: [...state.nodes, node],
    })),

  updateNode: (updatedNode) =>
    set((state) => ({
      nodes: state.nodes.map((node) =>
        node.id === updatedNode.id ? updatedNode : node
      ),
    })),

  removeNode: (id) =>
    set((state) => ({
      nodes: state.nodes.filter((node) => node.id !== id),
    })),

  setEdges: (edges) =>
    set({ edges }),

  addEdge: (edge) =>
    set((state) => ({
      edges: [...state.edges, edge],
    })),

  removeEdge: (id) =>
    set((state) => ({
      edges: state.edges.filter((edge) => edge.id !== id),
    })),

  setSelectedNode: (node) =>
    set({ selectedNode: node }),

}));