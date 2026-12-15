import type { CSSProperties } from "react";
import { aiProjects } from "../data/projects";

/*
  Projetos com IA: uma grade de dois por linha. Um projeto novo é um item a mais em
  src/data/projects.ts; com 3 ou 4 a seção passa a ter duas telas de altura.
  Ao adicionar projetos, revise o título e a frase abaixo.
*/
export default function AiProjects() {
  const height = { "--h": aiProjects.length > 2 ? 2 : 1 } as CSSProperties;

  return (
    <section className="section" id="ia" style={height} aria-labelledby="ia-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="ia-h">Jarvis e JobInsight: projetos com IA e vibe coding</h2>
          <p>Dois projetos em Python em que usei IA para programar e treinar engenharia de prompt.</p>
        </div>
        <div className="grid">
          {aiProjects.map((project) => (
            <a className="tile tile--wide span-6" href={project.href} key={project.title}>
              <div className="tile__media">
                <img
                  src={project.image.src}
                  srcSet={`${project.image.small} ${project.image.smallWidth}w, ${project.image.src} ${project.image.width}w`}
                  sizes="(min-width: 1024px) 45vw, 90vw"
                  alt={project.image.alt}
                  width={project.image.width}
                  height={project.image.height}
                  loading="lazy"
                />
              </div>
              <div className="tile__head">
                <h3>{project.title}</h3>
                <span className="tile__price">{project.language}</span>
              </div>
              <p>{project.description}</p>
              <span className="link">{project.linkLabel}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
