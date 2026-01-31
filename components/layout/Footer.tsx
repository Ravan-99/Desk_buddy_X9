import Link from "next/link";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 dark:bg-slate-950 text-gray-300 mt-auto">
            <div className="container-custom py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* About Section */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-4">Robotics Project</h3>
                        <p className="text-sm text-gray-400">
                            Professional academic website for university robotics project
                            documentation and research dissemination.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link href="/home" className="hover:text-cyan-400 transition-colors">
                                    Project Overview
                                </Link>
                            </li>
                            <li>
                                <Link href="/methodology" className="hover:text-cyan-400 transition-colors">
                                    Methodology
                                </Link>
                            </li>
                            <li>
                                <Link href="/results" className="hover:text-cyan-400 transition-colors">
                                    Results
                                </Link>
                            </li>
                            <li>
                                <Link href="/people" className="hover:text-cyan-400 transition-colors">
                                    Team Members
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact & Affiliation */}
                    <div>
                        <h3 className="text-white font-bold text-lg mb-4">Affiliation</h3>
                        <p className="text-sm text-gray-400 mb-2">
                            University Department of Engineering
                        </p>
                        <p className="text-sm text-gray-400">
                            For inquiries, please contact your project supervisor.
                        </p>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
                    <p>&copy; {currentYear} Robotics Research Team. All rights reserved.</p>
                    <p className="mt-2">
                        Designed for academic evaluation and research dissemination.
                    </p>
                </div>
            </div>
        </footer>
    );
}
