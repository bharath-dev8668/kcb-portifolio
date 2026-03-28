"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import {
  FileText, Mail, MapPin, Phone, GraduationCap,
  Briefcase, BookOpen, Award, ExternalLink, Download, ArrowRight,
  Brain, Database, Cloud, Code, Monitor, Cpu
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import Navbar from "@/components/Navbar";
import MagneticButton from "@/components/MagneticButton";

// GSAP Animated Background Shapes
function FloatingBg() {
  const shape1 = useRef<HTMLDivElement>(null);
  const shape2 = useRef<HTMLDivElement>(null);
  const shape3 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.to(shape1.current, {
        y: "random(-50, 50)",
        x: "random(-50, 50)",
        rotation: 20,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
      gsap.to(shape2.current, {
        y: "random(-60, 60)",
        x: "random(-60, 60)",
        rotation: -20,
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
      gsap.to(shape3.current, {
        y: "random(-100, 100)",
        x: "random(-100, 100)",
        scale: 1.2,
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div ref={shape1} className="absolute top-1/4 -left-1/4 w-[40rem] h-[40rem] bg-accent-dark/10 rounded-full blur-[100px] opacity-60" />
      <div ref={shape2} className="absolute bottom-1/4 -right-1/4 w-[40rem] h-[40rem] bg-primary-lighter/40 rounded-full blur-[120px] opacity-60" />
      <div ref={shape3} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] bg-secondary/5 rounded-full blur-[80px] opacity-40" />
    </div>
  );
}

const heroContainer: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    }
  }
};

const heroItem: any = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
  }
};

