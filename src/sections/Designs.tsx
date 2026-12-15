import { designs } from "../data/projects";

export default function Designs() {
  return (
    <section className="section" id="designs" aria-labelledby="des-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="des-h">Interfaces desenhadas no Figma</h2>
          <p>Um redesign de site e um app, cada um com o protótipo aberto para navegar.</p>
        </div>
        <div className="grid">
          {designs.map((design) => (
            <a className="card card--open span-6" href={design.figma} key={design.title}>
              <div className="shot">
                <img src={design.image} alt={design.alt} width="305" height="575" loading="lazy" />
              </div>
              <h3>{design.title}</h3>
              <span className="link">Abrir no Figma</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
