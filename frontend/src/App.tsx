
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import WorkspacePage from "./pages/WorkspacePage";
import AnalysisLoadingPage from "./pages/AnalysisLoadingPage";
import ResultsPage from "./pages/ResultsPage";
import IssueDetailsPage from "./pages/IssueDetailsPage";
import CodeComparisonPage from "./pages/CodeComparisonPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/workspace" element={<WorkspacePage />} />
        <Route path="/analysis" element={<AnalysisLoadingPage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/issues/:id" element={<IssueDetailsPage />} />
        <Route path="/comparison" element={<CodeComparisonPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
