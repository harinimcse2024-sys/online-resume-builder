
import React, { useState } from "react";

function ResumeForm({ resume, setResume }) {
  const [touched, setTouched] = useState({});

  // Validate required fields
  const validateField = (name, value) => {
    if (["name", "role", "email"].includes(name) && !value.trim()) {
      return "This field is required.";
    }

    if (
      name === "email" &&
      value.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {
      return "Please enter a valid email address.";
    }

    return "";
  };

  // Update personal information
  const handleChange = (e) => {
    const { name, value } = e.target;

    setResume((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true
    }));
  };

  const showError = (name) => {
    return touched[name] ? validateField(name, resume[name] || "") : "";
  };

  // Add a new entry
  const addEntry = (section, newEntry) => {
    setResume((prev) => ({
      ...prev,
      [section]: [...prev[section], newEntry]
    }));
  };

  // Update an entry
  const updateEntry = (section, index, field, value) => {
    setResume((prev) => ({
      ...prev,
      [section]: prev[section].map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  // Remove an entry
  const removeEntry = (section, index) => {
    setResume((prev) => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index)
    }));
  };

  // Reusable validation message
  const ErrorMessage = ({ name }) => {
    const error = showError(name);

    return error ? (
      <small style={{ color: "#dc2626", display: "block", marginTop: "5px" }}>
        {error}
      </small>
    ) : null;
  };

  return (
    <div className="resume-form">
      <h2>Resume Information</h2>
      <p>Fill in your details to create your resume.</p>

      {/* PERSONAL INFORMATION */}

      <h3>Personal Information</h3>

      <div className="form-group">
        <label>Full Name *</label>
        <input
          type="text"
          name="name"
          value={resume.name}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter your full name"
          required
          aria-invalid={!!showError("name")}
        />
        <ErrorMessage name="name" />
      </div>

      <div className="form-group">
        <label>Professional Title *</label>
        <input
          type="text"
          name="role"
          value={resume.role}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="e.g. Frontend Developer"
          required
          aria-invalid={!!showError("role")}
        />
        <ErrorMessage name="role" />
      </div>

      <div className="form-group">
        <label>Email Address *</label>
        <input
          type="email"
          name="email"
          value={resume.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="example@gmail.com"
          required
          aria-invalid={!!showError("email")}
        />
        <ErrorMessage name="email" />
      </div>

      <div className="form-group">
        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          value={resume.phone}
          onChange={handleChange}
          placeholder="Enter phone number"
        />
      </div>

      <div className="form-group">
        <label>Address</label>
        <input
          type="text"
          name="address"
          value={resume.address}
          onChange={handleChange}
          placeholder="Enter your address"
        />
      </div>

      <div className="form-group">
        <label>Professional Summary</label>
        <textarea
          name="summary"
          value={resume.summary}
          onChange={handleChange}
          placeholder="Write a short professional introduction..."
          rows="4"
        />
      </div>

      {/* EDUCATION */}

      <div className="section-heading">
        <h3>Education</h3>
        <button
          type="button"
          onClick={() =>
            addEntry("education", {
              degree: "",
              institution: "",
              year: "",
              grade: ""
            })
          }
        >
          + Add Education
        </button>
      </div>

      {resume.education.map((item, index) => (
        <div className="entry-card" key={index}>
          <div className="entry-header">
            <h4>Education {index + 1}</h4>
            <button
              type="button"
              className="remove-btn"
              onClick={() => removeEntry("education", index)}
            >
              Remove
            </button>
          </div>

          <input
            placeholder="Degree / Course"
            value={item.degree}
            onChange={(e) =>
              updateEntry("education", index, "degree", e.target.value)
            }
          />

          <input
            placeholder="School / College"
            value={item.institution}
            onChange={(e) =>
              updateEntry("education", index, "institution", e.target.value)
            }
          />

          <input
            placeholder="Year of Completion"
            value={item.year}
            onChange={(e) =>
              updateEntry("education", index, "year", e.target.value)
            }
          />

          <input
            placeholder="CGPA / Percentage"
            value={item.grade}
            onChange={(e) =>
              updateEntry("education", index, "grade", e.target.value)
            }
          />
        </div>
      ))}

      {/* WORK EXPERIENCE */}

      <div className="section-heading">
        <h3>Work Experience</h3>
        <button
          type="button"
          onClick={() =>
            addEntry("experience", {
              position: "",
              company: "",
              duration: "",
              description: ""
            })
          }
        >
          + Add Experience
        </button>
      </div>

      {resume.experience.map((item, index) => (
        <div className="entry-card" key={index}>
          <div className="entry-header">
            <h4>Experience {index + 1}</h4>
            <button
              type="button"
              className="remove-btn"
              onClick={() => removeEntry("experience", index)}
            >
              Remove
            </button>
          </div>

          <input
            placeholder="Job Position"
            value={item.position}
            onChange={(e) =>
              updateEntry("experience", index, "position", e.target.value)
            }
          />

          <input
            placeholder="Company Name"
            value={item.company}
            onChange={(e) =>
              updateEntry("experience", index, "company", e.target.value)
            }
          />

          <input
            placeholder="Duration"
            value={item.duration}
            onChange={(e) =>
              updateEntry("experience", index, "duration", e.target.value)
            }
          />

          <textarea
            placeholder="Describe your responsibilities..."
            value={item.description}
            onChange={(e) =>
              updateEntry("experience", index, "description", e.target.value)
            }
          />
        </div>
      ))}

      {/* SKILLS */}

      <h3>Skills</h3>

      <div className="form-group">
        <label>Enter your skills separated by commas</label>
        <textarea
          value={resume.skills.join(", ")}
          onChange={(e) =>
            setResume((prev) => ({
              ...prev,
              skills: e.target.value
                .split(",")
                .map((skill) => skill.trim())
                .filter(Boolean)
            }))
          }
          placeholder="HTML, CSS, JavaScript, React, Python"
          rows="3"
        />
      </div>

      {/* PROJECTS */}

      <div className="section-heading">
        <h3>Projects</h3>
        <button
          type="button"
          onClick={() =>
            addEntry("projects", {
              title: "",
              technology: "",
              description: ""
            })
          }
        >
          + Add Project
        </button>
      </div>

      {resume.projects.map((item, index) => (
        <div className="entry-card" key={index}>
          <div className="entry-header">
            <h4>Project {index + 1}</h4>
            <button
              type="button"
              className="remove-btn"
              onClick={() => removeEntry("projects", index)}
            >
              Remove
            </button>
          </div>

          <input
            placeholder="Project Title"
            value={item.title}
            onChange={(e) =>
              updateEntry("projects", index, "title", e.target.value)
            }
          />

          <input
            placeholder="Technologies Used"
            value={item.technology}
            onChange={(e) =>
              updateEntry("projects", index, "technology", e.target.value)
            }
          />

          <textarea
            placeholder="Describe your project..."
            value={item.description}
            onChange={(e) =>
              updateEntry("projects", index, "description", e.target.value)
            }
          />
        </div>
      ))}
    </div>
  );
}

export default ResumeForm;
