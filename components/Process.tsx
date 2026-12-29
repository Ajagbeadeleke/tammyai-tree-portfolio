const STEPS = [
  ["Send your product", "Share a link or photos, who it is for, what the video should do and where it will run."],
  ["Pick a direction", "I come back with an idea. We settle the concept, script, look and deliverables before anything is made."],
  ["See the first cut", "I produce and edit the video, then send it over. One round of revisions is included."],
  ["Get the files", "You receive the approved cut in the formats we agreed, with usage confirmed in writing."],
];

/** Four fruit on one branch, in the order they ripen. */
export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-tint">
      <div className="wrap section">
        <h2 id="process-title" className="display h2">
          How <em>working</em> together goes
        </h2>
        <ol className="relative mt-10 grid gap-9 md:mt-16 md:grid-cols-4 md:gap-8">
          <span aria-hidden="true" className="absolute top-2 bottom-10 left-[27px] w-1 rounded-full bg-ink md:top-0 md:right-0 md:bottom-auto md:left-0 md:h-1 md:w-auto" />
          {STEPS.map(([title, body], i) => (
            <li key={title} className="relative grid grid-cols-[58px_1fr] gap-x-5 md:block">
              <span aria-hidden="true" className="ml-[27px] hidden h-9 w-[3px] bg-ink md:block" />
              <span
                aria-hidden="true"
                className="grid size-[58px] place-items-center rounded-full border-[5px] bg-white font-display text-2xl leading-none font-semibold text-deep"
                style={{ borderColor: i % 2 ? "#71C1E8" : "#013A80" }}
              >
                {i + 1}
              </span>
              <div className="md:mt-5">
                <h3 className="text-xl font-semibold tracking-[-0.01em] text-black">{title}</h3>
                <p className="mt-1.5 max-w-[34ch]">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
