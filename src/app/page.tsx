import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="w">
          <div id="kn">
            <Experience />
          </div>
          <div id="da">
            <Projects />
          </div>
          <div id="hv">
            <Education />
          </div>
          <div id="lh">
            <Contact />
          </div>
        </div>
      </main>
    </>
  );
}
