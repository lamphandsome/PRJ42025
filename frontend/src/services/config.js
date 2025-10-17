import {getToken} from "./authService";

 export const API_URL = "http://localhost:8080/api";

// Hàm tiện ích tự động thêm Authorization header
export const authHeaders = () => {
    const token = getToken();
    return {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` })
    };
};

export const handleResponse = async (response, errorMessage) => {
    if (!response.ok) {
        const text = await response.text();
        throw new Error(`${errorMessage}: ${text}`);
    }
    if (response.status !== 204) {
        return await response.json();
    }
    return null;
};