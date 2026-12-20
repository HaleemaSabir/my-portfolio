import { GraduationCap, Target } from 'lucide-react';
import { about, education } from '../data/portfolio';
import { Reveal, SectionHeading } from '../components/Section';

export default function About() {
  const degree = education[0];

  return (
    <section id="about" className="section-pad">
      <div className="container-section">
        <SectionHeading
          label="About Me"
          title="A quick introduction"
          description="My background, what I enjoy working on, and where I'm headed."
        />

        <div className="mt-12 grid gap-6 sm:mt-14 lg:grid-cols-2">
          <Reveal>
            <div className="card h-full p-6 sm:p-8">
              <div className="icon-tile">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-aubergine-700 dark:text-ice-100">Background</h3>
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="mt-3 leading-relaxed text-muted dark:text-ice-200/75">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="card h-full p-6 sm:p-8">
              <div className="icon-tile">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-aubergine-700 dark:text-ice-100">Education</h3>
              <p className="mt-3 text-sm font-semibold text-aubergine-700 dark:text-ice-100">{degree.degree}</p>
              <p className="mt-1 text-sm text-muted dark:text-ice-200/70">{degree.school}</p>
              <p className="mt-1 text-sm font-medium text-marigold-600 dark:text-marigold-300">{degree.detail}</p>
              <h3 className="mt-6 text-lg font-semibold text-aubergine-700 dark:text-ice-100">Interests</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {about.interests.map((interest) => (
                  <span key={interest} className="chip">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
