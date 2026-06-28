import { useEffect } from "react";
import api from "../api/api";
import { useLearningStore } from "../store/learningStore";
import type { LearningComponent } from "../types";

const Sidebar = () => {
  const { components, setComponents } = useLearningStore();

  useEffect(() => {
    api
      .get("/components")
      .then((response) => {
        console.log("Component res-> ", response?.data);
        setComponents(response.data);
      })
      .catch(console.error);
  }, []);

  return (
    <div className="w-72 h-screen bg-white border-r overflow-y-auto">
      <div className="p-4 border-b">
        <h2 className="text-xl font-bold">Learning Components</h2>
      </div>

      <div className="p-3 space-y-3">
        {components.map((component: LearningComponent) => (
          <div
            key={component.id}
            draggable
            onDragStart={(event) => {
              event.dataTransfer.setData(
                "component",
                JSON.stringify(component),
              );
            }}
            className="cursor-grab rounded-lg border bg-gray-50 hover:bg-blue-50 transition p-4 shadow-sm"
          >
            <h3 className="font-semibold">{component.title}</h3>

            <p className="text-sm text-gray-600 mt-2">
              {component.description}
            </p>

            <div className="flex justify-between mt-4 text-xs">
              <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">
                {component.type}
              </span>

              <span>{component.duration} mins</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
