import { useState, useEffect, useRef } from "react";
function Skills () {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );
        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }
        return () => observer.disconnect();
    }, []);
    const skillCategories = [
        {
            title: "Frontend Technologies",
            skills: ["HTML5", "JavaScript", "React.js", "Tailwind CSS"],
        },
        {
            title: "Development Tools",
            skills: ["Git", "GitHub", "VS Code", "Vite", "Vercel", "Netlify"],
        },
        {
            title: "Technical Skills",
            skills: [
            "API Integration",
            "Responsive Web Design",
            "Local Storage",
            "Component-Based Development"],
        },
    ];
    return (
        <section id="skills" ref={sectionRef} className="py-2">
            <div className="max-w-5xl mx-auto py-20">
                <h2 className="text-3xl md:text-4xl font-bold text-brand mb-4">My Skills</h2>
                <p className="text-dark text-base mb-10">
                    Technologies, tools and technical abilities I use to build responsive
                    and functional web applications.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {skillCategories.map((category, index) => (
                        <div style={{transitionDelay: `${index * 500}ms`,}}
                            className={`bg-cream border border-brand/20 rounded-xl p-6 shadow-sm
                            transition-all duration-700 ease-in-out hover:border-brand hover:shadow-md
                            ${isVisible ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-6"}`} key={category.title}>
                            <h3 className="text-xl font-bold text-brand mb-5">{category.title}</h3>
                            <ul className="list-disc list-inside space-y-3 text-dark">
                                {category.skills.map((skill) => (
                                    <li key={skill}>{skill}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>               
        </section>
    );
}
export default Skills;