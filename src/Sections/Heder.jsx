import { Link as LinkScroll } from "react-scroll";
import { useEffect, useState } from "react";
import clsx from "clsx";

// ✅ FIXED: Moved OUTSIDE the Header function to stop the React render error
const NavLink = ({ title, setIsOpen }) => (
  <LinkScroll
    onClick={() => setIsOpen(false)}
    to={title}
    offset={-100}
    spy
    smooth
    activeClass="nav-active"
    className="base-bold text-p4 uppercase transition-colors duration-500 cursor-pointer hover:text-p1 max-lg:my-6 max-lg:h5 max-lg:block"
  >
    {title}
  </LinkScroll>
);

const Header = () => {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 32);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={clsx(
        "fixed top-0 left-0 z-50 w-full py-10 transition-all duration-500 max-lg:py-4",
        hasScrolled && "py-2 bg-s1/90 backdrop-blur-[8px]"
      )}
    >
      <div className="container flex h-14 items-center">
        {/* Mobile Logo */}
        <a className="lg:hidden flex-1 cursor-pointer z-2">
          <img src="/images/xora.svg" width={115} height={55} alt="logo" />
        </a>

        {/* Navigation Menu Wrapper */}
        <div
          className={clsx(
            "w-full max-lg:fixed max-lg:top-0 max-lg:left-0 max-lg:h-screen max-lg:bg-s2 transition-all duration-500",
            isOpen
              ? "max-lg:opacity-100 max-lg:visible"
              : "max-lg:opacity-0 max-lg:invisible max-lg:pointer-events-none lg:opacity-100 lg:visible"
          )}
        >
          {/* ✅ sidebar-before now only shows its effect on mobile screens */}
          <div className="max-lg:relative max-lg:flex max-lg:flex-col max-lg:min-h-screen max-lg:p-6 max-lg:overflow-hidden sidebar-before">
            <nav className="max-lg:relative max-lg:z-2 max-lg:my-auto w-full">
              {/* ✅ justify-between spreads the items to the far left and right on desktop */}
              <ul className="flex items-center justify-between w-full max-lg:block max-lg:px-12">
                
                {/* Left Side Links */}
                <li className="nav-li gap-6">
                  <NavLink title="features" setIsOpen={setIsOpen} />
                  <div className="dot max-lg:hidden" />
                  <NavLink title="pricing" setIsOpen={setIsOpen} />
                </li>

                {/* Center Logo (Desktop Only) */}
                <li className="nav-logo shrink-0 px-4">
                  <LinkScroll
                    to="hero"
                    offset={-250}
                    spy
                    smooth
                    className="max-lg:hidden transition-transform duration-500 cursor-pointer hover:scale-110"
                  >
                    <img src="/images/xora.svg" width={160} height={55} alt="logo" />
                  </LinkScroll>
                </li>

                {/* Right Side Links */}
                <li className="nav-li gap-6">
                  <NavLink title="faq" setIsOpen={setIsOpen} />
                  <div className="dot max-lg:hidden" />
                  <NavLink title="download" setIsOpen={setIsOpen} />
                </li>
              </ul>
            </nav>

            {/* Background Graphic (Mobile Only) */}
            <div className="lg:hidden block absolute top-1/2 left-0 w-[960px] h-[380px] translate-x-[-290px] -translate-y-1/2 rotate-90 opacity-10">
              <img src="/images/bg-outlines.svg" width={960} height={380} alt="outline" />
            </div>
          </div>
        </div>

        {/* Mobile Toggle Button */}
        <button
          className="lg:hidden z-2 size-10 border-2 border-s4/25 rounded-full flex justify-center items-center"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <img
            src={`/images/${isOpen ? "close" : "magic"}.svg`}
            alt="toggle"
            className="size-1/2 object-contain"
          />
        </button>
      </div>
    </header>
  );
};

export default Header;