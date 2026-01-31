"use client";
import React, { useEffect, useState, useRef } from "react";
import { motion, useInView, animate, AnimatePresence } from "framer-motion";
import {
  Cpu,
  Users,
  GraduationCap,
  ArrowRight,
  Star,
  Send,
  BarChart3,
  Globe,
  Lightbulb,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Quote,
} from "lucide-react";

// --- Animated Counter Helper ---
const Counter = ({
  value,
  duration = 2,
}: {
  value: string;
  duration?: number;
}) => {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const numericValue = parseInt(value.replace(/\D/g, ""));
  const suffix = value.replace(/[0-9]/g, "");

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, numericValue, {
        duration: duration,
        onUpdate: (val) => setDisplayValue(Math.round(val)),
        ease: "easeOut",
      });
      return () => controls.stop();
    }
  }, [numericValue, isInView, duration]);

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  );
};

export default function HomePage() {
  const [testimonialIndex, setTestimonialIndex] = useState(2);
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const whyChooseItems = [
    {
      title: "Campus to Corporate",
      sub: "BRIDGING THE SKILL GAP",
      img: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=800",
      desc: "Transforming students into industry-ready professionals through intensive, real-world internship programs designed for career excellence.",
    },
    {
      title: "Innovation First",
      sub: "AI-DRIVEN SOLUTIONS",
      img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800",
      desc: "Merging AI behavior modeling with full-stack expertise to solve complex technical challenges for startups and businesses.",
    },
    {
      title: "Proven Impact",
      sub: "95% SUCCESS RATE",
      img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800",
      desc: "Our mentorship programs consistently deliver high-tier placement results and successful startup launches across various IT domains.",
    },
  ];

  const testimonials = [
    {
      id: 1,
      name: "Prajna Mendon",
      role: "NMAMIT Nitte",
      img: "https://i.pravatar.cc/150?u=1",
      text: "Algo Orbit's Flask training helped me gain real-world development skills in a short time. Highly recommended!",
    },
    {
      id: 2,
      name: "Trishal Hegde",
      role: "NMAMIT Nitte",
      img: "https://i.pravatar.cc/150?u=2",
      text: "Amazing mentorship and practical learning! The Full Stack internship helped me improve both my skills.",
    },
    {
      id: 3,
      name: "Riya Fernandes",
      role: "Brew & Bean Café",
      img: "https://i.pravatar.cc/150?u=3",
      text: "They built an internal system that handles orders and staff. It's made our operations so much smoother.",
    },
    {
      id: 4,
      name: "Aditi Adiga",
      role: "SMVITM Bantakal",
      img: "https://i.pravatar.cc/150?u=4",
      text: "My training with AlgoOrbit was an incredibly valuable experience. The focus on hands-on learning was great.",
    },
    {
      id: 5,
      name: "Shashank Suvarna",
      role: "NMAMIT Nitte",
      img: "https://i.pravatar.cc/150?u=5",
      text: "The Flask framework teaching was well-structured. Each topic was paired with hands-on examples.",
    },
    {
      id: 6,
      name: "Prathviraj Bhat",
      role: "NMAMIT Nitte",
      img: "https://i.pravatar.cc/150?u=6",
      text: "I gained hands-on exposure to real-time projects in AIML, which strengthened my technical skills.",
    },
  ];

  const nextTest = () =>
    setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  const prevTest = () =>
    setTestimonialIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );

  return (
    <div className="w-full bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] pt-24 lg:pt-32 pb-20 bg-slate-950 hero-cut overflow-hidden">
        <div className="absolute inset-0 bg-tech-mesh opacity-30" />
        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* TEXT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-bold text-[10px] uppercase tracking-[0.2em] mb-8">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />{" "}
              Innovation Meets Intelligence
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white leading-[1.1] mb-8 tracking-tighter uppercase">
              Shaping the <br className="hidden sm:block" /> Future
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                with AI & Tech.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-400 mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
              AlgoOrbit blends AI Twin innovation, trusted IT Consultancy
              services, and impactful Career Education programs to help students
              and startups thrive.
            </p>
            <div className="flex justify-center lg:justify-start">
              <button className="bg-blue-600 hover:bg-white hover:text-blue-600 text-white px-8 sm:px-10 py-4 rounded-xl font-bold transition-all flex items-center gap-2 group shadow-xl shadow-blue-600/20">
                Join Us Today <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>

          {/* HERO IMAGE - NOW VISIBLE ON MOBILE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative block" // Changed from 'hidden lg:block' to 'relative block'
          >
            <div className="relative z-10 rounded-[2.5rem] lg:rounded-[3rem] overflow-hidden border-[6px] lg:border-[12px] border-slate-800/50 shadow-2xl aspect-square max-w-[450px] mx-auto lg:max-w-none">
              <img
                src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200"
                alt="AI Visual Illustration"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
            </div>

            {/* Decorative Glow behind image */}
            <div className="absolute -inset-4 bg-blue-500/20 blur-[100px] rounded-full z-0 opacity-50" />
          </motion.div>
        </div>
      </section>

      {/* 2. POWERED BY INNOVATION */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
          >
            <div className="relative group overflow-hidden rounded-3xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
                alt="Innovation"
                className="group-hover:scale-105 transition-transform duration-700 w-full h-auto"
              />
            </div>
            <div className="text-center lg:text-left">
              <span className="text-blue-600 font-bold uppercase tracking-widest text-xs mb-4 block">
                Building The Future
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 mb-6 lg:mb-8 leading-tight uppercase tracking-tighter">
                Powered By Innovation
              </h2>
              <p className="text-slate-500 text-base sm:text-lg leading-relaxed">
                We design intelligent IT ecosystems that reduce cost,
                future-proof your organization, and empower industry-ready
                talent.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. EDUCATIONAL INSTITUTIONS - ANIMATED INFINITE LOOP */}
      <section className="py-16 lg:py-24 bg-slate-950 overflow-hidden relative">
        <div className="absolute inset-0 bg-tech-mesh opacity-20" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-6 mb-12 text-center relative z-10"
        >
          <p className="text-blue-400 font-bold uppercase tracking-[0.4em] text-[10px]">
            Associated With Our Learners
          </p>
        </motion.div>
        <div className="relative flex overflow-hidden group">
          <div className="absolute inset-y-0 left-0 w-20 sm:w-40 bg-gradient-to-r from-slate-950 to-transparent z-20" />
          <div className="absolute inset-y-0 right-0 w-20 sm:w-40 bg-gradient-to-l from-slate-950 to-transparent z-20" />
          <div className="flex animate-infinite-scroll whitespace-nowrap py-6 lg:py-10">
            {[1, 2].map((set) => (
              <div key={set} className="flex">
                {[
                  "NMAMIT",
                  "SMVITM",
                  "NITTE",
                  "MITE",
                  "NMAMIT",
                  "SMVITM",
                  "NITTE",
                  "MITE",
                ].map((name, index) => (
                  <div
                    key={`${set}-${index}`}
                    className={`mx-3 sm:mx-6 flex-shrink-0 w-[160px] sm:w-[220px] h-[80px] sm:h-[110px] bg-white rounded-2xl shadow-xl flex items-center justify-center p-4 sm:p-6 border border-white/10 transition-all duration-500 hover:scale-110 ${index % 2 === 0 ? "animate-float" : "animate-float float-delayed"}`}
                  >
                    <span className="text-lg sm:text-xl font-black text-slate-900 tracking-tighter uppercase opacity-80">
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE ALGO ORBIT? (Accenture Style Cards) */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-slate-900 tracking-tighter uppercase mb-6">
              Why Choose Algo Orbit?
            </h2>
            <div className="h-2 w-24 bg-blue-600 mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChooseItems.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                className="relative group h-[400px] sm:h-[500px] overflow-hidden rounded-[2.5rem] lg:rounded-[3rem] cursor-pointer"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                <div className="absolute inset-0 p-8 sm:p-12 flex flex-col justify-end">
                  <div className="transition-transform duration-500 group-hover:-translate-y-32">
                    <h4 className="text-blue-400 font-bold text-xs uppercase tracking-[0.2em] mb-4">
                      {item.sub}
                    </h4>
                    <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tighter">
                      {item.title}
                    </h3>
                  </div>
                </div>
                <div className="absolute inset-0 p-8 sm:p-12 flex flex-col justify-end translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out bg-blue-600/90 backdrop-blur-sm">
                  <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tighter mb-4 sm:mb-6">
                    {item.title}
                  </h3>
                  <p className="text-white text-sm sm:text-lg leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. IMPACT NUMBERS */}
      <section className="relative py-20 lg:py-32 bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 bg-tech-mesh opacity-20" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 text-center">
            {[
              { label: "STUDENTS TRAINED", value: "1000+" },
              { label: "EXPERT TRAINERS", value: "20+" },
              { label: "SUCCESS RATE", value: "95%" },
              { label: "PROJECTS DELIVERED", value: "25+" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
              >
                <div className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-4 tracking-tighter">
                  <Counter value={stat.value} />
                </div>
                <div className="text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.4em] text-blue-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. MOMENTS FROM OUR JOURNEY */}
      <section className="py-20 lg:py-24 bg-slate-50 overflow-hidden relative">
        <div className="container mx-auto px-6 mb-12 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tighter uppercase">
            Moments from <span className="text-blue-600">Our Journey</span>
          </h2>
        </div>
        <div className="relative flex items-center">
          <div className="absolute inset-y-0 left-0 w-20 sm:w-32 bg-gradient-to-r from-slate-50 to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-20 sm:w-32 bg-gradient-to-l from-slate-50 to-transparent z-10" />
          <div className="flex animate-infinite-scroll gap-4 sm:gap-6">
            {[1, 2, 3, 4, 5, 1, 2, 3, 4, 5].map((item, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 w-[280px] sm:w-[400px] h-[210px] sm:h-[300px] rounded-[2rem] bg-white overflow-hidden shadow-lg border border-slate-200"
              >
                <img
                  src={`/api/placeholder/400/300?text=Moment+${item}`}
                  alt="Journey"
                  className="w-full h-full object-cover grayscale transition-all duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS (Original HubSpot Overlapping Carousel) */}
      <section className="py-20 lg:py-32 bg-slate-950 overflow-hidden relative">
        <div className="absolute inset-0 bg-tech-mesh opacity-20" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="mb-12 lg:mb-20">
            <span className="text-blue-500 font-bold uppercase tracking-[0.3em] text-[10px]">
              REVIEWS
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white mt-4 tracking-tighter uppercase">
              What People Think About Us
            </h2>
          </div>
          <div className="relative flex items-center justify-center min-h-[500px] sm:min-h-[600px] lg:min-h-[550px]">
            <button
              onClick={prevTest}
              className="hidden md:flex absolute left-0 lg:static lg:mr-12 w-14 h-14 rounded-full border border-white/10 items-center justify-center text-white hover:bg-blue-600 transition-all z-30 shadow-xl"
            >
              <ChevronLeft size={24} />
            </button>
            <div className="flex items-center justify-center w-full relative h-full">
              <AnimatePresence mode="popLayout">
                {testimonials.map((person, i) => {
                  const offset = i - testimonialIndex;
                  const isCenter = i === testimonialIndex;
                  const isVisible = Math.abs(offset) <= 1;
                  if (!isVisible) return null;
                  return (
                    <motion.div
                      key={person.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{
                        opacity: isCenter ? 1 : 0.4,
                        scale: isCenter ? 1 : 0.85,
                        x:
                          offset *
                          (typeof window !== "undefined" &&
                          window.innerWidth < 768
                            ? 0
                            : 350),
                        zIndex: isCenter ? 20 : 10,
                        visibility:
                          isCenter ||
                          (typeof window !== "undefined" &&
                            window.innerWidth >= 768)
                            ? "visible"
                            : "hidden",
                      }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                      className="absolute w-[90%] max-w-[340px] md:max-w-[420px] glass-panel p-8 sm:p-14 text-center border border-white/10"
                      onClick={() => setTestimonialIndex(i)}
                    >
                      <div className="relative w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-6 sm:mb-8">
                        <img
                          src={person.img}
                          alt={person.name}
                          className="w-full h-full rounded-full object-cover border-4 border-slate-800 shadow-2xl"
                        />
                      </div>
                      <div className="flex justify-center gap-1 text-blue-400 mb-6">
                        {[...Array(5)].map((_, starI) => (
                          <Star key={starI} size={14} fill="currentColor" />
                        ))}
                      </div>
                      <Quote className="text-blue-600/10 w-12 h-12 sm:w-16 sm:h-16 absolute top-10 left-10" />
                      <p className="text-slate-300 italic text-sm sm:text-lg leading-relaxed mb-6 sm:mb-10 relative z-10">
                        "{person.text}"
                      </p>
                      <div className="pt-6 sm:pt-8 border-t border-white/5">
                        <h4 className="font-black text-white text-base sm:text-lg tracking-tight uppercase">
                          {person.name}
                        </h4>
                        <p className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em] mt-2">
                          {person.role}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
            <button
              onClick={nextTest}
              className="hidden md:flex absolute right-0 lg:static lg:ml-12 w-14 h-14 rounded-full border border-white/10 items-center justify-center text-white hover:bg-blue-600 transition-all z-30 shadow-xl"
            >
              <ChevronRight size={24} />
            </button>
            {/* Mobile Navigation Arrows */}
            <div className="flex md:hidden absolute bottom-0 gap-6 z-40">
              <button
                onClick={prevTest}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white bg-slate-900/50"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextTest}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white bg-slate-900/50"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. STAY UPDATED */}
      <section className="py-16 lg:py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-animated-gradient rounded-[2.5rem] sm:rounded-[4rem] p-8 sm:p-24 text-center text-white relative overflow-hidden shadow-2xl border border-white/10"
          >
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-5xl md:text-7xl font-black mb-6 tracking-tighter uppercase animate-glitch">
                Stay Updated.
              </h2>
              <p className="text-blue-200/70 text-sm sm:text-lg mb-10 max-w-xl mx-auto font-medium">
                Join our elite community and get the latest in AI twin behavior
                and tech innovations.
              </p>
              <div className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-4 mt-10">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="flex-1 px-6 py-4 rounded-xl bg-white/5 border border-white/20 text-white outline-none focus:border-blue-400 placeholder:text-white/30"
                />
                <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all animate-neon">
                  Subscribe <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
