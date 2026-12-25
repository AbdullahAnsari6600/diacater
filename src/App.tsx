
import { useEffect, useState } from "react";
import {
  Menu,
  X,
  Globe,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { translations, type Language } from "./data/translations";
import {
  Introduction,
  WhoWeAre,
  Services,
  WhyChooseUs,
  Industries,
  Expertise,
  Quality,
  OurProcess,
  OurMenu,
  Testimonials,
  Partners,
  Gallery,
  FAQ,
  ContactSection,
} from "./components/CompanySections";

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem("diamond-language") as Language) || "en";
  });

  const [menuOpen, setMenuOpen] = useState(false);

  const t = translations[language];
  const isArabic = language === "ar";

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
    localStorage.setItem("diamond-language", language);
  }, [language, isArabic]);

  // Prevent background scrolling while mobile navigation is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close mobile navigation using Escape key
  useEffect(() => {
    if (!menuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  const toggleLanguage = () => {
    setLanguage(isArabic ? "en" : "ar");
    setMenuOpen(false);
  };

  const navItems = [
    ["home", "#home"],
    ["about", "#about"],
    ["services", "#services"],
    ["expertise", "#expertise"],
    ["gallery", "#gallery"],
    ["partners", "#partners"],
    ["contact", "#contact"],
  ] as const;

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen bg-[#f6f3eb]"
    >
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#c9a45c]/20 bg-[#03291f] shadow-lg shadow-black/10">
        <div className="relative z-50 w-full h-20 flex items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 2xl:px-16 bg-[#03291f]">
          {/* LOGO */}
          <a href="#home" className="flex items-center gap-3 shrink-0">
            <div className="h-12 w-12 rounded-xl bg-[#f6f3eb] flex items-center justify-center p-1.5 shadow-sm">
              <img
                src="/logo.png"
                alt="Diamond Catering Logo"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex flex-col leading-none gap-0">
              <span className="text-white font-semibold tracking-[0.16em] text-xs sm:text-sm">
                DIAMOND
              </span>
              <span className="text-[#c9a45c] font-semibold tracking-[0.16em] text-xs sm:text-sm">
                CATERING
              </span>
            </div>
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden xl:flex items-center gap-9">
            {navItems.map(([key, href]) => (
              <a
                key={key}
                href={href}
                className="!text-[#c9a45c] hover:!text-white text-sm font-semibold tracking-wide transition-colors duration-300"
              >
                {t.nav[key]}
              </a>
            ))}
          </nav>

          {/* HEADER ACTIONS */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 text-[#e4c98e] border border-[#c9a45c]/40 px-2.5 sm:px-3 py-2 text-xs sm:text-sm hover:bg-[#c9a45c]/10 transition"
            >
              <Globe size={16} />
              {isArabic ? "English" : "العربية"}
            </button>

            <a
              href="#contact"
              className="hidden md:flex items-center gap-2 bg-[#c9a45c] text-[#03291f] px-4 py-3 text-sm font-semibold hover:bg-[#e4c98e] transition"
            >
              {t.nav.quote}
              <ArrowUpRight size={16} />
            </a>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="xl:hidden flex items-center justify-center h-11 w-11 rounded-lg border border-[#c9a45c]/40 text-[#e4c98e] hover:bg-[#c9a45c]/10 transition"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              {menuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>

        {/* MOBILE FULL-SCREEN NAVIGATION */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-navigation"
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="fixed inset-x-0 top-20 bottom-0 z-40 xl:hidden overflow-y-auto overscroll-contain bg-[#03291f] text-white"
            >
              <div className="min-h-full flex flex-col px-7 pt-10 pb-10 sm:px-12">

                {/* MENU HEADING */}
                <div className="mb-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c9a45c]">
                    {isArabic ? "اكتشف دياموند" : "DISCOVER DIAMOND"}
                  </p>

                  <div className="mt-4 h-px w-16 bg-[#c9a45c]" />
                </div>

                {/* NAVIGATION LINKS */}
                <div className="flex flex-col">
                  {navItems.map(([key, href], index) => (
                    <motion.a
                      key={key}
                      href={href}
                      onClick={() => setMenuOpen(false)}
                      initial={{
                        opacity: 0,
                        x: isArabic ? 15 : -15,
                      }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="group flex items-center justify-between border-b border-white/10 py-5 text-lg font-medium text-white transition-colors duration-300 hover:text-[#e4c98e]"
                    >
                      <span>{t.nav[key]}</span>

                      <ArrowUpRight
                        size={18}
                        className="text-[#c9a45c] opacity-60 transition-all duration-300 group-hover:opacity-100 group-hover:-translate-y-1"
                      />
                    </motion.a>
                  ))}
                </div>

                {/* QUOTATION BUTTON */}
                <div className="mt-9">
                  <a
                    href="#contact"
                    onClick={() => setMenuOpen(false)}
                    className="flex w-full items-center justify-center gap-3 bg-[#c9a45c] px-6 py-4 text-sm font-bold text-[#03291f] transition hover:bg-[#e4c98e]"
                  >
                    {t.nav.quote}
                    <ArrowUpRight size={18} />
                  </a>
                </div>

                {/* MOBILE MENU FOOTER */}
                <div className="mt-auto pt-12">
                  <p className="text-xs font-semibold tracking-[0.25em] text-white/80">
                    DIAMOND{" "}
                    <span className="text-[#c9a45c]">CATERING</span>
                  </p>

                  <p className="mt-2 text-xs text-white/40">
                    {isArabic
                      ? "نقدم الجودة. ونخدم التميز."
                      : "Delivering Quality. Serving Excellence."}
                  </p>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative min-h-[760px] h-screen max-h-[1000px] flex items-center bg-[#03291f] overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(3,41,31,.95) 0%, rgba(3,41,31,.78) 48%, rgba(3,41,31,.25) 100%), url('/images/chef-hero.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#03291f]/60 to-transparent" />

        <div className="container-main relative z-10 pt-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="w-12 h-px bg-[#c9a45c]" />
              <p className="text-[#e4c98e] tracking-[0.22em] text-xs sm:text-sm font-semibold">
                {t.hero.eyebrow}
              </p>
            </div>

            <h1 className="text-white text-5xl sm:text-6xl lg:text-7xl leading-[1.15] font-semibold mb-7 font-display">
              {t.hero.title}
              <span className="block text-[#e4c98e] mt-2">
                {t.hero.highlight}
              </span>
            </h1>

            <p className="text-white/75 text-base sm:text-lg leading-8 max-w-xl mb-10">
              {t.hero.description}
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#services"
                className="bg-[#c9a45c] text-[#03291f] px-7 py-4 font-semibold text-sm hover:bg-[#e4c98e] transition flex items-center gap-3"
              >
                {t.hero.primary}
                <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#c9a45c]" />
      </section>

      {/* MAIN SECTIONS */}
      <Introduction language={language} />
      <WhoWeAre language={language} />
      <Services language={language} />
      <WhyChooseUs language={language} />
      <Industries language={language} />
      <Expertise language={language} />
      <Quality language={language} />
      <OurProcess language={language} />
      <OurMenu language={language} />
      <Partners language={language} />
      <Gallery language={language} />
      <Testimonials language={language} />
      <FAQ language={language} />
      <ContactSection language={language} />

      {/* FOOTER */}
      <footer className="bg-[#03291f] text-white border-t border-[#c9a45c]/20">
        <div className="container-main py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

            {/* COMPANY */}
            <div>
              <a href="#home" className="inline-flex items-center gap-3 mb-6">
                <img
                  src="/logo.png"
                  alt="Diamond Catering Company"
                  className="h-12 w-auto object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <span className="font-semibold tracking-wider">
                  DIAMOND{" "}
                  <span className="text-[#c9a45c]">CATERING</span>
                </span>
              </a>

              <p className="text-white/65 leading-7 text-sm">
                {t.hero.description}
              </p>

              <p className="text-[#e4c98e] mt-5 text-sm font-medium">
                {isArabic
                  ? "نقدم الجودة. ونخدم التميز."
                  : "Delivering Quality. Serving Excellence."}
              </p>
            </div>

            {/* QUICK LINKS */}
            <div>
              <h3 className="text-[#e4c98e] font-semibold mb-6">
                {isArabic ? "روابط سريعة" : "Quick Links"}
              </h3>

              <ul className="space-y-4 text-sm text-white/65">
                {navItems.map(([key, href]) => (
                  <li key={key}>
                    <a
                      href={href}
                      className="hover:text-[#e4c98e] transition-colors"
                    >
                      {t.nav[key]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* SERVICES */}
            <div>
              <h3 className="text-[#e4c98e] font-semibold mb-6">
                {isArabic ? "خدماتنا" : "Our Services"}
              </h3>

              <ul className="space-y-4 text-sm text-white/65">
                {translations[language].services.items.map(
                  (service, index) => (
                    <li key={index}>{service.title}</li>
                  )
                )}
              </ul>
            </div>

            {/* CONTACT */}
            <div>
              <h3 className="text-[#e4c98e] font-semibold mb-6">
                {isArabic ? "تواصل معنا" : "Contact Us"}
              </h3>

              <p className="text-white/65 text-sm mb-5">
                {isArabic
                  ? "للاستفسارات وطلبات خدمات التموين، تواصلوا معنا."
                  : "For catering enquiries and quotation requests, get in touch with our team."}
              </p>

              <div className="space-y-4 mb-6">
                <a
                  href="tel:+966501567220"
                  className="flex items-center gap-3 text-white hover:text-[#e4c98e] text-sm transition-colors"
                >
                  <span>+966 50 156 7220</span>
                </a>

                <a
                  href="mailto:info@diacater.com"
                  className="flex items-center gap-3 text-white hover:text-[#e4c98e] text-sm transition-colors"
                >
                  <span>info@diacater.com</span>
                </a>
              </div>

              <a
                href="https://wa.me/966501567220"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#c9a45c] text-[#03291f] px-5 py-3 text-sm font-semibold hover:bg-[#e4c98e] transition"
              >
                {isArabic ? "تواصل عبر واتساب" : "Chat on WhatsApp"}
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          {/* DEVELOPER CREDIT */}
          <div className="border-t border-white/10 mt-14 pt-7 w-full flex justify-center items-center">
            <p className="w-full text-center text-xs text-white/65">
              {isArabic ? "تصميم وتطوير بواسطة" : "Designed & Developed by"}{" "}
              <a
                href="https://abdullahansari.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold !text-white hover:!text-[#c9a45c] transition-colors duration-300"
              >
                Abdullah Ashraf Ansari
                <ExternalLink size={12} />
              </a>
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
