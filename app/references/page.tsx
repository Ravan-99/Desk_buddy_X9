"use client";

import PageHeader from "@/components/common/PageHeader";
import Card from "@/components/ui/Card";
import { references, formatIEEE, formatAPA } from "@/data/references";
import { useState } from "react";

export default function ReferencesPage() {
    const [format, setFormat] = useState<"IEEE" | "APA">("IEEE");

    return (
        <>
            <PageHeader
                title="References"
                description="Academic citations and bibliography for research papers consulted in this project"
            />

            <div className="section container-custom">
                {/* Format Selector */}
                <Card className="mb-8">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-bold text-blue-900 dark:text-cyan-400">
                            Citation Format
                        </h2>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setFormat("IEEE")}
                                className={`px-4 py-2 rounded-lg font-medium transition-colors ${format === "IEEE"
                                        ? "bg-blue-900 text-white"
                                        : "bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-300"
                                    }`}
                            >
                                IEEE
                            </button>
                            <button
                                onClick={() => setFormat("APA")}
                                className={`px-4 py-2 rounded-lg font-medium transition-colors ${format === "APA"
                                        ? "bg-blue-900 text-white"
                                        : "bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-300"
                                    }`}
                            >
                                APA
                            </button>
                        </div>
                    </div>
                </Card>

                {/* References by Category */}
                <div className="space-y-8">
                    {/* Journal Articles */}
                    <div>
                        <h3 className="text-2xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                            Journal Articles
                        </h3>
                        <div className="space-y-4">
                            {references
                                .filter((ref) => ref.type === "journal")
                                .map((ref) => (
                                    <Card key={ref.id}>
                                        <div className="flex items-start gap-4">
                                            <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-900 to-cyan-600 rounded-lg flex items-center justify-center text-white font-bold">
                                                {ref.id}
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-gray-800 dark:text-gray-200 mb-2">
                                                    {format === "IEEE" ? formatIEEE(ref) : formatAPA(ref)}
                                                </p>
                                                {ref.doi && (
                                                    <a
                                                        href={`https://doi.org/${ref.doi}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-sm text-cyan-600 dark:text-cyan-400 hover:underline"
                                                    >
                                                        🔗 DOI: {ref.doi}
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                        </div>
                    </div>

                    {/* Conference Papers */}
                    <div>
                        <h3 className="text-2xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                            Conference Proceedings
                        </h3>
                        <div className="space-y-4">
                            {references
                                .filter((ref) => ref.type === "conference")
                                .map((ref) => (
                                    <Card key={ref.id}>
                                        <div className="flex items-start gap-4">
                                            <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-900 to-cyan-600 rounded-lg flex items-center justify-center text-white font-bold">
                                                {ref.id}
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-gray-800 dark:text-gray-200 mb-2">
                                                    {format === "IEEE" ? formatIEEE(ref) : formatAPA(ref)}
                                                </p>
                                                {ref.doi && (
                                                    <a
                                                        href={`https://doi.org/${ref.doi}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-sm text-cyan-600 dark:text-cyan-400 hover:underline"
                                                    >
                                                        🔗 DOI: {ref.doi}
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                        </div>
                    </div>

                    {/* Books */}
                    <div>
                        <h3 className="text-2xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                            Books
                        </h3>
                        <div className="space-y-4">
                            {references
                                .filter((ref) => ref.type === "book")
                                .map((ref) => (
                                    <Card key={ref.id}>
                                        <div className="flex items-start gap-4">
                                            <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-900 to-cyan-600 rounded-lg flex items-center justify-center text-white font-bold">
                                                {ref.id}
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-gray-800 dark:text-gray-200">
                                                    {format === "IEEE" ? formatIEEE(ref) : formatAPA(ref)}
                                                </p>
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                        </div>
                    </div>

                    {/* Online Resources */}
                    <div>
                        <h3 className="text-2xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                            Online Resources
                        </h3>
                        <div className="space-y-4">
                            {references
                                .filter((ref) => ref.type === "online")
                                .map((ref) => (
                                    <Card key={ref.id}>
                                        <div className="flex items-start gap-4">
                                            <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-900 to-cyan-600 rounded-lg flex items-center justify-center text-white font-bold">
                                                {ref.id}
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-gray-800 dark:text-gray-200 mb-2">
                                                    {format === "IEEE" ? formatIEEE(ref) : formatAPA(ref)}
                                                </p>
                                                {ref.url && (
                                                    <a
                                                        href={ref.url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-sm text-cyan-600 dark:text-cyan-400 hover:underline break-all"
                                                    >
                                                        🔗 {ref.url}
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
