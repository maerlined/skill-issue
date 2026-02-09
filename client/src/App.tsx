import { BrowserRouter, Routes, Route } from "react-router-dom";
import { IntakeWizard } from "@/components/intake/IntakeWizard";
import { TrainingFlow } from "@/components/training/TrainingFlow";
import { AdminSetup } from "@/components/admin/AdminSetup";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<IntakeWizard />} />
        <Route path="/learn" element={<TrainingFlow />} />
        <Route path="/admin" element={<AdminSetup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

