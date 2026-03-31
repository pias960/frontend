import React, { useEffect, useContext, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useAiReport from "../services/ai.hooks";
import { AiContext } from "../services/ai.context";
import "../styles/ViewReport.scss";

const ViewReport = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { report, loading } = useContext(AiContext);
  const { getOneReport } = useAiReport();

  const [activeTab, setActiveTab] = useState("overview");
  const [expandedQuestion, setExpandedQuestion] = useState(null);
  const [resumeExpanded, setResumeExpanded] = useState(false);
  const [checkedTasks, setCheckedTasks] = useState({});
  const [tabTransition, setTabTransition] = useState(false);

  useEffect(() => {
    if (id) getOneReport(id);
  }, [id]);

  /* ── helpers ── */

  const getScoreColor = useCallback((score) => {
    if (score >= 70) return "high";
    if (score >= 40) return "medium";
    return "low";
  }, []);

  const getDifficultyClass = useCallback(
    (d) => d?.toLowerCase() || "medium",
    []
  );

  const formatDate = useCallback((dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }, []);

  const toggleQuestion = (index) =>
    setExpandedQuestion((prev) => (prev === index ? null : index));

  const switchTab = (tab) => {
    if (tab === activeTab) return;
    setTabTransition(true);
    setTimeout(() => {
      setActiveTab(tab);
      setTabTransition(false);
    }, 200);
  };

  const toggleTask = (dayIndex, taskIndex) => {
    const key = `${dayIndex}-${taskIndex}`;
    setCheckedTasks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const completedCount = Object.values(checkedTasks).filter(Boolean).length;
  const totalTasks =
    report?.preparationPlan?.reduce(
      (sum, day) => sum + (day.tasks?.length || 0),
      0
    ) || 0;

  /* ── loading state ── */
  if (loading) {
    return (
      <div className="vr-loading">
        <div className="vr-loader">
          <div className="orbit-wrap">
            <div className="orbit o1"><span /></div>
            <div className="orbit o2"><span /></div>
            <div className="orbit o3"><span /></div>
            <div className="nucleus" />
          </div>
          <h2>Loading Report</h2>
          <p>Fetching your analysis…</p>
          <div className="bar-track"><div className="bar-fill" /></div>
        </div>
      </div>
    );
  }

  /* ── not found ── */
  if (!report) {
    return (
      <div className="vr-empty">
        <div className="empty-card">
          <div className="empty-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="9" y1="15" x2="15" y2="15" />
            </svg>
          </div>
          <h2>Report Not Found</h2>
          <p>The report you're looking for doesn't exist or has been removed.</p>
          <button onClick={() => navigate("/reports")} className="vr-btn primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Back to Reports
          </button>
        </div>
      </div>
    );
  }

  /* ── score ring helpers ── */
  const score = report.matchScore || 0;
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (score / 100) * circumference;

  /* ── tabs config ── */
  const tabs = [
    { key: "overview",  label: "Overview",   icon: "M4 6h16M4 12h16M4 18h7", badge: null },
    { key: "questions", label: "Questions",  icon: "M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01", badge: report.technicalQuestions?.length },
    { key: "skills",    label: "Skill Gaps", icon: "M13 10V3L4 14h7v7l9-11h-7z", badge: report.skillGaps?.length },
    { key: "plan",      label: "Prep Plan",  icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z", badge: report.preparationPlan?.length },
  ];

  return (
    <div className="view-report">
      {/* ═══ BG ═══ */}
      <div className="vr-bg">
        <div className="orb orb-a" />
        <div className="orb orb-b" />
      </div>

      {/* ═══ HEADER ═══ */}
      <header className="vr-header">
        <div className="vr-header-inner">
          <div className="vr-header-top">
            <button className="back-btn" onClick={() => navigate("/reports")}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6" />
              </svg>
              <span>Reports</span>
            </button>

            <div className="header-actions">
              <button className="icon-btn" title="Print" onClick={() => window.print()}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <polyline points="6 9 6 2 18 2 18 9" />
                  <path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2" />
                  <rect x="6" y="14" width="12" height="8" />
                </svg>
              </button>
            </div>
          </div>

          <div className="vr-header-body">
            <h1 className="report-title">{report.title || "Interview Report"}</h1>
            <div className="meta-row">
              <span className="meta-chip">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                {formatDate(report.createdAt)}
              </span>
              {report.jobDescription && (
                <span className="meta-chip accent">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
                    <rect x="2" y="7" width="20" height="14" rx="2" />
                    <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
                  </svg>
                  {report.jobDescription.length > 60
                    ? report.jobDescription.slice(0, 60) + "…"
                    : report.jobDescription}
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ═══ STATS ═══ */}
      <section className="vr-stats">
        <div className="vr-stats-inner">
          {/* Score */}
          <div className="stat-card score-card">
            <div className="ring-wrap">
              <svg viewBox="0 0 100 100">
                <circle className="ring-bg" cx="50" cy="50" r="45" />
                <circle
                  className={`ring-fill ${getScoreColor(score)}`}
                  cx="50"
                  cy="50"
                  r="45"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                />
              </svg>
              <div className="ring-label">
                <strong>{score}</strong>
                <small>%</small>
              </div>
            </div>
            <span className="stat-name">Match Score</span>
          </div>

          {/* Counts */}
          {[
            {
              icon: "M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01",
              value: report.technicalQuestions?.length || 0,
              label: "Questions",
            },
            {
              icon: "M13 10V3L4 14h7v7l9-11h-7z",
              value: report.skillGaps?.length || 0,
              label: "Skill Gaps",
            },
            {
              icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
              value: report.preparationPlan?.length || 0,
              label: "Days Plan",
            },
          ].map((s, i) => (
            <div className="stat-card" key={i}>
              <div className="stat-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d={s.icon} />
                </svg>
              </div>
              <span className="stat-value">{s.value}</span>
              <span className="stat-name">{s.label}</span>
            </div>
          ))}

          {/* Task progress */}
          {totalTasks > 0 && (
            <div className="stat-card progress-card">
              <div className="stat-icon green">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <polyline points="9 11 12 14 22 4" />
                  <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
                </svg>
              </div>
              <span className="stat-value">
                {completedCount}/{totalTasks}
              </span>
              <span className="stat-name">Tasks Done</span>
            </div>
          )}
        </div>
      </section>

      {/* ═══ TABS ═══ */}
      <nav className="vr-tabs">
        <div className="vr-tabs-inner">
          {tabs.map((t) => (
            <button
              key={t.key}
              className={`tab-btn ${activeTab === t.key ? "active" : ""}`}
              onClick={() => switchTab(t.key)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d={t.icon} />
              </svg>
              <span className="tab-label">{t.label}</span>
              {t.badge != null && t.badge > 0 && (
                <span className="tab-badge">{t.badge}</span>
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* ═══ CONTENT ═══ */}
      <main className={`vr-content ${tabTransition ? "fading" : ""}`}>
        <div className="vr-content-inner">
          {/* ──────── OVERVIEW ──────── */}
          {activeTab === "overview" && (
            <div className="pane pane-overview">
              {/* Job Description */}
              <article className="card">
                <div className="card-head">
                  <div className="card-icon blue">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="2" y="7" width="20" height="14" rx="2" />
                      <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
                    </svg>
                  </div>
                  <h3>Job Description</h3>
                </div>
                <div className="card-body">
                  <p className="body-text">{report.jobDescription}</p>
                </div>
              </article>

              {/* Self Description */}
              {report.selfDescription && (
                <article className="card">
                  <div className="card-head">
                    <div className="card-icon purple">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </div>
                    <h3>Self Description</h3>
                  </div>
                  <div className="card-body">
                    <p className="body-text">{report.selfDescription}</p>
                  </div>
                </article>
              )}

              {/* Resume */}
              {report.resume && (
                <article className="card">
                  <div className="card-head">
                    <div className="card-icon teal">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                      </svg>
                    </div>
                    <h3>Resume Content</h3>
                    <button
                      className="toggle-btn"
                      onClick={() => setResumeExpanded((p) => !p)}
                    >
                      {resumeExpanded ? "Collapse" : "Expand"}
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className={resumeExpanded ? "rotated" : ""}
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>
                  </div>
                  <div className={`card-body resume-body ${resumeExpanded ? "expanded" : ""}`}>
                    <pre className="resume-pre">{report.resume}</pre>
                  </div>
                </article>
              )}
            </div>
          )}

          {/* ──────── QUESTIONS ──────── */}
          {activeTab === "questions" && (
            <div className="pane pane-questions">
              <div className="pane-header">
                <h2>Technical Interview Questions</h2>
                <p>Prepare these to ace your interview</p>
              </div>

              {report.technicalQuestions?.length > 0 ? (
                <div className="q-list">
                  {report.technicalQuestions.map((item, i) => (
                    <div
                      key={i}
                      className={`q-card ${expandedQuestion === i ? "open" : ""}`}
                    >
                      <button className="q-head" onClick={() => toggleQuestion(i)}>
                        <span className="q-num">Q{i + 1}</span>
                        <span className="q-text">{item.question}</span>
                        <span className="q-toggle">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="6 9 12 15 18 9" />
                          </svg>
                        </span>
                      </button>

                      <div className="q-body">
                        <div className="q-section intention">
                          <div className="q-label">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                              <circle cx="12" cy="12" r="10" />
                              <line x1="12" y1="16" x2="12" y2="12" />
                              <line x1="12" y1="8" x2="12.01" y2="8" />
                            </svg>
                            Why they ask this
                          </div>
                          <p>{item.intention}</p>
                        </div>
                        <div className="q-section answer">
                          <div className="q-label">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                            Suggested Answer
                          </div>
                          <p>{item.answer}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-pane">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>
                  <h3>No Questions Available</h3>
                  <p>Technical questions will appear once generated.</p>
                </div>
              )}
            </div>
          )}

          {/* ──────── SKILL GAPS ──────── */}
          {activeTab === "skills" && (
            <div className="pane pane-skills">
              <div className="pane-header">
                <h2>Skill Gap Analysis</h2>
                <p>Areas to improve for better job matching</p>
              </div>

              {report.skillGaps?.length > 0 ? (
                <div className="skills-grid">
                  {report.skillGaps.map((gap, i) => {
                    const diff = getDifficultyClass(gap.difficulty);
                    return (
                      <div key={i} className={`skill-card ${diff}`}>
                        <div className="skill-head">
                          <h4>{gap.skill}</h4>
                          <span className={`diff-badge ${diff}`}>{gap.difficulty}</span>
                        </div>
                        <p className="skill-rec">{gap.recommendation}</p>
                        <div className="priority-bar">
                          <span>Priority</span>
                          <div className="dots">
                            {[1, 2, 3].map((n) => (
                              <span
                                key={n}
                                className={`dot ${
                                  (diff === "low" && n <= 1) ||
                                  (diff === "medium" && n <= 2) ||
                                  (diff === "high" && n <= 3)
                                    ? "on"
                                    : ""
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="empty-pane success">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                  <h3>No Skill Gaps Found!</h3>
                  <p>Your skills match the job requirements nicely.</p>
                </div>
              )}
            </div>
          )}

          {/* ──────── PREP PLAN ──────── */}
          {activeTab === "plan" && (
            <div className="pane pane-plan">
              <div className="pane-header">
                <h2>Interview Preparation Plan</h2>
                <p>
                  Your personalised {report.preparationPlan?.length || 0}-day
                  roadmap
                  {totalTasks > 0 && (
                    <span className="task-progress-inline">
                      {" "}
                      — {completedCount}/{totalTasks} tasks completed
                    </span>
                  )}
                </p>
              </div>

              {report.preparationPlan?.length > 0 ? (
                <div className="timeline">
                  {report.preparationPlan.map((day, di) => (
                    <div key={di} className="tl-item">
                      <div className="tl-rail">
                        <div className="tl-dot">{day.day}</div>
                        {di < report.preparationPlan.length - 1 && (
                          <div className="tl-line" />
                        )}
                      </div>

                      <div className="tl-card">
                        <div className="tl-card-head">
                          <span className="day-tag">Day {day.day}</span>
                          <h4>{day.focus}</h4>
                        </div>

                        {day.tasks?.length > 0 && (
                          <ul className="task-list">
                            {day.tasks.map((task, ti) => {
                              const key = `${di}-${ti}`;
                              return (
                                <li key={ti}>
                                  <label className={`task-row ${checkedTasks[key] ? "done" : ""}`}>
                                    <input
                                      type="checkbox"
                                      checked={!!checkedTasks[key]}
                                      onChange={() => toggleTask(di, ti)}
                                    />
                                    <span className="cbox">
                                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                        <polyline points="20 6 9 17 4 12" />
                                      </svg>
                                    </span>
                                    <span className="task-text">{task}</span>
                                  </label>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-pane">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <h3>No Preparation Plan</h3>
                  <p>A plan will be generated based on your profile.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* ═══ FOOTER ═══ */}
      <footer className="vr-footer">
        <div className="vr-footer-inner">
          <p>Report generated on {formatDate(report.createdAt)}</p>
          <div className="footer-btns">
            <button className="vr-btn ghost" onClick={() => window.print()}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <polyline points="6 9 6 2 18 2 18 9" />
                <path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2" />
                <rect x="6" y="14" width="12" height="8" />
              </svg>
              Print
            </button>
            <button className="vr-btn primary" onClick={() => navigate("/reports")}>
              All Reports
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ViewReport;