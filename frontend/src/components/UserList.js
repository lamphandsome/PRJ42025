import React, { useEffect, useState } from "react";
import userService from "../services/userService";
import { Eye, Lock, Unlock, KeyRound } from "lucide-react";
import { motion } from "framer-motion";

export default function UserList() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [newPassword, setNewPassword] = useState("");
    const [showPasswordModal, setShowPasswordModal] = useState(false);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const data = await userService.getAllUsers();
            setUsers(data);
        } catch (err) {
            console.error("Lỗi khi tải user:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleToggleActive = async (user) => {
        try {
            await userService.toggleActive(user.id, !user.active);
            fetchUsers();
        } catch (err) {
            console.error("Lỗi khi thay đổi trạng thái:", err);
        }
    };

    const handleOpenPasswordModal = (user) => {
        setSelectedUser(user);
        setNewPassword("");
        setShowPasswordModal(true);
    };

    const handleChangePassword = async () => {
        if (!newPassword.trim()) return alert("Nhập mật khẩu mới!");
        try {
            await userService.updatePassword(selectedUser.id, newPassword);
            alert("Đổi mật khẩu thành công!");
            setShowPasswordModal(false);
        } catch (err) {
            console.error("Lỗi đổi mật khẩu:", err);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">
                👥 Quản lý người dùng
            </h1>

            {loading ? (
                <div className="text-center text-gray-500">Đang tải...</div>
            ) : (
                <motion.table
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full bg-white rounded-xl shadow-lg overflow-hidden"
                >
                    <thead className="bg-blue-600 text-white">
                    <tr>
                        <th className="p-3 text-left">Tên đăng nhập</th>
                        <th className="p-3 text-left">Email</th>
                        <th className="p-3 text-left">Họ tên</th>
                        <th className="p-3 text-center">Trạng thái</th>
                        <th className="p-3 text-center">Hành động</th>
                    </tr>
                    </thead>
                    <tbody>
                    {users.map((u, i) => (
                        <tr
                            key={i}
                            className="border-b hover:bg-blue-50 transition duration-200"
                        >
                            <td className="p-3">{u.username}</td>
                            <td className="p-3">{u.email}</td>
                            <td className="p-3">{u.fullname || "—"}</td>
                            <td className="text-center p-3">
                                {u.active ? (
                                    <span className="px-3 py-1 text-green-700 bg-green-100 rounded-full text-sm">
                      Hoạt động
                    </span>
                                ) : (
                                    <span className="px-3 py-1 text-red-700 bg-red-100 rounded-full text-sm">
                      Bị khóa
                    </span>
                                )}
                            </td>
                            <td className="text-center p-3 flex justify-center gap-3">
                                <button
                                    className="p-2 rounded-lg hover:bg-gray-100"
                                    onClick={() => console.log("Chi tiết", u.id)}
                                >
                                    <Eye className="text-blue-600" size={20} />
                                </button>
                                <button
                                    className="p-2 rounded-lg hover:bg-gray-100"
                                    onClick={() => handleOpenPasswordModal(u)}
                                >
                                    <KeyRound className="text-yellow-600" size={20} />
                                </button>
                                <button
                                    className="p-2 rounded-lg hover:bg-gray-100"
                                    onClick={() => handleToggleActive(u)}
                                >
                                    {u.active ? (
                                        <Lock className="text-red-600" size={20} />
                                    ) : (
                                        <Unlock className="text-green-600" size={20} />
                                    )}
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </motion.table>
            )}

            {/* Modal đổi mật khẩu */}
            {showPasswordModal && (
                <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl shadow-lg p-6 w-96">
                        <h2 className="text-xl font-semibold mb-4 text-gray-800">
                            🔑 Đổi mật khẩu cho {selectedUser.username}
                        </h2>
                        <input
                            type="password"
                            className="border w-full p-2 rounded-md mb-4 focus:outline-blue-500"
                            placeholder="Nhập mật khẩu mới"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                        />
                        <div className="flex justify-end gap-3">
                            <button
                                className="px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300"
                                onClick={() => setShowPasswordModal(false)}
                            >
                                Hủy
                            </button>
                            <button
                                className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                                onClick={handleChangePassword}
                            >
                                Lưu
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
