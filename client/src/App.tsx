import { BrowserRouter, Routes, Route } from "react-router-dom";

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
        <Route path="/" element={<Placeholder name="Intake Wizard" />} />
        <Route path="/learn" element={<Placeholder name="Training Flow" />} />
        <Route path="/admin" element={<Placeholder name="Admin Setup" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

