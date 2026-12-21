"use client";

import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface BarChartProps {
    data: Record<string, string | number>[];
    xKey: string;
    yKey: string;
    title?: string;
    color?: string;
}

export default function BarChart({ data, xKey, yKey, title, color = "#1e3a8a" }: BarChartProps) {
    return (
        <div className="w-full">
            {title && <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">{title}</h3>}
            <ResponsiveContainer width="100%" height={300}>
                <RechartsBarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey={xKey} />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey={yKey} fill={color} />
                </RechartsBarChart>
            </ResponsiveContainer>
        </div>
    );
}
