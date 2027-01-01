import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
function Footer () {
  return (
    <footer className="border-t border-brand/20 mt-20 py-8">
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-4">
        <h3 className="text-lg font-bold text-brand">
          KENTOMAHUN ESTHER SESEDE
        </h3>
        <div className="flex items-center gap-6">
          <a
            href="http://linkedin.com/in/esther-kentomahun-778678300"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit my LinkedIn profile"
            className="text-dark"><FaLinkedin size={24} />
          </a>
          <a
            href="https://github.com/esther-kentomahun"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit my GitHub profile"
            className="text-dark"><FaGithub size={24} />
          </a>
          <a
            href="https://x.com/estherkent_?s=11"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit my X profile"
            className="text-dark"><FaXTwitter size={24} />
          </a>
        </div>
        <p className="text-sm text-muted">
          &copy; {new Date().getFullYear()} Kentomahun Esther Sesede. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
export default Footer;