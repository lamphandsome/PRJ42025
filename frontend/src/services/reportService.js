import { authHeaders, handleResponse } from "./config";

const API_URL = "http://localhost:8080/api/report";

const ReportService = {
    getRevenueByMonth: async (year) => {
        const res = await fetch(`${API_URL}/month/${year}`, { headers: authHeaders() });
        return handleResponse(res);
    },
    getRevenueByYear: async () => {
        const res = await fetch(`${API_URL}/year`, { headers: authHeaders() });
        return handleResponse(res);
    },
    getRevenueByDay: async (month, year) => {
        const res = await fetch(`${API_URL}/day?month=${month}&year=${year}`, { headers: authHeaders() });
        return handleResponse(res);
    },
};

export default ReportService;
