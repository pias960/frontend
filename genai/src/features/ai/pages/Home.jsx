import React, { useState, useContext, useRef, useEffect, use } from "react";
import useAiReport from "../services/ai.hooks";
import "../styles/Home.scss";
import { AiContext } from "../services/ai.context";
import { Navigate, useNavigate } from "react-router-dom";



const Home = () => {
  const navigate = useNavigate();
  const { report, loading } = useContext(AiContext);
  const { generateReport } = useAiReport();
  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const [resume, setResume] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [activeField, setActiveField] = useState(null);
  const [particles, setParticles] = useState([]);
  const fileInputRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const generated = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 5 + 2,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 10,
    }));
    setParticles(generated);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!jobDescription || !selfDescription || !resume) {
      containerRef.current?.classList.add("shake");
      setTimeout(() => containerRef.current?.classList.remove("shake"), 600);
      return;
    }
    await generateReport({ jobDescription, resume, selfDescription });
    setJobDescription("");
    setSelfDescription("");
    setResume(null);
    navigate("/reports");
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]?.type === "application/pdf") {
      setResume(e.dataTransfer.files[0]);
    }
  };

  const removeFile = () => {
    setResume(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const progressValue = [jobDescription, selfDescription, resume].filter(Boolean).length;

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-content">
          <div className="orbital-loader">
            <div className="orbit orbit-1"><div className="electron" /></div>
            <div className="orbit orbit-2"><div className="electron" /></div>
            <div className="orbit orbit-3"><div className="electron" /></div>
            <div className="nucleus" />
          </div>
          <h2 className="loading-title">Analyzing Your Profile</h2>
          <p className="loading-subtitle">Our AI is crafting your personalized report...</p>
          <div className="loading-bar"><div className="loading-bar-fill" /></div>
          <div className="loading-steps">
            <span className="step active">Parsing Resume</span>
            <span className="step-dot">→</span>
            <span className="step">Matching Skills</span>
            <span className="step-dot">→</span>
            <span className="step">Generating Insights</span>
          </div>
        </div>
      </div>
    );
  }
  

  return (
    <div className="home">
      <div className="particles-bg">
        {particles.map((p) => (
          <div
            key={p.id}
            className="particle"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="gradient-orb orb-1" />
      <div className="gradient-orb orb-2" />
      <div className="gradient-orb orb-3" />

      <div className="main-wrapper" ref={containerRef}>
        {report ? (
          <h1>Done ...</h1>
        ) : (
          <>
            {/* ── HEADER ── */}
            <header className="hero-header">
              <div className="header-left">
                <div className="logo-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                </div>
                <div>
                  <h1 className="hero-title">
                    <span className="title-gradient">ProfileCraft</span>
                  </h1>
                  <p className="hero-subtitle">AI-Powered Interview Preparation</p>
                </div>
              </div>

              <div className="header-right">
                <div className="hero-badges">
                  <span className="badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    AI Powered
                  </span>
                  <span className="badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                    Secure
                  </span>
                  <span className="badge">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    Accurate
                  </span>
                </div>
              </div>
            </header>

            {/* ── PROGRESS ── */}
            <div className="progress-section">
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${(progressValue / 3) * 100}%` }} />
              </div>
              <div className="progress-steps">
                {["Job Description", "Self Description", "Resume"].map((label, i) => (
                  <div
                    key={label}
                    className={`progress-step ${[jobDescription, selfDescription, resume][i] ? "completed" : ""}`}
                  >
                    <div className="step-circle">
                      {[jobDescription, selfDescription, resume][i] ? (
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      ) : (
                        <span>{i + 1}</span>
                      )}
                    </div>
                    <span className="step-label">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ── FORM (ROW) ── */}
            <form onSubmit={handleSubmit} className="craft-form">
              <div className="fields-row">
                {/* ─ Job Description ─ */}
                <div className={`form-group ${activeField === "job" ? "focused" : ""} ${jobDescription ? "filled" : ""}`}>
                  <div className="group-header">
                    <div className="group-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <rect x="2" y="3" width="20" height="14" rx="2" />
                        <path d="M8 21h8" />
                        <path d="M12 17v4" />
                      </svg>
                    </div>
                    <div className="group-info">
                      <label>Job Description</label>
                      <span className="group-hint">Paste the full job listing</span>
                    </div>
                    {jobDescription && <span className="char-count">{jobDescription.length}</span>}
                  </div>
                  <div className="textarea-wrapper">
                    <textarea
                      value={jobDescription}
                      onChange={(e) => setJobDescription(e.target.value)}
                      onFocus={() => setActiveField("job")}
                      onBlur={() => setActiveField(null)}
                      placeholder="e.g., We are looking for a Senior React Developer with 5+ years..."
                    />
                    <div className="textarea-glow" />
                  </div>
                </div>

                {/* ─ Self Description ─ */}
                <div className={`form-group ${activeField === "self" ? "focused" : ""} ${selfDescription ? "filled" : ""}`}>
                  <div className="group-header">
                    <div className="group-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </div>
                    <div className="group-info">
                      <label>Self Description</label>
                      <span className="group-hint">Your skills & experience</span>
                    </div>
                    {selfDescription && <span className="char-count">{selfDescription.length}</span>}
                  </div>
                  <div className="textarea-wrapper">
                    <textarea
                      value={selfDescription}
                      onChange={(e) => setSelfDescription(e.target.value)}
                      onFocus={() => setActiveField("self")}
                      onBlur={() => setActiveField(null)}
                      placeholder="e.g., I'm a passionate developer with expertise in React, Node.js..."
                    />
                    <div className="textarea-glow" />
                  </div>
                </div>

                {/* ─ Resume Upload ─ */}
                <div className={`form-group ${dragActive ? "drag-active" : ""} ${resume ? "filled" : ""}`}>
                  <div className="group-header">
                    <div className="group-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                        <line x1="16" y1="13" x2="8" y2="13" />
                        <line x1="16" y1="17" x2="8" y2="17" />
                      </svg>
                    </div>
                    <div className="group-info">
                      <label>Resume</label>
                      <span className="group-hint">Upload PDF format</span>
                    </div>
                  </div>

                  <div
                    className={`upload-zone ${dragActive ? "active" : ""} ${resume ? "has-file" : ""}`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    onClick={() => !resume && fileInputRef.current?.click()}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="application/pdf"
                      onChange={(e) => setResume(e.target.files[0])}
                      hidden
                    />

                    {resume ? (
                      <div className="file-preview">
                        <div className="file-icon">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <polyline points="14 2 14 8 20 8" />
                          </svg>
                          <span className="file-badge">PDF</span>
                        </div>
                        <div className="file-details">
                          <span className="file-name">{resume.name}</span>
                          <span className="file-size">{(resume.size / 1024 / 1024).toFixed(2)} MB</span>
                        </div>
                        <button
                          type="button"
                          className="remove-file"
                          onClick={(e) => { e.stopPropagation(); removeFile(); }}
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <div className="upload-content">
                        <div className="upload-icon-wrapper">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="17 8 12 3 7 8" />
                            <line x1="12" y1="3" x2="12" y2="15" />
                          </svg>
                        </div>
                        <p className="upload-text"><strong>Click to upload</strong></p>
                        <p className="upload-hint">or drag & drop PDF</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* ── SUBMIT ── */}
              <button
                type="submit"
                className={`submit-btn ${progressValue === 3 ? "ready" : ""}`}
                disabled={loading}
              >
                <span className="btn-bg" />
                <span className="btn-content">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                  <span>Generate Report</span>
                </span>
                <span className="btn-shine" />
              </button>
            </form>

            <footer className="home-footer">
              <p>Powered by advanced AI • Your data stays private & secure</p>
            </footer>
          </>
        )}
      </div>
    </div>
  );
};

export default Home;