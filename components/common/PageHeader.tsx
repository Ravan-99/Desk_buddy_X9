interface PageHeaderProps {
    title: string;
    description?: string;
    gradient?: boolean;
}

export default function PageHeader({ title, description, gradient = false }: PageHeaderProps) {
    return (
        <div className="section bg-gradient-to-r from-blue-900 to-cyan-700 text-white">
            <div className="container-custom">
                <h1 className={`${gradient ? "text-gradient" : ""} !text-white`}>
                    {title}
                </h1>
                {description && (
                    <p className="text-lg md:text-xl text-blue-100 max-w-3xl">
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
}
