import type { Metadata } from "next";
import { TreeArt } from "@/components/TreeArt";

export const metadata: Metadata = { title: "Page not found | TammyAI Creative" };

export default function NotFound() {
  return (
    <main id="main" className="wrap hero !pt-10 lg:!pt-0">
      <div>
        <h1 className="display">
          This <em>fruit</em> already fell.
        </h1>
        <p className="mt-5 max-w-[38ch] text-lg">The page you wanted isn&rsquo;t here. It may have been renamed or picked. The rest of the tree is fine.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="/" className="btn btn-solid">
            Back to the tree
          </a>
          <a href="/#work" className="btn btn-line">
            See all the work
          </a>
        </div>
      </div>
      <div className="tree-col">
        <div className="stage">
          <TreeArt />
          <span
            aria-hidden="true"
            className="absolute top-[86%] left-[67%] block size-[9cqw] rounded-full border-[5px] border-deep bg-[radial-gradient(circle_at_32%_22%,#fff,#71C1E8_38%,#469ABF)]"
          />
        </div>
      </div>
    </main>
  );
}
