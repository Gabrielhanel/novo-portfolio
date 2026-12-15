import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { useKit, usePageMeta } from "../components/useKit";
import type { Post } from "../data/posts";

/*
  MODELO: a página de um artigo (/blog/<slug>). Ainda não é usada: a rota está comentada em src/App.tsx.
  O texto de cada artigo fica em src/data/posts.ts.
*/
export default function BlogPost({ post }: { post: Post }) {
  usePageMeta(`${post.title} | Gabriel Hanel`, post.summary);
  useKit();

  return (
    <>
      <Nav skipTo="conteudo" />
      <main id="conteudo">
        <article className="post" aria-labelledby="post-h">
          <div className="wrap">
            <header className="post__head">
              <a className="link" href="/blog">Blog sobre arquitetura de software</a>
              <h1 id="post-h">{post.title}</h1>
              <p className="t-lead">{post.summary}</p>
              <p className="post__meta">
                Gabriel Hanel · {post.date} · {post.readingTime} de leitura
              </p>
            </header>
            {post.cover && (
              <figure className="post__cover">
                <img src={post.cover.src} alt={post.cover.alt} width="1200" height="675" />
              </figure>
            )}
            <div className="post__body">
              {post.body.map((section, i) => (
                <div className="post__section" key={i}>
                  {section.heading && <h2>{section.heading}</h2>}
                  {section.paragraphs.map((text, j) => (
                    <p key={j}>{text}</p>
                  ))}
                </div>
              ))}
            </div>
            <footer className="post__foot">
              {post.repo && <a className="link" href={post.repo}>O projeto no GitHub</a>}
              <a className="link" href="/blog">Todos os artigos</a>
            </footer>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
