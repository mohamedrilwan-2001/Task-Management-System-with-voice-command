import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Settings from "./pages/Settings";
import { TaskProvider } from "./context/TaskContext";
import { ThemeProvider } from "./context/ThemeContext";
import Split from "./pages/Split";

function App() {
  return (
    <ThemeProvider>
      <TaskProvider>
        <Router>
          <div className="min-h-screen transition duration-300 bg-white text-gray-900 dark:bg-black dark:text-white">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/split" element={<Split />} />
            </Routes>
          </div>
        </Router>
      </TaskProvider>
    </ThemeProvider>
  );
}

export default App;