export default function Portfolio() {
  return (
    <>
      <Navbar />
      <FloatingBg />

      <main className="flex min-h-screen flex-col items-center justify-between pb-24 relative z-10">

        {/* HERO SECTION */}
        <section id="hero" className="min-h-screen w-full flex items-center justify-center pt-24 px-6 md:px-12 relative overflow-hidden">
          <div className="container mx-auto z-10 grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={heroContainer}
              initial="hidden"
              animate="visible"
              className="flex flex-col space-y-6"
            >
              <motion.span variants={heroItem} className="text-secondary font-mono tracking-widest text-sm uppercase">
                Welcome to my portfolio
              </motion.span>
              <motion.h1 variants={heroItem} className="text-5xl md:text-7xl font-bold font-sans text-white leading-tight">
                Dr. Koppula <br />
                <span className="text-gradient">China Busi</span>
              </motion.h1>
              <motion.h2 variants={heroItem} className="text-xl md:text-2xl text-accent font-medium mt-2">
                Professor – Computer Science & Engineering
              </motion.h2>
              <motion.div variants={heroItem} className="flex items-center space-x-2 text-accent-dark">
                <MapPin size={18} />
                <span>Tirumala Engineering College</span>
              </motion.div>
              <motion.p variants={heroItem} className="text-accent max-w-lg leading-relaxed text-lg mt-4 shadow-sm">
                Academician with more than 14 years of teaching experience. Specialized in AI, Machine Learning, Big Data, Cloud Computing, Feature Extraction & Classification, and Compiler Design. Ratified by JNTU Kakinada in 2017.
              </motion.p>

              <motion.div variants={heroItem} className="flex flex-wrap gap-6 pt-6 relative z-20">
                <MagneticButton>
                  <a href="#publications" className="px-6 py-3 border border-secondary text-secondary rounded-full font-medium hover:bg-secondary group hover:text-primary transition-all flex items-center">
                    Publications <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </a>
                </MagneticButton>
                <MagneticButton>
                  <a href="#contact" className="px-6 py-3 bg-secondary text-primary rounded-full font-medium hover:bg-white transition-all flex items-center shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]">
                    <Mail size={16} className="mr-2" /> Contact Me
                  </a>
                </MagneticButton>
                <MagneticButton>
                  <a href="#" className="flex items-center text-accent hover:text-white transition-colors py-3 group">
                    <span className="relative overflow-hidden">
                      <span className="block group-hover:-translate-y-full transition-transform duration-300">Resume</span>
                      <span className="absolute left-0 top-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">Resume</span>
                      <span className="absolute bottom-0 left-0 w-full h-px bg-accent scale-x-0 origin-right group-hover:scale-x-100 group-hover:origin-left transition-transform duration-300" />
                    </span>
                    <Download size={16} className="ml-2 group-hover:animate-bounce" />
                  </a>
                </MagneticButton>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.5, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex justify-center md:justify-end relative"
            >
              <motion.div
                whileHover={{ scale: 1.02, rotate: 2 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="w-64 h-64 md:w-80 md:h-80 rounded-3xl overflow-hidden glass-card relative z-10 border border-accent/20 p-2 shadow-2xl"
              >
                <div className="w-full h-full bg-primary-lighter rounded-2xl flex items-center justify-center relative overflow-hidden group">
                  <Image
                    src="/profile.jpg"
                    alt="Profile Photo"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary via-transparent to-secondary/10 opacity-30 mix-blend-overlay group-hover:opacity-100 transition-opacity duration-700 z-10" />
                </div>
              </motion.div>
              <div className="absolute inset-0 bg-secondary/10 translate-x-6 translate-y-6 rounded-3xl w-64 h-64 md:w-80 md:h-80 -z-10 blur-md pointer-events-none" />
            </motion.div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <AnimatedSection id="about" className="w-full py-32 px-6 md:px-12 relative">
          <div className="container mx-auto max-w-5xl relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-16 flex items-center">
              <span className="text-secondary font-mono text-xl mr-4 opacity-70">01.</span>
              About Me
              <div className="h-px bg-accent-dark/30 flex-grow ml-8" />
            </h2>

            <div className="grid md:grid-cols-3 gap-16">
              <div className="md:col-span-2 text-accent text-lg leading-relaxed space-y-6">
                <p>
                  Academician with more than 14 years of teaching experience in Computer Science and Engineering. Ratified by JNTU Kakinada in 2017. My research interests span Artificial Intelligence, Machine Learning, Big Data, Cloud Computing, Feature Extraction and Classification, and System Programming and Compiler Design.
                </p>
                <p>
                  Before transitioning to the academic field to shape the next generation of engineers, I also gained crucial insights and professional expertise working directly in the software industry from 1998 to 2004.
                </p>
              </div>
              <motion.div
                whileHover={{ y: -5 }}
                className="glass-card p-8 rounded-2xl space-y-6 h-fit border border-secondary/10 shadow-lg relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <h3 className="text-white font-medium text-xl border-b border-accent-dark/30 pb-4 relative z-10">Personal Details</h3>
                <div className="flex flex-col space-y-4 text-sm relative z-10">
                  <div className="flex justify-between items-center group/item hover:bg-white/5 p-2 -mx-2 rounded transition-colors">
                    <span className="text-accent-dark font-mono">Father's Name</span>
                    <span className="text-white font-medium">Singaiah</span>
                  </div>
                  <div className="flex justify-between items-center group/item hover:bg-white/5 p-2 -mx-2 rounded transition-colors">
                    <span className="text-accent-dark font-mono">Date of Birth</span>
                    <span className="text-white font-medium">01 July 1976</span>
                  </div>
                  <div className="flex justify-between items-center group/item hover:bg-white/5 p-2 -mx-2 rounded transition-colors">
                    <span className="text-accent-dark font-mono">Nationality</span>
                    <span className="text-white font-medium">Indian</span>
                  </div>
                  <div className="flex justify-between items-center group/item hover:bg-white/5 p-2 -mx-2 rounded transition-colors">
                    <span className="text-accent-dark font-mono">Marital Status</span>
                    <span className="text-white font-medium">Married</span>
                  </div>
                  <div className="flex justify-between items-center group/item hover:bg-white/5 p-2 -mx-2 rounded transition-colors">
                    <span className="text-accent-dark font-mono">Languages</span>
                    <span className="text-white font-medium">Telugu, English</span>
                  </div>
                  <div className="flex justify-between items-center group/item hover:bg-white/5 p-2 -mx-2 rounded transition-colors">
                    <span className="text-accent-dark font-mono">Hobbies</span>
                    <span className="text-white font-medium text-right max-w-[50%]">Making new friends, travelling, playing chess</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </AnimatedSection>

        {/* EDUCATION & EXPERIENCE SECTION */}
        <AnimatedSection staggerChildren id="experience" className="w-full py-32 px-6 md:px-12 relative overflow-hidden">
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-20 flex items-center">
              <span className="text-secondary font-mono text-xl mr-4 opacity-70">02.</span>
              Academic Journey
              <div className="h-px bg-accent-dark/30 flex-grow ml-8" />
            </h2>

            <div className="grid lg:grid-cols-2 gap-20 relative">
              {/* Education */}
              <div>
                <motion.div variants={heroItem} className="flex items-center text-3xl font-bold text-white mb-12">
                  <GraduationCap className="text-secondary mr-4 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" size={32} />
                  Education
                </motion.div>

                <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-secondary/50 before:via-accent/20 before:to-transparent">
                  <TimelineCard
                    title="Ph.D. in Computer Science Engineering"
                    subtitle="SSS University of Technology and Medical Science, Bhopal"
                    date="2017 – 2021"
                    highlight
                  />
                  <TimelineCard
                    title="M.Tech. in Software Engineering"
                    subtitle="GIET College, Rajahmundry (JNTU Kakinada)"
                    date="72.65%"
                  />
                  <TimelineCard
                    title="B.Tech. in Computer Science Engineering"
                    subtitle="Chaitanya Engineering College, Visakhapatnam (JNTU Kakinada)"
                    date="62.60%"
                  />
                </div>
              </div>

              {/* Experience */}
              <div>
                <motion.div variants={heroItem} className="flex items-center text-3xl font-bold text-white mb-12">
                  <Briefcase className="text-secondary mr-4 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" size={32} />
                  Professional Experience
                </motion.div>

                <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-secondary/50 before:via-accent/20 before:to-transparent">
                  <TimelineCard
                    title="Professor"
                    subtitle="Tirumala Engineering College, Narasaraopet"
                    date="13 Jun 2022 – Present"
                    highlight
                  />
                  <TimelineCard
                    title="Associate Professor"
                    subtitle="Tirumala Engineering College, Narasaraopet"
                    date="14 Jun 2021 – 12 Jun 2022"
                  />
                  <TimelineCard
                    title="Associate Professor"
                    subtitle="Sai Tirumala NVR Engineering College, Narasaraopet"
                    date="1 Nov 2018 – 10 Jun 2021"
                  />
                  <TimelineCard
                    title="Senior Assistant Professor"
                    subtitle="Avanthi Institute of Engineering & Technology, Vizianagaram"
                    date="13 Jul 2017 – 12 Nov 2018"
                  />
                  <TimelineCard
                    title="Assistant Professor"
                    subtitle="Pydah Kaushik College of Engineering, Visakhapatnam"
                    date="08 Dec 2010 – 30 Jun 2017"
                  />
                  <TimelineCard
                    title="Software Industry Experience"
                    subtitle="Worked in the software industry before entering the academic field."
                    date="1998 – 2004"
                  />
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* RESEARCH INTERESTS */}
        <AnimatedSection staggerChildren id="research" className="w-full py-32 px-6 md:px-12 relative">
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-16 flex items-center">
              <span className="text-secondary font-mono text-xl mr-4 opacity-70">03.</span>
              Research Interests
              <div className="h-px bg-accent-dark/30 flex-grow ml-8" />
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <ResearchCard icon={<Brain size={32} />} title="Artificial Intelligence" delay={0} />
              <ResearchCard icon={<Cpu size={32} />} title="Machine Learning" delay={0.1} />
              <ResearchCard icon={<Database size={32} />} title="Big Data" delay={0.2} />
              <ResearchCard icon={<Monitor size={32} />} title="Feature Extraction" delay={0.3} />
              <ResearchCard icon={<Cloud size={32} />} title="Cloud Computing" delay={0.4} />
              <ResearchCard icon={<Code size={32} />} title="System Programming & Compiler Design" delay={0.5} />
            </div>
          </div>
        </AnimatedSection>

        {/* PUBLICATIONS & ACHIEVEMENTS */}
        <AnimatedSection staggerChildren id="publications" className="w-full py-32 px-6 md:px-12">
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-16 flex items-center">
              <span className="text-secondary font-mono text-xl mr-4 opacity-70">04.</span>
              Contributions
              <div className="h-px bg-accent-dark/30 flex-grow ml-8" />
            </h2>

            <div className="grid lg:grid-cols-2 gap-16">
              <div className="space-y-6">
                <motion.h3 variants={heroItem} className="text-2xl font-bold text-secondary flex items-center mb-8">
                  <BookOpen className="mr-3" size={24} /> Journals & Publications
                </motion.h3>
                <PublicationCard
                  title="A Study of Logical Cycles in an Education System towards Knowledge Capacity in Education"
                  journal="Published in Our Heritage Journal"
                  year="Volume 68 Issue 69 – January 2020"
                />
                <PublicationCard
                  title="A Study of Knowledge Extraction using Information System in Education"
                  journal="Published in IJARIIE (ISSN: 2395-4396)"
                  year="Volume 4 Issue 1 – 2018"
                />
                <motion.button variants={heroItem} className="text-secondary font-mono text-sm mt-8 group hover:text-white flex items-center relative overflow-hidden">
                  <span className="relative z-10 transition-transform group-hover:translate-x-1">View all publications</span>
                  <ArrowRight size={14} className="ml-2 relative z-10 transition-transform group-hover:translate-x-2" />
                  <span className="absolute bottom-0 left-0 w-full h-px bg-secondary scale-x-0 origin-left group-hover:scale-x-100 transition-transform" />
                </motion.button>
              </div>

              <div className="space-y-6">
                <motion.h3 variants={heroItem} className="text-2xl font-bold text-secondary flex items-center mb-8">
                  <Award className="mr-3" size={24} /> Achievements & Roles
                </motion.h3>
                <motion.div variants={heroItem} className="glass-card p-8 rounded-2xl border border-secondary/10 shadow-lg mb-12 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] transition-shadow">
                  <ul className="space-y-6 text-accent">
                    <li className="flex items-start group">
                      <span className="text-secondary mr-4 mt-1 opacity-70 group-hover:opacity-100 transition-opacity drop-shadow-[0_0_8px_#ffffff]">▹</span>
                      <span className="group-hover:text-white transition-colors">Actively involved in NAAC work at Sai Tirumala NVR Engineering College.</span>
                    </li>
                    <li className="flex items-start group">
                      <span className="text-secondary mr-4 mt-1 opacity-70 group-hover:opacity-100 transition-opacity drop-shadow-[0_0_8px_#ffffff]">▹</span>
                      <span className="group-hover:text-white transition-colors">Actively involved in NAAC work at Avanthi Institute of Engineering and Technology.</span>
                    </li>
                    <li className="flex items-start group">
                      <span className="text-secondary mr-4 mt-1 opacity-70 group-hover:opacity-100 transition-opacity drop-shadow-[0_0_8px_#ffffff]">▹</span>
                      <span className="group-hover:text-white transition-colors">Examination Cell In-Charge at Pydah Kaushik College of Engineering (2012–2017).</span>
                    </li>
                    <li className="flex items-start group">
                      <span className="text-secondary mr-4 mt-1 opacity-70 group-hover:opacity-100 transition-opacity drop-shadow-[0_0_8px_#ffffff]">▹</span>
                      <span className="group-hover:text-white transition-colors">Online Exams In-Charge at Pydah Kaushik College of Engineering (2011–2012).</span>
                    </li>
                    <li className="flex items-start group">
                      <span className="text-secondary mr-4 mt-1 opacity-70 group-hover:opacity-100 transition-opacity drop-shadow-[0_0_8px_#ffffff]">▹</span>
                      <span className="group-hover:text-white transition-colors">Actively involved in AICTE related institutional activities.</span>
                    </li>
                  </ul>
                </motion.div>

                <motion.h3 variants={heroItem} className="text-2xl font-bold text-secondary flex items-center mb-8">
                  <GraduationCap className="mr-3" size={24} /> Conferences & Workshops
                </motion.h3>
                <div className="space-y-4">
                  <WorkshopCard title="A Study of Knowledge Extraction System for Enhancing & Supporting Education" role="IJRPB Academic Conference" date="10 Nov 2019" />
                  <WorkshopCard title="A Study of Knowledge Extraction System in Education" role="IJAMSR Research Foundation" date="23 Jun 2019" />
                  <WorkshopCard title="Automatic Acquisition of Knowledge by Ontology Learning" role="Intl. Conference on Technological Emerging Challenges, Tirumala Engineering College" date="15-16 Mar 2019" />
                  <WorkshopCard title="The Future Data Storage Security in Cloud Computing" role="ICNEAC-2011, Swarnaandhra College of Engg." date="8-10 Jul 2011" />
                  <WorkshopCard title="Detecting & Preventing IP Spoofed DDoS Attacks by Dynamic Key" role="ICISEET-2011, V.V.P Engineering College, Rajkot" date="8-9 Apr 2011" />
                  <WorkshopCard title="5.5G the Software Modem" role="ICNB-2011, Raghu Engineering College" date="28-29 Dec 2011" />
                  <WorkshopCard title="National Conference Participation (RITCA-2010)" role="St. Ann’s College of Engineering & Technology, Chirala" date="30 Oct 2010" />
                  <WorkshopCard title="Turnitin – Anti Plagiarism Software" role="Directorate of R&D Workshop, JNTU Kakinada" date="24 Jan 2014" />
                  <WorkshopCard title="Guest Lecture: Cyber Crimes & Security Issues" role="CSI Visakhapatnam Chapter" date="16 Mar 2013" />
                  <WorkshopCard title="Workshop on Embedded Systems" role="Chaitanya Engineering College, Visakhapatnam" date="11 Mar 2008" />
                  <WorkshopCard title="National Workshop on Data Mining and Business Intelligence" role="Chaitanya Engineering College, Visakhapatnam" date="11-12 Aug 2007" />
                  <WorkshopCard title="IBM Academic Initiative Workshop" role="Open Source and IBM Community Edition, Chaitanya Engg. College" date="22-23 Jun 2007" />
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* CONTACT SECTION */}
        <AnimatedSection id="contact" className="w-full py-40 px-6 md:px-12 flex flex-col items-center justify-center text-center relative">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-secondary font-mono tracking-widest text-sm mb-6 uppercase"
          >
            05. What's Next?
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-white mb-8"
          >
            Get In Touch
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-accent max-w-xl mb-16 text-xl leading-relaxed"
          >
            I am currently looking for collaborative research opportunities and always open to discussing new projects, academic initiatives, or tech advancements.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col md:flex-row gap-6 mb-24"
          >
            <MagneticButton>
              <a href="mailto:koppulachinabusi@gmail.com" className="px-10 py-5 bg-transparent border-2 border-secondary text-secondary rounded-full font-bold hover:bg-secondary hover:text-primary transition-all flex items-center justify-center min-w-[200px] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] text-lg group">
                <Mail size={22} className="mr-3 group-hover:scale-110 transition-transform" /> Say Hello
              </a>
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="flex flex-col md:flex-row items-center justify-center gap-8 text-accent text-sm glass-card px-10 py-6 rounded-full w-full max-w-3xl shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="flex items-center hover:text-white transition-colors cursor-pointer relative z-10 group/item">
              <Mail size={18} className="mr-3 text-secondary group-hover/item:scale-110 transition-transform" />
              <span className="font-mono text-base">koppulachinabusi@gmail.com</span>
            </div>
            <div className="hidden md:block w-px h-12 bg-accent-dark/40 relative z-10" />
            <div className="flex flex-col space-y-2 items-center hover:text-white transition-colors cursor-pointer relative z-10 group/item">
              <div className="flex items-center">
                <Phone size={18} className="mr-3 text-secondary group-hover/item:scale-110 transition-transform" />
                <span className="font-mono text-base">+91 98482 85244</span>
              </div>
              <div className="flex items-center">
                <Phone size={18} className="mr-3 text-secondary group-hover/item:scale-110 transition-transform opacity-0" />
                <span className="font-mono text-base"></span>
              </div>
            </div>
            <div className="hidden md:block w-px h-12 bg-accent-dark/40 relative z-10" />
            <div className="flex items-center hover:text-white transition-colors cursor-pointer relative z-10 group/item text-left max-w-xs">
              <MapPin size={24} className="mr-3 text-secondary group-hover/item:scale-110 transition-transform shrink-0" />
              <span className="font-mono text-sm leading-snug">Chilakaluripet, Guntur (AP)<br />India</span>
            </div>
          </motion.div>

          {/* DECLARATION */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="w-full max-w-4xl mt-24 glass-card p-10 border border-secondary/20 rounded-2xl relative shadow-[0_0_40px_rgba(0,0,0,0.4)]"
          >
            <div className="text-secondary opacity-50 mb-4 font-mono text-sm uppercase tracking-widest">Declaration</div>
            <p className="text-white text-lg tracking-wide leading-relaxed italic mb-8 border-l-4 border-secondary pl-6">
              "I hereby declare that the statements made above are true and correct to the best of my knowledge. If given an opportunity to work, I promise to abide by the rules and regulations of the institute."
            </p>
            <div className="flex justify-between items-end border-t border-accent-dark/30 pt-6">
              <div className="flex flex-col text-accent">
                <span className="font-mono text-sm text-secondary mb-1">Place:</span>
                <span className="font-medium text-white tracking-widest">Chilakaluripet</span>
              </div>
              <div className="flex flex-col items-end">
                <div className="w-48 border-b-2 border-secondary/30 mb-2 flex items-end justify-center pb-1">
                  <span className="text-4xl text-secondary opacity-90 transform -rotate-2 -mb-2 pl-4" style={{ fontFamily: 'var(--font-caveat), cursive' }}>K.Chinna Busi</span>
                </div>
                <span className="font-mono text-sm uppercase text-secondary tracking-widest">Digital Signature</span>
              </div>
            </div>
          </motion.div>
        </AnimatedSection>
      </main>

      {/* FOOTER */}
      <footer className="py-10 text-center text-accent-dark text-sm font-mono border-t border-accent-dark/10 bg-primary/80 backdrop-blur-xl w-full relative z-20">
        <p className="flex items-center justify-center gap-2">Built with <span className="text-secondary">Lenis</span>, <span className="text-secondary">GSAP</span> & <span className="text-secondary">Framer Motion</span></p>
        <p className="mt-3 opacity-60">© {new Date().getFullYear()} Dr. Koppula China Busi. All rights reserved.</p>
      </footer>
    </>
  );
}

// --------- HELPER COMPONENTS ---------

function TimelineCard({ title, subtitle, date, description, highlight = false }: any) {
  return (
    <motion.div variants={heroItem} className="relative group pl-10 md:pl-0">
      <div className="md:flex md:justify-between md:items-baseline">
        <motion.div
          initial={{ scale: 0.5, opacity: 0.3, backgroundColor: 'var(--color-accent-dark)' }}
          whileInView={{ scale: 1, opacity: 1, backgroundColor: highlight ? '#ffffff' : 'var(--color-secondary)' }}
          viewport={{ once: false, amount: "all" }} // Animates iteratively as user scrolls up/down
          transition={{ duration: 0.5, ease: "easeOut" }}
          className={`
            absolute left-0 w-3.5 h-3.5 md:left-1/2 md:-ml-[7px] rounded-full mt-1.5 
            border-[3px] border-primary z-10 transition-shadow duration-300
            ${highlight ? 'shadow-[0_0_20px_#ffffff]' : 'group-hover:shadow-[0_0_15px_var(--color-secondary)]'}
          `}
        />

        <div className="md:w-5/12 md:text-right md:pr-10 order-1 text-base font-mono text-secondary mb-2 md:mb-0 drop-shadow-md">
          {date}
        </div>

        <div className="md:w-5/12 md:pl-10 order-3 glass-card p-6 border border-secondary/5 rounded-2xl group-hover:-translate-y-2 group-hover:border-secondary/20 transition-all duration-300 relative overflow-hidden shadow-lg group-hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-secondary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <h3 className="text-white font-bold text-xl">{title}</h3>
          <h4 className="text-accent text-sm mt-2">{subtitle}</h4>
          {description && <p className="text-accent-dark text-sm mt-4 leading-relaxed">{description}</p>}
        </div>
      </div>
    </motion.div>
  );
}

function ResearchCard({ icon, title, delay }: { icon: React.ReactNode, title: string, delay: number }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] } }
      }}
      whileHover={{
        y: -12,
        scale: 1.02,
        transition: { type: "spring", stiffness: 300, damping: 20 }
      }}
      className="glass-card p-10 rounded-2xl flex flex-col items-center text-center justify-center border border-accent/5 shadow-xl transition-all group cursor-default relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute -inset-1 bg-gradient-to-r from-secondary/0 via-secondary/20 to-secondary/0 opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-500" />
      <motion.div
        whileHover={{ scale: 1.15, rotate: 5 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
        className="text-secondary mb-6 p-5 bg-primary-lighter/80 rounded-2xl group-hover:bg-secondary group-hover:text-primary transition-colors relative z-10 shadow-[0_0_15px_rgba(255,255,255,0.05)] group-hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
      >
        {icon}
      </motion.div>
      <h3 className="text-xl font-bold text-white relative z-10">{title}</h3>
    </motion.div>
  );
}

