import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AdaptiveIntake } from "./components/AdaptiveIntake";
import { TrainingFlow } from "./components/TrainingFlow";

function Placeholder({ name }: { name: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <h1 className="text-2xl font-semibold text-muted-foreground">{name}</h1>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AdaptiveIntake />} />
        <Route path="/learn" element={<TrainingFlow />} />
        <Route path="/admin" element={<Placeholder name="Admin Setup" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

