import { publicAsset } from './publicAsset';
import { useEffect, useRef, useState } from 'react';
import './subjects.css';

const subjects = [
  { id: 'oop', name: 'Object-Oriented Programming (OOP)', tagline: 'Building logic. Designing solutions.', description: 'I enjoy transforming complex problems into structured, reusable, and scalable solutions through object-oriented programming.', badges: ['Java', 'Classes & Objects', 'Encapsulation', 'Inheritance', 'Polymorphism', 'Abstraction'] },
  { id: 'dbms', name: 'Database Management Systems (DBMS)', tagline: 'Connecting data. Creating structure.', description: 'I enjoy designing efficient databases, understanding relationships between data, and transforming information into meaningful insights.', badges: ['SQL', 'MySQL', 'Database Design', 'Normalization', 'ER Models', 'Joins'] },
  { id: 'sap', name: 'SAP ABAP', tagline: 'Where code meets enterprise.', description: 'I enjoy understanding enterprise business processes and developing structured backend solutions using classical ABAP and modern ABAP Cloud technologies.', badges: ['SAP GUI', 'ABAP Cloud', 'Eclipse ADT', 'CDS Views', 'RAP', 'ALV Reports'] },
];

function SubjectArt({ id }: { id: string }) {
  return <div className={'sub-art art-' + id} aria-hidden="true">
    <div className="sub-grid" />
    <div className="sub-network">{[0, 1, 2, 3].map(i => <i key={i}><b /></i>)}</div>
    {id === 'oop' && <>
      <code>class Model extends Entity</code><code>model.resolve()</code>
      <div className="sub-cubes">{[0, 1, 2].map(i => <i key={i}>{[0, 1, 2, 3, 4, 5].map(face => <b key={face} />)}</i>)}</div>
      <img src={publicAsset('/skill-icons/java.svg')} alt="" />
    </>}
    {id === 'dbms' && <div className="sub-cylinder"><i /><i /><i /></div>}
    {id === 'sap' && <><div className="sub-chip"><img src={publicAsset('/skill-icons/sap.svg')} alt="" /></div><div className="sub-terminals"><i /><i /><i /></div></>}
  </div>;
}

export function SubjectCarousel() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true);
  const section = useRef<HTMLElement>(null);
  const touch = useRef<[number, number] | null>(null);
  useEffect(() => {
    const pref = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(pref.matches);
    update();
    pref.addEventListener('change', update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(section.current!);
    return () => { observer.disconnect(); pref.removeEventListener('change', update); };
  }, []);
  const wrap = (index: number) => (index + subjects.length) % subjects.length;
  function choose(index: number) { setPaused(true); setActive(wrap(index)); }
  const running = visible && !hover && !paused && !reduced;
  return <section ref={section} className="subject-show" data-visible={visible} aria-labelledby="subjects-title" aria-roledescription="carousel"
    tabIndex={0} onFocusCapture={event => { if (!event.target.closest('[data-rotation-control]')) setPaused(true); }} onKeyDown={event => {
      if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
        event.preventDefault();
        choose(event.key === 'Home' ? 0 : event.key === 'End' ? 2 : active + (event.key === 'ArrowRight' ? 1 : -1));
      }
    }}>
    <header className="sub-heading"><small>MY FAVOURITE SUBJECTS</small><h3 id="subjects-title">THE CONCEPTS THAT DRIVE ME</h3><p>Three technical foundations that shape the way I think, code, and build.</p></header>
    <div className="sub-stage" onPointerEnter={e => setHover(e.pointerType === 'mouse')} onPointerLeave={() => setHover(false)}
      onTouchStart={e => { touch.current = [e.touches[0].clientX, e.touches[0].clientY]; setPaused(true); }}
      onTouchCancel={() => { touch.current = null; }}
      onTouchEnd={e => {
        if (!touch.current) return;
        const dx = e.changedTouches[0].clientX - touch.current[0];
        const dy = e.changedTouches[0].clientY - touch.current[1];
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) choose(active + (dx < 0 ? 1 : -1));
        touch.current = null;
      }}>
      {subjects.map((subject, i) => <article key={subject.id} className={'sub-slide sub-' + subject.id}
        data-position={i === active ? 'center' : i === wrap(active - 1) ? 'left' : 'right'} aria-hidden={i !== active}
        onPointerDown={() => setPaused(true)}
        onPointerMove={e => {
          if (i !== active || e.pointerType !== 'mouse') return;
          const rect = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty('--tilt', ((e.clientX - rect.left) / rect.width * 4 - 2) + 'deg');
        }} onPointerLeave={e => e.currentTarget.style.removeProperty('--tilt')}>
        <div className="sub-surface"><SubjectArt id={subject.id} /><div className="sub-copy">
          <small>0{i + 1} / 03</small><h4>{subject.name}</h4><strong>{subject.tagline}</strong>
          <p>{subject.description}</p><ul>{subject.badges.map(badge => <li key={badge}>{badge}</li>)}</ul>
        </div></div>
      </article>)}
    </div>
    <div className="sub-controls"><button onClick={() => choose(active - 1)} aria-label="Previous subject">←</button>
      {subjects.map((s,i) => <button key={s.id} className="sub-dot" aria-label={s.name} aria-pressed={i === active} onClick={() => choose(i)} />)}
      <button onClick={() => choose(active + 1)} aria-label="Next subject">→</button>
      {!reduced && <button data-rotation-control onClick={() => setPaused(value => !value)} aria-label={paused ? 'Resume automatic rotation' : 'Pause automatic rotation'}>{paused ? 'Play' : 'Pause'}</button>}
    </div>
    <div className="sub-progress" aria-hidden="true"><i key={active} style={{ animationPlayState: running ? 'running' : 'paused' }} onAnimationEnd={() => setActive(wrap(active + 1))} /></div>
  </section>;
}
