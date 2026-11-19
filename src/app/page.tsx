import Link from "next/link";
import RotatingText from "@/components/win95/rotating-text";
import WindowFrame from "@/components/win95/window-frame";

const strengths = [
  "Product design and prototype thinking",
  "Full-stack experimentation with motion, systems, and interfaces",
  "Building practical tools that feel polished",
];

const interests = [
  "AI workflows",
  "Creative tooling",
  "Interactive systems",
  "Rapid prototyping",
  "Developer experience",
];

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-6 pb-12 pt-6 text-white md:px-8">
      <section className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-[#000080]">
            About me
          </p>
          <h1 className="max-w-2xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            I build digital (and physical) things that are{" "}
            <RotatingText words={["useful", "different", "delightful", "weird", "shiny"]} />
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-300">
            I’m Cheesidibbl, a designer and an engineer that enjoys creating projects that work well. I focus on
            building stuff that works, and I just want to expand my knowledge of tools and other systems. I explore
            new ideas and tools to create new thing to learn off and expand my portfolio.
          </p>

          <div className="mt-8 flex flex-wrap gap-5">
            <Link href="/projects" className="w95-btn w95-btn--default">
              View projects
            </Link>
            <Link href="/terminal" className="w95-btn">
              Open terminal
            </Link>
          </div>
        </div>
          <WindowFrame title="Profile">
            <div className="space-y-3 text-sm leading-7 text-zinc-300">
              <p>
                I enjoy building products that are shaped by my engineering, ambition, and experimentation.
              </p>
              <p>
                That means creating prototypes, refining the details, and making interfaces feel thoughtful rather
                than generic.
              </p>
              <p className="font-mono text-xs text-[#008000]">
                C:\&gt; status: online <span className="w95-blink">▮</span>
              </p>
            </div>
          </WindowFrame>
      </section>

      <section className="mt-20 grid gap-10 md:grid-cols-2">
          <WindowFrame title="What I care about" className="h-full">
            <ul className="space-y-4 text-base text-zinc-200">
              {strengths.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1 text-[#000080]" aria-hidden="true">
                    ★
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </WindowFrame>
          <WindowFrame title="Interests" className="h-full">
            <div className="flex flex-wrap gap-2">
              {interests.map((interest) => (
                <span
                  key={interest}
                  className="w95-pill"
                >
                  {interest}
                </span>
              ))}
            </div>
          </WindowFrame>
      </section>
    </main>
  );
}
