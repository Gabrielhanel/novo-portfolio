const repo = "https://github.com/Gabrielhanel/naco";

export default function Naco() {
  return (
    <section className="section" id="naco" aria-labelledby="naco-h">
      <div className="wrap grid grid--top">
        <div className="span-5 stack-6">
          <div className="section-head">
            <h2 id="naco-h">NɅCO: app de pedidos de comida, em andamento</h2>
            <p>
              Um projeto aberto, inspirado nos apps de delivery, para praticar engenharia de software do começo ao fim:
              um app em React Native para quem pede, um painel web para o restaurante e uma API em Node.js.
            </p>
            <p>
              O objetivo é evoluir aos poucos a arquitetura, os testes e a segurança. O projeto ainda está em
              desenvolvimento e os pedidos são só demonstrativos.
            </p>
          </div>
          <a className="link" href={repo}>Acompanhar o NɅCO no GitHub</a>
        </div>
        <div className="span-6 start-7">
          <a className="frame frame--photo" href={repo}>
            <img
              className="frame__img"
              src="/img/naco-1000.webp"
              srcSet="/img/naco-560.webp 560w, /img/naco-1000.webp 1000w"
              sizes="(min-width: 1024px) 45vw, 90vw"
              alt="Quadro de marca do NɅCO: logo, paleta, tipografia, ícones e duas telas do app"
              width="1000"
              height="1000"
              loading="lazy"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
