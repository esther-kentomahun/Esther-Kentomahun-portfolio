import communityVolunteer from "../assets/community-volunteer.jpg";
import movix from "../assets/movix.jpg";
import neoncore from "../assets/neoncore.jpg";
import countdownTimer from "../assets/countdown-timer.png";
import rockPaperScissors from "../assets/rock-paper-scissors.jpg";
import contactForm from "../assets/contact-form.jpg";
const projects = [
  {
    id: 1,
    title: "Community Volunteer Platform",
    description:
      "A platform that connects volunteers with community service opportunities.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "React Router"],
    liveLink: " https://community-volunteer-platform.vercel.app/",
    githubLink:
      "https://github.com/esther-kentomahun/Community_Volunteer_Platform.git",
    image: communityVolunteer,
  },
  {
    id: 2,
    title: "Movix",
    description:
      "A movie discovery application that allows users to explore movies and TV shows using data from the TMDB API.",
    technologies: ["JavaScript", "Tailwind CSS", "TMDB API"],
    liveLink: "https://movix-alpha-two.vercel.app",
    githubLink: "https://github.com/esther-kentomahun/Movix.git",
    image: movix,
  },
  {
    id: 3,
    title: "Neoncore Gamer Signup",
    description:
      "A responsive gamer registration form built with a modern gaming inspired design and user friendly form elements.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    liveLink: "https://neoncore-signup.netlify.app/",
    githubLink: "https://github.com/esther-kentomahun/NEONCORE_SIGNUP.git",
    image: neoncore,
  },
  {
    id: 4,
    title: "Launch Countdown Timer",
    description:
      "A countdown timer application that calculates and displays the remaining time in days, hours, minutes and seconds until a launch date.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    liveLink: "https://project-launch-timer.netlify.app/",
    githubLink:
      "https://github.com/esther-kentomahun/Launch-Countdown-Timer.git",
    image: countdownTimer,
  },
  {
    id: 5,
    title: "Rock-Paper-Scissors Game",
    description:
      "An interactive Rock Paper Scissors game where users play against the computer, with dynamic results and score tracking.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    liveLink: "https://rock-paper-scissors-master-ten.vercel.app/",
    githubLink:
      "https://github.com/esther-kentomahun/rock-paper-scissors-master.git",
    image: rockPaperScissors,
  },
  {
    id: 6,
    title: "Contact Form",
    description:
      "A responsive contact form with input validation, error handling and success feedback to provide users with a smooth form submission experience.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    liveLink: "https://contact-form-main-six-virid.vercel.app/",
    githubLink: "https://github.com/esther-kentomahun/contact-form-main.git",
    image: contactForm,
  },
];
export default projects;