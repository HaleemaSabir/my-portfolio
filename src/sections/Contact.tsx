import { useState, type FormEvent } from 'react';
import { Github, Linkedin, Mail, MapPin, Info } from 'lucide-react';
import { profile } from '../data/portfolio';
import { Reveal, SectionHeading } from '../components/Section';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // No backend yet: the form intentionally does not claim to send anything.
    // When a backend is added, submit `form` here and show a real confirmation.
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    'Portfolio contact'
  )}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;

  return (
    <section id="contact" className="section-pad">
      <div className="container-section">
        <SectionHeading
          number="06"
          label="Contact"
          title="Let's work together"
          description="I'm open to junior developer roles, internships, and interesting projects."
        />

        <div className="mt-12 grid gap-6 sm:mt-16 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="card h-full p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-aubergine-700 dark:text-ice-100">Get in touch</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted dark:text-ice-200/75">
                The quickest way to reach me is by email. I'm also active on GitHub and LinkedIn.
              </p>
              <div className="mt-6 space-y-4">
                <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-sm link-accent">
                  <span className="icon-tile shrink-0">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 break-all">{profile.email}</span>
                </a>
                <a
                  href={`https://github.com/${profile.githubUsername}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm link-accent"
                >
                  <span className="icon-tile shrink-0">
                    <Github className="h-5 w-5" />
                  </span>
                  <span>github.com/{profile.githubUsername}</span>
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm link-accent">
                  <span className="icon-tile shrink-0">
                    <Linkedin className="h-5 w-5" />
                  </span>
                  <span>LinkedIn profile</span>
                </a>
                <p className="flex items-center gap-3 text-sm text-muted dark:text-ice-200/75">
                  <span className="icon-tile shrink-0">
                    <MapPin className="h-5 w-5" />
                  </span>
                  {profile.location}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="card h-full p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-aubergine-700 dark:text-ice-200">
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
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-aubergine-700 dark:text-ice-200">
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
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-aubergine-700 dark:text-ice-200">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about the role or project..."
                    className="input-field resize-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <a href={mailtoHref} className="btn-primary w-full sm:w-auto">
                    <Mail className="h-4 w-4" /> Send via Email
                  </a>
                </div>
                <div className="flex items-start gap-2 sm:col-span-2">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-marigold-600 dark:text-marigold-300" />
                  <p className="text-xs leading-relaxed text-muted dark:text-ice-200/60">
                    This form opens your email application with the message pre-filled. Direct form submission
                    will be added once the site has a backend.
                  </p>
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
