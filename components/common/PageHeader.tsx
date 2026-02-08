import { ReactNode } from "react";

interface PageHeaderProps {
    title: string;
    description?: string;
    gradient?: boolean;
    children?: ReactNode;
}

export default function PageHeader({ title, description, gradient = false, children }: PageHeaderProps) {
    return (
        <div className="section page-offset bg-gradient-to-r from-blue-900 to-cyan-700 text-white">
            <div className="container-custom">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mt-8 md:mt-2">
                    <div className="md:pl-44 lg:pl-56">
                        <h1 className={`${gradient ? "text-gradient" : ""} !text-white !mb-2`}>
                            {title}
                        </h1>
                        {description && (
                            <p className="text-lg md:text-xl text-blue-100 max-w-3xl">
                                {description}
                            </p>
                        )}
                    </div>
                    {children && (
                        <div className="flex-shrink-0">
                            {children}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
