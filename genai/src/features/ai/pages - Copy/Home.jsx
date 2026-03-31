import React, { useState, useContext } from "react";
import useAiReport from "../services/ai.hooks";
import "../styles/Home.scss";
import { AiContext } from "../services/ai.context";
import Result from "../components/Result";
import { Navigate } from "react-router-dom";

const Home = () => {
  const { report, loading } = useContext(AiContext);
  const { generateReport } = useAiReport();
  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const [resume, setResume] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!jobDescription || !selfDescription || !resume) {
      alert("All fields required");
      return;
    }

    await generateReport({
      jobDescription,
      resume,
      selfDescription,
    });
    
    setJobDescription("");
    setSelfDescription("");
    setResume(null);

    
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="home">
      <div className="container">

        {report ? (
          <Result report={report} loading={loading} />
        ) : (
          <>
            <h1>ProfileCraft</h1>
            <p>AI Interview Preparation Tool</p>

            <form onSubmit={handleSubmit}>
              <div className="field">
                <label>Job Description</label>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  rows="5"
                />
              </div>

              <div className="field">
                <label>Self Description</label>
                <textarea
                  value={selfDescription}
                  onChange={(e) => setSelfDescription(e.target.value)}
                  rows="5"
                />
              </div>

              <div className="field">
                <label>Upload Resume (PDF)</label>
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={(e) => setResume(e.target.files[0])}
                />
              </div>

              <button type="submit" disabled={loading}>
                {loading ? "Analyzing..." : "Generate Report"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default Home;