import Sidebar from "./components/Sidebar";
import Canvas from "./components/Canvas";
import TopBar from "./components/TopBar";
import PropertyPanel from "./components/PropertyPanel";

function App() {
  return (
    <div className="h-screen bg-gray-100">
      <TopBar />

      <div className="flex h-[calc(100vh-72px)]">
        {/* Left Sidebar */}
        <div className="w-72 bg-white border-r">
          <Sidebar />
        </div>

        {/* Canvas */}
        <div className="flex-1 overflow-hidden">
          <Canvas />
        </div>

        {/* Right Panel */}
        <PropertyPanel />
      </div>
    </div>
  );
}

export default App;
