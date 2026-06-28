// import type { ChangeEvent } from "react";
// import { useLearningStore } from "../store/learningStore";

// export default function PropertyPanel() {
//   const {
//     selectedNode,
//     nodes,
//     setNodes,
//     setSelectedNode,
//   } = useLearningStore();

//   if (!selectedNode) {
//     return (
//       <div className="w-80 bg-white border-l h-screen p-6">
//         <h2 className="text-xl font-bold mb-4">
//           Properties
//         </h2>

//         <p className="text-gray-500">
//           Select a node to edit.
//         </p>
//       </div>
//     );
//   }

//   const updateNode = (
//     field: keyof typeof selectedNode,
//     value: string | number
//   ) => {

//     const updatedNode = {
//       ...selectedNode,
//       [field]: value,
//     };

//     const updatedNodes = nodes.map((node) =>
//       node.id === selectedNode.id
//         ? updatedNode
//         : node
//     );

//     setNodes(updatedNodes);
//     setSelectedNode(updatedNode);
//   };

//   return (
//     <div className="w-80 h-screen bg-white border-l overflow-y-auto">

//       <div className="border-b p-5">

//         <h2 className="text-xl font-bold">
//           Properties
//         </h2>

//       </div>

//       <div className="space-y-5 p-5">

//         <div>

//           <label className="block text-sm font-medium mb-2">
//             Title
//           </label>

//           <input
//             className="w-full rounded border p-2"
//             value={selectedNode.title}
//             onChange={(e: ChangeEvent<HTMLInputElement>) =>
//               updateNode("title", e.target.value)
//             }
//           />

//         </div>

//         <div>

//           <label className="block text-sm font-medium mb-2">
//             Description
//           </label>

//           <textarea
//             rows={4}
//             className="w-full rounded border p-2"
//             value={selectedNode.description}
//             onChange={(e) =>
//               updateNode(
//                 "description",
//                 e.target.value
//               )
//             }
//           />

//         </div>

//         <div>

//           <label className="block text-sm font-medium mb-2">
//             Difficulty
//           </label>

//           <select
//             className="w-full rounded border p-2"
//             value={selectedNode.difficulty}
//             onChange={(e) =>
//               updateNode(
//                 "difficulty",
//                 e.target.value
//               )
//             }
//           >
//             <option>Easy</option>
//             <option>Medium</option>
//             <option>Hard</option>
//           </select>

//         </div>

//         <div>

//           <label className="block text-sm font-medium mb-2">
//             Duration
//           </label>

//           <input
//             type="number"
//             className="w-full rounded border p-2"
//             value={selectedNode.duration}
//             onChange={(e) =>
//               updateNode(
//                 "duration",
//                 Number(e.target.value)
//               )
//             }
//           />

//         </div>

//         <div>

//           <label className="block text-sm font-medium mb-2">
//             Questions
//           </label>

//           <input
//             type="number"
//             className="w-full rounded border p-2"
//             value={selectedNode.questionCount}
//             onChange={(e) =>
//               updateNode(
//                 "questionCount",
//                 Number(e.target.value)
//               )
//             }
//           />

//         </div>

//       </div>
//     </div>
//   );
// }

import type { ChangeEvent } from "react";
import { useLearningStore } from "../store/learningStore";
import type { LearningNode } from "../types";

export default function PropertyPanel() {
  const { selectedNode, updateNode, setSelectedNode } = useLearningStore();

  if (!selectedNode) {
    return (
      <div className="w-80 h-full bg-white border-l p-6">
        <h2 className="text-2xl font-bold mb-4">Properties</h2>

        <p className="text-gray-500">Select a node to edit.</p>
      </div>
    );
  }

  const handleChange = (field: keyof LearningNode, value: string | number) => {
    const updated: LearningNode = {
      ...selectedNode,
      [field]: value,
    };

    updateNode(updated);
    setSelectedNode(updated);
  };

  return (
    <div className="w-80 h-full bg-white border-l overflow-y-auto">
      <div className="border-b p-5">
        <h2 className="text-2xl font-bold">Properties</h2>
      </div>

      <div className="space-y-5 p-5">
        {/* Title */}

        <div>
          <label className="block text-sm font-medium mb-2">Title</label>

          <input
            className="w-full rounded-lg border p-2"
            value={selectedNode.title}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              handleChange("title", e.target.value)
            }
          />
        </div>

        {/* Description */}

        <div>
          <label className="block text-sm font-medium mb-2">Description</label>

          <textarea
            rows={4}
            className="w-full rounded-lg border p-2"
            value={selectedNode.description}
            onChange={(e) => handleChange("description", e.target.value)}
          />
        </div>

        {/* Difficulty */}

        <div>
          <label className="block text-sm font-medium mb-2">Difficulty</label>

          <select
            className="w-full rounded-lg border p-2"
            value={selectedNode.difficulty}
            onChange={(e) => handleChange("difficulty", e.target.value)}
          >
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        {/* Duration */}

        <div>
          <label className="block text-sm font-medium mb-2">
            Duration (mins)
          </label>

          <input
            type="number"
            className="w-full rounded-lg border p-2"
            value={selectedNode.duration}
            onChange={(e) => handleChange("duration", Number(e.target.value))}
          />
        </div>

        {/* Questions */}

        <div>
          <label className="block text-sm font-medium mb-2">
            Question Count
          </label>

          <input
            type="number"
            className="w-full rounded-lg border p-2"
            value={selectedNode.questionCount}
            onChange={(e) =>
              handleChange("questionCount", Number(e.target.value))
            }
          />
        </div>
      </div>
    </div>
  );
}
