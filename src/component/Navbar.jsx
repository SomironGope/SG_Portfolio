
import { useState, useEffect } from "react";
import { CiMenuFries } from "react-icons/ci";

const navLinks = [
  { name: "HOME", id: "home" },
  { name: "ABOUT", id: "about" },
  { name: "SKILLS", id: "skills" },
  { name: "PROJECTS", id: "projects" },
  { name: "CONTACT", id: "contact" },
];

function Navbar() {
  const [showMenu, setShowMenu] = useState(false);
  const [activeLink, setActiveLink] = useState("home");

  // Detect active section while scrolling
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const updateActiveSection = () => {
      const activationPoint = window.scrollY + window.innerHeight * 0.35;

      let currentSection = sections[0]?.id || "home";

      sections.forEach((section) => {
        if (section.offsetTop <= activationPoint) {
          currentSection = section.id;
        }
      });

      // Ensure the last section becomes active near the page bottom
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5
      ) {
        currentSection = sections[sections.length - 1]?.id || currentSection;
      }

      setActiveLink(currentSection);
    };

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  // Close mobile menu when switching to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 640) {
        setShowMenu(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNavigation = (id) => {
    setActiveLink(id);
    setShowMenu(false);
  };

  return (
    <header className="relative z-50 w-full bg-[#03045e] shadow-lg">
      <nav className="flex items-center justify-between px-4 py-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] xl:px-[12vw]">

        {/* Logo */}
        <a
          href="#home"
          onClick={() => handleNavigation("home")}
          className="rounded-full border border-[#190dbc] bg-linear-to-r from-orange-500 to-purple-600 px-3 py-1.5 text-xl font-bold text-[#03045e] transition-transform duration-300 hover:scale-105 md:text-2xl"
        >
          SG
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-7 sm:flex lg:gap-9">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => handleNavigation(link.id)}
                aria-current={activeLink === link.id ? "location" : undefined}
                className={`relative py-2 text-sm font-semibold tracking-wider transition-colors duration-300 ${
                  activeLink === link.id
                    ? "text-[#faa307]"
                    : "text-white hover:text-[#faa307]"
                }`}
              >
                {link.name}

                {/* Active underline */}
                <span
                  className={`absolute bottom-0 left-0 h-0.5 rounded-full bg-[#faa307] transition-all duration-300 ${
                    activeLink === link.id ? "w-full" : "w-0"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Contact Button */}
        <a
          href="#contact"
          onClick={() => handleNavigation("contact")}
          className="hidden rounded-md bg-linear-to-r from-orange-500 to-purple-600 px-4 py-2 text-sm font-semibold text-[#03045e] transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/20 sm:block"
        >
          Contact Me
        </a>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setShowMenu((prev) => !prev)}
          aria-label={showMenu ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={showMenu}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-white/20 text-white transition-colors duration-300 hover:bg-white/10 sm:hidden"
        >
          {showMenu ? (
            <span className="text-2xl leading-none">×</span>
          ) : (
            <CiMenuFries className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`absolute left-0 top-full w-full overflow-hidden border-t border-white/10 bg-[#03045e]/98 shadow-xl backdrop-blur-lg transition-all duration-300 ease-in-out sm:hidden ${
          showMenu
            ? "visible max-h-105 opacity-100"
            : "invisible max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col px-5 py-3">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => handleNavigation(link.id)}
                aria-current={activeLink === link.id ? "location" : undefined}
                className={`flex items-center justify-between border-b border-white/10 px-3 py-4 rounded-md text-sm font-semibold tracking-wider transition-all duration-300 ${
                  activeLink === link.id
                    ? "bg-white/5 text-[#faa307]"
                    : "text-white hover:bg-white/5 hover:text-[#faa307]"
                }`}
              >
                {link.name}

                {activeLink === link.id && (
                  <span className="h-2 w-2 rounded-full bg-[#faa307]" />
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

export default Navbar;
