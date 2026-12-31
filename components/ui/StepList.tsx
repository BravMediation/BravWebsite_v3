type Step = { title: string; body: string };

export default function StepList({ steps }: { steps: Step[] }) {
  return (
    <ol className="flex flex-col gap-8">
      {steps.map((step, i) => (
        <li key={step.title} className="flex gap-6">
          <span aria-hidden className="type-heading text-(--tone-accent) w-10 shrink-0">{i + 1}</span>
          <div>
            <h3 className="type-title mb-1">{step.title}</h3>
            <p className="type-body">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
