import PageHeader from "@/components/common/PageHeader";
import ProfileCard from "@/components/ui/ProfileCard";
import Card from "@/components/ui/Card";
import { supervisor, teamMembers } from "@/data/teamMembers";
import Image from "next/image";

export default function PeoplePage() {
    return (
        <>
            <PageHeader
                title="Our Team"
                description="Meet the supervisor and team members behind this research project"
            />

            <div className="section container-custom">
                {/* Supervisor Section */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-blue-900 dark:text-cyan-400 mb-6 text-center">
                        Project Supervisor
                    </h2>
                    <Card className="max-w-4xl mx-auto">
                        <div className="grid md:grid-cols-3 gap-6 items-center">
                            {/* Supervisor Photo */}
                            <div className="flex justify-center md:justify-start">
                                <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-blue-900 dark:border-cyan-500 shadow-xl">
                                    <Image
                                        src={supervisor.photo}
                                        alt={supervisor.name}
                                        width={192}
                                        height={192}
                                        className="object-cover w-full h-full"
                                    />
                                </div>
                            </div>

                            {/* Supervisor Info */}
                            <div className="md:col-span-2">
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                                    {supervisor.name}
                                </h3>
                                <p className="text-cyan-600 dark:text-cyan-400 font-medium mb-1">
                                    {supervisor.designation}
                                </p>
                                <p className="text-gray-600 dark:text-gray-400 mb-1">
                                    {supervisor.department}
                                </p>
                                <p className="text-gray-600 dark:text-gray-400 mb-4">
                                    {supervisor.institution}
                                </p>

                                <p className="text-gray-700 dark:text-gray-300 mb-4 text-sm">
                                    {supervisor.bio}
                                </p>

                                <div className="mb-4">
                                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                                        Research Interests:
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {supervisor.researchInterests.map((interest, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm"
                                            >
                                                {interest}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <a
                                        href={`mailto:${supervisor.email}`}
                                        className="text-sm text-cyan-600 dark:text-cyan-400 hover:underline"
                                    >
                                        📧 {supervisor.email}
                                    </a>
                                    {supervisor.profileLink && (
                                        <a
                                            href={supervisor.profileLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm text-cyan-600 dark:text-cyan-400 hover:underline"
                                        >
                                            🔗 Faculty Profile
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Team Members Section */}
                <div>
                    <h2 className="text-3xl font-bold text-blue-900 dark:text-cyan-400 mb-6 text-center">
                        Research Team Members
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {teamMembers.map((member) => (
                            <ProfileCard
                                key={member.id}
                                name={member.name}
                                role={member.role}
                                contribution={member.contribution}
                                photo={member.photo}
                                linkedin={member.linkedin}
                                researchgate={member.researchgate}
                                github={member.github}
                            />
                        ))}
                    </div>
                </div>

                {/* Note about placeholder images */}
                <Card className="mt-8 bg-blue-50 dark:bg-slate-800">
                    <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                        <strong>Note:</strong> Replace placeholder photos and information with actual team data.
                        Images should be placed in the <code>/public/images/</code> directory.
                    </p>
                </Card>
            </div>
        </>
    );
}
