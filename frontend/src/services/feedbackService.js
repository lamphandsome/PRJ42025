import {API_URL, authHeaders, handleResponse} from "./config";


const feedbackService = {
    /** 💬 Gửi phản hồi cho đơn hàng */
    sendFeedback: async (orderId, content, rating = 5) => {
        try {
            const response = await fetch(`${API_URL}/feedback/${orderId}`, {
                method: "POST",
                headers: authHeaders(),
                body: JSON.stringify({ content, rating }),
            });
            return await handleResponse(response, "Không thể gửi phản hồi");
        } catch (error) {
            console.error("❌ Lỗi khi gửi phản hồi:", error);
            throw error;
        }
    },

    /** 🌍 Lấy toàn bộ feedback (hiển thị như mạng xã hội) */
    getAllFeedbacks: async () => {
        try {
            const response = await fetch(`${API_URL}/feedback`, {
                method: "GET",
                headers: authHeaders(),
            });
            return await handleResponse(response, "Không thể tải danh sách phản hồi");
        } catch (error) {
            console.error("❌ Lỗi khi tải phản hồi:", error);
            throw error;
        }
    },
};

export default feedbackService;
