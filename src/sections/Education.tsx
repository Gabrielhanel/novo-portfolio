import { certificates } from "../data/certificates";

const courses = [
  { name: "Inteligência Artificial e Big Data", value: "ATITUS, 400 h" },
  { name: "Soluções Full Stack", value: "ATITUS, 400 h" },
  { name: "Aplicações Júnior", value: "ATITUS, 400 h" },
  { name: "Engenharia de Software", value: "ATITUS, 400 h" },
  { name: "Arquitetura de Soluções em Cloud", value: "ATITUS, 400 h" },
  { name: "Hardware e Computação Distribuída", value: "ATITUS, 400 h" },
  { name: "Testes com Selenium e Java", value: "Udemy, 2026" },
  { name: "AWS Cloud Foundations", value: "AWS Academy, 20 h" },
];

export default function Education() {
  return (
    <section className="section" id="formacao" aria-labelledby="form-h">
      <div className="wrap grid grid--top">
        <div className="span-5 stack-6">
          <div className="section-head">
            <h2 id="form-h">
              Ciência da Computação na ATITUS.{" "}
              <span className="muted">7º semestre, conclusão em dezembro de 2027.</span>
            </h2>
          </div>
          <ul className="rows rows--spec">
            {courses.map((course) => (
              <li key={course.name}>
                <span className="rows__name">{course.name}</span>
                <span className="rows__value">{course.value}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="span-6 start-7">
          <a className="frame frame--photo" href="/certificados">
            <img
              className="frame__img"
              src="/img/cert-fullstack.webp"
              srcSet="/img/cert-fullstack-700.webp 700w, /img/cert-fullstack.webp 1400w"
              sizes="(min-width: 1024px) 45vw, 90vw"
              alt="Certificado de Desenvolvimento de Soluções Full Stack emitido pela ATITUS em nome de Gabriel Hanel"
              width="1400"
              height="985"
              loading="lazy"
            />
          </a>
          <a className="link certs-link" href="/certificados">
            Ver os {certificates.length} certificados
          </a>
        </div>
      </div>
    </section>
  );
}
