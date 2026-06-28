import { memo } from "react";
import { Handle, Position } from "reactflow";
import type { NodeProps } from "reactflow";

import type { LearningNode } from "../types";

const headerColors: Record<string, string> = {
  ASSESSMENT: "bg-green-500",
  LESSON: "bg-blue-500",
  QUIZ: "bg-purple-500",
  PRACTICE: "bg-orange-500",
  EXAM: "bg-red-500",
};

function CustomNode({ data, selected }: NodeProps<LearningNode>) {
  const headerColor = headerColors[data.type] ?? "bg-gray-500";

  const difficultyColor =
    data.difficulty === "Easy"
      ? "bg-green-100 text-green-700"
      : data.difficulty === "Medium"
        ? "bg-yellow-100 text-yellow-700"
        : "bg-red-100 text-red-700";

  return (
    <div
      className={`w-72 rounded-xl border bg-white shadow-lg transition-all ${
        selected ? "border-blue-500 ring-2 ring-blue-300" : "border-gray-200"
      }`}
    >
      {/* Target Handle */}
      <Handle type="target" position={Position.Top} />

      {/* Header */}
      <div className={`${headerColor} rounded-t-xl px-4 py-3 text-white`}>
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">{data.title}</h3>

          <span className="rounded bg-white/20 px-2 py-1 text-xs">
            {data.type}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="space-y-3 p-4">
        <p className="text-sm text-gray-600">{data.description}</p>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="rounded bg-gray-100 p-2">
            <p className="text-gray-500">Questions</p>

            <p className="font-semibold">{data.questionCount}</p>
          </div>

          <div className="rounded bg-gray-100 p-2">
            <p className="text-gray-500">Duration</p>

            <p className="font-semibold">{data.duration} min</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Difficulty</span>

          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${difficultyColor}`}
          >
            {data.difficulty}
          </span>
        </div>
      </div>

      {/* Source Handle */}
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export default memo(CustomNode);
