import Home from "./pages/Home";
import Certificates from "./pages/Certificates";
// BLOG: tire o comentário destas linhas (e das rotas abaixo) quando publicar o primeiro artigo.
// import Blog from "./pages/Blog";
// import BlogPost from "./pages/BlogPost";
// import { posts } from "./data/posts";

/*
  Rotas do site, pelo endereço da página. Os links entre páginas são <a> comuns,
  então cada página abre do zero (o vercel.json manda todo endereço para o index.html).
*/
function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  if (path === "/certificados") return <Certificates />;

  // BLOG:
  // if (path === "/blog") return <Blog />;
  // const post = posts.find((p) => path === `/blog/${p.slug}`);
  // if (post) return <BlogPost post={post} />;

  return <Home />;
}

export default App;
