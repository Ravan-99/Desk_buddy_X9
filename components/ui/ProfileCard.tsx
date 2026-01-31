import Image from "next/image";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { SiResearchgate } from "react-icons/si";

interface ProfileCardProps {
    name: string;
    role: string;
    contribution: string;
    photo: string;
    linkedin?: string;
    researchgate?: string;
    github?: string;
}

export default function ProfileCard({
    name,
    role,
    contribution,
    photo,
    linkedin,
    researchgate,
    github,
}: ProfileCardProps) {
    return (
        <div className="card text-center group">
            {/* Profile Image */}
            <div className="mb-4 flex justify-center">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-blue-900 dark:border-cyan-500 shadow-lg">
                    <Image
                        src={photo}
                        alt={name}
                        width={128}
                        height={128}
                        className="object-cover w-full h-full"
                    />
                </div>
            </div>

            {/* Name and Role */}
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                {name}
            </h3>
            <p className="text-cyan-600 dark:text-cyan-400 font-medium mb-3">
                {role}
            </p>

            {/* Contribution */}
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                {contribution}
            </p>

            {/* Social Links */}
            <div className="flex justify-center gap-4">
                {linkedin && (
                    <a
                        href={linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:text-blue-600 transition-colors"
                        aria-label="LinkedIn"
                    >
                        <FaLinkedin size={24} />
                    </a>
                )}
                {researchgate && (
                    <a
                        href={researchgate}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan-600 hover:text-cyan-500 transition-colors"
                        aria-label="ResearchGate"
                    >
                        <SiResearchgate size={24} />
                    </a>
                )}
                {github && (
                    <a
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-800 dark:text-gray-200 hover:text-gray-600 transition-colors"
                        aria-label="GitHub"
                    >
                        <FaGithub size={24} />
                    </a>
                )}
            </div>
        </div>
    );
}
