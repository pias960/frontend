import { createContext, useState } from "react";

export const AiContext = createContext({});

export const AiContextProvider = ({ children }) => {
  const [reports, setReports] = useState([]); // default empty array
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  return (
    <AiContext.Provider value={{ reports, setReports, report, setReport, loading, setLoading, error, setError }}>
      {children}
    </AiContext.Provider>
  );
};