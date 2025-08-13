import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AllProjectsPage from "./Pages/AllProjectsPage";
import NewProjectPage from "./Pages/NewProjectPage";
import Sidebar from "./Pages/Sidebar";
import LoginPage from "./Pages/LoginPage";
import DeveloperPage from "./Pages/DeveloperPage";

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />        
        <Route path="developer-mode" element={<DeveloperPage />} />
        <Route path="new-project" element={<NewProjectPage />} />
        <Route
          path="/*"
          element={
            <div className="project-management">
              <Sidebar />
              <Routes>
                <Route path="all-projects" element={<AllProjectsPage />} />
                
              </Routes>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
