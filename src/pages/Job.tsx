import { img } from "../assets";
import { TLink } from "../components/Transition";
import { Eyebrow, Fade, Heading, MaskImage } from "../components/ui";

export const jobPath = "/careers/product-designer";

export function Job() {
  return (
    <article className="mx-auto max-w-[1500px] px-5 pb-24 pt-32 md:px-10">
      <TLink to="/careers" className="tlink">← Back to Careers</TLink>
      <header className="mt-10 grid items-end gap-9 md:grid-cols-[3fr_2fr]">
        <div>
          <Eyebrow>Fictional role · Applications closed</Eyebrow>
          <h1 className="t-xl my-6"><Heading as="span" scroll={false}>Product </Heading><span className="serif text-accent">Designer</span></h1>
          <p className="t-lead max-w-xl">Design the tools an analyst opens each morning. Your first challenge would be to help someone trace an unexpected number from a report back to its source.</p>
          <p className="mono mt-6">Software team · Remote · Full-time</p>
        </div>
        <MaskImage eager src={img.paper} alt="Folded paper study in warm light" className="aspect-[3/2] rounded-tr-[28%]" reveal="left" />
      </header>
      <div className="mt-16 grid gap-8 border-t py-10 hairline md:grid-cols-2">
        <Fade><h2 className="t-md mb-4">What you’d work on</h2>
          <ul className="list-disc space-y-3 pl-5">
            <li>Observe a reporting handoff and sketch where the analyst loses context.</li>
            <li>Prototype a way to inspect a figure, including what happens when a source is missing.</li>
            <li>Pair with an engineer to test the interaction with a keyboard and a small screen.</li>
          </ul>
        </Fade>
        <Fade delay={0.1}><h2 className="t-md mb-4">What you’d bring</h2>
          <p className="max-w-xl">Experience turning a complicated workflow into a usable interface. A relevant portfolio piece might show an early sketch, the feedback that changed it and the version that reached users.</p>
        </Fade>
      </div>
    </article>
  );
}
