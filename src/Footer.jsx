import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin, faInstagram } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { staggerContainer, staggerItem, viewport } from './animations';

const socials = [
  { href: 'https://github.com/Ray-Wambulwa23', icon: faGithub, label: 'GitHub' },
  { href: 'https://www.linkedin.com/', icon: faLinkedin, label: 'LinkedIn' },
  { href: 'https://www.instagram.com/ray-rcy', icon: faInstagram, label: 'Instagram' },
  { href: 'mailto:wambulwa6655@gmail.com', icon: faEnvelope, label: 'Email' },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-slate-950 px-4 py-10">
      <div className="mx-auto max-w-6xl text-center">
        <motion.ul
          className="flex justify-center gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {socials.map((social) => (
            <motion.li key={social.label} variants={staggerItem}>
              <a
                href={social.href}
                target={social.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-slate-300 transition-colors hover:border-accent/40 hover:text-accent-light"
              >
                <FontAwesomeIcon icon={social.icon} size="lg" />
              </a>
            </motion.li>
          ))}
        </motion.ul>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={viewport}
        >
          <p className="mt-6 text-sm text-slate-400">
            &copy; {year} Geofrey Wambulwa Khisa
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Built with React, Vite &amp; Tailwind CSS
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

export default Footer;
