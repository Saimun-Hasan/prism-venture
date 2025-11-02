"use client";

export default function TechStack() {
    const techStack = [
        { name: "AWS", icon: "☁️" },
        { name: "GCP", icon: "☁️" },
        { name: "Azure", icon: "☁️" },
        { name: "Terraform", icon: "🏗️" },
        { name: "Kubernetes", icon: "☸️" },
        { name: "Docker", icon: "🐳" },
        { name: "PostgreSQL", icon: "🐘" },
        { name: "MySQL", icon: "🗄️" },
        { name: "Redis", icon: "⚡" },
        { name: "Airflow", icon: "🌊" },
        { name: "dbt", icon: "📊" },
        { name: "PySpark", icon: "⚙️" },
        { name: "Python", icon: "🐍" },
        { name: "Node.js", icon: "🟢" },
        { name: "Go", icon: "🔵" },
        { name: "React", icon: "⚛️" },
        { name: "Jenkins", icon: "🔧" },
        { name: "Grafana", icon: "📈" },
    ];

    return (
        <section id="stack" className="w-full bg-gray-50 py-24 md:py-32 p-[1.5rem]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#0B0E11]">Our Tech Stack</h2>
                    <p className="mt-4 text-gray-600">
                        We use proven tools—and know when to build custom solutions.
                    </p>
                </div>

                <div className="mt-12">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {techStack.map((tech, idx) => (
                            <div
                                key={idx}
                                className="tech-stack-item bg-white p-6 rounded-lg text-center font-medium border border-gray-200 hover:border-[#0A84FF] hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                            >
                                <div className="text-2xl mb-2">{tech.icon}</div>
                                <div>{tech.name}</div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 max-w-2xl mx-auto text-center">
                        <p className="text-gray-600">
                            We select tools based on performance, maintainability, and community support—not just trends. Our engineers are certified across major cloud platforms and contribute to open source.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
