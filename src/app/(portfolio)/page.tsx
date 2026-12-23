import { About } from "@/sections/About";
import { Experience } from "@/sections/Experience";
import { Hero } from "@/sections/Hero";
import { Process } from "@/sections/Process";
import { Projects } from "@/sections/Projects";
import { Stack } from "@/sections/Stack";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Process />
      <Stack />
      <Experience />
    </>
  );
}
