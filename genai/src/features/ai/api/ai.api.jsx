import axios from "axios";

// Axios instance
const api = axios.create({
    baseURL: 'http://localhost:3000/api/',
    withCredentials: true,
});

async function generateAiReport({  jobDescription, resume , selfDescription, }) {
    const formData = new FormData();
    formData.append("resume", resume);
    formData.append("jobDescription", jobDescription);
    formData.append("selfDescription", selfDescription);

    const res = await api.post("/generate-resume", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
    return res.data; // ✅ শুধু report object return
}

async function getUserReport(id) {
    const res = await api.get(`/get-userReports/${id}`);
    console.log(res.data);
    return res.data.report; // ✅ শুধু report object return
}

async function getUserAllReports() {
    const res = await api.get("/get-all-reports");
    console.log(res.data);
    return res.data || []; // ✅ শুধু array return
}
async function deleteUserReport(id) {
    const res = await api.delete(`/delete-report/${id}`);
    return res.data.reports;
}

export { generateAiReport, getUserReport, getUserAllReports,deleteUserReport };