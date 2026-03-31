import { useContext, useCallback } from "react";
import {
  getUserReport,
  getUserAllReports,
  generateAiReport,
  deleteUserReport,
} from "../api/ai.api";
import { AiContext } from "./ai.context";

const useAiReport = () => {
  const context = useContext(AiContext);

  if (!context) {
    throw new Error("useAiReport must be used inside AiContext.Provider");
  }

  const { setLoading, setReport, setReports, setError } = context;

  // ─── Generate New Report ───
  const generateReport = useCallback(
    async ({ jobDescription, resume, selfDescription }) => {
      setLoading(true);
      setError(null);
      try {
        // Backend returns: { message, report }
        const response = await generateAiReport({
          jobDescription,
          resume,
          selfDescription,
        });

        // Extract the report object from response
        const report = response?.report || response;
        setReport(report);
        return report;
      } catch (err) {
        const message = err?.response?.data?.message || err?.message || "Failed to generate report";
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [setLoading, setReport, setError]
  );

  // ─── Get Single Report ───
  const getOneReport = useCallback(
    async (id) => {
      if (!id) {
        setError("Report ID is required");
        return;
      }

      setLoading(true);
      setError(null);
      try {
        // Backend returns: { report }
        const response = await getUserReport(id);

        const report = response?.report || response;
        setReport(report);
        return report;
      } catch (err) {
        const message = err?.response?.data?.message || err?.message || "Failed to fetch report";
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [setLoading, setReport, setError]
  );

  // ─── Get All Reports ───
  const getAllReports = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Backend returns: reports[] (direct array)
      const response = await getUserAllReports();

      // Handle both cases: direct array or { reports: [] }
      const reports = Array.isArray(response)
        ? response
        : response?.reports || [];

      setReports(reports);
      return reports;
    } catch (err) {
      const message = err?.response?.data?.message || err?.message || "Failed to fetch all reports";
      setError(message);
      setReports([]);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [setLoading, setReports, setError]);

  // ─── Delete Report ───
  const deleteReport = useCallback(
    async (id) => {
      if (!id) {
        setError("Report ID is required");
        return;
      }

      // Don't set full page loading for delete
      setError(null);
      try {
        // Backend returns: { message, reports }
        const response = await deleteUserReport(id);

        // Extract the updated reports array
        const reports = Array.isArray(response)
          ? response
          : response?.reports || [];

        setReports(reports);
        return reports;
      } catch (err) {
        const message = err?.response?.data?.message || err?.message || "Failed to delete report";
        setError(message);
        throw err;
      }
    },
    [setReports, setError]
  );

  return {
    generateReport,
    getOneReport,
    getAllReports,
    deleteReport,
  };
};

export default useAiReport;