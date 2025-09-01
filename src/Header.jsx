import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "./assets/logo.png";
import { useLanguage } from "./LanguageContext";

export default function Header({ darkTheme, setDarkTheme }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAvatarDropdownOpen, setIsAvatarDropdownOpen] = useState(false);
  const [isHomeDropdownOpen, setIsHomeDropdownOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);

  // 🔤 Language state from context
  const { language, setLanguage, t } = useLanguage();
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);

  // Robust initials logic
  let initials = "?";
  let loggedInUser = localStorage.getItem("loggedInUser");
  let email = null;
  try {
    const parsed = JSON.parse(loggedInUser);
    if (parsed && typeof parsed === "object" && parsed.email) {
      email = parsed.email;
    } else if (typeof parsed === "string") {
      email = parsed;
    }
  } catch {
    email = loggedInUser;
  }
  if (email) {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((u) => u.email === email);
    if (user) {
      const first = user.firstName?.trim()[0] || "";
      const last = user.lastName?.trim()[0] || "";
      if (first || last) initials = `${first}${last}`.toUpperCase();
    } else {
      initials = "U";
    }
  }

  const toggleHomeDropdown = () => {
    setIsHomeDropdownOpen(!isHomeDropdownOpen);
    setIsServicesDropdownOpen(false);
  };

  const toggleServicesDropdown = () => {
    setIsServicesDropdownOpen(!isServicesDropdownOpen);
    setIsHomeDropdownOpen(false);
  };

  const toggleDarkMode = () => {
    setDarkTheme((prev) => !prev);
  };

  return (
    <header
      className={`${
        darkTheme
          ? "bg-[#18181c] text-white border-[#232136]"
          : "bg-white text-[#232136] border-gray-200"
      } shadow-sm border-b relative z-50`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <img src={logo} alt="STACKLY" className="h-8 w-auto" />
            </Link>
          </div>

          {/* Navigation */}
          <div
            className={`hidden md:flex items-center space-x-8 ${
              darkTheme ? "text-white" : "text-gray-700"
            }`}
          >
            {/* Home Dropdown */}
            <div className="relative">
              <button
                onClick={toggleHomeDropdown}
                className={`flex items-center space-x-1 transition-colors duration-200 ${
                  darkTheme
                    ? "text-white hover:text-[#a259c6]"
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                <span>{t('home')}</span>
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isHomeDropdownOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {isHomeDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                  <div className="py-1">
                    <Link
                      to="/home1"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setIsHomeDropdownOpen(false)}
                    >
                      Home1
                    </Link>
                    <Link
                      to="/home2"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setIsHomeDropdownOpen(false)}
                    >
                      Home2
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/about"
              className={`transition-colors duration-200 ${
                darkTheme
                  ? "text-white hover:text-[#a259c6]"
                  : "text-gray-700 hover:text-blue-600"
              }`}
            >
              {t('aboutUs')}
            </Link>

            {/* Services Dropdown */}
            <div className="relative flex items-center">
              <Link
                to="/services"
                className={`transition-colors duration-200 pr-1 ${
                  darkTheme
                    ? "text-white hover:text-[#a259c6]"
                    : "text-gray-700 hover:text-blue-600"
                }`}
                onClick={() => setIsServicesDropdownOpen(false)}
              >
                {t('services')}
              </Link>
              <button
                onClick={toggleServicesDropdown}
                className={`flex items-center transition-colors duration-200 ${
                  darkTheme
                    ? "text-white hover:text-[#a259c6]"
                    : "text-gray-700 hover:text-blue-600"
                }`}
                aria-label="Toggle Services Dropdown"
              >
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isServicesDropdownOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {isServicesDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                  <div className="py-1">
                    <Link to="/services/seo" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">SEO</Link>
                    <Link to="/services/smm" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">SMM</Link>
                    <Link to="/services/ppc" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">PPC</Link>
                    <Link to="/services/content" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Content</Link>
                    <Link to="/services/email" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Email</Link>
                    <Link to="/services/web" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Web Dev</Link>
                  </div>
                </div>
              )}
            </div>

            <Link to="/blog" className={`transition-colors duration-200 ${darkTheme ? "text-white hover:text-[#a259c6]" : "text-gray-700 hover:text-blue-600"}`}>
              {t('blog')}
            </Link>
            <Link to="/contactus" className={`transition-colors duration-200 ${darkTheme ? "text-white hover:text-[#a259c6]" : "text-gray-700 hover:text-blue-600"}`}>
              {t('contactUs')}
            </Link>

            {/* 🌐 Language Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsLangDropdownOpen((v) => !v)}
                className={`flex items-center space-x-1 transition-colors duration-200 ${
                  darkTheme
                    ? "text-white hover:text-[#a259c6]"
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                <span>{language === "en" ? "English" : language === "ar" ? "العربية" : "עברית"}</span>
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isLangDropdownOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {isLangDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-40 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                  <button onClick={() => { setLanguage("en"); setIsLangDropdownOpen(false); }} className="block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">English</button>
                  <button onClick={() => { setLanguage("ar"); setIsLangDropdownOpen(false); }} className="block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">العربية</button>
                  <button onClick={() => { setLanguage("he"); setIsLangDropdownOpen(false); }} className="block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">עברית</button>
                </div>
              )}
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-4 ml-4">
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className={`p-2 rounded-lg transition-colors duration-200 ${
                  darkTheme
                    ? "bg-[#232136] text-[#a259c6] hover:bg-[#a259c6] hover:text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
                </svg>
              </button>

              {/* Avatar */}
              <div className="relative">
                <button
                  className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full flex items-center justify-center font-semibold hover:from-pink-600 hover:to-purple-600 transition-all duration-200"
                  onClick={() => setIsAvatarDropdownOpen((v) => !v)}
                >
                  {initials}
                </button>
                {isAvatarDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-32 bg-white rounded-md shadow-lg border border-gray-200 py-2 z-50">
                    <button
                      className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-orange-100"
                      onClick={() => {
                        setIsAvatarDropdownOpen(false);
                        localStorage.removeItem("loggedInUser");
                        window.location.href = "/";
                      }}
                    >
                      {t('logout')}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu (you can also add language selector inside) */}
    </header>
  );
}
