import React, { useEffect, useContext, useState, useCallback } from "react";
import useAiReport from "../services/ai.hooks";
import { AiContext } from "../services/ai.context";
import { useNavigate } from "react-router-dom";
import "../styles/Reports.scss";

const Reports = () => {
  const { reports = [], loading, setReports } = useContext(AiContext);
  const { getAllReports, deleteReport } = useAiReport();
  const navigate = useNavigate();

  const [deletingId, setDeletingId] = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    getAllReports();
  }, []);

  /* ── delete with confirmation ── */
  const handleDelete = async (id) => {
    if (confirmId !== id) {
      setConfirmId(id);
      return;
    }
    setDeletingId(id);
    try {
      const data = await deleteReport(id);
      setReports(data);
    } finally {
      setDeletingId(null);
      setConfirmId(null);
    }
  };

  const cancelDelete = (e) => {
    e.stopPropagation();
    setConfirmId(null);
  };

  /* ── helpers ── */
  const getScoreColor = useCallback((score) => {
    if (score >= 70) return "high";
    if (score >= 40) return "medium";
    return "low";
  }, []);

  const formatDate = useCallback((dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }, []);

  /* ── filter & sort ── */
  const filtered = reports
    .filter((r) => {
      if (!searchTerm) return true;
      const term = searchTerm.toLowerCase();
      return (
        r.title?.toLowerCase().includes(term) ||
        r.jobDescription?.toLowerCase().includes(term)
      );
    })
    .sort((a, b) => {
      if (sortBy === "newest")
        return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortBy === "oldest")
        return new Date(a.createdAt) - new Date(b.createdAt);
      if (sortBy === "score")
        return (b.matchScore || 0) - (a.matchScore || 0);
      return 0;
    });

  /* ── score ring math ── */
  const circumference = 2 * Math.PI * 32;
  const getOffset = (score) => circumference - (score / 100) * circumference;

  /* ── loading ── */
  if (loading) {
    return (
      <div className="rp-loading">
        <div className="rp-loader-content">
          <div className="orbit-wrap">
            <div className="orbit o1"><span /></div>
            <div className="orbit o2"><span /></div>
            <div className="orbit o3"><span /></div>
            <div className="nucleus" />
          </div>
          <h2>Loading Reports</h2>
          <p>Fetching your analysis history…</p>
          <div className="bar-track"><div className="bar-fill" /></div>
        </div>
      </div>
    );
  }

  /* ── empty ── */
  if (!reports || reports.length === 0) {
    return (
      <div className="rp-empty">
        <div className="rp-bg">
          <div className="orb orb-a" />
          <div className="orb orb-b" />
        </div>
        <div className="empty-card">
          <div className="empty-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="12" y1="11" x2="12" y2="17" />
              <line x1="9" y1="14" x2="15" y2="14" />
            </svg>
          </div>
          <h2>No Reports Yet</h2>
          <p>Generate your first AI-powered interview report to get started.</p>
          <button className="rp-btn primary" onClick={() => navigate("/")}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            Create First Report
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="reports-page">
      {/* ── BG ── */}
      <div className="rp-bg">
        <div className="orb orb-a" />
        <div className="orb orb-b" />
        <div className="orb orb-c" />
      </div>

      {/* ── HEADER ── */}
      <header className="rp-header">
        <div className="rp-header-inner">
          <div className="header-left">
            <button className="back-btn" onClick={() => navigate("/")}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6" />
              </svg>
              <span>Home</span>
            </button>
          </div>

          <div className="header-center">
            <h1 className="page-title">
              <span className="title-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
              </span>
              <span className="title-gradient">Your Reports</span>
            </h1>
            <p className="page-subtitle">AI-powered interview preparation insights</p>
          </div>

          <div className="header-right">
            <button className="rp-btn primary sm" onClick={() => navigate("/")}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              New Report
            </button>
          </div>
        </div>
      </header>

      {/* ── TOOLBAR ── */}
      <section className="rp-toolbar">
        <div className="rp-toolbar-inner">
          {/* Search */}
          <div className="search-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search reports…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button className="clear-btn" onClick={() => setSearchTerm("")}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}
          </div>

          {/* Sort */}
          <div className="sort-group">
            {[
              { key: "newest", label: "Newest" },
              { key: "oldest", label: "Oldest" },
              { key: "score", label: "Top Score" },
            ].map((s) => (
              <button
                key={s.key}
                className={`sort-btn ${sortBy === s.key ? "active" : ""}`}
                onClick={() => setSortBy(s.key)}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Count */}
          <div className="result-count">
            <span className="count-num">{filtered.length}</span>
            <span className="count-label">
              {filtered.length === 1 ? "report" : "reports"}
            </span>
          </div>
        </div>
      </section>

      {/* ── GRID ── */}
      <main className="rp-main">
        <div className="rp-main-inner">
          {filtered.length === 0 ? (
            <div className="no-results">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <line x1="8" y1="11" x2="14" y2="11" />
              </svg>
              <h3>No matching reports</h3>
              <p>Try adjusting your search term</p>
            </div>
          ) : (
            <div className="reports-grid">
              {filtered.map((report, index) => {
                const score = report.matchScore || 0;
                return (
                  <article
                    key={report._id}
                    className={`report-card ${deletingId === report._id ? "deleting" : ""}`}
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    {/* Card top accent */}
                    <div className={`card-accent ${getScoreColor(score)}`} />

                    {/* Card header */}
                    <div className="card-header">
                      <div className="card-title-wrap">
                        <h2 className="card-title">{report.title || "Untitled Report"}</h2>
                        <span className="card-date">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="12" height="12">
                            <rect x="3" y="4" width="18" height="18" rx="2" />
                            <line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" />
                            <line x1="3" y1="10" x2="21" y2="10" />
                          </svg>
                          {formatDate(report.createdAt)}
                        </span>
                      </div>

                      {/* Score Ring */}
                      <div className="mini-ring-wrap">
                        <svg viewBox="0 0 72 72">
                          <circle className="ring-bg" cx="36" cy="36" r="32" />
                          <circle
                            className={`ring-fill ${getScoreColor(score)}`}
                            cx="36"
                            cy="36"
                            r="32"
                            strokeDasharray={circumference}
                            strokeDashoffset={getOffset(score)}
                          />
                        </svg>
                        <div className="ring-value">
                          <strong>{score}</strong>
                          <small>%</small>
                        </div>
                      </div>
                    </div>

                    {/* Stats chips */}
                    <div className="card-chips">
                      {[
                        {
                          icon: "M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01",
                          count: report.technicalQuestions?.length || 0,
                          label: "Questions",
                        },
                        {
                          icon: "M13 10V3L4 14h7v7l9-11h-7z",
                          count: report.skillGaps?.length || 0,
                          label: "Gaps",
                        },
                        {
                          icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
                          count: report.preparationPlan?.length || 0,
                          label: "Days",
                        },
                      ].map((chip, ci) => (
                        <div className="chip" key={ci}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d={chip.icon} />
                          </svg>
                          <span className="chip-count">{chip.count}</span>
                          <span className="chip-label">{chip.label}</span>
                        </div>
                      ))}
                    </div>

                    {/* Preview sections */}
                    {report.technicalQuestions?.length > 0 && (
                      <div className="card-section">
                        <div className="section-head">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" />
                            <line x1="12" y1="17" x2="12.01" y2="17" />
                          </svg>
                          <h3>Questions Preview</h3>
                        </div>
                        <ul className="preview-list">
                          {report.technicalQuestions.slice(0, 2).map((q, qi) => (
                            <li key={qi}>
                              <span className="q-marker">Q{qi + 1}</span>
                              <span className="q-preview">{q.question}</span>
                            </li>
                          ))}
                          {report.technicalQuestions.length > 2 && (
                            <li className="more-tag">
                              +{report.technicalQuestions.length - 2} more questions
                            </li>
                          )}
                        </ul>
                      </div>
                    )}

                    {report.skillGaps?.length > 0 && (
                      <div className="card-section">
                        <div className="section-head">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                          <h3>Skill Gaps</h3>
                        </div>
                        <div className="skill-tags">
                          {report.skillGaps.slice(0, 3).map((s, si) => (
                            <span
                              key={si}
                              className={`skill-tag ${s.difficulty?.toLowerCase() || "medium"}`}
                            >
                              {s.skill}
                              <span className="tag-dot" />
                            </span>
                          ))}
                          {report.skillGaps.length > 3 && (
                            <span className="skill-tag more">
                              +{report.skillGaps.length - 3}
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Card actions */}
                    <div className="card-actions">
                      {confirmId === report._id ? (
                        <div className="confirm-row">
                          <span className="confirm-text">Delete this report?</span>
                          <button
                            className="rp-btn danger sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(report._id);
                            }}
                            disabled={deletingId === report._id}
                          >
                            {deletingId === report._id ? (
                              <span className="mini-spinner" />
                            ) : (
                              "Yes, Delete"
                            )}
                          </button>
                          <button className="rp-btn ghost sm" onClick={cancelDelete}>
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <>
                          <button
                            className="rp-btn ghost sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(report._id);
                            }}
                          >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                              <line x1="10" y1="11" x2="10" y2="17" />
                              <line x1="14" y1="11" x2="14" y2="17" />
                            </svg>
                            Delete
                          </button>
                          <button
                            className="rp-btn primary sm"
                            onClick={() => navigate(`/report/${report._id}`)}
                          >
                            View Report
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polyline points="9 18 15 12 9 6" />
                            </svg>
                          </button>
                        </>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* ── FOOTER ── */}
      <footer className="rp-footer">
        <div className="rp-footer-inner">
          <p>
            {reports.length} {reports.length === 1 ? "report" : "reports"} total
            • Powered by ProfileCraft AI
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Reports;