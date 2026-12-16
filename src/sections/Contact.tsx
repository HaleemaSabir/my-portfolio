import { useState, type FormEvent } from 'react';
import { Github, Linkedin, Twitter, Mail, Send, MapPin, CheckCircle2 } from 'lucide-react';
import { profile } from '../data/portfolio';
import { Reveal, SectionHeading } from '../components/Section';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Placeholder for future backend submission (Node.js/Express + MongoDB).
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section className="section-pad">
      <div className="container-section">
        <SectionHeading
          label="Contact"
          title="Let's work together"
          description="I'm open to junior developer roles, internships, and interesting projects. My inbox is always open."
        />

        <div className="mt-12 grid gap-6 sm:mt-14 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="card h-full p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Get in touch</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Whether you have a question, an opportunity, or just want to say hi, I&apos;ll do my best to get
                back to you.
              </p>
              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 text-sm text-slate-600 transition-colors hover:text-primary-700 dark:text-slate-300 dark:hover:text-primary-300"
                >
                  <span className="icon-tile shrink-0">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 break-all">{profile.email}</span>
                </a>
                <p className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <span className="icon-tile shrink-0">
                    <MapPin className="h-5 w-5" />
                  </span>
                  {profile.location}
                </p>
              </div>
              <div className="mt-8 flex items-center gap-3">
                {[
                  { href: profile.socials.github, label: 'GitHub', Icon: Github },
                  { href: profile.socials.linkedin, label: 'LinkedIn', Icon: Linkedin },
                  { href: profile.socials.twitter, label: 'Twitter', Icon: Twitter },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-all hover:-translate-y-0.5 hover:border-primary-300 hover:text-primary-700 dark:border-charcoal-900 dark:text-slate-400 dark:hover:border-primary-500 dark:hover:text-primary-300"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="card h-full p-6 sm:p-8">
              {sent ? (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                  <CheckCircle2 className="h-12 w-12 text-accent-500" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">Message sent</h3>
                  <p className="mt-2 max-w-sm text-sm text-slate-600 dark:text-slate-400">
                    Thanks for reaching out. I&apos;ll get back to you as soon as I can.
                  </p>
                  <button type="button" onClick={() => setSent(false)} className="btn-secondary mt-6">
                    Send another message
                  </button>
                </div>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="input-field"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about your project or opportunity..."
                      className="input-field resize-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <button type="submit" className="btn-primary w-full sm:w-auto">
                      <Send className="h-4 w-4" /> Send Message
                    </button>
                  </div>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
