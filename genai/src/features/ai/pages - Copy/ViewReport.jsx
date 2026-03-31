// ViewReport.jsx
import React, { useEffect, useContext, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useAiReport from "../services/ai.hooks";
import { AiContext } from "../services/ai.context";
import "../styles/ViewReport.scss";

const ViewReport = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { report, loading } = useContext(AiContext);
  const { getOneReport} = useAiReport();
  const [activeTab, setActiveTab] = useState("overview");
  const [expandedQuestion, setExpandedQuestion] = useState(null);

  useEffect(() => {
    if (id) {
      getOneReport(id);
    }
  }, [id]);

  const getScoreColor = (score) => {
    
    if (score >= 70) return "high";
    if (score >= 40) return "medium";
    return "low";

  };

  const getDifficultyClass = (difficulty) => {
    return difficulty?.toLowerCase() || "medium";
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const toggleQuestion = (index) => {
    setExpandedQuestion(expandedQuestion === index ? null : index);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader">
          <div className="loader-ring"></div>
          <div className="loader-ring"></div>
          <div className="loader-ring"></div>
          <span className="loading-text">Loading Report...</span>
        </div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="error-container">
        <div className="error-icon">📄</div>
        <h2>Report Not Found</h2>
        <p>The report you're looking for doesn't exist or has been deleted.</p>
        <button onClick={() => navigate("/reports")} className="back-btn">
          ← Back to Reports
        </button>
      </div>
    );
  }

  return (
    <div className="report-page">
      {/* Header Section */}
      <header className="report-header">
        <div className="header-top">
          <button onClick={() => navigate("/reports")} className="back-button">
            <span className="icon">←</span>
            <span>Back to Reports</span>
          </button>
          <div className="header-actions">
            <button className="action-btn" onClick={() => window.print()}>
              🖨️ Print
            </button>
          </div>
        </div>
        
        <div className="header-content">
          <div className="title-section">
            <h1>{report.title}</h1>
            <div className="meta-info">
              <span className="date">
                📅 {formatDate(report.createdAt)}
              </span>
              <span className="job-badge">
                💼 {report.jobDescription}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Overview */}
      <section className="stats-section">
        <div className="stats-container">
          {/* Match Score */}
          <div className="stat-card score-card">
            <div className="score-circle">
              <svg viewBox="0 0 100 100">
                <circle
                  className="score-bg"
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  strokeWidth="8"
                />
                <circle
                  className={`score-progress ${getScoreColor(report.matchScore || 0)}`}
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  strokeWidth="8"
                  strokeDasharray={`${(report.matchScore || 0) * 2.83} 283`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="score-value">
                <span className="number">{report.matchScore || 0}</span>
                <span className="percent">%</span>
              </div>
            </div>
            <div className="stat-label">Match Score</div>
          </div>

          {/* Questions Count */}
          <div className="stat-card">
            <div className="stat-icon">❓</div>
            <div className="stat-value">{report.technicalQuestions?.length || 0}</div>
            <div className="stat-label">Technical Questions</div>
          </div>

          {/* Skill Gaps Count */}
          <div className="stat-card">
            <div className="stat-icon">🎯</div>
            <div className="stat-value">{report.skillGaps?.length || 0}</div>
            <div className="stat-label">Skill Gaps</div>
          </div>

          {/* Preparation Days */}
          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <div className="stat-value">{report.preparationPlan?.length || 0}</div>
            <div className="stat-label">Days Plan</div>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <nav className="report-tabs">
        <button
          className={activeTab === "overview" ? "active" : ""}
          onClick={() => setActiveTab("overview")}
        >
          <span className="tab-icon">📋</span>
          <span className="tab-text">Overview</span>
        </button>
        <button
          className={activeTab === "questions" ? "active" : ""}
          onClick={() => setActiveTab("questions")}
        >
          <span className="tab-icon">❓</span>
          <span className="tab-text">Questions</span>
          <span className="tab-badge">{report.technicalQuestions?.length || 0}</span>
        </button>
        <button
          className={activeTab === "skills" ? "active" : ""}
          onClick={() => setActiveTab("skills")}
        >
          <span className="tab-icon">🎯</span>
          <span className="tab-text">Skill Gaps</span>
          <span className="tab-badge">{report.skillGaps?.length || 0}</span>
        </button>
        <button
          className={activeTab === "plan" ? "active" : ""}
          onClick={() => setActiveTab("plan")}
        >
          <span className="tab-icon">📅</span>
          <span className="tab-text">Prep Plan</span>
          <span className="tab-badge">{report.preparationPlan?.length || 0}</span>
        </button>
      </nav>

      {/* Tab Content */}
      <main className="report-content">
        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="tab-content overview-tab">
            {/* Job Description Card */}
            <div className="content-card">
              <div className="card-header">
                <div className="header-icon">💼</div>
                <h3>Job Description</h3>
              </div>
              <div className="card-body">
                <p className="job-description-text">{report.jobDescription}</p>
              </div>
            </div>

            {/* Self Description Card */}
            {report.selfDescription && (
              <div className="content-card">
                <div className="card-header">
                  <div className="header-icon">👤</div>
                  <h3>Self Description</h3>
                </div>
                <div className="card-body">
                  <p>{report.selfDescription}</p>
                </div>
              </div>
            )}

            {/* Resume Card */}
            {report.resume && (
              <div className="content-card resume-card">
                <div className="card-header">
                  <div className="header-icon">📄</div>
                  <h3>Resume Content</h3>
                  <button 
                    className="expand-btn"
                    onClick={() => {
                      const el = document.querySelector('.resume-content');
                      el.classList.toggle('expanded');
                    }}
                  >
                    Show More
                  </button>
                </div>
                <div className="card-body">
                  <pre className="resume-content">{report.resume}</pre>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Technical Questions Tab */}
        {activeTab === "questions" && (
          <div className="tab-content questions-tab">
            <div className="section-header">
              <h2>
                <span className="icon">❓</span>
                Technical Interview Questions
              </h2>
              <p>Prepare these questions to ace your interview</p>
            </div>

            {report.technicalQuestions?.length > 0 ? (
              <div className="questions-list">
                {report.technicalQuestions.map((item, index) => (
                  <div 
                    key={index} 
                    className={`question-card ${expandedQuestion === index ? 'expanded' : ''}`}
                  >
                    <div 
                      className="question-header"
                      onClick={() => toggleQuestion(index)}
                    >
                      <div className="question-number">Q{index + 1}</div>
                      <div className="question-text">
                        <h4>{item.question}</h4>
                      </div>
                      <div className="expand-icon">
                        {expandedQuestion === index ? '−' : '+'}
                      </div>
                    </div>
                    
                    <div className="question-details">
                      <div className="detail-section intention">
                        <div className="detail-label">
                          <span className="label-icon">💡</span>
                          Why they ask this:
                        </div>
                        <p>{item.intention}</p>
                      </div>
                      
                      <div className="detail-section answer">
                        <div className="detail-label">
                          <span className="label-icon">✅</span>
                          Suggested Answer:
                        </div>
                        <p>{item.answer}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">📝</div>
                <h3>No Questions Available</h3>
                <p>Technical questions will appear here once generated.</p>
              </div>
            )}
          </div>
        )}

        {/* Skill Gaps Tab */}
        {activeTab === "skills" && (
          <div className="tab-content skills-tab">
            <div className="section-header">
              <h2>
                <span className="icon">🎯</span>
                Skill Gap Analysis
              </h2>
              <p>Areas to improve for better job matching</p>
            </div>

            {report.skillGaps?.length > 0 ? (
              <div className="skills-grid">
                {report.skillGaps.map((gap, index) => (
                  <div 
                    key={index} 
                    className={`skill-card ${getDifficultyClass(gap.difficulty)}`}
                  >
                    <div className="skill-header">
                      <h4>{gap.skill}</h4>
                      <span className={`difficulty-badge ${getDifficultyClass(gap.difficulty)}`}>
                        {gap.difficulty === 'high' && '🔴'}
                        {gap.difficulty === 'medium' && '🟡'}
                        {gap.difficulty === 'low' && '🟢'}
                        {gap.difficulty}
                      </span>
                    </div>
                    
                    <div className="skill-body">
                      <div className="recommendation-section">
                        <div className="rec-label">
                          <span className="rec-icon">📚</span>
                          Recommendation
                        </div>
                        <p>{gap.recommendation}</p>
                      </div>
                    </div>
                    
                    <div className="skill-footer">
                      <div className="priority-bar">
                        <span className="priority-label">Priority:</span>
                        <div className="priority-dots">
                          <span className={`dot ${gap.difficulty === 'low' || gap.difficulty === 'medium' || gap.difficulty === 'high' ? 'active' : ''}`}></span>
                          <span className={`dot ${gap.difficulty === 'medium' || gap.difficulty === 'high' ? 'active' : ''}`}></span>
                          <span className={`dot ${gap.difficulty === 'high' ? 'active' : ''}`}></span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state success">
                <div className="empty-icon">🎉</div>
                <h3>No Skill Gaps Found!</h3>
                <p>Great job! Your skills match the job requirements.</p>
              </div>
            )}
          </div>
        )}

        {/* Preparation Plan Tab */}
        {activeTab === "plan" && (
          <div className="tab-content plan-tab">
            <div className="section-header">
              <h2>
                <span className="icon">📅</span>
                Interview Preparation Plan
              </h2>
              <p>Your personalized {report.preparationPlan?.length || 0}-day preparation roadmap</p>
            </div>

            {report.preparationPlan?.length > 0 ? (
              <div className="timeline">
                {report.preparationPlan.map((day, index) => (
                  <div key={index} className="timeline-item">
                    <div className="timeline-marker">
                      <div className="marker-dot">
                        <span>{day.day}</span>
                      </div>
                      <div className="marker-line"></div>
                    </div>
                    
                    <div className="timeline-content">
                      <div className="day-card">
                        <div className="day-header">
                          <span className="day-label">Day {day.day}</span>
                          <h4>{day.focus}</h4>
                        </div>
                        
                        <div className="day-tasks">
                          <div className="tasks-label">
                            <span className="tasks-icon">📝</span>
                            Tasks to complete:
                          </div>
                          <ul className="task-list">
                            {day.tasks?.map((task, taskIndex) => (
                              <li key={taskIndex}>
                                <label className="task-item">
                                  <input type="checkbox" />
                                  <span className="checkmark"></span>
                                  <span className="task-text">{task}</span>
                                </label>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">📋</div>
                <h3>No Preparation Plan</h3>
                <p>A preparation plan will be generated based on your profile.</p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="report-footer">
        <div className="footer-content">
          <p className="footer-text">
            Report generated on {formatDate(report.createdAt)}
          </p>
          <div className="footer-actions">
            <button className="btn-secondary" onClick={() => window.print()}>
              🖨️ Print Report
            </button>
            <button className="btn-primary" onClick={() => navigate("/reports")}>
              View All Reports →
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ViewReport;