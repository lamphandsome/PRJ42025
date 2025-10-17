import React, { useEffect, useState } from "react";
import ReportService from "../services/reportService";
import { Line } from "react-chartjs-2";
import { Card } from "react-bootstrap";
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend } from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

export default function RevenueDashboard() {
    const [year, setYear] = useState(new Date().getFullYear());
    const [revenueData, setRevenueData] = useState([]);

    useEffect(() => {
        ReportService.getRevenueByMonth(year).then(setRevenueData);
    }, [year]);

    const chartData = {
        labels: revenueData.map((r) => `Tháng ${r.month}`),
        datasets: [
            {
                label: `Doanh thu năm ${year}`,
                data: revenueData.map((r) => r.revenue),
                fill: true,
                borderColor: "#4CAF50",
                backgroundColor: "rgba(76, 175, 80, 0.2)",
                tension: 0.3,
                pointRadius: 4,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: { position: "bottom" },
            tooltip: { mode: "index", intersect: false },
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    callback: (val) => val.toLocaleString("vi-VN"),
                },
            },
        },
    };

    return (
        <div className="max-w-5xl mx-auto mt-10 space-y-6">
            <Card className="p-4 shadow-lg">
                <div className="flex justify-between items-center mb-3">
                    <h2 className="text-xl font-bold">📈 Báo cáo doanh thu</h2>
                    <select
                        value={year}
                        onChange={(e) => setYear(Number(e.target.value))}
                        className="border p-2 rounded"
                    >
                        {[2023, 2024, 2025].map((y) => (
                            <option key={y} value={y}>{y}</option>
                        ))}
                    </select>
                </div>
                <Line key={year + "-" + revenueData.length} data={chartData} options={chartOptions} />
            </Card>

            <Card className="p-4 shadow-md mt-4">
                <h3 className="font-semibold mb-2">Chi tiết doanh thu</h3>
                <table className="table-auto w-full border">
                    <thead className="bg-gray-100">
                    <tr>
                        <th className="px-3 py-2 border">Tháng</th>
                        <th className="px-3 py-2 border text-right">Doanh thu (VNĐ)</th>
                    </tr>
                    </thead>
                    <tbody>
                    {revenueData.map((r) => (
                        <tr key={r.month}>
                            <td className="px-3 py-2 border">Tháng {r.month}</td>
                            <td className="px-3 py-2 border text-right">{r.revenue.toLocaleString("vi-VN")}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </Card>
        </div>
    );
}
