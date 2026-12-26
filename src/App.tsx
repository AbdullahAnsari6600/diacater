
// import { useEffect, useState } from "react";
// import {
//   Menu,
//   X,
//   Globe,
//   ArrowUpRight,
//   ExternalLink,
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import { translations, type Language } from "./data/translations";
// import {
//   Introduction,
//   WhoWeAre,
//   Services,
//   WhyChooseUs,
//   Industries,
//   Expertise,
//   Quality,
//   OurProcess,
//   OurMenu,
//   Testimonials,
//   Partners,
//   Gallery,
//   FAQ,
//   ContactSection,
// } from "./components/CompanySections";

// export default function App() {
//   const [language, setLanguage] = useState<Language>(() => {
//     return (localStorage.getItem("diamond-language") as Language) || "en";
//   });

//   const [menuOpen, setMenuOpen] = useState(false);

//   const t = translations[language];
//   const isArabic = language === "ar";

//   useEffect(() => {
//     document.documentElement.lang = language;
//     document.documentElement.dir = isArabic ? "rtl" : "ltr";
//     localStorage.setItem("diamond-language", language);
//   }, [language, isArabic]);

//   // Prevent background scrolling while mobile navigation is open
//   useEffect(() => {
//     document.body.style.overflow = menuOpen ? "hidden" : "";

//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [menuOpen]);

//   // Close mobile navigation using Escape key
//   useEffect(() => {
//     if (!menuOpen) return;

//     const handleEscape = (event: KeyboardEvent) => {
//       if (event.key === "Escape") {
//         setMenuOpen(false);
//       }
//     };

//     window.addEventListener("keydown", handleEscape);

//     return () => {
//       window.removeEventListener("keydown", handleEscape);
//     };
//   }, [menuOpen]);

//   const toggleLanguage = () => {
//     setLanguage(isArabic ? "en" : "ar");
//     setMenuOpen(false);
//   };

//   const navItems = [
//     ["home", "#home"],
//     ["about", "#about"],
//     ["services", "#services"],
//     ["expertise", "#expertise"],
//     ["gallery", "#gallery"],
//     ["partners", "#partners"],
//     ["contact", "#contact"],
//   ] as const;

//   return (
//     <main
//       dir={isArabic ? "rtl" : "ltr"}
//       className="min-h-screen bg-[#f6f3eb]"
//     >
//       {/* HEADER */}
//       {/* <header className="relative z-50 w-full h-20 flex items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 2xl:px-16 bg-[#F6F3EB]">
//         <div className="relative z-50 w-full h-20 flex items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 2xl:px-16 bg-[#03291f]"> */}
//         {/* <header className="relative z-50 w-full bg-[#E9D9B8] border-b border-[#B08D45]/25"> */}
//         <header className="relative z-50 w-full bg-[#D6C19A] border-b border-[#A88750]/30">
//         <div className="w-full h-20 flex items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 2xl:px-16">
//           {/* LOGO */}
          
// {/* LOGO */}
// <a href="#home" className="flex items-center shrink-0">
//   <img
//     src="/logo.png"
//     alt="Diamond Catering Logo"
//     className="h-14 sm:h-16 w-auto object-contain"
//   />
// </a>


//           {/* DESKTOP NAVIGATION */}
//           <nav className="hidden xl:flex items-center gap-9">
//             {navItems.map(([key, href]) => (
//               <a
//                 key={key}
//                 href={href}
//                 className="!text-[#c9a45c] hover:!text-white text-sm font-semibold tracking-wide transition-colors duration-300"
//               >
//                 {t.nav[key]}
//               </a>
//             ))}
//           </nav>

//           {/* HEADER ACTIONS */}
//           <div className="flex items-center gap-2 sm:gap-3">
//             <button
//               onClick={toggleLanguage}
//               className="flex items-center gap-2 text-[#e4c98e] border border-[#c9a45c]/40 px-2.5 sm:px-3 py-2 text-xs sm:text-sm hover:bg-[#c9a45c]/10 transition"
//             >
//               <Globe size={16} />
//               {isArabic ? "English" : "العربية"}
//             </button>

