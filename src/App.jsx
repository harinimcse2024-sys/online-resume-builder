
import React, { useState, useEffect } from "react";
import "./App.css";

import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import TemplateSelector from "./components/TemplateSelector";

const initialResume = {
  name: "",
  role: "",
  email: "",
  phone: "",
  address: "",
  summary: "",
  education: [],
  experience: [],
  skills: [],
  projects: []
};

function App() {
  const [template, setTemplate] = useState("modern");

  const [resume, setResume] = useState(() => {
    try {
      const savedResume = localStorage.getItem("resumeData");
      return savedResume
        ? { ...initialResume, ...JSON.parse(savedResume) }
        : initialResume;
    } catch {
      return initialResume;
    }
  });

  // Save resume automatically
  useEffect(() => {
    localStorage.setItem("resumeData", JSON.stringify(resume));
  }, [resume]);

  // Clear resume
  const handleReset = () => {
    const confirmReset = window.confirm(
      "Are you sure you want to clear your entire resume?"
    );

    if (confirmReset) {
      setResume({ ...initialResume });
      localStorage.removeItem("resumeData");
    }
  };

  return (
    <div className="app">
      <header className="navbar">
        <h2>Resume<span>Craft.</span></h2>
        <p>Build Your Professional Future</p>
      </header>

      <main className="main-container">

        <div className="welcome-section">
          <h1>Build Your Perfect Resume</h1>
          <p>
            Create a professional resume in minutes.
            Edit, preview and download easily.
          </p>
        </div>

        <TemplateSelector
          template={template}
          setTemplate={setTemplate}
        />

        <div style={{ textAlign: "right", marginBottom: "20px" }}>
          <button
            type="button"
            onClick={handleReset}
            style={{
              backgroundColor: "#dc2626",
              color: "#ffffff",
              border: "none",
              padding: "11px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "600"
            }}
          >
            Clear / Reset Resume
          </button>
        </div>

        <div className="builder-layout">

          <div className="form-panel">
            <ResumeForm
              resume={resume}
              setResume={setResume}
            />
          </div>

          <div className="preview-panel">
            <ResumePreview
              resume={resume}
              template={template}
            />
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;
