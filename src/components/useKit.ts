import { useEffect } from "react";

/*
  O visual do site vem de um kit em public/assets (system.css, motion.css e os scripts).
  Os scripts procuram os elementos da página quando rodam, então eles só podem ser carregados
  depois que o React desenhou a página: é isso que este hook faz, uma vez por página.

  system.js: menu do celular, mega menu e o restante do sistema.
  motion/motion.js: entrada do hero e as microanimações de hover.
  layout/layout.js: alturas de seção (só na página inicial).
  A seção de apps (data-moment) carrega sozinha o próprio script.
*/

const loaded = new Set<string>();

export function useKit(scripts: string[] = []) {
  const key = scripts.join(",");
  useEffect(() => {
    for (const src of ["/assets/system.js", "/assets/motion/motion.js", ...key.split(",").filter(Boolean)]) {
      if (loaded.has(src)) continue;
      loaded.add(src);
      const el = document.createElement("script");
      el.type = "module";
      el.src = src;
      document.body.appendChild(el);
    }
  }, [key]);
}

/** Título e descrição de cada página, para a aba e para o Google. */
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
}
