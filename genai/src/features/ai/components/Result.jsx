import React, { useContext } from 'react';
import '../styles/Report.module.scss';
import { AiContext } from '../services/ai.context';

const Result = ({ report, loading }) => {
  const { setReport } = useContext(AiContext);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="report">
      <button onClick={() => setReport(null)}>Generate New Report</button>
      <h2>Technical Questions</h2>
      {report.technicalQuestions?.map((q, i) => (
        <div className="card" key={i}>
          <strong>{q.question}</strong>
          <p><b>Intention:</b> {q.intention}</p>
          <p><b>Answer:</b> {q.answer}</p>
        </div>
      ))}

      <h2>Skill Gaps</h2>
      {report.skillGaps?.map((s, i) => (
        <div className="card" key={i}>
          <strong>{s.skill}</strong>
          <p>{s.recommendation}</p>
          <span className={`difficulty ${s.difficulty}`}>
            {s.difficulty}
          </span>
        </div>
      ))}

      <h2>Preparation Plan</h2>
      {report.preparationPlan?.map((day, i) => (
        <div className="day" key={i}>
          <strong>Day {day.day}</strong>
          <p>{day.focus}</p>
          <ul>
            {day.tasks.map((t, j) => (
              <li key={j}>{t}</li>
            ))}
          </ul>
        </div>
      ))}

    </div>
  );
};

export default Result;
