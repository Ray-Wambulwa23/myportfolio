import { motion } from 'framer-motion';
import profileImage from './assets/picture.jpeg';
import { fadeUp, staggerContainer, staggerItem, viewport } from './animations';

function About() {
  return (
    <section
      id="about"
      className="border-t border-white/5 bg-slate-950 px-4 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <h2 className="text-3xl font-bold text-white">
            About <span className="text-accent">Me</span>
          </h2>
          <div className="mt-4 h-1 w-16 rounded bg-accent" />
        </motion.div>

        <motion.div
          className="mt-12 flex flex-col gap-12 md:flex-row md:items-start"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.div variants={staggerItem} className="shrink-0 self-center md:self-start">
            <img
              src={profileImage}
              alt="Geofrey Wambulwa Khisa"
              className="h-64 w-64 rounded-xl border border-white/10 object-cover object-top"
            />
          </motion.div>

          <motion.div
            variants={staggerItem}
            className="max-w-3xl space-y-5 leading-relaxed text-slate-300"
          >
            <p>
              Hello! I'm{' '}
              <strong className="text-white">Geofrey Wambulwa Khisa</strong>, a
              Software Engineering student and aspiring Full-Stack Developer
              based in Nairobi, Kenya, passionate about building modern,
              responsive, and user-focused digital applications.
            </p>
            <p>
              My technical journey has evolved from frontend development with
              JavaScript and React to full-stack development. I work with
              technologies including React, JavaScript, Tailwind CSS, Node.js,
              Express.js, MongoDB, and Mongoose, allowing me to build
              interactive user interfaces and the backend services behind them.
            </p>
            <p>
              Some of my recent work includes{' '}
              <span className="text-accent-light">MovieHub</span>, a movie
              discovery application powered by the TMDB API, and{' '}
              <span className="text-accent-light">Ridesawa</span>, a
              multi-company bus booking platform designed to simplify travel
              reservations. These projects have given me practical experience
              in API integration, application development, and collaborative
              software engineering.
            </p>
            <p>
              I enjoy solving problems, exploring new technologies, and
              turning ideas into practical digital solutions. I'm continuously
              working to strengthen my skills and grow into a well-rounded
              software engineer capable of building scalable, meaningful
              applications.
            </p>
            <p>
              Beyond programming, I enjoy gaming, reading, poetry, and
              fitness.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
