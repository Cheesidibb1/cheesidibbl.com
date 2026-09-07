import { Suspense } from "react";
import BootSequence from "@/components/boot-sequence";
import World from "@/components/world/world";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Suspense fallback={<BootSequence />}>
        <World />
      </Suspense>
    </main>
  );
}
