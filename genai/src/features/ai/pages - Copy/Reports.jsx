// Updated Reports.jsx with SCSS
import React, { useEffect, useContext } from "react";
import useAiReport from "../services/ai.hooks";
import { AiContext } from "../services/ai.context";
import { useNavigate } from "react-router-dom";
import styles from "../styles/Report.module.scss";

const Reports = () => {
  const { reports = [], loading } = useContext(AiContext);
  const { getAllReports } = useAiReport();
  const navigate = useNavigate();

  useEffect(() => {
    getAllReports();
  }, [getAllReports]);

  const getScoreClass = (score) => {
    if (score >= 70) return styles.high;
    if (score >= 40) return styles.medium;
    return styles.low;
  };

  const getDifficultyClass = (difficulty) => {
    const level = difficulty?.toLowerCase();
    if (level === 'easy') return styles.easy;
    if (level === 'hard') return styles.hard;
    return styles.medium;
  };

  if (loading) {
    return (
      <div className={styles.loadingState}>
        <div className={styles.spinner}></div>
        <p>Loading Reports...</p>
      </div>
    );
  }

  if (!reports || reports.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.icon}>📄</div>
        <p>No Reports Found</p>
      </div>
    );
  }

  return (
    <div className={styles.reportsContainer}>
      <div className={styles.header}>
        <h1>AI Resume Reports</h1>
        <p>Analyze your career readiness with AI-powered insights</p>
      </div>

      <div className={styles.reportsGrid}>
        {reports.map((report) => (
          <div key={report._id} className={styles.reportCard}>
            <h2 className={styles.cardTitle}>{report.title}</h2>

            <div className={styles.matchScoreSection}>
              <p className={styles.label}>Match Score</p>
              <div className={styles.progressBar}>
                <div
                  className={`${styles.progressFill} ${getScoreClass(report.matchScore || 0)}`}
                  style={{ width: `${report.matchScore || 0}%` }}
                />
              </div>
              <p className={styles.scoreValue}>{report.matchScore || 0}%</p>
            </div>

            {report.technicalQuestions?.length > 0 && (
              <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Technical Questions</h3>
                {report.technicalQuestions.slice(0, 2).map((q, i) => (
                  <p key={i} className={styles.listItem}>
                    {q.question}
                  </p>
                ))}
              </div>
            )}

            {report.skillGaps?.length > 0 && (
              <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Skill Gaps</h3>
                {report.skillGaps.slice(0, 2).map((s, i) => (
                  <p key={i} className={styles.listItem}>
                    {s.skill}
                    <span className={`${styles.difficulty} ${getDifficultyClass(s.difficulty)}`}>
                      {s.difficulty}
                    </span>
                  </p>
                ))}
              </div>
            )}

            <button
              onClick={() => navigate(`/report/${report._id}`)}
              className={styles.viewButton}
            >
              View Full Report →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reports;