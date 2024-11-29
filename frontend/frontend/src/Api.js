// src/api.js
import axios from 'axios';

const API_URL = "http://localhost:8080/api/chess";
const USER_API_URL = "http://localhost:8080/users";

export const makeMove = async (move) => {
    try {
        const response = await axios.post(`${API_URL}/move`, move);
        return response.data;
    } catch (error) {
        console.error("Error making move:", error);
        throw error;
    }
};

export const enemyMove = async () => {
    try {
        const response = await axios.post(`${API_URL}/ai_move`);
        return response.data;
    } catch (error) {
        console.error("Error making enemy move:", error);
        throw error;
    }
}

export const getStatus = async () => {
    try {
        const response = await axios.get(`${API_URL}/status`);
        return response.data;
    } catch (error) {
        console.error("Error fetching game status:", error);
        throw error;
    }
}

export const startNewGame = async () => {
    try {
        const response = await axios.post(`${API_URL}/start`);
        return response.data;
    } catch (error) {
        console.error("Error starting new game:", error);
        throw error;
    }
}

export const restartGame = async () => {
    try {
        const response = await axios.post(`${API_URL}/restart`);
        return response.data;
    } catch (error) {
        console.error("Error restarting game:", error);
        throw error;
    }
}

export const createUser = async (username, password) => {
    try {
        const response = await axios.post(`${USER_API_URL}/create`, { username, password });
    } catch (error) {
        console.error("Error creating user:", error);
        throw error;
    }
}

export const getUser = async (username, password) => {
    try {
        console.log("Before:");
        const response = await axios.get(`${USER_API_URL}/findUser/${username}`);
        console.log("After:");
        return response.data;
    } catch (error) {
        console.error("Error creating user:", error);
        throw error;
    }
}

export const resetPassword = async (username, newPassword) => {
    try {
        console.log("Before:");
        const response = await axios.post(`${USER_API_URL}/resetPassword`, {username, newPassword});
        console.log("After:");
        return response.data;
    } catch (error) {
        console.error("Error creating user:", error);
        throw error;
    }
}

;