//             <a
//               href="#contact"
//               className="hidden md:flex items-center gap-2 bg-[#c9a45c] text-[#03291f] px-4 py-3 text-sm font-semibold hover:bg-[#e4c98e] transition"
//             >
//               {t.nav.quote}
//               <ArrowUpRight size={16} />
//             </a>

//             {/* MOBILE MENU BUTTON */}
//             <button
//               type="button"
//               onClick={() => setMenuOpen((prev) => !prev)}
//               className="xl:hidden flex items-center justify-center h-11 w-11 rounded-lg border border-[#c9a45c]/40 text-[#e4c98e] hover:bg-[#c9a45c]/10 transition"
//               aria-label={menuOpen ? "Close navigation" : "Open navigation"}
//               aria-expanded={menuOpen}
//               aria-controls="mobile-navigation"
//             >
//               {menuOpen ? <X size={23} /> : <Menu size={23} />}
//             </button>
//           </div>
//         </div>

//         {/* MOBILE FULL-SCREEN NAVIGATION */}
       
// {/* MOBILE NAVIGATION */}
// <AnimatePresence>
//   {menuOpen && (
//     <motion.nav
//       id="mobile-navigation"
//       initial={{ opacity: 0, y: -10 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: -10 }}
//       transition={{ duration: 0.2 }}
//       className="fixed inset-x-0 top-20 bottom-0 z-40 xl:hidden overflow-y-auto bg-[#03291f]"
//     >
//       <div className="mx-auto flex min-h-full w-full max-w-xl flex-col px-6 py-7">

//         {/* MENU LABEL */}
//         <div className="mb-5">
//           <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#c9a45c]">
//             {isArabic ? "اكتشف دياموند" : "EXPLORE DIAMOND"}
//           </p>
//           <div className="mt-3 h-px w-10 bg-[#c9a45c]" />
//         </div>

       
// {/* NAVIGATION LINKS */}
// <div className="flex flex-col">
//   {navItems.map(([key, href], index) => (
//     <motion.a
//       key={key}
//       href={href}
//       onClick={() => setMenuOpen(false)}
//       initial={{ opacity: 0, x: isArabic ? 10 : -10 }}
//       animate={{ opacity: 1, x: 0 }}
//       transition={{ delay: index * 0.035 }}
//       style={{ color: "#D4AF64", opacity: 1 }}
//       className="group flex items-center justify-between border-b border-white/15 py-4 text-[15px] font-semibold !text-[#D4AF64] hover:!text-[#D4AF64] transition-colors"
//     >
//       <span
//         style={{ color: "#D4AF64", opacity: 1 }}
//         className="!text-[#D4AF64]"
//       >
//         {t.nav[key]}
//       </span>

//       <ArrowUpRight
//         size={16}
//         style={{ color: "#D4AF64", opacity: 1 }}
//         className="!text-[#D4AF64]"
//       />
//     </motion.a>
//   ))}
// </div>


//         {/* QUOTATION BUTTON */}
//         <div className="mt-6">
//           <a
//             href="#contact"
//             onClick={() => setMenuOpen(false)}
//             className="flex w-full items-center justify-center gap-2 bg-[#c9a45c] px-5 py-3 text-sm font-semibold text-[#03291f] transition hover:bg-[#e4c98e]"
//           >
//             {t.nav.quote}
//             <ArrowUpRight size={16} />
//           </a>
//         </div>

//         {/* BRANDING */}
//         <div className="mt-auto pt-8">
//           <p className="text-[11px] font-semibold tracking-[0.2em] text-white/70">
//             DIAMOND <span className="text-[#c9a45c]">CATERING</span>
//           </p>
//           <p className="mt-1.5 text-[11px] text-white/40">
//             {isArabic
//               ? "نقدم الجودة. ونخدم التميز."
//               : "Delivering Quality. Serving Excellence."}
//           </p>
//         </div>

