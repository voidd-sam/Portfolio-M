import { BadgeCheck, BookText, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import TechIcon from "./helpers/TechIcon";
import { skills } from "@/data/tech";
import { socials } from "@/data/socials";
import SocialIcon from "./helpers/SocialIcon";
import { motion } from "framer-motion";

import { containerVariants, itemVariants } from "@/lib/motionVariants";

const Hero = () => {
  return (
    <section
      className="flex flex-col justify-center pt-32 pb-20 sm:pt-22 sm:pb-12"
      id="home"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-5 sm:space-y-10"
      >
        {/* Profile + Name + Socials */}
        <motion.div
          variants={itemVariants}
          className="flex items-center mb-8 gap-[14px] sm:gap-[20px]"
        >
          <div className="flex shrink-0 items-center justify-center will-change-[transform,opacity] transform-gpu">
            {/* avatar — circular obsidian glass with silver inner ring */}
            <div
              className="rounded-full p-[3px]"
              style={{
                background:
                  "linear-gradient(145deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,0.10) 100%)",
                boxShadow:
                  "0 12px 40px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
              }}
            >
              <div className="rounded-full p-[2px] bg-[#050505]">
                <img
                  src={`${import.meta.env.BASE_URL}images/sam.png`}
                  alt="profile"
                  decoding="async"
                  className="block h-35 w-35 sm:h-40 sm:w-40 rounded-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          <div className="flex h-full flex-col justify-center gap-2 sm:gap-3">
            <h1 className="flex items-center gap-2 text-[1.6rem] font-medium tracking-tight text-[#F5F5F5] sm:text-[1.75rem] md:text-[1.9rem]">
              Sameer Khan
              <span className="shrink-0">
                <BadgeCheck color="currentColor" fill="#3b82f6" size={24} />
              </span>
            </h1>
            <div className="flex items-start gap-2.5 sm:gap-3">
              {socials.map(({ name, icon, darkIcon, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="border-0 hover:opacity-80 transition-opacity"
                >
                  <SocialIcon
                    icon={icon}
                    darkIcon={darkIcon}
                    alt={name}
                    className="h-6 w-6 rounded p-0.5 sm:h-7 sm:w-7"
                  />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Headline + Description + Tech Badges + Buttons */}
        <motion.div variants={itemVariants} className="space-y-5 sm:space-y-6">
          <h1 className="max-w-full text-[1.7rem] font-normal tracking-tight leading-tight text-[#F5F5F5] sm:text-[2.05rem] md:text-[2.15rem]">
            Data Engineer/Analyst -{" "}
            <span className="text-[0.95em] font-light text-[#858585] sm:text-[0.96em]">
              Yep, that sounds boring.
            </span>
          </h1>

          <p className="text-[15px] font-light leading-7 text-[#A5A5A5] sm:text-base sm:leading-8">
            Anyway...i like creating automated systems, and specialised in{" "}
            <span className="inline items-center gap-2 align-middle">
              {skills.map((skill) => (
                <span
                  key={skill.name}
                  className="ml-1 inline-flex items-center gap-1.5 rounded-[10px] px-2.5 py-1 text-xs text-[#F5F5F5] sm:text-sm transition-all duration-200"
                  style={{
                    background: "rgba(255, 255, 255, 0.055)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                >
                  <TechIcon
                    item={skill}
                    className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                  />
                  {skill.name}
                </span>
              ))}
            </span>{" "}
            also exploring Arch Linux & Rust recently for sheer joy.
          </p>

          <div className="flex flex-wrap gap-3 sm:gap-4 pt-2">
            {/* Primary Button — silver-white */}
            <a href="/contact">
              <Button
                size="lg"
                className="rounded-[12px] text-[#080808] hover:bg-[#DDDDDD] transition-colors"
                style={{ background: "#EEEEEE" }}
              >
                Get in Touch
                <ChevronRight strokeWidth={2.25} />
              </Button>
            </a>
            {/* Secondary Button — glass */}
            <a href="/Sameer-CV-DE.pdf" target="_blank" rel="noreferrer">
              <Button
                variant="outline"
                size="lg"
                className="rounded-[12px] text-[#F5F5F5] hover:bg-white/[0.08] transition-colors"
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.15)",
                }}
              >
                Resume
                <BookText />
              </Button>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
