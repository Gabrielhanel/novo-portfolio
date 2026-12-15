import { posts } from "../data/posts";

/*
  MODELO: a seção do blog na página inicial. Ainda não é usada: ela está comentada em
  src/pages/Home.tsx e só aparece no site quando você tirar esse comentário.
  Mostra os 3 artigos mais recentes de src/data/posts.ts e a capa do mais novo.
*/
export default function BlogSection() {
  const latest = posts.slice(0, 3);
  if (latest.length === 0) return null;
  const [first] = latest;

  return (
    <section className="section" id="blog" aria-labelledby="blog-h">
      <div className="wrap grid grid--top">
        <div className="span-5 stack-6">
          <div className="section-head">
            <h2 id="blog-h">Blog sobre arquitetura de software</h2>
            <p>UMA FRASE SOBRE O QUE VOCÊ ESCREVE NO BLOG.</p>
          </div>
          <ul className="rows">
            {latest.map((post) => (
              <li key={post.slug}>
                <a className="rows__name" href={`/blog/${post.slug}`}>{post.title}</a>
                <p>{post.summary}</p>
                <span className="rows__value">{post.readingTime}</span>
              </li>
            ))}
          </ul>
          <a className="link" href="/blog">Ver todos os artigos</a>
        </div>
        {first.cover && (
          <div className="span-6 start-7">
            <a className="frame frame--photo" href={`/blog/${first.slug}`}>
              <img className="frame__img" src={first.cover.src} alt={first.cover.alt} width="1200" height="675" loading="lazy" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