//       </div>
//     </motion.nav>
//   )}
// </AnimatePresence>

//       </header>

//       {/* HERO SECTION */}
//       <section
//         id="home"
//         className="relative min-h-[760px] h-screen max-h-[1000px] flex items-center bg-[#03291f] overflow-hidden"
//         style={{
//           backgroundImage: `
//             linear-gradient(
//               90deg,
//               rgba(45, 38, 25, 0.82) 0%,
//               rgba(65, 52, 32, 0.68) 35%,
//               rgba(90, 72, 43, 0.32) 65%,
//               rgba(90, 72, 43, 0.08) 100%
//             ),
//             url('/images/chef-hero.png')
//           `,
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//         }}
//       >
//         <div className="absolute inset-0 bg-gradient-to-t from-[#3D2D18]/20 to-transparent" />

//         <div className="container-main relative z-10 pt-24">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             className="max-w-3xl"
//           >
//             <div className="flex items-center gap-3 mb-8">
//               <span className="w-12 h-px bg-[#c9a45c]" />
//               <p className="text-[#A7833E] tracking-[0.22em] text-xs sm:text-sm font-semibold">
//   {t.hero.eyebrow}
// </p>
//             </div>

//             <h1 className="text-[#03291f] text-5xl sm:text-6xl lg:text-7xl leading-[1.15] font-semibold mb-7 font-display">
//   {t.hero.title}
//   <span className="block text-[#805F28] mt-2">
//     {t.hero.highlight}
//   </span>
// </h1>

// <p className="text-[#29271F] text-base sm:text-lg leading-8 max-w-xl mb-10">
//   {t.hero.description}
// </p>

//             <div className="flex flex-wrap gap-4">
//               <a
//                 href="#services"
//                 className="bg-[#c9a45c] text-[#03291f] px-7 py-4 font-semibold text-sm hover:bg-[#e4c98e] transition flex items-center gap-3"
//               >
//                 {t.hero.primary}
//                 <ArrowUpRight size={17} />
//               </a>
//             </div>
//           </motion.div>
//         </div>

//         <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#c9a45c]" />
//       </section>

//       {/* MAIN SECTIONS */}
//       <Introduction language={language} />
//       <WhoWeAre language={language} />
//       <Services language={language} />
//       <WhyChooseUs language={language} />
//       <Industries language={language} />
//       <Expertise language={language} />
//       <Quality language={language} />
//       <OurProcess language={language} />
//       <OurMenu language={language} />
//       <Partners language={language} />
//       <Gallery language={language} />
//       <Testimonials language={language} />
//       <FAQ language={language} />
//       <ContactSection language={language} />

//       {/* FOOTER */}
//       <footer className="bg-[#03291f] text-white border-t border-[#c9a45c]/20">
//         <div className="container-main py-16">
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

//             {/* COMPANY */}
//             <div>
//               <a href="#home" className="inline-flex items-center gap-3 mb-6">
//                 <img
//                   src="/logo.png"
//                   alt="Diamond Catering Company"
//                   className="h-12 w-auto object-contain"
//                   onError={(e) => {
//                     e.currentTarget.style.display = "none";
//                   }}
//                 />

//                 <span className="font-semibold tracking-wider">
//                   DIAMOND{" "}
//                   <span className="text-[#c9a45c]">CATERING</span>
//                 </span>
//               </a>

//               <p className="text-white/65 leading-7 text-sm">
//                 {t.hero.description}
//               </p>

//               <p className="text-[#e4c98e] mt-5 text-sm font-medium">
//                 {isArabic
//                   ? "نقدم الجودة. ونخدم التميز."
//                   : "Delivering Quality. Serving Excellence."}
//               </p>
//             </div>

//             {/* QUICK LINKS */}
//             <div>
//               <h3 className="text-[#e4c98e] font-semibold mb-6">
//                 {isArabic ? "روابط سريعة" : "Quick Links"}
//               </h3>

