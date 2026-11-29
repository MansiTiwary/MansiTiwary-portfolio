import { publicAsset } from './publicAsset';
import { ImpactMatrix } from './ImpactMatrix';
import { MemoryGallery } from './MemoryGallery';
import { ContactForm, SignalFooter } from './SignalContact';
import { ProjectCards } from './ProjectUniverse';
import { NetworkDashboard } from './NetworkDashboard';
import { CredentialVault } from './CredentialVault';
import { AchievementHall } from './AchievementHall';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { VantaRiftLandingPage } from '@designcodeio/threeui';
import '@designcodeio/threeui/style.css';
import { AdditionalSkills } from './PortfolioDetails';
import './portfolio.css';
import { RoleSequence } from './RoleSequence';


const education = [
  ['B.Tech in Artificial Intelligence & Data Science', 'Technocrats Institute of Technology, Bhopal', '2023–2027', '8.04 CGPA'],
  ['Higher Secondary School', 'St. Francis School, Ranchi', '2020–2022', '72%', 'CISCE · Indian School Certificate (ISC)'],
  ['Secondary School', 'St. Francis School, Ranchi', '2008–2020', '85%', 'CISCE · Indian Certificate of Secondary Education (ICSE)'],
];

export function Scene() {
  return (
    <div className="shader-frame">
      <VantaRiftLandingPage />
    </div>
  );
}

function Education() {
  return (
      <section className="leadership-story" id="education" aria-labelledby="education-title">
        <h2 id="education-title">Education</h2>
        <ol className="leadership-timeline">
          {education.map(([degree, school, years, grade, board]) => (
            <li key={degree}>
              <p className="metadata">{years}</p>
              <h3><strong>{degree}</strong></h3>
              {board && <p>Board: {board}</p>}
              <p>{school}</p>
              <p>{board ? 'Percentage: ' : ''}{grade}</p>
            </li>
          ))}
        </ol>
        <div className="actions"><a className="button" href={publicAsset('/mansi-kumari-resume.pdf')}>View résumé (PDF) <span>↗</span></a><a className="button" href={publicAsset('/mansi-kumari-resume.pdf')} download>Download résumé <span aria-hidden="true">↓</span></a></div>
      </section>
  );
}

function Skills() {
  return (
      <section id="skills" aria-labelledby="skills-title">
        <h2 id="skills-title">Technical Skills</h2>
        <AdditionalSkills />
      </section>
  );
}

function AboutMe() {
  return <div className="about-profile">
    <figure className="about-portrait"><img src={publicAsset('/mansi-tiwary.jpeg')} width="1200" height="1600" loading="lazy" alt="Mansi Tiwary on campus at Technocrats Institute of Technology" /></figure>
    <div className="about-bio">
      <h2>About me</h2>
      <p>Hi, I’m <strong>Mansi Tiwary</strong>, a final-year Computer Science Engineering student specializing in Artificial Intelligence and Data Science at Technocrats Institute of Technology.</p>
      <p>My travel planner began with a question: could one request bring flights, hotels and a day-by-day itinerary together? I built a team of AI agents to share that work. In my campus assistant, I used retrieval and function calling to help students find academic information through a conversation.</p>
      <p>Java is where I practise breaking a difficult problem into smaller pieces. Over 2,000 CodeChef problems and 4★ HackerRank ratings later, I still enjoy finding a simpler solution.</p>
      <p>I’d love to collaborate on generative AI applications, especially projects that give people a practical reason to use them.</p>

    </div>
  </div>;
}

const panels: Record<string, ReactNode> = {
  honours: <AchievementHall />,
  about: <AboutMe />,
  roles: <RoleSequence />,
  education: <Education />,
  skills: <Skills />,
  projects: <ProjectCards />,
  recognition: <CredentialVault />,
  memories: <MemoryGallery />,
  activity: <ImpactMatrix />,
  network: <NetworkDashboard />,
  contact: <ContactForm />,
  footer: <SignalFooter />,
};

for (const panel of document.querySelectorAll<HTMLElement>('[data-portfolio]')) {
  createRoot(panel).render(panels[panel.dataset.portfolio!]);
}

const root = document.getElementById('root');
if (root) createRoot(root).render(<Scene />);








