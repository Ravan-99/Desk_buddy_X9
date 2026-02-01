import { notFound } from "next/navigation";
import PageHeader from "@/components/common/PageHeader";
import Card from "@/components/ui/Card";
import { member1Papers, member2Papers, member3Papers, member4Papers } from "@/data/literatureMemberData";
import Link from "next/link";
import { FaFileExcel } from "react-icons/fa"; // You might need to install react-icons or use an SVG

// Map member IDs to data
const memberData = {
    member1: { name: "Member 1", papers: member1Papers },
    member2: { name: "Member 2", papers: member2Papers },
    member3: { name: "Member 3", papers: member3Papers },
    member4: { name: "Member 4", papers: member4Papers },
};

type Params = Promise<{ memberId: string }>;

export default async function MemberLiteraturePage({ params }: { params: Params }) {
    const { memberId } = await params;

    const data = memberData[memberId as keyof typeof memberData];

    if (!data) {
        notFound();
    }

    return (
        <>
            <PageHeader
                title={`Literature Review: ${data.name}`}
                description={`Research papers reviewed by ${data.name}`}
            />

            <div className="section container-custom">
                {/* Header with Google Sheets Link */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 bg-blue-50 dark:bg-slate-800 p-6 rounded-lg border border-blue-100 dark:border-slate-700">
                    <h2 className="text-2xl font-bold text-blue-900 dark:text-cyan-400 mb-4 md:mb-0">
                        Review Summary
                    </h2>
                    <a
                        href="https://docs.google.com/spreadsheets" // Replace with actual link
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition-colors font-medium shadow-sm"
                    >
                        {/* Simple SVG icon for Sheets since react-icons might not be installed */}
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
                        </svg>
                        View in Google Sheets
                    </a>
                </div>

                <div className="space-y-6">
                    {data.papers.map((paper) => (
                        <Card key={paper.id} className="border-l-4 border-blue-500 hover:border-blue-600 transition-all">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                                {paper.title}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 italic">
                                {paper.authors} ({paper.year}) - {paper.publication}
                            </p>

                            <div className="mt-4 grid md:grid-cols-2 gap-4">
                                <div>
                                    <h4 className="font-semibold text-gray-800 dark:text-gray-200 text-sm mb-1">
                                        Summary
                                    </h4>
                                    <p className="text-sm text-gray-700 dark:text-gray-300">
                                        {paper.summary}
                                    </p>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-800 dark:text-gray-200 text-sm mb-1">
                                        Key Findings
                                    </h4>
                                    <p className="text-sm text-gray-700 dark:text-gray-300">
                                        {paper.keyFindings}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-slate-700">
                                <span className="text-sm font-semibold text-cyan-700 dark:text-cyan-400">
                                    Relevance: <span className="font-normal text-gray-700 dark:text-gray-300">{paper.relevance}</span>
                                </span>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </>
    );
}
