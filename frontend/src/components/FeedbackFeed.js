import React, { useEffect, useState } from "react";
import FeedbackService from "../services/feedbackService";
import { motion } from "framer-motion";
import { Star } from "lucide-react"; // icon sao

export default function FeedbackFeed() {
    const [feedbacks, setFeedbacks] = useState([]);

    useEffect(() => {
        FeedbackService.getAllFeedbacks()
            .then((data) => setFeedbacks(data))
            .catch((err) => console.error("Lỗi khi tải feedback:", err));
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 py-10 px-4">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
                    💬 Phản hồi từ khách hàng
                </h1>

                {feedbacks.length === 0 ? (
                    <div className="text-center text-gray-500">
                        Chưa có phản hồi nào được gửi.
                    </div>
                ) : (
                    <div className="space-y-6">
                        {feedbacks.map((fb, index) => (
                            <motion.div
                                key={fb.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                style={{margin:'50px', padding:'25px'}}
                                className="bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 p-6 rounded-2xl border border-gray-100"
                            >
                                <div className="flex items-center gap-4">
                                    <img style={{width:'50px'}}
                                        src={`https://api.dicebear.com/9.x/initials/svg?seed=${
                                            fb.user?.fullname || fb.user?.username || "U"
                                        }`}
                                        alt="avatar"
                                        className="w-12 h-12 rounded-full border"
                                    />
                                    <div>
                                        <h3 className="font-semibold text-gray-800">
                                            {fb.user?.fullname || fb.user?.username || "Người dùng"}
                                        </h3>
                                        <small className="text-gray-400">
                                            {new Date(fb.feedbackDate).toLocaleString()}
                                        </small>
                                    </div>
                                </div>

                                <p className="text-gray-700 mt-4 leading-relaxed">{fb.comment}</p>

                                <div className="flex items-center mt-3">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={18}
                                            className={`${
                                                i < fb.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                                            }`}
                                        />
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