function PublicationCard({ title, journal, year }: any) {
  return (
    <motion.div variants={heroItem} className="glass-card p-6 rounded-xl border border-transparent hover:border-secondary/20 hover:bg-white/5 transition-all duration-300 group flex items-start cursor-pointer relative overflow-hidden shadow-md">
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-secondary scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
      <div className="bg-primary p-3 rounded-lg mr-5 group-hover:bg-secondary/10 transition-colors">
        <FileText className="text-secondary opacity-80 group-hover:opacity-100 transition-opacity transform group-hover:scale-110 duration-300" size={24} />
      </div>
      <div>
        <h4 className="text-white font-medium text-lg leading-snug group-hover:text-secondary transition-colors">{title}</h4>
        <div className="flex flex-wrap items-center text-accent-dark text-sm mt-3 gap-3">
          <span className="font-medium">{journal}</span>
          <span className="hidden sm:inline w-1 h-1 rounded-full bg-accent-dark/50" />
          <span className="font-mono bg-primary-lighter/50 text-secondary border border-secondary/20 px-3 py-1 rounded-full text-xs shadow-inner">{year}</span>
        </div>
      </div>
    </motion.div>
  );
}

function WorkshopCard({ title, role, date }: any) {
  return (
    <motion.div variants={heroItem} className="glass-card p-5 rounded-xl border border-transparent flex items-center justify-between group hover:bg-white/5 hover:border-secondary/10 transition-all duration-300 hover:shadow-lg">
      <div className="flex items-center text-accent">
        <div className="bg-primary/50 p-2.5 rounded-lg mr-4 border border-transparent group-hover:border-secondary/20 transition-colors">
          <Award className="text-secondary shrink-0 opacity-80 group-hover:opacity-100 transition-opacity transform group-hover:scale-110" size={20} />
        </div>
        <div>
          <h4 className="text-white text-base font-semibold group-hover:text-secondary transition-colors">{title}</h4>
          <span className="text-sm text-accent-dark mt-1 block">{role}</span>
        </div>
      </div>
      <div className="font-mono text-sm text-secondary whitespace-nowrap ml-6 px-3 py-1.5 bg-primary/40 rounded-full border border-secondary/10 shadow-inner group-hover:border-secondary/30 transition-colors">
        {date}
      </div>
    </motion.div>
  );
}
