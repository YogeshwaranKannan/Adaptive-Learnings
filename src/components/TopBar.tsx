import { Eye, Save, Upload } from "lucide-react";
import { useLearningStore } from "../store/learningStore";

export default function TopBar() {
  const { nodes, edges } = useLearningStore();

  const saveDraft = () => {
    const data = {
      nodes,
      edges,
    };

    localStorage.setItem("learning-path", JSON.stringify(data));

    alert("Draft saved successfully!");
  };

  const publish = () => {
    alert("Learning Path Published!");
  };

  const preview = () => {
    console.log({
      nodes,
      edges,
    });

    alert("Preview opened. Check browser console.");
  };

  return (
    <header className="flex items-center justify-between border-b bg-white px-6 py-4 shadow-sm">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Adaptive Learning Builder
        </h1>

        <p className="text-sm text-gray-500">
          Build personalized learning paths
        </p>
      </div>

      <div className="flex gap-3">
        <button
          onClick={preview}
          className="flex items-center gap-2 rounded-lg border px-4 py-2 hover:bg-gray-100"
        >
          <Eye size={18} />
          Preview
        </button>

        <button
          onClick={saveDraft}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          <Save size={18} />
          Save Draft
        </button>

        <button
          onClick={publish}
          className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
        >
          <Upload size={18} />
          Publish
        </button>
      </div>
    </header>
  );
}
