import { ShoppingBag } from "lucide-react";
import {  footerLinks } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="mt-28 bg-[#1F3D2B] text-[#DDEEDC]">
      {/* Top Section */}
      <div className="px-6 sm:px-10 md:px-16 lg:px-24 xl:px-32 py-16 border-b border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-5">
            <div className="flex gap-2 items-center">
              <div>
                <ShoppingBag className="h-5 w-5 sm:h-6 sm:w-6  text-[#4CAF50]" />
              </div>
              <span className="block text-lg sm:text-xl lg:text-2xl font-bold text-[#4CAF50]">
                Blinkto
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#BFD6C7] max-w-sm">
              We deliver fresh groceries and snacks straight to your door.
              Trusted by thousands, we make shopping fast, simple, and
              affordable.
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {footerLinks.map((section, index) => (
              <div key={index}>
                <h3 className="text-white font-semibold mb-4 tracking-wide">
                  {section.title}
                </h3>
                <ul className="space-y-2 text-sm">
                  {section.links.map((link, i) => (
                    <li key={i}>
                      <a
                        href={link.url}
                        className="text-[#BFD6C7] hover:text-[#4CAF50] transition-colors duration-200"
                      >
                        {link.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="px-6 sm:px-10 md:px-16 lg:px-24 xl:px-32 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-xs sm:text-sm text-[#BFD6C7]">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-[#4CAF50]">Blinkto</span>. All
            rights reserved.
          </p>

          <p className="text-xs sm:text-sm text-[#BFD6C7]">
            Built with <span className="text-[#4CAF50]">❤️</span> for fast
            grocery delivery
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
