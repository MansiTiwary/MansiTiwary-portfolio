import { publicAsset } from './publicAsset';
import { LearningOrbit } from './LearningOrbit';
import { SubjectCarousel } from './SubjectCarousel';
import categories from './skill-pages.json';

import { useState } from 'react';
import data from './reference-portfolio.json';

export const github = data.github.profile_url;
export const profiles = [
  ['CodeChef', 'https://www.codechef.com/users/mansi_kumari'],
  ['HackerRank', 'https://www.hackerrank.com/profile/mansikumari117'],
  ['LeetCode', 'https://leetcode.com/u/mansitiwary/'],
];

export function AdditionalSkills() {
  const [page, setPage] = useState(0);
  const { tab: category, title, skills } = categories[page];
  return (
    <>
    <div className="skills-deck" data-page={page}>
      <div className="deck-controls" role="group" aria-label="Skill categories">
        {categories.map(({ tab: name }, index) => <button type="button" key={name} aria-pressed={page === index} aria-controls="skill-page" onClick={() => setPage(index)}>{name}</button>)}
      </div>
      <div className="deck-stage" onPointerMove={(event) => {
        if (event.pointerType !== 'mouse') return;
        const stage = event.currentTarget;
        const bounds = stage.getBoundingClientRect();
        stage.style.setProperty('--pointer-x', String(2 * (event.clientX - bounds.left) / bounds.width - 1));
        stage.style.setProperty('--pointer-y', String(2 * (event.clientY - bounds.top) / bounds.height - 1));
      }} onPointerLeave={(event) => {
        event.currentTarget.style.removeProperty('--pointer-x');
        event.currentTarget.style.removeProperty('--pointer-y');
      }}><div className="deck-hover"><article id="skill-page" className="deck-page" key={category} aria-label={category}>
        <h4>{title}</h4>
        <ul className="deck-skills">
          {skills.map((skill) => <li key={skill.name} className="deck-skill">
            <img src={publicAsset(`/skill-icons/${skill.icon}.svg`)} width="38" height="38" alt="" />
            <div><strong>{skill.name}</strong><p>{skill.description}</p>
              {skill.badges.length > 0 && <ul className="skill-badges" data-icon={skill.icon}>
                {skill.badges.map((badge) => <li key={badge}>{badge}</li>)}
              </ul>}
            </div>
          </li>)}
        </ul>
      </article></div></div>
      <div className="deck-pager">
        <button type="button" aria-label="Previous skill category" onClick={() => setPage((page + categories.length - 1) % categories.length)}>←</button>
        <span aria-live="polite">{category} · {page + 1} / {categories.length}</span>
        <button type="button" aria-label="Next skill category" onClick={() => setPage((page + 1) % categories.length)}>→</button>
      </div>
    </div>
    <SubjectCarousel />
    <LearningOrbit />
    <section className="leadership-story" id="leadership" aria-labelledby="leadership-title">
          <h2 id="leadership-title">Leadership &amp; Responsibilities</h2>
          <ol className="leadership-timeline">
            <li><p className="metadata">2026 – present</p><h3>President · Student Council</h3><p>I represent student voices, coordinate with 9+ clubs and teams, and lead orientation for incoming students. I work with volunteers and college departments to schedule sessions, manage logistics and use student feedback to improve the next programme.</p></li>
            <li><p className="metadata">2025 – 2026</p><h3>Secretary · Literary Club</h3><p>I helped members bring literary and creative events to campus. For our Microsoft college event, I coordinated speakers, volunteers and student communication.</p></li>
            <li><h3>Prime Member · Cultural Club</h3><p>I worked alongside fellow council members to plan cultural activities and encouraged students to take part in campus events.</p></li>
          </ol>
        </section>
    </>
  );
}

export const linkedinProfile = 'https://www.linkedin.com/in/mansitiwary117/';






