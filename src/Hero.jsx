import { motion } from 'framer-motion';
import profileImage from './assets/picture.jpeg';
import { fadeUp, staggerContainer, staggerItem } from './animations';

function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-screen items-center justify-center bg-slate-950 px-4 pt-16"
    >
      <motion.div
        className="mx-auto max-w-6xl"
        variants={staggerContainer}
        initial="hidden"
        animate="show"
      >
        <div className="flex flex-col items-center gap-12 text-center md:flex-row md:text-left">
          {/* Photo */}
          <motion.div variants={staggerItem} className="relative shrink-0">
            <div className="absolute -inset-3 rounded-2xl bg-accent/20 blur-2xl" />
            <img
              src={profileImage}
              alt="Geofrey Wambulwa Khisa"
              className="relative h-48 w-48 rounded-2xl border-2 border-accent/40 object-cover object-top md:h-64 md:w-64"
            />
          </motion.div>

          {/* Text */}
          <div>
            <motion.p
              variants={staggerItem}
              className="mb-3 font-mono text-sm text-accent-light"
            >
              Hi, my name is
            </motion.p>
            <motion.h1
              variants={staggerItem}
              className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl"
            >
              Geofrey Wambulwa Khisa
            </motion.h1>
            <motion.h2
              variants={staggerItem}
              className="mt-3 text-xl font-semibold text-slate-400 sm:text-2xl"
            >
              Software Engineering Student | Building Across the Stack
            </motion.h2>
            <motion.p
              variants={staggerItem}
              className="mt-6 max-w-xl leading-relaxed text-slate-300"
            >
              Driven by curiosity and problem-solving, with a passion for
              building innovative digital solutions and continuously exploring
              the possibilities of software engineering.
            </motion.p>
            <motion.div
              variants={staggerItem}
              className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start"
            >
              <a
                href="#projects"
                className="rounded-full border-2 border-accent px-6 py-3 text-sm font-semibold text-accent-light transition-colors hover:bg-accent/10"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-accent-light"
              >
                Get In Touch
              </a>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
