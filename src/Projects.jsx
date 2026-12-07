import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, staggerItem, viewport } from './animations';

const GITHUB = 'https://github.com/Ray-Wambulwa23';

const projects = [
  {
    title: 'Movie Hub',
    description:
      'A movie discovery app where users can browse films, view ratings, watch trailers and mark favourites. Built with React and powered by the TMDB API.',
    tech: ['React', 'TMDB API', 'JavaScript', 'CSS'],
    github: `${GITHUB}/movie-hub`,
  },
  {
    title: 'SmartPlanner',
    description:
      'A collaborative mobile app that provides road route options alongside live condition updates. Users can report conditions on routes, which are verified by authorities before being surfaced to other travellers.',
    tech: ['React Native', 'TypeScript', 'Expo'],
    github: 'https://github.com/Edith-09/SmartPlanner',
    collab: true,
  },
  {
    title: 'Ridesawa',
    description:
      'A multi-company bus booking platform designed to simplify travel reservations. Full-stack build with a React frontend and a Node.js/Express backend.',
    tech: ['React', 'Node.js', 'Express.js', 'JavaScript', 'MongoDB'],
    github: `${GITHUB}/ridesawa`,
  },
];

function Projects() {
  return (
    <section
      id="projects"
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
            Things I've <span className="text-accent">Built</span>
          </h2>
          <div className="mt-4 h-1 w-16 rounded bg-accent" />
        </motion.div>

        <motion.div
          className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {projects.map((project) => (
            <motion.article
              key={project.title}
              variants={staggerItem}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="flex flex-col rounded-xl border border-white/10 bg-slate-900/60 p-6 transition-colors hover:border-accent/40"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-2xl font-bold text-accent-light">
                  {project.title.charAt(0)}
                </div>
                {project.collab && (
                  <span className="rounded-full border border-accent/30 px-2.5 py-1 text-xs font-medium text-accent-light">
                    Collaborator
                  </span>
                )}
              </div>
              <h3 className="text-lg font-semibold text-white">
                {project.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
                {project.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full bg-slate-800 px-2.5 py-1 text-xs font-medium text-accent-light"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-light transition-colors hover:text-white"
              >
                View on GitHub
                <span aria-hidden>→</span>
              </a>
            </motion.article>
          ))}
        </motion.div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-10 text-center text-sm text-slate-400"
        >
          Want to see more?{' '}
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent-light hover:underline"
          >
            Browse all my repositories
          </a>
        </motion.p>
      </div>
    </section>
  );
}

export default Projects;
