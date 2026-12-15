import { useEffect, useRef, useState } from "react";

/*
  Um teste automatizado rodando no hero.
  Primeira rodada: o último passo falha. O seletor é corrigido e a segunda rodada passa inteira.
  Depois repete. Com "reduzir movimento" ligado, mostra só o resultado final, parado.
  Pausa quando o painel sai da tela.
*/

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

type Status = "idle" | "run" | "pass" | "fail";

const steps = [
  { text: "abre a tela de login", ms: 318 },
  { text: "preenche e-mail e senha", ms: 204 },
  { text: "recebe status 200 da API /auth", ms: 126 },
  { text: "mostra o carro no carrinho", ms: 412 },
];
const failMessage = 'esperava 1 item em [data-testid="cart-item"], encontrou 0';

type State = { statuses: Status[]; attempt: 1 | 2; summary: "fail" | "pass" | null; fixed: boolean };

const initial = (attempt: 1 | 2): State => ({ statuses: steps.map(() => "idle"), attempt, summary: null, fixed: attempt === 2 });
const finalState: State = { statuses: steps.map(() => "pass"), attempt: 2, summary: "pass", fixed: true };

/* A sequência inteira como uma lista de (espera em ms, mudança no estado). */
function buildTimeline(): [number, (s: State) => State][] {
  const t: [number, (s: State) => State][] = [];
  const set = (i: number, status: Status) => (s: State) => {
    const statuses = [...s.statuses];
    statuses[i] = status;
    return { ...s, statuses };
  };
  const run = (attempt: 1 | 2) => {
    t.push([500, () => initial(attempt)]);
    steps.forEach((step, i) => {
      t.push([260, set(i, "run")]);
      const fails = attempt === 1 && i === steps.length - 1;
      t.push([Math.max(380, step.ms * 1.4), set(i, fails ? "fail" : "pass")]);
    });
    t.push([350, (s) => ({ ...s, summary: attempt === 1 ? "fail" : "pass" })]);
  };
  run(1);
  t.push([1500, (s) => ({ ...s, fixed: true })]);
  t.push([1500, (s) => s]);
  run(2);
  t.push([3800, (s) => s]);
  return t;
}

export default function TestRunner() {
  const reduce = prefersReducedMotion();
  const [state, setState] = useState<State>(reduce ? finalState : initial(1));
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduce) return;
    const timeline = buildTimeline();
    let i = 0;
    let timer: number | undefined;
    let visible = true;

    const tick = () => {
      if (!visible) return;
      const [wait, change] = timeline[i];
      timer = window.setTimeout(() => {
        setState(change);
        i = (i + 1) % timeline.length;
        tick();
      }, wait);
    };

    const io =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) => {
            const was = visible;
            visible = entry.isIntersecting && !document.hidden;
            if (visible && !was) tick();
            if (!visible) window.clearTimeout(timer);
          });
    if (io && ref.current) io.observe(ref.current);
    tick();
    return () => {
      window.clearTimeout(timer);
      io?.disconnect();
    };
  }, [reduce]);

  const passing = state.statuses.filter((s) => s === "pass").length;
  const failing = state.statuses.filter((s) => s === "fail").length;
  const total = steps.reduce((sum, s) => sum + s.ms, 0);

  return (
    <div className="runner" ref={ref} role="img" aria-label="Um teste automatizado de login e carrinho rodando: quatro passos, todos passando.">
      <div className="runner__bar" aria-hidden="true">
        <span className="runner__dots"><i /><i /><i /></span>
        <span className="runner__file">carrinho.cy.ts</span>
        <span className={`runner__badge runner__badge--${state.summary ?? "run"}`}>
          {state.summary === "pass" ? "passou" : state.summary === "fail" ? "falhou" : "rodando"}
        </span>
      </div>
      <div className="runner__body" aria-hidden="true">
        <p className="runner__cmd">
          <span className="runner__prompt">$</span> npx cypress run --spec carrinho.cy.ts
          {state.attempt === 2 && <span className="runner__retry"> · 2ª rodada</span>}
        </p>
        <p className="runner__suite">Login e carrinho</p>
        <ul className="runner__steps">
          {steps.map((step, i) => {
            const status = state.statuses[i];
            return (
              <li key={step.text} className={`runner__step is-${status}`}>
                <span className="runner__icon">{status === "pass" ? "✓" : status === "fail" ? "✕" : ""}</span>
                <span className="runner__text">{step.text}</span>
                {(status === "pass" || status === "fail") && <span className="runner__ms">{step.ms}ms</span>}
              </li>
            );
          })}
        </ul>
        {state.statuses[steps.length - 1] === "fail" && <p className="runner__error">AssertionError: {failMessage}</p>}
        {state.fixed && state.summary !== "pass" && <p className="runner__fix">seletor corrigido no carrinho, rodando de novo</p>}
        <p className={`runner__summary ${state.summary ? "is-shown" : ""}`}>
          {state.summary === "fail" && (
            <>
              <span className="is-pass">{passing} passando</span> <span className="is-fail">{failing} falhando</span>
            </>
          )}
          {state.summary === "pass" && (
            <>
              <span className="is-pass">{passing} passando</span> <span className="runner__time">({(total / 1000).toFixed(1)}s)</span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
