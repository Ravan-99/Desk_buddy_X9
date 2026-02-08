"use client";

import PageHeader from "@/components/common/PageHeader";
import Card from "@/components/ui/Card";
import Table from "@/components/ui/Table";
import { literatureReview, comparisonTable } from "@/data/literature";
import { useState } from "react";
import { FaFileExcel } from "react-icons/fa";

export default function LiteraturePage() {
    const [expandedId, setExpandedId] = useState<number | null>(null);

    const categories = [
        { key: "robotics", title: "Robotics & Navigation", papers: literatureReview.robotics },
        { key: "ai", title: "Artificial Intelligence & Machine Learning", papers: literatureReview.ai },
        { key: "controlSystems", title: "Control Systems", papers: literatureReview.controlSystems },
    ];

    const tableColumns = [
        { key: "paper", label: "Paper" },
        { key: "approach", label: "Approach" },
        { key: "accuracy", label: "Accuracy" },
        { key: "computationalCost", label: "Computational Cost" },
        { key: "realTimeCapable", label: "Real-Time" },
        { key: "limitations", label: "Limitations" },
    ];

    return (
        <>
            <PageHeader
                title="Literature Review"
                description="Comprehensive review of relevant research in robotics, AI, and control systems"
            >
                <a
                    href="https://docs.google.com/spreadsheets/d/1vi5YLbXMSTXZO4Hus0ZoGNT3ZYhEgUL6ilyJtmOgIFs/edit?gid=0#gid=0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition-colors font-medium shadow-sm"
                >
                    <FaFileExcel className="w-5 h-5" />
                    View in Google Sheets
                </a>
            </PageHeader>

            <div className="section container-custom">
                {/* Introduction */}
                <Card className="mb-8">
                    <h2 className="text-2xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                        Review Overview
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300">
                        This literature review examines current state-of-the-art research in autonomous robotics,
                        focusing on three key areas: navigation and localization techniques, artificial intelligence
                        for decision-making, and control system design. We analyze {literatureReview.robotics.length + literatureReview.ai.length + literatureReview.controlSystems.length} seminal
                        papers published between 2023-2024 to establish the theoretical foundation for our work.
                    </p>
                </Card>

                {/* Literature by Category */}
                {categories.map((category) => (
                    <div key={category.key} className="mb-8">
                        <h2 className="text-2xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                            {category.title}
                        </h2>
                        <div className="space-y-4">
                            {category.papers.map((paper) => (
                                <Card key={paper.id} className="cursor-pointer" hover={false}>
                                    <div onClick={() => setExpandedId(expandedId === paper.id ? null : paper.id)}>
                                        <div className="flex justify-between items-start">
                                            <div className="flex-1">
                                                <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                                                    [{paper.id}] {paper.title}
                                                </h3>
                                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                                                    {paper.authors} ({paper.year})
                                                </p>
                                                <p className="text-sm italic text-cyan-700 dark:text-cyan-400 mb-2">
                                                    {paper.journal}
                                                </p>
                                                <p className="text-xs text-gray-500 dark:text-gray-500">
                                                    DOI: {paper.doi}
                                                </p>
                                            </div>
                                            <button className="text-blue-900 dark:text-cyan-400 ml-4">
                                                {expandedId === paper.id ? "▼" : "▶"}
                                            </button>
                                        </div>

                                        {expandedId === paper.id && (
                                            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-slate-700">
                                                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Summary</h4>
                                                <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
                                                    {paper.summary}
                                                </p>

                                                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Key Findings</h4>
                                                <ul className="list-disc list-inside space-y-1 text-sm text-gray-700 dark:text-gray-300 mb-4">
                                                    {paper.keyFindings.map((finding, idx) => (
                                                        <li key={idx}>{finding}</li>
                                                    ))}
                                                </ul>

                                                <div className="flex items-center gap-2">
                                                    <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">
                                                        Relevance:
                                                    </span>
                                                    <span
                                                        className={`text-xs font-bold ${paper.relevance.startsWith("High")
                                                            ? "text-green-600"
                                                            : "text-orange-600"
                                                            }`}
                                                    >
                                                        {paper.relevance}
                                                    </span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                ))}

                {/* Comparative Analysis */}
                <div>
                    <h2 className="text-2xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                        Comparative Analysis
                    </h2>
                    <Card>
                        <Table columns={tableColumns} data={comparisonTable} />
                    </Card>
                </div>
            </div>
        </>
    );
}
