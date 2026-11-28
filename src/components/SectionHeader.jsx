import { Stage, BlurIn, Words } from './Motion';

/**
 * "01 —— about" kicker, a two-line display title whose second line can carry
 * the aurora accent, and an optional lead paragraph.
 */
export default function SectionHeader({ num, label, title, accent, lead, center = false, className = '' }) {
  return (
    <Stage className={`${center ? 'text-center mx-auto' : ''} ${className}`}>
      <BlurIn>
        <span className="kicker">
          <b>{num}</b>
          <i aria-hidden="true" />
          {label}
        </span>
      </BlurIn>
      <h2 className={`section-title mt-5 ${center ? 'mx-auto' : ''} max-w-3xl`}>
        <span className="block">
          <Words text={title} start={80} step={60} />
        </span>
        {accent && (
          // Faded in as one piece: a gradient clipped to text breaks across
          // separately transformed word masks.
          <BlurIn as="span" delay={240} className="block">
            <span className="text-aurora">{accent}</span>
          </BlurIn>
        )}
      </h2>
      {lead && (
        <BlurIn delay={300} as="p" className={`section-lead mt-5 ${center ? 'mx-auto' : ''}`}>
          {lead}
        </BlurIn>
      )}
    </Stage>
  );
}
