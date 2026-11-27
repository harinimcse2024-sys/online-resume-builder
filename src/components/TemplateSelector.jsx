
import React from "react";

function TemplateSelector({ template, setTemplate }) {
  return (
    <div className="template-selector">
      <h3>Choose Your Resume Template</h3>

      <div className="template-options">

        <button
          type="button"
          className={template === "modern" ? "active" : ""}
          onClick={() => setTemplate("modern")}
        >
          <span>🔵</span>
          Modern Template
        </button>

        <button
          type="button"
          className={template === "classic" ? "active" : ""}
          onClick={() => setTemplate("classic")}
        >
          <span>⚫</span>
          Classic Template
        </button>

      </div>
    </div>
  );
}

export default TemplateSelector;
