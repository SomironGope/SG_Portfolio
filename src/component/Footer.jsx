
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/SomironGope",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: FaLinkedin,
  },
  {
    name: "Email",
    href: "mailto:somirongope466@gmail.com",
    icon: FaEnvelope,
  },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true, amount: 0.1 }}
      className="border-t border-white/10 bg-[#03032d] px-5 pt-14 pb-6 text-white sm:px-[5vw] md:px-[7vw] lg:px-[9vw] xl:px-[12vw]"
    >
      <div className="mx-auto max-w-7xl">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">

          {/* Personal Branding */}
          <div className="space-y-4 text-center md:text-left">
            <a
              href="#home"
              className="inline-block text-3xl font-bold tracking-wide"
            >
              Somiron{" "}
              <span className="text-orange-400">Gope</span>
              <span className="text-purple-400">.</span>
            </a>

            <p className="mx-auto max-w-sm text-sm leading-7 text-gray-400 md:mx-0">
              MERN Stack Developer passionate about building
              responsive, modern, and user-friendly web applications.
            </p>

            <p className="text-sm font-medium text-purple-300">
              React.js · Node.js · MongoDB · Express.js
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="text-center">
            <h3 className="mb-5 text-lg font-semibold">
              Quick Links
            </h3>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap justify-center gap-x-6 gap-y-4"
            >
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-sm text-gray-400 transition-colors duration-300 hover:text-orange-400"
                >
                  {item.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Social & Contact */}
          <div className="text-center md:text-right">
            <h3 className="mb-5 text-lg font-semibold">
              Let's Connect
            </h3>

            <p className="mb-5 text-sm leading-6 text-gray-400">
              Have a project in mind? Let's discuss how I can
              help bring your ideas to life.
            </p>

            <div className="flex justify-center gap-4 md:justify-end">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target={social.name === "Email" ? undefined : "_blank"}
                    rel={
                      social.name === "Email"
                        ? undefined
                        : "noopener noreferrer"
                    }
                    aria-label={social.name}
                    title={social.name}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-gray-300 transition-all duration-300 hover:-translate-y-1 hover:border-orange-400 hover:bg-orange-400 hover:text-[#03032d]"
                  >
                    <Icon className="text-lg" />
                  </a>
                );
              })}
            </div>

            <a
              href="mailto:somirongope466@gmail.com"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-linear-to-r from-orange-500 to-purple-600 px-5 py-2.5 text-sm font-semibold text-[#03032d] transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/20"
            >
              Contact Me
              <FaEnvelope />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 border-t border-white/10" />

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row">

          <p className="text-xs text-gray-500 sm:text-sm">
            © {currentYear} Somiron Gope. All rights reserved.
          </p>

          <p className="text-xs text-gray-500 sm:text-sm">
            Designed & Developed by{" "}
            <span className="font-medium text-purple-300">
              Somiron Gope
            </span>
          </p>

          {/* Back to Top */}
          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-gray-300 transition-all duration-300 hover:-translate-y-1 hover:border-orange-400 hover:bg-orange-400 hover:text-[#03032d]"
          >
            <FaArrowUp />
          </a>
        </div>

      </div>
    </motion.footer>
  );
}

export default Footer;
