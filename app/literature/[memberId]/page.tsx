"use client";

import { use, useState } from "react";
import { notFound } from "next/navigation";
import PageHeader from "@/components/common/PageHeader";
import Card from "@/components/ui/Card";
import { member1Papers, member2Papers, member3Papers, member4Papers, member5Papers } from "@/data/literatureMemberData";
import { FaFileExcel } from "react-icons/fa";

// Map member IDs to data
const memberData = {
    member1: { name: "Prince Chowdhury", papers: member1Papers },
    member2: { name: "Hasanul Banna Arafat", papers: member2Papers },
    member3: { name: "Tanjina Akter Limo", papers: member3Papers },
    member4: { name: "Aisha Haque", papers: member4Papers },
    member5: { name: "Wahiduzzaman Epon", papers: member5Papers },
};

export default function MemberLiteraturePage({ params }: { params: Promise<{ memberId: string }> }) {
    const { memberId } = use(params);
    const [expandedId, setExpandedId] = useState<number | null>(null);

    const data = memberData[memberId as keyof typeof memberData];

    if (!data) {
        notFound();
    }

    return (
        <>
            <PageHeader
                title="Literature Review"
                description={`Research papers reviewed by ${data.name}`}
            >
                <a
                    href="https://docs.google.com/spreadsheets/d/1O9LsWBwWR1Nb4dTfXF8my6cCZk5cZGwBezjLWeeYtF4/edit?usp=drivesdk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition-colors font-medium shadow-sm"
                >
                    <FaFileExcel className="w-5 h-5" />
                    View in Google Sheets
                </a>
            </PageHeader>

            <div className="section container-custom">
                <div className="space-y-4">
                    {data.papers.map((paper) => (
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
                                    <button className="text-blue-900 dark:text-cyan-400 ml-4 font-bold text-lg">
                                        {expandedId === paper.id ? "−" : "+"}
                                    </button>
                                </div>

                                {expandedId === paper.id && (
                                    <div className="mt-4 pt-4 border-t border-gray-200 dark:border-slate-700 animate-in fade-in duration-300">
                                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Summary</h4>
                                        <p className="text-sm text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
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
                                                className={`text-xs font-bold px-2 py-0.5 rounded ${paper.relevance.startsWith("High")
                                                    ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                                                    : "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400"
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
        </>
    );
}
