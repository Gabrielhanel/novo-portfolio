const items = [
  { name: "Testes de interface", text: "Selenium, Cucumber e JUnit em Java; Cypress em JavaScript." },
  { name: "Testes de API", text: "Validação de respostas com RestAssured e coleções no Postman." },
  { name: "Cenários em BDD", text: "Casos escritos em Gherkin antes da automação." },
  { name: "Gestão de bugs", text: "Registro, acompanhamento e documentação no ALM Octane." },
  { name: "Estudando agora", text: "React Native com TypeScript, Kotlin, Clean Code e arquitetura de software." },
];

export default function Experience() {
  return (
    <section className="section" id="experiencia" aria-labelledby="exp-h">
      <div className="wrap grid grid--top">
        <div className="span-5 stack-6">
          <div className="section-head">
            <h2 id="exp-h">
              QA Automation na Spread. <span className="muted">Remoto, desde janeiro de 2026.</span>
            </h2>
            <p>Automação de testes de Web e de API, do cenário escrito em Gherkin até o bug registrado.</p>
          </div>
        </div>
        <div className="span-6 start-7">
          <ul className="rows">
            {items.map((item) => (
              <li key={item.name}>
                <span className="rows__name">{item.name}</span>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
