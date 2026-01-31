import PageHeader from "@/components/common/PageHeader";
import Timeline from "@/components/ui/Timeline";
import { weeklyProgress } from "@/data/weeklyProgress";

export default function ProgressPage() {
    return (
        <>
            <PageHeader
                title="Weekly Progress Updates"
                description="Detailed timeline of our project development, challenges, and learnings"
            />

            <div className="section container-custom">
                <div className="mb-8">
                    <p className="text-gray-700 dark:text-gray-300 text-lg">
                        Track our journey from initial concept to working prototype. Each week documents
                        our accomplishments, challenges faced, key learnings, and planned next steps.
                    </p>
                </div>

                <Timeline items={weeklyProgress} />
            </div>
        </>
    );
}
