import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
function Navbar () {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    function handleEscape(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);
  return (
    <nav ref={menuRef} className="sticky top-0 z-50 flex items-center justify-between py-4 bg-background">
      <span className="text-lg md:text-2xl font-bold text-brand">KENTOMAHUN ESTHER SESEDE</span>
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden text-dark text-2xl">
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>      
      <div className="hidden md:flex items-center gap-6">
        <a href="#home" className="text-dark">Home</a>
        <a href="#about" className="text-dark">About</a>
        <a href="#skills" className="text-dark">Skills</a>
        <a href="#projects" className="text-dark">Projects</a>
        <a href="#cv" className="text-dark">CV</a>
        <a href="#contact" className="bg-brand text-white px-5 py-2 rounded-full hover:opacity-90 transition">Contact</a>
      </div>
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-background px-8 py-6 flex flex-col gap-5 md:hidden shadow-md">
          <a href="#home" onClick={() => setMenuOpen(false)} className="text-dark">Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)} className="text-dark">About</a>
          <a href="#skills" onClick={() => setMenuOpen(false)} className="text-dark">Skills</a>
          <a href="#projects" onClick={() => setMenuOpen(false)} className="text-dark">Projects</a>
          <a href="#cv" onClick={() => setMenuOpen(false)} className="text-dark">CV</a>
          <a href="#contact" onClick={() => setMenuOpen(false)} className="bg-brand text-white px-5 py-2 rounded-full w-fit ml-0">Contact</a>
        </div>
      )}
    </nav>
  );
};
export default Navbar;