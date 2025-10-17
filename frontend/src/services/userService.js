import { authHeaders } from "./config"; // nếu bạn đã có
const API_URL = "http://localhost:8080/api/users";

const userService = {
    getAllUsers: async () => {
        const res = await fetch(API_URL, { headers: authHeaders() });
        if (!res.ok) throw new Error("Lỗi khi tải danh sách user");
        return res.json();
    },

    getUserById: async (id) => {
        const res = await fetch(`${API_URL}/${id}`, { headers: authHeaders() });
        if (!res.ok) throw new Error("Không tìm thấy user");
        return res.json();
    },

    updatePassword: async (id, newPassword) => {
        const res = await fetch(`${API_URL}/${id}/password`, {
            method: "PUT",
            headers: { ...authHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify({ newPassword }),
        });
        if (!res.ok) throw new Error("Cập nhật mật khẩu thất bại");
        return res.json();
    },

    toggleActive: async (id, active) => {
        const res = await fetch(`${API_URL}/${id}/active`, {
            method: "PUT",
            headers: { ...authHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify({ active }),
        });
        if (!res.ok) throw new Error("Thay đổi trạng thái thất bại");
        return res.json();
    },
};

export default userService;
