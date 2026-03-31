import axios from "axios";

// Axios instance
const api = axios.create({
    baseURL: 'http://localhost:3000/api/auth', // backend base URL
    withCredentials: true, // send cookies
});

// Login
export async function login({ email, password }) {
    try {
        const res = await api.post("/login", { email, password });
        return res.data;
    } catch (err) {
        console.error("login failed", {
            payload: { email, password },
            response: err?.response?.data,
            message: err?.message,
        });
        throw err;
    }
}

// Register
export async function register({ username, email, password }) {
    try {
        // Map frontend username -> backend name
        const res = await api.post("/register", {username, email, password });
        return res.data;
    } catch (err) {
        console.log(err);
        throw err;
    }
}

// Logout
export async function logout() {
    try {
        const res = await api.get("/logout");
        return res.data;
    } catch (err) {
        console.log(err);
        throw err;
    }
}

// Get current logged-in user
export async function currentUser() {
    try {
        const res = await api.get("/get-user");
        return res.data;
    } catch (err) {
        console.error(err);
        throw err;
    }
}