import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import WelcomePage from "./pages/WelcomePage";
import FormPage from "./pages/FormPage";
function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/formulario" element={<FormPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
