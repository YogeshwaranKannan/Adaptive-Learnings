// import {
//   Background,
//   Controls,
//   MiniMap,
//   ReactFlow,
//   addEdge,
//   useEdgesState,
//   useNodesState,
// } from "reactflow";

// import type { Connection, Edge, Node } from "reactflow";

// import { useCallback, type DragEvent } from "react";
// import { v4 as uuid } from "uuid";

// import { useLearningStore } from "../store/learningStore";

// import type { LearningNode, LearningEdge } from "../types";
// import CustomNode from "./CustomNode";

// const nodeTypes = {
//   learningNode: CustomNode,
// };

// export default function Canvas() {
//   const { nodes, edges, setEdges, addNode, setSelectedNode } =useLearningStore();

//   const [flowNodes, setFlowNodes, onNodesChange] = useNodesState(nodes.map(convertNode),);

//   const [flowEdges, setFlowEdges, onEdgesChange] = useEdgesState(
//     edges.map(convertEdge),
//   );

//   function convertNode(node: LearningNode): Node {
//     return {
//       id: node.id,
//       type: "learningNode",
//       position: node.position,
//       data: node,
//     };
//   }

//   function convertEdge(edge: LearningEdge): Edge {
//     return {
//       id: edge.id,
//       source: edge.source,
//       target: edge.target,
//       label: edge.label,
//     };
//   }

//   const onConnect = useCallback(
//     (params: Connection) => {
//       const newEdges = addEdge(params, flowEdges);

//       setFlowEdges(newEdges);

//       setEdges(
//         newEdges.map((e) => ({
//           id: e.id,
//           source: e.source,
//           target: e.target,
//           label: e.label as string,
//         })),
//       );
//     },
//     [flowEdges],
//   );

//   const onDrop = (event: DragEvent) => {
//     event.preventDefault();

//     const component = JSON.parse(event.dataTransfer.getData("component"));

//     const bounds = (event.target as HTMLDivElement).getBoundingClientRect();

//     const position = {
//       x: event.clientX - bounds.left,
//       y: event.clientY - bounds.top,
//     };

//     const node = {
//       id: uuid(),
//       componentId: component.id,
//       title: component.title,
//       description: component.description,
//       type: component.type,
//       duration: component.duration,
//       difficulty: component.difficulty,
//       questionCount: component.questionCount,
//       position,
//     };

//     addNode(node);

//     const rfNode = convertNode(node);

//     setFlowNodes((nds) => [...nds, rfNode]);
//   };

//   const onDragOver = (event: DragEvent) => {
//     event.preventDefault();
//     event.dataTransfer.dropEffect = "move";
//   };

//   return (
//     <div className="flex-1 h-screen" onDrop={onDrop} onDragOver={onDragOver}>
//       <ReactFlow
//         nodes={flowNodes}
//         edges={flowEdges}
//         nodeTypes={nodeTypes}
//         onNodesChange={onNodesChange}
//         onEdgesChange={onEdgesChange}
//         onConnect={onConnect}
//         onNodeClick={(_, node) => setSelectedNode(node.data)}
//         fitView
//       >
//         <MiniMap />
//         <Controls />
//         <Background gap={16} />
//       </ReactFlow>
//     </div>
//   );
// }

import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  addEdge,
  useEdgesState,
  useNodesState,
  useReactFlow,
} from "reactflow";

import type { Connection, Edge, Node } from "reactflow";

import { useCallback, useEffect, type DragEvent } from "react";

import { v4 as uuid } from "uuid";

import { useLearningStore } from "../store/learningStore";
import type { LearningNode, LearningEdge } from "../types";

import CustomNode from "./CustomNode";

const nodeTypes = {
  learningNode: CustomNode,
};

export default function Canvas() {
  const { nodes, edges, addNode, setEdges, setSelectedNode } =
    useLearningStore();

  const { screenToFlowPosition } = useReactFlow();

  function convertNode(node: LearningNode): Node {
    return {
      id: node.id,
      type: "learningNode",
      position: node.position,
      data: node,
    };
  }

  function convertEdge(edge: LearningEdge): Edge {
    return {
      id: edge.id,
      source: edge.source,
      target: edge.target,
      label: edge.label,
    };
  }

  const [flowNodes, setFlowNodes, onNodesChange] = useNodesState(
    nodes.map(convertNode),
  );

  const [flowEdges, setFlowEdges, onEdgesChange] = useEdgesState(
    edges.map(convertEdge),
  );

  // Sync Zustand -> ReactFlow
  useEffect(() => {
    setFlowNodes(nodes.map(convertNode));
  }, [nodes, setFlowNodes]);

  useEffect(() => {
    setFlowEdges(edges.map(convertEdge));
  }, [edges, setFlowEdges]);

  const onConnect = useCallback(
    (params: Connection) => {
      const updatedEdges = addEdge(params, flowEdges);

      setFlowEdges(updatedEdges);

      setEdges(
        updatedEdges.map((edge) => ({
          id: edge.id,
          source: edge.source,
          target: edge.target,
          label: edge.label as string,
        })),
      );
    },
    [flowEdges, setEdges, setFlowEdges],
  );

  const onDrop = useCallback(
    (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();

      const raw = event.dataTransfer.getData("component");

      if (!raw) return;

      const component = JSON.parse(raw);

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const node: LearningNode = {
        id: uuid(),
        componentId: component.id,
        title: component.title,
        description: component.description,
        type: component.type,
        duration: component.duration,
        difficulty: component.difficulty,
        questionCount: component.questionCount,
        position,
      };

      addNode(node);
    },
    [screenToFlowPosition, addNode],
  );

  const onDragOver = useCallback((event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  return (
    <div className="w-full h-full" onDrop={onDrop} onDragOver={onDragOver}>
      <ReactFlow
        nodes={flowNodes}
        edges={flowEdges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={(_, node) => setSelectedNode(node.data as LearningNode)}
        fitView
      >
        <MiniMap />
        <Controls />
        <Background gap={16} />
      </ReactFlow>
    </div>
  );
}
