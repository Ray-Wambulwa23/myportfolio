import { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, staggerItem, viewport } from './animations';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('https://formspree.io/f/mgayegwl', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
      }
    } catch (err) {
      console.error('Form submission error:', err);
    }
  };

  const inputClasses =
    'w-full rounded-lg border border-white/10 bg-slate-900 px-4 py-3 text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-accent';

  return (
    <section
      id="contact"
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
            Get In <span className="text-accent">Touch</span>
          </h2>
          <div className="mt-4 h-1 w-16 rounded bg-accent" />
        </motion.div>

        <motion.div
          className="mt-12 grid gap-12 md:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.div variants={staggerItem}>
            <h3 className="text-xl font-semibold text-white">
              Let's Work Together
            </h3>
            <p className="mt-4 leading-relaxed text-slate-300">
              I'm always interested in new opportunities and exciting projects.
              Whether you have a question or just want to say hi, my inbox is
              open.
            </p>
            <ul className="mt-8 space-y-4 text-slate-300">
              <li className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent-light">
                  ✉️
                </span>
                <a
                  href="mailto:wambulwa6655@gmail.com"
                  className="hover:text-accent-light"
                >
                  wambulwa6655@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent-light">
                  📍
                </span>
                Nairobi, Kenya
              </li>
            </ul>
          </motion.div>

          <motion.form
            variants={staggerItem}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
                className={inputClasses}
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                className={inputClasses}
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="What would you like to talk about?"
                className={inputClasses}
              />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-accent-light"
            >
              Send Message
            </motion.button>
            {submitted && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-accent-light"
              >
                Thanks for reaching out! I'll get back to you soon.
              </motion.p>
            )}
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
