import profile from "../assets/profile.jpeg";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {
    return (
        <section id="home" className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] items-center gap-4 md:gap-8 py-20">
            <div className="space-y-5">
                <p className="text-lg text-dark font-semibold">Hi, I'm
                    <span className="text-lg text-brand font-semibold"> Kentomahun Esther Sesede</span>
                </p>
                <h2 className="text-2xl md:text-3xl text-brand font-extrabold leading-tight">Frontend Software Developer</h2>
                <p className="text-base md:text-lg text-dark leading-relaxing max-w-xl text-justify">
                    I build responsive web applications with React, JavaScript, and Tailwind CSS. 
                    I enjoy turning ideas into clean, functional interfaces that are fast and easy to use.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-3">
                    <a
                        href="#projects"
                        className="bg-brand text-white px-6 py-2 rounded-full font-semibold hover:opacity-90 transition">
                        View My Projects
                    </a>
                    <a
                        href="#cv"
                        className="border-2 border-brand text-brand px-6 py-2 rounded-full font-semibold hover:bg-brand hover:text-white transition">
                        Download CV
                    </a>                    
                    <a
                        href="http://linkedin.com/in/esther-kentomahun-778678300"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Visit my LinkedIn profile"
                        className="text-dark hover:text-brand transition"><FaLinkedin size={28} />
                    </a>
                    <a
                        href="https://github.com/esther-kentomahun"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Visit my GitHub profile"
                        className="text-dark hover:text-brand transition"><FaGithub size={28} />
                    </a>
                </div>
            </div>
            <div className=" flex justify center md:justify-end w-72 h-72 md:w-82 h-82 rounded-full overflow-hidden">
                <img
                    src={profile}
                    alt="Esther headshot"
                    className="w-full h-full object-cover object-[40%_30%]"
                />
            </div>
        </section>
    );
}
export default Hero;