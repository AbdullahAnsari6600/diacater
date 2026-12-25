import { motion } from "framer-motion";
import { useState } from "react";
import {
  Utensils,
  CalendarDays,
  Building2,
  ChefHat,
  ArrowUpRight,
  Target,
  Plus,
Minus,
  Eye,
  ArrowLeft,
ArrowRight,
  ShieldCheck,
Award,
Users,
Settings,
HeartHandshake,
Factory,
GraduationCap,
Building,
UtensilsCrossed,
ClipboardCheck,
Sparkles,
CheckCircle2,
  ClipboardList,
  CookingPot,
  Truck,
  MessageCircle,
  Store,
  Image as ImageIcon,
X,
ChevronLeft,
ChevronRight,
Quote,
} from "lucide-react";
import { translations, type Language } from "../data/translations";

type Props = {
  language: Language;
};

export function Introduction({ language }: Props) {
  const t = translations[language].intro;
  const rtl = language === "ar";

  return (
    <section id="about" className="py-24 lg:py-32 bg-[#f6f3eb]">
      <div className="container-main grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: rtl ? 35 : -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="absolute -top-5 -left-5 w-28 h-28 border border-[#c9a45c]/60" />
          <img
            src="/images/catering-introduction.jpg"
            alt="Diamond Catering food presentation"
            className="relative w-full h-[380px] sm:h-[480px] object-cover"
          />
          <div className="absolute -bottom-5 -right-5 bg-[#063d30] text-white p-6 sm:p-8 max-w-[230px]">
            <ChefHat className="text-[#e4c98e] mb-3" size={32} />
            <p className="font-display text-xl">
              {rtl ? "الجودة في كل تفصيل" : "Quality in Every Detail"}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[#a47c36] text-xs font-bold tracking-[0.2em] mb-5">
            {t.eyebrow}
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-[#063d30] leading-tight mb-7">
            {t.title}
          </h2>
          <div className="w-16 h-1 bg-[#c9a45c] mb-7" />
          <p className="text-[#52635b] leading-8 text-base sm:text-lg mb-5">
            {t.description}
          </p>
          <p className="text-[#718078] leading-8 mb-9">
            {t.detail}
          </p>
          <a
            href="#who-we-are"
            className="inline-flex items-center gap-3 text-[#063d30] font-semibold border-b border-[#c9a45c] pb-2 hover:text-[#a47c36] transition"
          >
            {t.button}
            <ArrowUpRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export function WhoWeAre({ language }: Props) {
  const t = translations[language].about;

  return (
    <section id="who-we-are" className="bg-[#03291f] text-white py-24 lg:py-28">
      <div className="container-main">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-[#e4c98e] text-xs font-bold tracking-[0.2em] mb-5">
            {t.eyebrow}
          </p>
          <h2 className="font-display text-4xl sm:text-5xl leading-tight mb-7">
            {t.title}
          </h2>
          <div className="w-16 h-1 bg-[#c9a45c] mx-auto mb-7" />
          <p className="text-white/65 leading-8 text-base sm:text-lg">
            {t.description}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          <motion.div
            whileHover={{ y: -5 }}
            className="border border-[#c9a45c]/30 p-8 sm:p-10 bg-white/[0.03]"
          >
            <div className="w-14 h-14 flex items-center justify-center bg-[#c9a45c]/15 text-[#e4c98e] mb-7">
              <Target size={29} />
            </div>
            <h3 className="font-display text-2xl sm:text-3xl mb-5">
              {t.missionTitle}
            </h3>
            <p className="text-white/65 leading-8">{t.mission}</p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="border border-[#c9a45c]/30 p-8 sm:p-10 bg-white/[0.03]"
          >
            <div className="w-14 h-14 flex items-center justify-center bg-[#c9a45c]/15 text-[#e4c98e] mb-7">
              <Eye size={29} />
            </div>
            <h3 className="font-display text-2xl sm:text-3xl mb-5">
              {t.visionTitle}
            </h3>
            <p className="text-white/65 leading-8">{t.vision}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const serviceIcons = [
  Utensils,
  CalendarDays,
  Building2,
  ChefHat,
];

export function Services({ language }: Props) {
  const t = translations[language].services;

  return (
    <section id="services" className="py-24 lg:py-32 bg-white">
      <div className="container-main">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-[#a47c36] text-xs font-bold tracking-[0.2em] mb-5">
            {t.eyebrow}
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-[#063d30] mb-6">
            {t.title}
          </h2>
          <div className="w-16 h-1 bg-[#c9a45c] mx-auto mb-7" />
          <p className="text-[#718078] leading-8">{t.description}</p>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {t.items.map((service, index) => {
            const Icon = serviceIcons[index];

            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -7 }}
                className="group border border-[#e8e3d8] bg-[#f6f3eb] p-7 sm:p-8 hover:border-[#c9a45c] hover:shadow-xl hover:shadow-[#03291f]/5 transition-all duration-300"
              >
                <div className="w-14 h-14 flex items-center justify-center bg-[#063d30] text-[#e4c98e] mb-8 group-hover:bg-[#c9a45c] group-hover:text-[#03291f] transition-colors">
                  <Icon size={27} strokeWidth={1.6} />
                </div>

                <span className="text-[#b18c4d] text-xs tracking-widest">
                  0{index + 1}
                </span>

                <h3 className="font-display text-xl text-[#063d30] mt-3 mb-4 leading-snug min-h-[56px]">
                  {service.title}
                </h3>

                <p className="text-[#718078] text-sm leading-7 mb-7">
                  {service.description}
                </p>

                <div className="h-px bg-[#d9d2c4] group-hover:bg-[#c9a45c] transition-colors" />
              </motion.article>
            );
          })}
        </div>

        <div className="text-center mt-14">
        <a
  href="#contact"
  className="inline-flex items-center gap-3 bg-[#c9a45c] text-[#03291f] px-8 py-4 text-sm font-semibold hover:bg-[#063d30] hover:!text-white hover:-translate-y-1 hover:shadow-lg transition-all duration-300 ease-out"
>
  {t.button}
  <ArrowUpRight size={18} />
</a>
        </div>
      </div>
    </section>
  );
}


export function WhyChooseUs({ language }: Props) {
    const t = translations[language].whyChoose;
  
    const icons = [
      Utensils,
      Award,
      Users,
      Settings,
      ShieldCheck,
      HeartHandshake,
    ];
  
    return (
      <section className="py-24 lg:py-32 bg-[#f6f3eb]">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-[#a47c36] text-xs font-bold tracking-[0.2em] mb-5">
              {t.eyebrow}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-[#063d30] mb-6">
              {t.title}
            </h2>
            <div className="w-16 h-1 bg-[#c9a45c] mx-auto mb-7" />
            <p className="text-[#718078] leading-8">{t.description}</p>
          </div>
  
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.items.map((item, index) => {
              const Icon = icons[index];
  
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="bg-white border border-[#e8e3d8] p-7 hover:border-[#c9a45c] transition-colors"
                >
                  <div className="text-[#a47c36] mb-6">
                    <Icon size={31} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-xl text-[#063d30] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[#718078] text-sm leading-7">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }
  
  export function Industries({ language }: Props) {
    const t = translations[language].industries;
  
    const icons = [
      Building,
      Factory,
      ShieldCheck,
      Building2,
      Users,
      GraduationCap,
      CalendarDays,
      Store,
    ];
  
    return (
      <section className="py-24 lg:py-28 bg-[#03291f] text-white">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-[#e4c98e] text-xs font-bold tracking-[0.2em] mb-5">
              {t.eyebrow}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl mb-6">
              {t.title}
            </h2>
            <div className="w-16 h-1 bg-[#c9a45c] mx-auto mb-7" />
            <p className="text-white/65 leading-8">{t.description}</p>
          </div>
  
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {t.items.map((item, index) => {
              const Icon = icons[index];
  
              return (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                  className="min-h-[170px] border border-[#c9a45c]/25 bg-white/[0.035] p-5 sm:p-7 flex flex-col items-center justify-center text-center hover:bg-white/[0.08] hover:border-[#c9a45c] transition"
                >
                  <Icon
                    size={33}
                    strokeWidth={1.4}
                    className="text-[#e4c98e] mb-5"
                  />
                  <h3 className="font-medium text-sm sm:text-base leading-7">
                    {item}
                  </h3>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }
  
  export function Expertise({ language }: Props) {
    const t = translations[language].expertise;
  
    return (
        <section id="expertise" className="py-24 lg:py-32 bg-white scroll-mt-20">
        <div className="container-main grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <div>
            <p className="text-[#a47c36] text-xs font-bold tracking-[0.2em] mb-5">
              {t.eyebrow}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-[#063d30] leading-tight mb-7">
              {t.title}
            </h2>
            <div className="w-16 h-1 bg-[#c9a45c] mb-7" />
            <p className="text-[#718078] leading-8 mb-9">
              {t.description}
            </p>
  
            <img
              src="/images/kitchen-operations.jpg"
              alt="Professional catering kitchen operations"
              className="w-full h-[260px] sm:h-[330px] object-cover"
            />
          </div>
  
          <div className="space-y-3">
            {t.items.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: language === "ar" ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
                className="flex items-center gap-5 p-5 border-b border-[#e8e3d8] group hover:bg-[#f6f3eb] transition"
              >
                <span className="text-[#b18c4d] font-display text-xl">
                  0{index + 1}
                </span>
                <h3 className="text-[#063d30] font-medium leading-7 flex-1">
                  {item}
                </h3>
                <Sparkles
                  size={19}
                  className="text-[#c9a45c] shrink-0"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  
  export function Quality({ language }: Props) {
    const t = translations[language].quality;
  
    const icons = [
      Sparkles,
      UtensilsCrossed,
      ShieldCheck,
      Settings,
      ClipboardCheck,
    ];
  
    return (
      <section className="py-24 lg:py-32 bg-[#f6f3eb]">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-[#a47c36] text-xs font-bold tracking-[0.2em] mb-5">
              {t.eyebrow}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-[#063d30] mb-6">
              {t.title}
            </h2>
            <div className="w-16 h-1 bg-[#c9a45c] mx-auto mb-7" />
            <p className="text-[#718078] leading-8">{t.description}</p>
          </div>
  
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {t.items.map((item, index) => {
              const Icon = icons[index];
  
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.07 }}
                  className="bg-white p-6 border-t-2 border-[#c9a45c] shadow-sm"
                >
                  <Icon
                    size={29}
                    className="text-[#a47c36] mb-6"
                    strokeWidth={1.5}
                  />
                  <h3 className="font-display text-lg text-[#063d30] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[#718078] text-sm leading-7">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }
  

export function OurProcess({ language }: Props) {
    const t = translations[language].process;
    const icons = [
      ClipboardList,
      CheckCircle2,
      CookingPot,
      Truck,
      MessageCircle,
    ];
  
    return (
      <section className="py-24 lg:py-32 bg-[#03291f] text-white">
        <div className="container-main">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-[#e4c98e] text-xs font-bold tracking-[0.2em] mb-5">
              {t.eyebrow}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl mb-6">
              {t.title}
            </h2>
            <div className="w-16 h-1 bg-[#c9a45c] mx-auto mb-7" />
            <p className="text-white/65 leading-8">{t.description}</p>
          </div>
  
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {t.steps.map((step, index) => {
              const Icon = icons[index];
  
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative border border-[#c9a45c]/25 p-6 bg-white/[0.035] hover:bg-white/[0.08] transition"
                >
                  <div className="text-[#e4c98e] mb-7">
                    <Icon size={31} strokeWidth={1.5} />
                  </div>
                  <span className="text-[#c9a45c] text-xs tracking-widest">
                    STEP 0{index + 1}
                  </span>
                  <h3 className="font-display text-xl mt-4 mb-4 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-7">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }
  


  export function Gallery({ language }: Props) {
    const t = translations[language].gallery;
  
    const projects = [
      {
        image: "/images/gallery/corporate-catering.jpg",
        title: t.categories[0],
      },
      {
        image: "/images/gallery/cafeteria.jpg",
        title: t.categories[1],
      },
      {
        image: "/images/gallery/industrial-meals.jpg",
        title: t.categories[2],
      },
      {
        image: "/images/gallery/buffet-events.jpg",
        title: t.categories[3],
      },
      {
        image: "/images/gallery/food-presentation.jpg",
        title: t.categories[4],
      },
      {
        image: "/images/gallery/restaurant-operations.jpg",
        title: t.categories[5],
      },
    ];
  
    const [selectedImage, setSelectedImage] = useState<number | null>(null);
  
    const currentProject =
      selectedImage !== null ? projects[selectedImage] : null;
  
    const showPrevious = () => {
      if (selectedImage === null) return;
      setSelectedImage(
        (selectedImage - 1 + projects.length) % projects.length
      );
    };
  
    const showNext = () => {
      if (selectedImage === null) return;
      setSelectedImage((selectedImage + 1) % projects.length);
    };
  
    return (
      <section id="gallery" className="bg-[#f6f3eb] py-24">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-[#b18b46]">
              {t.eyebrow}
            </span>
  
            <h2 className="font-display mt-4 text-4xl font-semibold text-[#063d30] md:text-5xl">
              {t.title}
            </h2>
  
            <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#65736d]">
              {t.description}
            </p>
          </motion.div>
  
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <motion.button
                key={project.image}
                type="button"
                onClick={() => setSelectedImage(index)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#e8e3d8] text-left"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
  
                <div className="absolute inset-0 bg-gradient-to-t from-[#03291f]/85 via-transparent to-transparent opacity-90" />
  
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#e4c98e]">
                      {t.view}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold">
                      {project.title}
                    </h3>
                  </div>
  
                  <ImageIcon className="h-6 w-6 text-[#e4c98e]" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>
  
        {currentProject && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#021a14]/95 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              type="button"
              aria-label="Close gallery"
              onClick={() => setSelectedImage(null)}
              className="absolute right-6 top-6 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
            >
              <X />
            </button>
  
            <button
              type="button"
              aria-label="Previous image"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              className="absolute left-3 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 md:left-8"
            >
              <ChevronLeft />
            </button>
  
            <div
              className="max-h-[85vh] max-w-5xl text-center"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={currentProject.image}
                alt={currentProject.title}
                className="max-h-[75vh] max-w-full rounded-xl object-contain"
              />
  
              <p className="mt-4 text-lg font-medium text-white">
                {currentProject.title}
              </p>
            </div>
  
            <button
              type="button"
              aria-label="Next image"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              className="absolute right-3 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 md:right-8"
            >
              <ChevronRight />
            </button>
          </div>
        )}
      </section>
    );
  }
  
  
  export function OurMenu({ language }: Props) {
    const t = translations[language].menu;
    const [activeCategory, setActiveCategory] = useState("all");
  
    const categories = t.categories.filter(
      (category) => category.id !== "all"
    );
  
    const visibleCategories =
      activeCategory === "all"
        ? categories
        : categories.filter((category) => category.id === activeCategory);
  
    const categoryImages: Record<string, string> = {
      salads: "/images/menu-salads.jpg",
      sandwiches: "/images/menu-sandwiches.jpg",
      snacks: "/images/menu-desserts.jpg",
      drinks: "/images/menu-beverages.jpg",
    };
  
    return (
      <section id="menu" className="bg-white py-24">
        <div className="container-main">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#b18b46]">
              {t.eyebrow}
            </p>
            <h2 className="font-display mt-4 text-4xl font-semibold text-[#063d30] md:text-5xl">
              {t.title}
            </h2>
            <p className="mt-5 leading-8 text-[#65736d]">{t.description}</p>
          </div>
  
          <div className="mb-10 flex flex-wrap justify-center gap-3">
            {t.categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`rounded-full border px-5 py-2.5 text-sm transition ${
                  activeCategory === category.id
                    ? "border-[#063d30] bg-[#063d30] text-white"
                    : "border-[#d8d2c4] text-[#40554c] hover:border-[#c9a45c]"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
  
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {visibleCategories.map((category) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="overflow-hidden rounded-2xl border border-[#e9e4d9] bg-[#f6f3eb]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={categoryImages[category.id]}
                    alt={category.label}
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="mb-4 text-lg font-semibold text-[#063d30]">
                    {category.label}
                  </h3>
                  <ul className="space-y-2">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-[#65736d]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#c9a45c]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
  
          <div className="mt-12 text-center">
            <p className="mb-5 text-sm text-[#65736d]">{t.note}</p>
            <a
  href="#contact"
  className="inline-flex items-center gap-3 bg-[#c9a45c] px-7 py-4 text-sm font-semibold text-[#03291f] transition-all duration-300 hover:bg-[#063d30] hover:!text-white hover:-translate-y-1 hover:shadow-lg"
>
  {t.cta}
  {language === "ar" ? <ArrowLeft size={17} /> : <ArrowRight size={17} />}
</a>
          </div>
        </div>
      </section>
    );
  }
  


  export function Partners({ language }: Props) {
    const t = translations[language].partners;
  
    const partnerImages = [
      "/images/partner1.png",
      "/images/partner2.jpeg",
      "/images/partner3.png",
      "/images/partner4.jpeg",
      "/images/partner5.jpeg",
      "/images/partner6.png",
    ];
  
    return (
      <section
        id="partners"
        className="bg-[#f6f3eb] py-24 overflow-hidden"
      >
        <div className="container-main">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#b18b46]">
              {t.eyebrow}
            </p>
  
            <h2 className="font-display mt-4 text-4xl font-semibold text-[#063d30] md:text-5xl">
              {t.title}
            </h2>
  
            <p className="mt-5 leading-8 text-[#65736d]">
              {t.description}
            </p>
          </div>
        </div>
  
        {/* Sliding Partner Logos */}
        <div className="relative w-full overflow-hidden">
          <div
            className="flex w-max animate-partners-slide hover:[animation-play-state:paused]"
            dir="ltr"
          >
            {[...partnerImages, ...partnerImages].map(
              (image, index) => (
                <div
                  key={`${image}-${index}`}
                  className="flex w-[190px] sm:w-[230px] items-center justify-center px-4"
                >
                  <div className="flex h-32 w-full items-center justify-center border border-[#c9a45c]/30 bg-white p-6 transition-all duration-300 hover:border-[#c9a45c] hover:shadow-lg">
                    <img
                      src={image}
                      alt={`Partner ${(index % 6) + 1}`}
                      loading="lazy"
                      className="max-h-20 max-w-full object-contain"
                    />
                  </div>
                </div>
              )
            )}
          </div>
        </div>
  
        <div className="container-main">
          <p className="mt-8 text-center text-sm text-[#65736d]">
            {t.note}
          </p>
        </div>
      </section>
    );
  }
  
  

export function Testimonials({ language }: Props) {
    const t = translations[language].testimonials;
  
    return (
      <section id="testimonials" className="bg-white py-24">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto mb-14 max-w-2xl text-center"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#b18b46]">
              {t.eyebrow}
            </p>
  
            <h2 className="font-display mt-4 text-4xl font-semibold text-[#063d30] md:text-5xl">
              {t.title}
            </h2>
  
            <p className="mt-5 leading-8 text-[#65736d]">
              {t.description}
            </p>
          </motion.div>
  
          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
  {t.items.map((item, index) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12 }}
      className="border border-[#e9e4d9] bg-[#f6f3eb] p-8 md:p-10"
    >
      <Quote className="mb-7 h-10 w-10 text-[#c9a45c]" />

      <p className="text-lg leading-8 text-[#40554c]">
        {item.quote}
      </p>

      <div className="mt-8 border-t border-[#ded8cb] pt-6">
        <h3 className="font-semibold text-[#063d30]">
          {item.name}
        </h3>

        <p className="mt-1 text-sm text-[#8b928b]">
          {item.role}
        </p>
      </div>
    </motion.div>
  ))}
</div>
  
          <p className="mt-10 text-center text-sm text-[#8b928b]">
            {t.note}
          </p>
        </div>
      </section>
    );
  }
  

export function FAQ({ language }: Props) {
    const t = translations[language].faq;
    const [activeIndex, setActiveIndex] = useState<number | null>(0);
  
    return (
      <section id="faq" className="bg-[#f6f3eb] py-24">
        <div className="container-main">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#b18b46]">
              {t.eyebrow}
            </p>
  
            <h2 className="font-display mt-4 text-4xl font-semibold text-[#063d30] md:text-5xl">
              {t.title}
            </h2>
  
            <p className="mt-5 leading-8 text-[#65736d]">
              {t.description}
            </p>
          </div>
  
          <div className="mx-auto max-w-4xl space-y-4">
            {t.items.map((item, index) => {
              const isOpen = activeIndex === index;
  
              return (
                <motion.div
                  key={item.question}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className={`border bg-white transition ${
                    isOpen
                      ? "border-[#c9a45c] shadow-sm"
                      : "border-[#e9e4d9]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 p-6 text-start md:p-7"
                  >
                    <span className="font-semibold leading-7 text-[#063d30]">
                      {item.question}
                    </span>
  
                    <span className="shrink-0 text-[#b18b46]">
                      {isOpen ? <Minus size={21} /> : <Plus size={21} />}
                    </span>
                  </button>
  
                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-7 leading-8 text-[#65736d] md:px-7">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }
  



 
export function ContactSection({ language }: Props) {
  const t = translations[language].contactSection;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (isSubmitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSubmitting(true);
    setSuccessMessage("");

    try {
      const response = await fetch("http://localhost:3001/send-quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.get("name"),
          company: formData.get("company"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          service: formData.get("service"),
          guests: formData.get("guests"),
          location: formData.get("location"),
          date: formData.get("date"),
          message: formData.get("message"),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to send your request.");
      }

      form.reset();

      setSuccessMessage(
        language === "ar"
          ? "شكراً لكم! تم إرسال طلب عرض السعر بنجاح."
          : "Thank you! Your quotation request has been sent successfully."
      );

    } catch (error) {
      console.error("Quote submission error:", error);

      alert(
        language === "ar"
          ? "عذراً، تعذر إرسال طلبكم. يرجى المحاولة مرة أخرى."
          : "Sorry, your request could not be sent. Please try again."
      );

    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#d8d2c4] bg-white px-4 py-3 text-sm text-[#26352f] outline-none transition focus:border-[#c9a45c] focus:ring-2 focus:ring-[#c9a45c]/20";

  return (
    <section id="contact" className="bg-[#f6f3eb] py-24">
      <div className="container-main">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a48242]">
            {t.eyebrow}
          </span>

          <h2 className="mt-4 font-display text-4xl font-semibold text-[#063d30] md:text-5xl">
            {t.title}
          </h2>

          <p className="mt-5 text-base leading-8 text-gray-600">
            {t.description}
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Contact Information */}
          <div className="rounded-2xl bg-[#063d30] p-8 text-white md:p-10">
            <h3 className="font-display text-3xl font-semibold">
              {t.formTitle}
            </h3>

            <p className="mt-4 leading-7 text-white/70">
              {t.description}
            </p>

            <div className="mt-12 space-y-8">
              {/* Phone */}
              <div>
                <p className="text-sm text-[#e4c98e]">
                  {t.phoneTitle}
                </p>

                <a
                  href="tel:+966501567220"
                  className="mt-2 inline-block text-xl font-medium hover:text-[#e4c98e]"
                >
                  +966 50 156 7220
                </a>
              </div>

              {/* Email */}
              <div>
                <p className="text-sm text-[#e4c98e]">
                  Email
                </p>

                <a
                  href="mailto:info@diacater.com"
                  className="mt-2 inline-block text-xl font-medium hover:text-[#e4c98e]"
                >
                  info@diacater.com
                </a>
              </div>

              {/* WhatsApp */}
              <div>
                <p className="text-sm text-[#e4c98e]">
                  {t.whatsappTitle}
                </p>

                <a
                  href="https://wa.me/966501567220"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-xl font-medium hover:text-[#e4c98e]"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="mt-14 border-t border-white/20 pt-6">
              <p className="text-sm leading-7 text-white/65">
                {t.note}
              </p>
            </div>
          </div>

          {/* Quotation Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#e5dfd2] bg-white p-6 shadow-sm md:p-10"
          >
            <div className="grid gap-6 md:grid-cols-2">

              {/* Full Name */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#26352f]">
                  {t.fields.name} *
                </label>

                <input
                  type="text"
                  name="name"
                  required
                  className={inputClass}
                  placeholder={t.fields.name}
                />
              </div>

              {/* Company Name */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#26352f]">
                  {t.fields.company}
                </label>

                <input
                  type="text"
                  name="company"
                  className={inputClass}
                  placeholder={t.fields.company}
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#26352f]">
                  {t.fields.email}
                </label>

                <input
                  type="email"
                  name="email"
                  className={inputClass}
                  placeholder={t.fields.email}
                />
              </div>

              {/* Contact Number */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#26352f]">
                  {t.fields.phone} *
                </label>

                <input
                  type="tel"
                  name="phone"
                  required
                  className={inputClass}
                  placeholder="+966"
                />
              </div>

              {/* Service Required */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#26352f]">
                  {t.fields.service}
                </label>

                <select
                  name="service"
                  defaultValue=""
                  className={inputClass}
                >
                  <option value="" disabled>
                    {t.fields.service}
                  </option>

                  {t.serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Number of Meals / Guests */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#26352f]">
                  {t.fields.guests}
                </label>

                <input
                  type="number"
                  name="guests"
                  min="1"
                  className={inputClass}
                  placeholder={t.fields.guests}
                />
              </div>

              {/* Project Location */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#26352f]">
                  {t.fields.location}
                </label>

                <input
                  type="text"
                  name="location"
                  className={inputClass}
                  placeholder={t.fields.location}
                />
              </div>

              {/* Preferred Service Date */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#26352f]">
                  {t.fields.date} *
                </label>

                <input
                  type="date"
                  name="date"
                  required
                  min={new Date().toISOString().split("T")[0]}
                  className={inputClass}
                />
              </div>

              {/* Additional Requirements */}
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-[#26352f]">
                  {t.fields.message}
                </label>

                <textarea
                  name="message"
                  rows={5}
                  className={inputClass}
                  placeholder={t.fields.message}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-8 w-full rounded-xl bg-[#063d30] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#0b5541] disabled:cursor-not-allowed disabled:opacity-60 md:w-auto"
            >
              {isSubmitting
                ? language === "ar"
                  ? "جارٍ الإرسال..."
                  : "Sending..."
                : t.submit}
            </button>

            {/* Success Message */}
            {successMessage && (
              <p
                role="status"
                aria-live="polite"
                className="mt-5 text-sm font-semibold text-green-600"
                dir={language === "ar" ? "rtl" : "ltr"}
              >
                {successMessage}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

  
  