//               <ul className="space-y-4 text-sm text-white/65">
//                 {navItems.map(([key, href]) => (
//                   <li key={key}>
//                     <a
//                       href={href}
//                       className="hover:text-[#e4c98e] transition-colors"
//                     >
//                       {t.nav[key]}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* SERVICES */}
//             <div>
//               <h3 className="text-[#e4c98e] font-semibold mb-6">
//                 {isArabic ? "خدماتنا" : "Our Services"}
//               </h3>

//               <ul className="space-y-4 text-sm text-white/65">
//                 {translations[language].services.items.map(
//                   (service, index) => (
//                     <li key={index}>{service.title}</li>
//                   )
//                 )}
//               </ul>
//             </div>

//             {/* CONTACT */}
//             <div>
//               <h3 className="text-[#e4c98e] font-semibold mb-6">
//                 {isArabic ? "تواصل معنا" : "Contact Us"}
//               </h3>

//               <p className="text-white/65 text-sm mb-5">
//                 {isArabic
//                   ? "للاستفسارات وطلبات خدمات التموين، تواصلوا معنا."
//                   : "For catering enquiries and quotation requests, get in touch with our team."}
//               </p>

//               <div className="space-y-4 mb-6">
//                 <a
//                   href="tel:+966501567220"
//                   className="flex items-center gap-3 text-white hover:text-[#e4c98e] text-sm transition-colors"
//                 >
//                   <span>+966 50 156 7220</span>
//                 </a>

//                 <a
//                   href="mailto:info@diacater.com"
//                   className="flex items-center gap-3 text-white hover:text-[#e4c98e] text-sm transition-colors"
//                 >
//                   <span>info@diacater.com</span>
//                 </a>
//               </div>

//               <a
//                 href="https://wa.me/966501567220"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="inline-flex items-center gap-2 bg-[#c9a45c] text-[#03291f] px-5 py-3 text-sm font-semibold hover:bg-[#e4c98e] transition"
//               >
//                 {isArabic ? "تواصل عبر واتساب" : "Chat on WhatsApp"}
//                 <ArrowUpRight size={16} />
//               </a>
//             </div>
//           </div>

