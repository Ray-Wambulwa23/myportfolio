import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, staggerItem, viewport } from './animations';

const skillGroups = [
  {
    title: 'Frontend',
    skills: ['React', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Design'],
  },
  {
    title: 'Backend & Databases',
    skills: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST APIs'],
  },
  {
    title: 'Tools & Workflow',
    skills: ['Git & GitHub', 'Vite', 'npm', 'VS Code', 'Postman', 'Browser DevTools'],
  },
];

function Skills() {
  return (
    <section
      id="skills"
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
            My <span className="text-accent">Skills</span>
          </h2>
          <div className="mt-4 h-1 w-16 rounded bg-accent" />
        </motion.div>

        <motion.div
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {skillGroups.map((group) => (
            <motion.div
              key={group.title}
              variants={staggerItem}
              className="rounded-xl border border-white/10 bg-slate-900/60 p-6 transition-colors hover:border-accent/40"
            >
              <h3 className="mb-4 text-lg font-semibold text-white">
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-white/10 bg-slate-800/60 px-3 py-1.5 text-sm text-slate-300"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
