import { useEffect, useState } from 'react';

const heroLines = [
  'Aspiring SAP Consultant',
  'Artificial Intelligence and Data Science Engineer',
  'Learning SAP ABAP',
  'Exploring the future with SAP and AI',
  'Discovering what ABAP Cloud can do',
  'Exploring generative AI for business workflows',
  'Learning to connect SAP data with AI assistants',
  'Turning business questions into ABAP queries',
];

export function RoleSequence({ lines = heroLines, reducedText = 'Aspiring SAP Consultant · SAP ABAP & Generative AI' }) {
  const [text, setText] = useState('');
  const [fading, setFading] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: ReturnType<typeof setTimeout>;
    function start() {
      clearTimeout(timer);
      setFading(false);
      if (preference.matches) {
        setText(reducedText);
        return;
      }
      let index = 0;
      let length = 0;
      function type() {
        const line = lines[index];
        setText(line.slice(0, ++length));
        if (length < line.length) {
          timer = setTimeout(type, 45);
          return;
        }
        timer = setTimeout(() => {
          setFading(true);
          timer = setTimeout(() => {
            index = (index + 1) % lines.length;
            length = 0;
            setFading(false);
            type();
          }, 600);
        }, 2000);
      }
      type();
    }
    start();
    preference.addEventListener('change', start);
    return () => {
      clearTimeout(timer);
      preference.removeEventListener('change', start);
    };
  }, [lines, reducedText]);
  return <><span className="role-sizer" aria-hidden="true">{lines[1]}</span><span aria-hidden="true" className={fading ? 'role-text fading' : 'role-text'}>{text}</span><span className="role-accessible">{lines.join('. ')}.</span></>;
}