//           {/* DEVELOPER CREDIT */}
//           <div className="border-t border-white/10 mt-14 pt-7 w-full flex justify-center items-center">
//             <p className="w-full text-center text-xs text-white/65">
//               {isArabic ? "تصميم وتطوير بواسطة" : "Designed & Developed by"}{" "}
//               <a
//                 href="https://abdullahansari.vercel.app"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-flex items-center gap-1 font-semibold !text-white hover:!text-[#c9a45c] transition-colors duration-300"
//               >
//                 Abdullah Ashraf Ansari
//                 <ExternalLink size={12} />
//               </a>
//             </p>
//           </div>
//         </div>
//       </footer>
//     </main>
//   );
// }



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
      <header className="relative z-50 w-full bg-[#D6C19A] border-b border-[#A88750]/30">
        <div className="w-full h-20 flex items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 2xl:px-16">

          {/* LOGO */}
          <a href="#home" className="flex items-center shrink-0">
            <img
              src="/logo.png"
              alt="Diamond Catering Logo"
              className="h-14 sm:h-16 w-auto object-contain"
            />
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden xl:flex items-center gap-9">
            {navItems.map(([key, href]) => (
              <a
                key={key}
                href={href}
                className="text-[#765A2E] hover:text-[#03291f] text-sm font-semibold tracking-wide transition-colors duration-300"
              >
                {t.nav[key]}
              </a>
            ))}
          </nav>

          {/* HEADER ACTIONS */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 text-[#765A2E] border border-[#A88750]/50 px-2.5 sm:px-3 py-2 text-xs sm:text-sm hover:bg-[#A88750]/15 transition"
            >
              <Globe size={16} />
              {isArabic ? "English" : "العربية"}
            </button>

            <a
  href="#contact"
  className="hidden md:flex items-center gap-2 bg-[#C9A45C] !text-[#03291F] px-5 py-3 text-sm font-bold hover:bg-[#E4C98E] hover:!text-[#03291F] transition-all duration-300 shadow-sm"
>
  <span className="!text-[#03291F]">{t.nav.quote}</span>
  <ArrowUpRight size={16} className="!text-[#03291F]" />
</a>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="xl:hidden flex items-center justify-center h-11 w-11 rounded-lg border border-[#A88750]/50 text-[#765A2E] hover:bg-[#A88750]/15 transition"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              {menuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>

        {/* MOBILE NAVIGATION */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-navigation"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-x-0 top-20 bottom-0 z-40 xl:hidden overflow-y-auto bg-[#03291f]"
            >
              <div className="mx-auto flex min-h-full w-full max-w-xl flex-col px-6 py-7">

                {/* MENU LABEL */}
                <div className="mb-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#c9a45c]">
                    {isArabic ? "اكتشف دياموند" : "EXPLORE DIAMOND"}
                  </p>
                  <div className="mt-3 h-px w-10 bg-[#c9a45c]" />
                </div>

                {/* NAVIGATION LINKS */}
                <div className="flex flex-col">
                  {navItems.map(([key, href], index) => (
                    <motion.a
                      key={key}
                      href={href}
                      onClick={() => setMenuOpen(false)}
                      initial={{ opacity: 0, x: isArabic ? 10 : -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.035 }}
                      className="group flex items-center justify-between border-b border-white/15 py-4 text-[15px] font-semibold !text-[#D4AF64] hover:!text-[#E4C98E] transition-colors"
                    >
                      <span className="!text-[#D4AF64]">
                        {t.nav[key]}
                      </span>

                      <ArrowUpRight
                        size={16}
                        className="!text-[#D4AF64]"
                      />
                    </motion.a>
                  ))}
                </div>

                {/* QUOTATION BUTTON */}
                <div className="mt-6">
                <a
  href="#contact"
  onClick={() => setMenuOpen(false)}
  className="flex w-full items-center justify-center gap-2 bg-[#C9A45C] px-5 py-3 text-sm font-bold !text-[#03291F] hover:bg-[#E4C98E] transition-all duration-300"
>
  <span className="!text-[#03291F]">{t.nav.quote}</span>
  <ArrowUpRight size={16} className="!text-[#03291F]" />
</a>
                </div>

                {/* BRANDING */}
                <div className="mt-auto pt-8">
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-white/70">
                    DIAMOND <span className="text-[#c9a45c]">CATERING</span>
                  </p>
                  <p className="mt-1.5 text-[11px] text-white/50">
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
          backgroundImage: `
            linear-gradient(
              ${isArabic ? "270deg" : "90deg"},
              rgba(35, 30, 21, 0.90) 0%,
              rgba(48, 40, 27, 0.82) 30%,
              rgba(65, 52, 34, 0.62) 48%,
              rgba(75, 61, 39, 0.25) 72%,
              rgba(75, 61, 39, 0.05) 100%
            ),
            url('/images/chef-hero.png')
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* SUBTLE BOTTOM SHADING */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#211A10]/30 via-transparent to-transparent pointer-events-none" />

        {/* HERO CONTENT */}
        <div className="container-main relative z-10 pt-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            {/* EYEBROW */}
            <div className="flex items-center gap-3 mb-8">
              <span className="w-12 h-px bg-[#D4AF64]" />
              <p
                className="text-[#E4C98E] tracking-[0.22em] text-xs sm:text-sm font-semibold"
                style={{
                  textShadow: "0 2px 10px rgba(0,0,0,0.4)",
                }}
              >
                {t.hero.eyebrow}
              </p>
            </div>

            {/* MAIN HEADING */}
            <h1
              className="text-[#FFF9EC] text-5xl sm:text-6xl lg:text-7xl leading-[1.15] font-semibold mb-7 font-display"
              style={{
                textShadow: "0 3px 18px rgba(0,0,0,0.45)",
              }}
            >
              {t.hero.title}

              <span className="block text-[#E4C98E] mt-2">
                {t.hero.highlight}
              </span>
            </h1>

            {/* DESCRIPTION */}
            <p
              className="text-[#F5EBDD] text-base sm:text-lg leading-8 max-w-xl mb-10"
              style={{
                textShadow: "0 2px 12px rgba(0,0,0,0.55)",
              }}
            >
              {t.hero.description}
            </p>

            {/* CTA BUTTON */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#services"
                className="bg-[#c9a45c] text-[#03291f] px-7 py-4 font-semibold text-sm hover:bg-[#e4c98e] transition flex items-center gap-3 shadow-lg shadow-black/20"
              >
                {t.hero.primary}
                <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM GOLD LINE */}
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
      
{/* FOOTER */}
<footer className="bg-[#F5EBDD] text-[#03291F] border-t border-[#C9A45C]/30">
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

          <span className="font-semibold tracking-wider text-[#03291F]">
            DIAMOND{" "}
            <span className="text-[#A88750]">CATERING</span>
          </span>
        </a>

        <p className="text-[#465247] leading-7 text-sm">
          {t.hero.description}
        </p>

        <p className="text-[#96713A] mt-5 text-sm font-semibold">
          {isArabic
            ? "نقدم الجودة. ونخدم التميز."
            : "Delivering Quality. Serving Excellence."}
        </p>
      </div>

      {/* QUICK LINKS */}
      <div>
        <h3 className="text-[#03291F] font-bold mb-6">
          {isArabic ? "روابط سريعة" : "Quick Links"}
        </h3>

        <ul className="space-y-4 text-sm text-[#465247]">
          {navItems.map(([key, href]) => (
            <li key={key}>
              <a
                href={href}
                className="hover:text-[#A88750] transition-colors duration-300"
              >
                {t.nav[key]}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* SERVICES */}
      <div>
        <h3 className="text-[#03291F] font-bold mb-6">
          {isArabic ? "خدماتنا" : "Our Services"}
        </h3>

        <ul className="space-y-4 text-sm text-[#465247]">
          {translations[language].services.items.map(
            (service, index) => (
              <li key={index}>
                {service.title}
              </li>
            )
          )}
        </ul>
      </div>

      {/* CONTACT */}
      <div>
        <h3 className="text-[#03291F] font-bold mb-6">
          {isArabic ? "تواصل معنا" : "Contact Us"}
        </h3>

        <p className="text-[#465247] text-sm leading-7 mb-5">
          {isArabic
            ? "للاستفسارات وطلبات خدمات التموين، تواصلوا معنا."
            : "For catering enquiries and quotation requests, get in touch with our team."}
        </p>

        <div className="space-y-4 mb-6">
          <a
            href="tel:+966501567220"
            className="flex items-center gap-3 text-[#03291F] hover:text-[#A88750] text-sm transition-colors duration-300"
          >
            <span>+966 50 156 7220</span>
          </a>

          <a
            href="mailto:info@diacater.com"
            className="flex items-center gap-3 text-[#03291F] hover:text-[#A88750] text-sm transition-colors duration-300"
          >
            <span>info@diacater.com</span>
          </a>
        </div>

        {/* WHATSAPP BUTTON */}
        <a
          href="https://wa.me/966501567220"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 bg-[#03291F] !text-[#E9D9B8] px-5 py-3 text-sm font-semibold hover:bg-[#164638] hover:!text-[#FFF9EC] transition-all duration-300"
        >
          <span className="!text-[#E9D9B8]">
            {isArabic ? "تواصل عبر واتساب" : "Chat on WhatsApp"}
          </span>
          <ArrowUpRight size={16} />
        </a>
      </div>

    </div>

    {/* DEVELOPER CREDIT */}
    <div className="border-t border-[#A88750]/30 mt-14 pt-7 w-full flex justify-center items-center">
      <p className="w-full text-center text-xs text-[#596052]">
        {isArabic ? "تصميم وتطوير بواسطة" : "Designed & Developed by"}{" "}
        <a
          href="https://abdullahansari.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-bold !text-[#03291F] hover:!text-[#A88750] transition-colors duration-300"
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
