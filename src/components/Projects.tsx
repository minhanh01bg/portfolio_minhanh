"use client";

import Image from "next/image";
import Rich from "@/components/Rich";
import { useLanguage } from "@/contexts/LanguageContext";
import { featuredProject, sideProjects } from "@/lib/content";

/** ccgram là hành tinh lớn, các dự án còn lại là những hành tinh nhỏ bên dưới. */
export default function Projects() {
  const { dict } = useLanguage();
  const copy = dict.projects;
  const featured = copy.items.ccgram;

  return (
    <section id="da">
      <h2>{copy.title}</h2>
      <div className="main">
        <Image alt="" src={featuredProject.image} width={900} height={900} unoptimized />
        <div className="p">
          <h4>{featuredProject.name}</h4>
          <p className="when">
            {featuredProject.from} – {dict.experience.present}
          </p>
          <p style={{ marginTop: 10 }}>{featured.summary}</p>
          <p className="tech" style={{ marginTop: 10 }}>
            {featuredProject.tech}
          </p>
          <ul>
            {featured.bullets.map((bullet) => (
              <li key={bullet}>
                <Rich text={bullet} />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="moons">
        {sideProjects.map((project) => (
          <div key={project.id} className="p">
            <Image alt="" src={project.image} width={480} height={480} unoptimized />
            <h4>{project.href ? <a href={project.href}>{project.name}</a> : project.name}</h4>
            <p>{copy.items[project.id].summary}</p>
            <p className="tech">{project.tech}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
