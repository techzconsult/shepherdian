'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Heart, MapPin, Eye, Target, Quote, ShieldCheck, HeartHandshake, Building2, Trophy, GraduationCap, Users, BookOpen, Gift, Copy, Check, Laptop, FlaskConical, Printer, Scan, Files, Landmark, Smartphone, Banknote } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-white">
      <div className="relative flex flex-col lg:flex-row min-h-[90vh] lg:min-h-screen items-center">
        
        {/* Left Column: Text */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left z-10 w-full lg:w-[55%] px-6 sm:px-12 lg:px-20 xl:px-32 py-16 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3 lg:px-4 py-1.5 lg:py-2 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs lg:text-sm font-semibold tracking-wide mb-6 lg:mb-8"
          >
            <MapPin className="w-4 h-4 text-red-800" />
            Batticaloa, Sri Lanka
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-slate-900 mb-4 lg:mb-6 max-w-2xl leading-[1.1]"
          >
            Education is the <br className="hidden lg:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-900 to-red-700">
              way out.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="text-base sm:text-lg lg:text-xl text-slate-600 font-medium max-w-[280px] sm:max-w-md lg:max-w-xl leading-relaxed mb-8 lg:mb-10 text-balance"
          >
            Free, values-based education for war-affected children. A future built on care and compassion.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 lg:gap-4 w-full sm:w-auto max-w-xs sm:max-w-none"
          >
            <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-red-900 hover:bg-red-800 text-white font-semibold px-6 lg:px-8 py-3.5 lg:py-4 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-red-900/20 active:scale-95 group">
              <Heart className="w-4 h-4 lg:w-5 lg:h-5 transition-transform group-hover:scale-110" />
              Support a child
            </button>
            
            <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 hover:border-slate-300 font-semibold px-6 lg:px-8 py-3.5 lg:py-4 rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 group shadow-sm">
              Our Mission
              <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>

        {/* Right Column: Edge-to-edge Image */}
        <motion.div 
          initial={{ opacity: 0, clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" }}
          animate={{ opacity: 1, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
          transition={{ duration: 1.2, ease: "easeInOut", delay: 0.2 }}
          className="relative w-full h-[50vh] sm:h-[60vh] lg:absolute lg:inset-y-0 lg:right-0 lg:w-[45%] lg:h-full lg:rounded-l-[3rem] overflow-hidden shadow-2xl"
        >
          <Image
            src="https://i.ibb.co/LTMcm7z/Make-the-beige-blouse-completely-202606111721.jpg"
            alt="Young Sri Lankan student"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center lg:object-[center_30%]"
            priority
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent lg:hidden" />
          <div className="absolute inset-0 border border-black/10 lg:border-l-0 lg:rounded-l-[3rem] pointer-events-none" />
        </motion.div>
      </div>

      {/* Statistics Section */}
      <section className="bg-slate-50 py-16 sm:py-24 lg:py-32 border-t border-slate-100 flex-1 flex flex-col justify-center">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-4 sm:gap-8 md:gap-16 text-center divide-x-0 md:divide-x divide-slate-200"
          >
            <div className="flex flex-col items-center justify-center px-1">
              <span className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-slate-900 mb-1.5 lg:mb-2">390<span className="text-red-700">+</span></span>
              <span className="text-[11px] sm:text-xs lg:text-sm uppercase tracking-widest font-semibold text-slate-500 text-balance">Students Enrolled</span>
            </div>
            
            <div className="flex flex-col items-center justify-center px-1">
              <span className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-slate-900 mb-1.5 lg:mb-2">4</span>
              <span className="text-[11px] sm:text-xs lg:text-sm uppercase tracking-widest font-semibold text-slate-500 text-balance">Campuses</span>
            </div>
            
            <div className="flex flex-col items-center justify-center px-1">
              <span className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-slate-900 mb-1.5 lg:mb-2">100<span className="text-red-700">%</span></span>
              <span className="text-[11px] sm:text-xs lg:text-sm uppercase tracking-widest font-semibold text-slate-500 text-balance">Free Education</span>
            </div>
            
            <div className="flex flex-col items-center justify-center px-1">
              <span className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-slate-900 mb-1.5 lg:mb-2">2009</span>
              <span className="text-[11px] sm:text-xs lg:text-sm uppercase tracking-widest font-semibold text-slate-500 text-balance">Year Established</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about-us" className="bg-white py-24 sm:py-32 lg:py-40">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
            {/* Left side: Heading */}
            <div className="lg:w-1/3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="lg:sticky lg:top-32"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 border border-red-100 text-red-800 text-xs font-semibold tracking-wide mb-6 uppercase">
                  About Us
                </div>
                <h2 className="text-4xl sm:text-5xl lg:text-5xl font-display font-bold text-slate-900 mb-6 leading-tight">
                  A legacy of <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-900 to-red-700">opportunity.</span>
                </h2>
              </motion.div>
            </div>

            {/* Right side: Content */}
            <div className="lg:w-2/3 flex flex-col gap-12 sm:gap-16">
              {[
                {
                  title: "EST. 2009",
                  text: "In 2009, Good Shepherd College was established in the Batticaloa region of Sri Lanka. Our single-minded purpose is to afford an opportunity for children and youngsters from underprivileged families."
                },
                {
                  title: "CORE VALUES",
                  text: "Education is not just about skills and facts, but also about basic values. Our foundation is built upon core values such as compassion, integrity, and service, all firmly rooted in Christian principles."
                },
                {
                  title: "ACCESSIBILITY",
                  text: "We rely entirely on external funding, enabling us to keep tuition fees minimal and ensuring that financial constraints do not hinder access to education. In this way, we remain true to our commitment to assisting those who might otherwise be excluded."
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.2 }}
                  className="relative pl-8 sm:pl-12 before:absolute before:left-0 before:top-0 before:h-full before:w-[2px] before:bg-slate-100"
                >
                  <div className="absolute left-[-3px] top-2 h-2 w-2 rounded-full bg-red-700 ring-4 ring-white" />
                  <h3 className="text-sm font-bold tracking-widest text-slate-400 uppercase mb-4">{item.title}</h3>
                  <p className="text-xl sm:text-2xl text-slate-800 leading-relaxed font-light text-balance">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Statement */}
      <section id="our-story" className="bg-slate-950 py-32 sm:py-40 lg:py-56 relative overflow-hidden flex items-center justify-center">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-red-900/20 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-semibold tracking-widest mb-10 uppercase">
              Our Story
            </div>
            
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.1] tracking-tight text-balance">
              Education is the way out of poverty, <br className="hidden md:block" />
              <span className="text-slate-500 font-light">but it isn&apos;t provided equally.</span>
            </h2>
          </motion.div>
        </div>
      </section>

      {/* Vision and Mission Section */}
      <section className="bg-white py-24 sm:py-32 lg:py-40">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center max-w-3xl mx-auto mb-20 md:mb-32"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-medium text-slate-900 leading-tight text-balance">
              To provide a statement of the institution&apos;s purposes, goals and values.
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-24 relative">
            {/* Divider line for desktop */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-slate-100 -translate-x-1/2" />

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
              className="group relative md:pr-12 lg:pr-24 cursor-default"
            >
              <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-8 transition-all duration-500 group-hover:scale-110 group-hover:bg-red-50 group-hover:border-red-100 group-hover:shadow-xl group-hover:shadow-red-900/10">
                <Eye className="w-8 h-8 text-slate-400 transition-colors duration-500 group-hover:text-red-800" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6 tracking-tight">Vision</h3>
              <div className="space-y-5">
                <p className="text-lg text-slate-600 font-light leading-relaxed transition-colors duration-300 group-hover:text-slate-900">
                  To afford educational opportunities for the emerging generation of East Sri Lanka.
                </p>
                <p className="text-lg text-slate-600 font-light leading-relaxed transition-colors duration-300 group-hover:text-slate-900">
                  To organize our students to face future challenges with valor and intelligence and to afford academic education.
                </p>
              </div>
            </motion.div>

            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="group relative md:pl-12 lg:pl-24 cursor-default"
            >
              <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-8 transition-all duration-500 group-hover:scale-110 group-hover:bg-red-50 group-hover:border-red-100 group-hover:shadow-xl group-hover:shadow-red-900/10">
                <Target className="w-8 h-8 text-slate-400 transition-colors duration-500 group-hover:text-red-800" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6 tracking-tight">Mission</h3>
              <div className="space-y-5">
                <p className="text-lg text-slate-600 font-light leading-relaxed transition-colors duration-300 group-hover:text-slate-900">
                  Our mission is to provide a challenging, purposeful education that helps every student reach their academic and personal potential.
                </p>
                <p className="text-lg text-slate-600 font-light leading-relaxed transition-colors duration-300 group-hover:text-slate-900">
                  We foster compassion, integrity, respect, and Christian principles such as kindness and justice, while celebrating diversity in an inclusive environment.
                </p>
                <p className="text-lg text-slate-600 font-light leading-relaxed transition-colors duration-300 group-hover:text-slate-900">
                  Through innovative teaching, mentorship, and community engagement, we support students to become caring, principled contributors to society.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Founder's Message Section */}
      <section className="bg-slate-50 py-24 sm:py-32 lg:py-40 relative overflow-hidden border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          <div className="flex flex-col items-center justify-center text-center">
            
            {/* Interactive Avatar */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative group mb-14"
            >
              {/* Maroon interactive borders */}
              <div className="absolute inset-[-16px] rounded-full border border-slate-200 transition-all duration-700 group-hover:border-red-900/30" />
              <div className="absolute inset-[-16px] rounded-full border-[3px] border-transparent border-t-red-900 transition-all duration-1000 ease-[cubic-bezier(0.87,0,0.13,1)] group-hover:rotate-[360deg] opacity-70" />
              <div className="absolute inset-[-8px] rounded-full border-2 border-transparent border-b-red-800 transition-all duration-700 ease-[cubic-bezier(0.87,0,0.13,1)] group-hover:-rotate-[360deg] opacity-50" />
              
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden relative shadow-2xl ring-4 ring-white z-10">
                <Image
                  src="https://i.ibb.co/dwXtRcKd/High-quality-portrait-of-the-man-202606111448.jpg"
                  alt="Anton Sinnathamby"
                  fill
                  sizes="(max-width: 768px) 128px, 160px"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>

            {/* Stunning Quote */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="mb-14 relative"
            >
              <Quote className="w-12 h-12 text-red-900/10 absolute -top-8 left-1/2 -translate-x-1/2 rotate-180" />
              <h3 className="font-display text-3xl md:text-4xl lg:text-5xl italic font-semibold text-slate-900 leading-[1.2] text-balance">
                "It's a journey that we must learn to <span className="text-red-800 relative inline-block">savour, cherish and treasure.<span className="absolute bottom-1 left-0 w-full h-[6px] bg-red-900/20 -z-10" /></span>"
              </h3>
            </motion.div>

            {/* Body Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
              className="space-y-6 text-base sm:text-lg lg:text-xl text-slate-600 font-light leading-relaxed mb-16 text-left md:text-center text-balance max-w-3xl"
            >
              <p>When I look back on the past <span className="font-medium text-slate-800">12 years</span>, my heart is full of gratitude. This journey did not begin with a plan - it began with a burden. A burden that God placed deep in my heart.</p>
              <p>It was a calling. A calling to start Good Shepherd College - a place where young people would not only learn, but grow in faith, discover their purpose, and shine as lights in this world.</p>
              <p>The journey was not easy. There were challenges, struggles, and moments of uncertainty. But in every step, God was faithful. When there seemed to be no way, He made a way.</p>
              <p className="font-medium text-slate-800 text-xl sm:text-2xl py-4">Today, this college stands as a living testimony of His grace.</p>
              <p>My vision has always been clear - to see students grow strong in faith, firm in character, and prepared to make a difference in the world. We are not just building educated minds, but transformed lives.</p>
              <p>And as you hear this, I want you to feel it - not just understand it. This is not just a school. This is a mission. A calling. A fire that continues to burn in the heart.</p>
              <p>We believe that when we open schools, we close prisons. And through Christ-centered education, we are shaping a generation that will bring hope, light, and change to the world. With God's guidance, this is only the beginning.</p>
            </motion.div>

            {/* Author Name */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
              className="flex flex-col items-center gap-1.5"
            >
              <div className="w-12 h-[2px] bg-gradient-to-r from-transparent via-red-800 to-transparent mb-5" />
              <h4 className="text-xl sm:text-2xl font-display font-bold text-slate-900 tracking-tight uppercase">Anton Sinnathamby</h4>
              <p className="text-sm font-semibold tracking-widest text-slate-500 uppercase mt-1">Founder & Director</p>
              <div className="flex items-center gap-2 mt-2 text-slate-400">
                <MapPin className="w-4 h-4" />
                <p className="text-sm font-medium">Norway</p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Board Members Section */}
      <section id="our-team" className="bg-white py-24 sm:py-32 lg:py-40 relative overflow-hidden">
        {/* Subtle background element */}
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[600px] h-[600px] bg-slate-50 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center max-w-3xl mx-auto mb-20 md:mb-24 flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 border border-red-100 text-red-800 text-xs font-semibold tracking-wide mb-6 uppercase">
              Governance
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-medium text-slate-900 mb-6 leading-tight tracking-tight">
              Board of <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-900 to-red-700">Directors</span>
            </h2>
            <p className="text-lg sm:text-xl text-slate-500 font-light leading-relaxed text-balance">
              A dedicated group of professionals who jointly supervise and guide the activities of the organization.
            </p>
          </motion.div>

          {/* Members Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16 lg:gap-x-10 mb-24">
            {[
              {
                name: "Jan M Birkeland",
                role: "Lawyer",
                image: "https://i.ibb.co/jkV4Tmdx/images-3.jpg"
              },
              {
                name: "Arild Harvik",
                role: "Former European President, Baptist Mission International",
                image: "https://i.ibb.co/ym51X5Fr/Harvik-Arild.jpg"
              },
              {
                name: "Robert Erlandsen",
                role: "Chairman of the Board, Skapekraft",
                image: "https://i.ibb.co/MxwmFLhH/83-Qw-Yoox.jpg"
              },
              {
                name: "Regis Holt",
                role: "Health Nurse",
                image: "https://i.ibb.co/hJfLW5nh/4.webp"
              }
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
                className="group flex flex-col items-center text-center"
              >
                <div className="relative mb-8 mt-4">
                  {/* Interactive borders */}
                  <div className="absolute inset-[-12px] rounded-full border border-slate-200 transition-all duration-700 group-hover:border-red-900/30" />
                  <div className="absolute inset-[-12px] rounded-full border-[2px] border-transparent border-t-red-900 transition-all duration-1000 ease-[cubic-bezier(0.87,0,0.13,1)] group-hover:rotate-[360deg] opacity-70" />
                  <div className="absolute inset-[-6px] rounded-full border border-transparent border-b-red-800 transition-all duration-700 ease-[cubic-bezier(0.87,0,0.13,1)] group-hover:-rotate-[360deg] opacity-50" />
                  
                  <div className="w-32 h-32 sm:w-40 sm:h-40 overflow-hidden rounded-full bg-slate-100 relative shadow-lg shadow-slate-900/5 ring-4 ring-white z-10 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:-translate-y-2 group-hover:shadow-xl group-hover:shadow-red-900/10 cursor-default">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="(max-width: 768px) 128px, 160px"
                      className="object-cover object-center grayscale opacity-90 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-100"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <div className="flex flex-col flex-1 px-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2 font-display tracking-tight transition-colors duration-300 group-hover:text-red-900">{member.name}</h3>
                  <p className="text-xs sm:text-sm tracking-widest text-slate-500 uppercase font-semibold leading-relaxed text-balance">
                    {member.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Footer Statement */}
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
             className="flex justify-center"
          >
             <div className="inline-flex items-center gap-3 sm:gap-4 px-6 sm:px-8 py-4 rounded-2xl bg-white border border-slate-100 shadow-sm shadow-slate-200/50">
               <div className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-50 border border-slate-100 shrink-0">
                 <ShieldCheck className="w-5 h-5 text-slate-600" />
               </div>
               <p className="text-slate-600 font-medium tracking-wide text-sm sm:text-base text-balance">
                 Ensuring full financial transparency and compliance with Norwegian regulations.
               </p>
             </div>
          </motion.div>
        </div>
      </section>
      {/* Our Strengths Section */}
      <section id="strengths" className="bg-slate-950 relative overflow-hidden py-24 sm:py-32 lg:py-40">
        {/* Subtle red gradients for corporate look */}
        <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-red-900/10 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-red-950/20 blur-[150px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center max-w-3xl mx-auto mb-20 md:mb-24 flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-red-500 text-xs font-semibold tracking-wide mb-6 uppercase">
              Our Strengths
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-medium text-white mb-6 leading-tight tracking-tight">
              Pillars of <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700">Excellence</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            
            {/* 1. Foundation and Values */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="bg-white/5 border border-white/10 p-8 sm:p-10 lg:p-12 rounded-[2rem] hover:bg-white/10 transition-colors duration-500 group"
            >
              <HeartHandshake className="w-12 h-12 text-red-500 mb-8" />
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-6">Our Foundation and Values</h3>
              <p className="text-slate-300 font-light leading-relaxed mb-8">
                Our foundation and values are the cornerstone of our school. They are the guiding principles that help us to be the best school we can be. As a faith-guided institution, Good Shepherd College promotes a set of core values rooted in Christian teachings.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Love and compassion for all',
                  'Respect for diversity and peaceful coexistence',
                  'Honesty and integrity in character',
                  'Discipline and responsibility',
                  'Service to the community',
                  'Peace, forgiveness, and reconciliation',
                  'Care for underprivileged and vulnerable children',
                  'Moral upbringing based on Biblical teachings'
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-slate-400 text-sm sm:text-base group-hover:text-slate-300 transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-3 mt-1.5 shrink-0 shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 text-sm text-slate-300 italic font-light">
                Pupils actively participate in prayer services, hymns, and moral guidance programmes, providing opportunities for spiritual growth alongside their academic development.
              </div>
            </motion.div>

            {/* 2. Campuses & Accessibility */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
              className="bg-white/5 border border-white/10 p-8 sm:p-10 lg:p-12 rounded-[2rem] hover:bg-white/10 transition-colors duration-500 group flex flex-col"
            >
              <Building2 className="w-12 h-12 text-red-500 mb-8 shrink-0" />
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-6">Campuses & Accessibility</h3>
              <p className="text-slate-300 font-light leading-relaxed mb-8">
                Batticaloa-based Good Shepherd College operates four campuses to serve both urban and rural communities.
              </p>
              <ul className="space-y-4 mb-8 flex-1">
                {[
                  'Main Campus – Batticaloa Town',
                  'Chenkalady Branch',
                  'Kurinja Munai Branch',
                  'Kottkatticholai Branch'
                ].map((item, i) => (
                  <li key={i} className="flex items-center border border-white/10 rounded-xl p-4 bg-white/[0.02] group-hover:border-red-900/50 transition-colors duration-300">
                    <MapPin className="w-4 h-4 text-red-500 mr-3 shrink-0" />
                    <span className="text-slate-200 font-medium text-sm sm:text-base">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 text-sm text-slate-300 italic font-light">
                The Main Campus and Chenkalady Branch are easily accessible through major roads and public transport, while the Kurinja Munai and Kottkatticholai branches extend educational opportunities to students in remote and underserved rural areas.
              </div>
            </motion.div>

            {/* 3. Extra Curricular Activities */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
              className="bg-white/5 border border-white/10 p-8 sm:p-10 lg:p-12 rounded-[2rem] hover:bg-white/10 transition-colors duration-500 group"
            >
              <Trophy className="w-12 h-12 text-red-500 mb-8" />
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-6">Extra Curricular Activities</h3>
              <p className="text-slate-300 font-light leading-relaxed mb-6">
                Extra Curricular activities are a crucial aspect of school life that ensures the well-being of students. It is a time-consuming and challenging task that requires careful planning and execution.
              </p>
              <p className="text-white font-medium mb-6">
                Students are encouraged to develop talents beyond academics. To involve themselves in these organized activities:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-2">
                {[
                  'Inter-school Sports Meets',
                  'School Band & Performing Arts',
                  'Student Drama & Cultural Events',
                  'English Literary Association',
                  "Prefects' Leadership Programs",
                  'Community Blood Donation Campaigns',
                  'Religious Activities & Spiritual Programs',
                  'Annual Prize Giving Ceremonies'
                ].map((item, i) => (
                  <div key={i} className="flex items-center text-slate-300 text-sm bg-white/5 rounded-lg py-2.5 px-3 border border-white/5">
                    <span className="w-1 h-1 rounded-full bg-red-500 mr-2.5 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* 4. Scholarship Programs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
              className="bg-white/5 border border-white/10 p-8 sm:p-10 lg:p-12 rounded-[2rem] hover:bg-white/10 transition-colors duration-500 group flex flex-col"
            >
              <GraduationCap className="w-12 h-12 text-red-500 mb-8 shrink-0" />
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-6">Scholarship Programs</h3>
              <p className="text-slate-300 font-light leading-relaxed mb-8">
                Scholarship programs are a crucial aspect of school life that ensures the well-being of students. It is a time-consuming and challenging task that requires careful planning and execution.
              </p>
              <div className="space-y-4 mb-8 flex-1">
                <p className="text-white font-medium border-b border-white/10 pb-4">
                  Good Shepherd College serves a total of 390 students through its five campuses, supported by dedicated teachers and staff members.
                </p>
                <div className="grid gap-3 pt-2">
                  {[
                    'Batticaloa Main Campus – 150 students, 22 teachers, and 3 support staff',
                    'Chenkalady Branch – 85 students, 8 teachers, and 1 support staff',
                    'Kurinja Munai Branch – 72 students, 5 teachers, and 1 support staff',
                    'Kottakatticholai Branch – 55 students and 4 teachers',
                    'Padiyathalawa Branch – 23 students and 2 teachers'
                  ].map((item, i) => {
                     const parts = item.split(' – ');
                     const branch = parts[0];
                     const stats = parts[1] || '';
                     return (
                        <div key={i} className="flex flex-col sm:flex-row justify-between text-sm py-2 border-b border-white/5 last:border-0 gap-1 lg:items-center">
                          <span className="text-slate-200 font-medium">{branch}</span>
                          <span className="text-slate-400 font-light">{stats}</span>
                        </div>
                     )
                  })}
                </div>
              </div>
              <div className="p-5 rounded-xl bg-gradient-to-br from-red-900/40 to-transparent border border-red-900/30 text-sm text-slate-200 italic font-light leading-relaxed">
                The college provides education to children from a wide range of socio-economic backgrounds, including high-, middle-, and low-income families. Many students also come from vulnerable, rural, and war-affected communities, reflecting the school's commitment to inclusive and accessible education for all.
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Empowering Children Infographic Section */}
      <section className="bg-slate-50 py-24 sm:py-32 lg:py-40 relative overflow-hidden">
        {/* Subtle background texture pattern */}
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#991b1b_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center max-w-3xl mx-auto mb-20 md:mb-32"
          >
            <div className="w-16 h-1 bg-red-800 mx-auto mb-8 rounded-full" />
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-medium text-slate-900 leading-tight tracking-tight text-balance">
              Empowering Children <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-800 to-red-600 block sm:inline-block mt-2 sm:mt-0">Through Education</span>
            </h2>
          </motion.div>

          {/* Infographic Layout */}
          <div className="relative max-w-6xl mx-auto">
            {/* Horizontal Line (Desktop) */}
            <div className="hidden md:block absolute top-[48px] left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-transparent via-red-200 to-transparent" />
            
            {/* Vertical Line (Mobile) */}
            <div className="md:hidden absolute left-[48px] top-[48px] bottom-[48px] w-[2px] bg-gradient-to-b from-transparent via-red-200 to-transparent" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 lg:gap-12">
              {[
                {
                  icon: Users,
                  title: "The Reality",
                  text: "Many of our students come from poor and vulnerable families who struggle to afford school fees and basic educational expenses. Some children come from war-affected communities where families continue to face financial and social difficulties."
                },
                {
                  icon: BookOpen,
                  title: "Our Belief",
                  text: "At Good Shepherd College, we believe that every child deserves the opportunity to receive a good education and build a better future, regardless of their background or financial situation. For this reason, we provide scholarships and financial support to help children continue their studies in a safe, caring, and supportive environment."
                },
                {
                  icon: Gift,
                  title: "Your Support",
                  text: "Your support will help provide scholarships, learning materials, student welfare, and educational opportunities for children who may otherwise lose access to education."
                }
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.2 }}
                  className="relative flex flex-row md:flex-col items-start md:items-center text-left md:text-center group gap-8 md:gap-10"
                >
                  {/* Node Container */}
                  <div className="relative shrink-0 md:mb-2 cursor-default">
                    <div className="w-24 h-24 rounded-full bg-white border border-slate-200 shadow-xl shadow-slate-200/50 flex items-center justify-center relative z-10 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:border-red-200 group-hover:-translate-y-2 group-hover:shadow-red-900/10">
                      <div className="absolute inset-2.5 rounded-full bg-slate-50 transition-colors duration-700 group-hover:bg-red-50" />
                      <step.icon className="w-10 h-10 text-slate-400 relative z-20 transition-colors duration-700 group-hover:text-red-700" />
                    </div>
                    {/* Ripple Context */}
                    <div className="absolute inset-0 rounded-full bg-red-600/10 scale-150 opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-500 pointer-events-none" style={{ animationDuration: '3s' }} />
                  </div>

                  {/* Content */}
                  <div className="pt-2 md:pt-0">
                    <h3 className="text-xl sm:text-2xl font-display font-medium text-slate-900 mb-4 transition-colors duration-300 group-hover:text-red-900">
                      {step.title}
                    </h3>
                    <p className="text-base sm:text-lg text-slate-600 font-light leading-relaxed text-balance">
                      {step.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contributions Section */}
      <section id="donate" className="bg-white py-24 sm:py-32 lg:py-40 relative overflow-hidden">
        {/* Subtle background red glow */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[800px] h-[800px] bg-red-50 rounded-full blur-[100px] pointer-events-none opacity-50" />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center max-w-4xl mx-auto mb-20 md:mb-28"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 border border-red-100 text-red-800 text-xs font-semibold tracking-wide mb-6 uppercase">
              Support Us
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-medium text-slate-900 mb-8 leading-tight tracking-tight">
              Contributions
            </h2>
            <h3 className="text-2xl font-light text-slate-600 mb-8">
              We are requesting your support.
            </h3>
            
            <div className="space-y-6 text-lg text-slate-600 font-light leading-relaxed text-balance md:text-center mx-auto text-left">
              <p>
                Although enrolment continues to grow, the school remains under financial strain because it operates as a charitable institution.
              </p>
              <p>
                The College collects only half of its school fees, while the remaining costs need to be covered through donations. This is our policy and concern, so we kindly ask your support.
              </p>
              <p>
                Good Shepherd College has made notable advancements in infrastructure, including the establishment of well-equipped science and ICT laboratories. Nonetheless, these facilities require further upgrades and additional equipment to adequately support students&apos; academic growth.
              </p>
            </div>
            
            <div className="mt-10 inline-flex items-center justify-center p-6 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm text-center">
              <p className="text-sm sm:text-base font-medium text-slate-700 flex flex-col sm:flex-row items-center gap-3">
                <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" />
                <span className="text-balance leading-relaxed">
                  Your support goes through the Norwegian-registered foundation <span className="font-bold text-slate-900">&quot;Good Shepherd Sri Lanka&quot;</span>, which ensures that the funds are used properly and that the accounts follow Norwegian regulations.
                </span>
              </p>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            
            {/* Infrastructure Needs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            >
              <h3 className="text-2xl sm:text-3xl font-display font-medium text-slate-900 mb-10 pb-4 border-b border-slate-100 flex items-center gap-4">
                <Building2 className="w-8 h-8 text-red-800 shrink-0" />
                Infrastructure & Needs
              </h3>
              <div className="grid gap-6">
                {[
                  { icon: Laptop, name: "Laptops", desc: "Vital for facilitating digital learning in today's technology-driven environment." },
                  { icon: FlaskConical, name: "Science Lab Equipment", desc: "Needed to enrich hands-on scientific learning experiences." },
                  { icon: Printer, name: "Printer", desc: "For the production of educational materials for both students and staff." },
                  { icon: Scan, name: "Scanner", desc: "To digitise documents and streamline administrative functions." },
                  { icon: Files, name: "Photocopy Machine", desc: "Ensures essential learning resources are readily available for students and teachers." }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-5 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-red-100 transition-all group">
                    <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 group-hover:bg-red-50 group-hover:border-red-100 transition-colors">
                      <item.icon className="w-5 h-5 text-slate-400 group-hover:text-red-700 transition-colors" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-900 mb-1">{item.name}</h4>
                      <p className="text-sm text-slate-500 leading-relaxed font-light">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Give Today / Banking Details */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              <div className="bg-slate-950 rounded-[2.5rem] p-8 sm:p-12 relative overflow-hidden shadow-2xl">
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-red-900/30 blur-[80px] rounded-full pointer-events-none" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-red-900/40 flex items-center justify-center border border-red-800/50">
                      <Heart className="w-6 h-6 text-red-500 fill-red-500" />
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-display font-medium text-white">Give Today</h3>
                  </div>
                  
                  <p className="text-slate-300 font-light leading-relaxed mb-10 text-balance text-lg">
                    Your support is very important to us. It means a lot and helps us build a better future for the next generation.
                  </p>

                  <button className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 mb-12 rounded-full bg-red-700 hover:bg-red-600 font-semibold text-white tracking-wide transition-colors group">
                    Donate Now
                    <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1.5 transition-transform" />
                  </button>

                  <div className="border-t border-slate-800 pt-10">
                    <h4 className="text-xl font-display font-medium text-white mb-8 flex items-center gap-3">
                      <Landmark className="w-6 h-6 text-slate-400" />
                      Banking Details
                    </h4>
                    
                    <div className="space-y-4">
                      <CopyText label="Account" value="3000.65.25713" icon={Landmark} />
                      <CopyText label="IBAN" value="NO6230006525713" icon={Banknote} />
                      <CopyText label="Vipps" value="#37221" icon={Smartphone} />
                    </div>
                  </div>
                  
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </main>
  );
}

function CopyText({ label, value, icon: Icon }: { label: string, value: string, icon: any }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center justify-between p-4 rounded-xl border border-slate-800 bg-slate-900 group hover:border-red-900/50 transition-colors">
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex w-10 h-10 rounded-full bg-slate-800 items-center justify-center border border-slate-700 group-hover:bg-red-900/20 group-hover:border-red-900/50 transition-colors">
          <Icon className="w-5 h-5 text-slate-400 group-hover:text-red-500 transition-colors" />
        </div>
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{label}</p>
          <p className="text-base sm:text-lg font-medium text-slate-200 font-mono">{value}</p>
        </div>
      </div>
      <button 
        onClick={handleCopy}
        className="flex items-center justify-center px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium text-sm transition-colors gap-2"
        aria-label="Copy to clipboard"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4 text-emerald-400" />
            <span className="text-emerald-400">Copied!</span>
          </>
        ) : (
          <>
            <Copy className="w-4 h-4" />
            <span>Copy</span>
          </>
        )}
      </button>
    </div>
  );
}
