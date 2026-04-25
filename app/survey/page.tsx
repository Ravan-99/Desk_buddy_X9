"use client";

import PageHeader from "@/components/common/PageHeader";
import Card from "@/components/ui/Card";
import BarChart from "@/components/charts/BarChart";
import PieChart from "@/components/charts/PieChart";
import LineChart from "@/components/charts/LineChart";
import { surveyObjective, demographics, responses, insights, applicationPreferences } from "@/data/surveyData";

export default function SurveyPage() {
    return (
        <>
            <PageHeader
                title="Survey & Data Analysis"
                description="User perception research and quantitative analysis of autonomous robotics adoption"
            />

            <div className="section container-custom">
                {/* Survey Objective */}
                <Card className="mb-8">
                    <h2 className="text-3xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                        {surveyObjective.title}
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                        {surveyObjective.description}
                    </p>

                    <div className="grid md:grid-cols-4 gap-4 mt-4">
                        <div className="p-4 bg-blue-50 dark:bg-slate-700 rounded-lg text-center">
                            <p className="text-2xl font-bold text-blue-900 dark:text-cyan-400">{surveyObjective.sampleSize}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Participants</p>
                        </div>
                        <div className="p-4 bg-cyan-50 dark:bg-slate-700 rounded-lg text-center">
                            <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">{surveyObjective.duration}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Duration</p>
                        </div>
                        <div className="p-4 bg-blue-50 dark:bg-slate-700 rounded-lg text-center">
                            <p className="text-2xl font-bold text-blue-900 dark:text-cyan-400">{surveyObjective.responseRate}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Response Rate</p>
                        </div>
                        <div className="p-4 bg-cyan-50 dark:bg-slate-700 rounded-lg text-center">
                            <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">Online</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Methodology</p>
                        </div>
                    </div>
                </Card>

                {/* Demographics */}
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                        Respondent Demographics
                    </h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        <Card>
                            <BarChart
                                data={demographics.ageDistribution}
                                xKey="range"
                                yKey="count"
                                title="Age Distribution"
                                color="#1e3a8a"
                            />
                        </Card>
                        <Card>
                            <PieChart
                                data={demographics.educationLevel}
                                dataKey="count"
                                nameKey="level"
                                title="Education Level"
                            />
                        </Card>
                        <Card>
                            <BarChart
                                data={demographics.background}
                                xKey="field"
                                yKey="count"
                                title="Academic Background"
                                color="#06b6d4"
                            />
                        </Card>
                    </div>
                </div>

                {/* Survey Responses */}
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                        Survey Responses
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <Card>
                            <PieChart
                                data={responses.safetyPerception}
                                dataKey="percentage"
                                nameKey="rating"
                                title="Safety Perception (%)"
                                colors={["#10b981", "#3b82f6", "#6b7280", "#f59e0b", "#ef4444"]}
                            />
                        </Card>
                        <Card>
                            <PieChart
                                data={responses.usefulnessRating}
                                dataKey="percentage"
                                nameKey="rating"
                                title="Perceived Naturalness (%)"
                                colors={["#10b981", "#3b82f6", "#6b7280", "#f59e0b", "#ef4444"]}
                            />
                        </Card>
                    </div>

                    <Card className="mt-6">
                        <LineChart
                            data={responses.trustLevel}
                            xKey="month"
                            lines={[{ key: "score", name: "Trust Score (%)", color: "#1e3a8a" }]}
                            title="Trust Level Progression"
                        />
                    </Card>
                </div>

                {/* Application Preferences */}
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                        Application Domain Preferences
                    </h2>
                    <Card>
                        <BarChart
                            data={applicationPreferences}
                            xKey="application"
                            yKey="preference"
                            title="User Preference by Application Domain (%)"
                            color="#06b6d4"
                        />
                    </Card>
                </div>

                {/* Key Insights */}
                <div>
                    <h2 className="text-2xl font-bold text-blue-900 dark:text-cyan-400 mb-4">
                        Key Insights
                    </h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        {insights.map((insight) => (
                            <Card key={insight.id}>
                                <div className="flex items-start gap-3">
                                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-900 to-cyan-600 rounded-lg flex items-center justify-center text-white font-bold">
                                        {insight.id}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                                            {insight.title}
                                        </h3>
                                        <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                                            {insight.description}
                                        </p>
                                        <span
                                            className={`text-xs font-semibold px-2 py-1 rounded ${insight.impact === "High"
                                                    ? "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
                                                    : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"
                                                }`}
                                        >
                                            Impact: {insight.impact}
                                        </span>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}
