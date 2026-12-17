const stages = [
  ['B', 'Business Strategy', 'Market entry, feasibility, investment planning'],
  ['A', 'Assessment', 'Location, due diligence, approvals, risk'],
  ['S', 'Setup', 'Factory design, construction, recruitment, suppliers'],
  ['E', 'Execution', 'Commissioning, operational stabilisation and handover'],
] as const;

export function BaseFramework() {
  return (
    <section id="base-framework" aria-labelledby="base-title" className="bg-surface-subtle pt-[110px] pb-20 text-ink-primary">
      <div className="mx-auto max-w-[1700px] px-page">
        <h2 id="base-title" className="mb-12 text-4xl font-medium tracking-[-0.045em] [@media(min-width:810px)]:text-5xl [@media(min-width:1200px)]:text-7xl">
          The BASE Framework
        </h2>
        <div aria-hidden="true" className="hidden grid-cols-[10%_36%_1fr] pb-4 text-sm uppercase tracking-[0.12em] text-ink-secondary [@media(min-width:1200px)]:grid">
          <span /><span>Principle</span><span>Deliverables</span>
        </div>
        <dl className="divide-y divide-black/20 border-y border-black/20">
          {stages.map(([letter, title, description]) => (
            <div key={letter} className="grid items-center gap-y-2 py-7 [@media(min-width:810px)]:grid-cols-[46%_1fr] [@media(min-width:1200px)]:py-10">
              <dt className="flex items-center gap-4 text-2xl font-medium tracking-tight [@media(min-width:810px)]:gap-0 [@media(min-width:1200px)]:text-4xl">
                <span className="w-10 text-5xl leading-none text-accent [@media(min-width:810px)]:w-[21.74%] [@media(min-width:1200px)]:text-7xl" aria-hidden="true">{letter}</span>
                <span>{title}</span>
              </dt>
              <dd className="pl-14 leading-relaxed text-ink-secondary [@media(min-width:810px)]:pl-0 [@media(min-width:1200px)]:text-xl">{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
