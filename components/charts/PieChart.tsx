"use client";

import { PieChart as RechartsPieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface PieChartProps {
    data: Record<string, string | number>[];
    dataKey: string;
    nameKey: string;
    title?: string;
    colors?: string[];
}

const DEFAULT_COLORS = ["#1e3a8a", "#3b82f6", "#06b6d4", "#22d3ee", "#0891b2", "#0e7490"];

export default function PieChart({ data, dataKey, nameKey, title, colors = DEFAULT_COLORS }: PieChartProps) {
    return (
        <div className="w-full">
            {title && <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">{title}</h3>}
            <ResponsiveContainer width="100%" height={300}>
                <RechartsPieChart>
                    <Pie
                        data={data}
                        dataKey={dataKey}
                        nameKey={nameKey}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        label
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                        ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                </RechartsPieChart>
            </ResponsiveContainer>
        </div>
    );
}
