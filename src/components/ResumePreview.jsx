
import React from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

function ResumePreview({ resume, template }) {
  const isModern = template === "modern";

  const downloadPDF = async () => {
    const resumeElement = document.querySelector(".resume-paper");

    if (!resumeElement) {
      alert("Resume preview not found!");
      return;
    }

    try {
      const canvas = await html2canvas(resumeElement, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff"
      });

      const imageData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      const imageWidth = pageWidth;
      const imageHeight =
        (canvas.height * imageWidth) / canvas.width;

      let heightLeft = imageHeight;
      let position = 0;

      pdf.addImage(imageData, "PNG", 0, position, imageWidth, imageHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imageHeight;
        pdf.addPage();
        pdf.addImage(imageData, "PNG", 0, position, imageWidth, imageHeight);
        heightLeft -= pageHeight;
      }

      const fileName = resume.name
        ? resume.name.trim().replace(/\s+/g, "_") + "_Resume.pdf"
        : "My_Resume.pdf";

      pdf.save(fileName);
    } catch (error) {
      console.error("PDF download failed:", error);
      alert("Unable to download PDF. Please try again.");
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={downloadPDF}
        style={{
          backgroundColor: "#2563eb",
          color: "white",
          padding: "12px 20px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          marginBottom: "15px",
          fontWeight: "600"
        }}
      >
        Download Resume as PDF
      </button>

      <div className={`resume-paper ${isModern ? "modern-template" : "classic-template"}`}>

        {/* HEADER */}

        <div className="resume-header">
          <h1>{resume.name || "Your Name"}</h1>
          <h3>{resume.role || "Your Professional Title"}</h3>

          <div className="contact-details">
            {resume.email && <span>{resume.email}</span>}
            {resume.phone && <span>{resume.phone}</span>}
            {resume.address && <span>{resume.address}</span>}
          </div>
        </div>

        {/* PROFESSIONAL SUMMARY */}

        {resume.summary && (
          <section className="resume-section">
            <h2>Professional Summary</h2>
            <p>{resume.summary}</p>
          </section>
        )}

        {/* EDUCATION */}

        {resume.education.length > 0 && (
          <section className="resume-section">
            <h2>Education</h2>

            {resume.education.map((item, index) => (
              <div className="resume-item" key={index}>
                <h3>{item.degree || "Degree / Course"}</h3>
                <p>{item.institution}</p>
                <div className="resume-meta">
                  <span>{item.year}</span>
                  <span>{item.grade}</span>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* WORK EXPERIENCE */}

        {resume.experience.length > 0 && (
          <section className="resume-section">
            <h2>Work Experience</h2>

            {resume.experience.map((item, index) => (
              <div className="resume-item" key={index}>
                <h3>{item.position || "Job Position"}</h3>
                <p>{item.company}</p>
                <small>{item.duration}</small>
                <p>{item.description}</p>
              </div>
            ))}
          </section>
        )}

        {/* SKILLS */}

        {resume.skills.length > 0 && (
          <section className="resume-section">
            <h2>Skills</h2>

            <div className="skills-list">
              {resume.skills.map((skill, index) => (
                <span key={index}>{skill}</span>
              ))}
            </div>
          </section>
        )}

        {/* PROJECTS */}

        {resume.projects.length > 0 && (
          <section className="resume-section">
            <h2>Projects</h2>

            {resume.projects.map((item, index) => (
              <div className="resume-item" key={index}>
                <h3>{item.title || "Project Title"}</h3>
                <p><strong>Technologies:</strong> {item.technology}</p>
                <p>{item.description}</p>
              </div>
            ))}
          </section>
        )}

        {/* EMPTY STATE */}

        {!resume.name &&
          !resume.role &&
          !resume.summary &&
          resume.education.length === 0 &&
          resume.experience.length === 0 &&
          resume.skills.length === 0 &&
          resume.projects.length === 0 && (
            <div className="empty-preview">
              <h3>Your Resume Preview</h3>
              <p>Start filling in your details to see your resume here.</p>
            </div>
          )}

      </div>
    </div>
  );
}

export default ResumePreview;
