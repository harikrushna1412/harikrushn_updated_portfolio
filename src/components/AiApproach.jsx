import { LuSparkles, LuUser, LuCloudSun, LuFileText, LuBrainCircuit, LuBot, LuBug, LuGauge, LuLightbulb, LuMessageSquareCode, LuTarget } from 'react-icons/lu';
import { Stage, Lift } from './Motion';
import SectionHeader from './SectionHeader';

/* AI shows up in two places: features users touch, and how the work gets done. */
const inProduct = [
  { Icon: LuSparkles, name: 'OpenAI API integration', body: 'Real-time content generation and personalised recommendations in live apps.' },
  { Icon: LuMessageSquareCode, name: 'Prompt engineering', body: 'Prompts shaped for useful, consistent output: itineraries with weather, clothing and transport details, not generic text.' },
  { Icon: LuTarget, name: 'Context management', body: 'What goes into each request is optimised, so AI features stay accurate, fast and affordable as they scale.' },
];

const inProcess = [
  { Icon: LuBug, name: 'AI-assisted debugging', body: 'Faster root-cause analysis on complex issues.' },
  { Icon: LuLightbulb, name: 'Architecture planning', body: 'Exploring options quickly before committing to one.' },
  { Icon: LuGauge, name: 'Faster, cleaner delivery', body: 'AI speeds up the analysis; the engineering judgement stays human.' },
];

/* The PhotoSpot AI Trip Planner, as a flow. */
const flow = [
  { Icon: LuUser, label: 'Traveller asks for a trip plan' },
  { Icon: LuCloudSun, label: 'App adds context: location, weather, preferences' },
  { Icon: LuBrainCircuit, label: 'OpenAI API · ChatGPT', hot: true },
  { Icon: LuFileText, label: 'Personalised itinerary: clothing, transport, timing' },
];

function Practice({ Icon, name, body, delay }) {
  return (
    <Lift delay={delay} as="li" className="flex gap-4 py-4">
      <span className="icon-tile !w-10 !h-10 shrink-0"><Icon size={18} aria-hidden="true" /></span>
      <div>
        <h4 className="text-[0.95rem] font-semibold text-ink">{name}</h4>
        <p className="mt-1 text-sm text-muted leading-relaxed">{body}</p>
      </div>
    </Lift>
  );
}

export default function AiApproach() {
  return (
    <section id="ai" className="section overflow-hidden">
      <div aria-hidden="true" className="blob w-[32rem] h-[32rem] top-1/3 -right-40 bg-violet/15" />
      <div className="container-x relative">
        <SectionHeader
          num="05"
          label="ai approach"
          title="AI in the product,"
          accent="and in the process."
          lead="Production experience integrating the OpenAI API into live apps, and an AI-assisted workflow that turns problems into shipped features faster."
        />

        <div className="mt-14 grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
          <Stage className="card p-6 md:p-8">
            <p className="mono text-xs text-faint"><span className="text-violet">●</span> in the product</p>
            <ul className="mt-2 divide-y divide-line-soft">
              {inProduct.map((p, i) => <Practice key={p.name} {...p} delay={i * 90} />)}
            </ul>
            <p className="mt-6 mono text-xs text-faint"><span className="text-teal">●</span> in the process</p>
            <ul className="mt-2 divide-y divide-line-soft">
              {inProcess.map((p, i) => <Practice key={p.name} {...p} delay={300 + i * 90} />)}
            </ul>
          </Stage>

          <Stage className="card p-6 md:p-8 flex flex-col">
            <div className="flex items-center gap-2">
              <LuBot className="text-violet" aria-hidden="true" />
              <p className="text-sm font-semibold text-ink">Case study · PhotoSpot AI Trip Planner</p>
            </div>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              How a request becomes a trip plan in production.
            </p>
            <ol className="mt-7 flex-1 flex flex-col justify-center" aria-label="AI Trip Planner flow">
              {flow.map(({ Icon, label, hot }, i) => (
                <li key={label}>
                  {i > 0 && <div className="flow-wire" style={{ '--wd': `${i * 0.5}s` }} aria-hidden="true" />}
                  <Lift delay={i * 120} className={`flow-node ${hot ? 'is-hot' : ''}`}>
                    <Icon className={hot ? 'text-violet' : 'text-sky'} aria-hidden="true" />
                    <span className={hot ? 'font-semibold text-ink' : ''}>{label}</span>
                  </Lift>
                </li>
              ))}
            </ol>
          </Stage>
        </div>
      </div>
    </section>
  );
}
