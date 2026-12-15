import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { useKit, usePageMeta } from "../components/useKit";
import { posts } from "../data/posts";

/*
  MODELO: a lista de artigos (/blog). Ainda não é usada: a rota está comentada em src/App.tsx.
*/
export default function Blog() {
  usePageMeta("Blog de Gabriel Hanel", "Blog de Gabriel Hanel sobre arquitetura de software.");
  useKit();

  return (
    <>
      <Nav skipTo="conteudo" />
      <main id="conteudo">
        <article className="post" aria-labelledby="blog-h">
          <div className="wrap">
            <header className="post__head">
              <h1 id="blog-h">Blog sobre arquitetura de software</h1>
              <p className="t-lead">Notas sobre arquitetura de software e sobre as decisões dos meus projetos.</p>
            </header>
            <ul className="rows post-list">
              {posts.map((post) => (
                <li key={post.slug}>
                  <a className="rows__name" href={`/blog/${post.slug}`}>{post.title}</a>
                  <p>{post.summary}</p>
                  <span className="rows__value">{post.readingTime}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
