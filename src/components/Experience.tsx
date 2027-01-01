"use client";

import { CSSProperties, useEffect, useRef } from "react";
import Rich from "@/components/Rich";
import ToolSystem from "@/components/ToolSystem";
import { useLanguage } from "@/contexts/LanguageContext";
import { jobs, type ProjectData } from "@/lib/content";

type ProjectCopy = { name?: string; summary?: string; bullets?: string[] };
type JobCopy = { more?: string; projects: Record<string, ProjectCopy> };

function Project({ data, copy }: { data: ProjectData; copy: ProjectCopy }) {
  return (
    <div className="p">
      {copy.name && <h4>{data.href ? <a href={data.href}>{copy.name}</a> : copy.name}</h4>}
      {copy.summary && <p>{copy.summary}</p>}
      {data.tech && <p className="tech">{data.tech}</p>}
      {data.tools && <ToolSystem />}
      {copy.bullets && (
        <ul>
          {copy.bullets.map((bullet) => (
            <li key={bullet}>
              <Rich text={bullet} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Các công ty là những ngôi sao nối thành chòm, đường nối sáng dần theo cuộn. */
export default function Experience() {
  const { lang, dict } = useLanguage();
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const items = [...list.querySelectorAll<HTMLElement>(".job")];
    const [base, lit] = [...list.querySelectorAll<SVGPathElement>(":scope > svg path")];
    let points: [number, number][] = [];
    let length = 0;

    const light = () => {
      const front = window.innerHeight * 0.62 - list.getBoundingClientRect().top;
      let drawn = 0;
      points.forEach(([x, y], i) => {
        items[i].classList.toggle("hot", front > y);
        if (!i) return;
        const [px, py] = points[i - 1];
        const k = Math.max(0, Math.min(1, (front - py) / (y - py)));
        drawn += k * Math.hypot(x - px, y - py);
      });
      lit.style.strokeDashoffset = String(length - drawn);
    };

    const wire = () => {
      const origin = list.getBoundingClientRect();
      points = items.map((item) => {
        const r = item.querySelector(".node")!.getBoundingClientRect();
        return [r.left - origin.left, r.top - origin.top];
      });
      const d = "M" + points.map((p) => p.join(" ")).join("L");
      base.setAttribute("d", d);
      lit.setAttribute("d", d);
      length = lit.getTotalLength();
      lit.style.strokeDasharray = String(length);
      light();
    };

    const observer = new ResizeObserver(wire);
    observer.observe(list);
    window.addEventListener("scroll", light, { passive: true });
    window.addEventListener("resize", wire);
    list.addEventListener("toggle", wire, true);
    wire();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", light);
      window.removeEventListener("resize", wire);
      list.removeEventListener("toggle", wire, true);
    };
  }, [lang]);

  return (
    <section id="kn" style={{ paddingTop: 40 }}>
      <h2>{dict.experience.title}</h2>
      <div className="jobs" ref={listRef}>
        <svg aria-hidden="true">
          <path />
          <path className="lit" />
        </svg>
        {jobs.map((job) => {
          const copy: JobCopy = dict.experience.jobs[job.id];
          return (
            <div key={job.id} className="job" style={{ "--x": `${job.x}px` } as CSSProperties}>
              <span className="node">
                <i />
              </span>
              <div className="co">
                <h3>{job.company}</h3>
                <p className="when">
                  {job.from} – {job.to ?? dict.experience.present}
                  <br />
                  {job.role}
                </p>
              </div>
              <div>
                {job.projects.map((project) => (
                  <Project key={project.id} data={project} copy={copy.projects[project.id]} />
                ))}
                {job.more && (
                  <details>
                    <summary>{copy.more}</summary>
                    {job.more.map((project) => (
                      <Project key={project.id} data={project} copy={copy.projects[project.id]} />
                    ))}
                  </details>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
