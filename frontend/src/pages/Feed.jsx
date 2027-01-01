/* Feed do alô, uai: carrega posts, recebe novos posts e curtidas em tempo real e permite curtir */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { io } from "socket.io-client";
import { api, API_URL } from "../lib/api";
import { PAGE_SIZE, PRIMEIRA_PAGINA } from "../lib/anteciparFeed";
import { corDoAvatar, iniciais, separarHashtags, tempoRelativo } from "../lib/format";
import Icon from "../components/Icon";
import "./Feed.css";

/* Insere ou substitui um post mantendo a ordem do mais recente */
export function upsert(feed, post) {
  return feed.some((p) => p._id === post._id) ? feed.map((p) => (p._id === post._id ? post : p)) : [post, ...feed];
}

/* Junta a página seguinte ao fim do feed, sem repetir posts */
export function appendPage(feed, page) {
  const ids = new Set(feed.map((p) => p._id));
  return [...feed, ...page.filter((p) => !ids.has(p._id))];
}

/* Junta a primeira página ao feed sem perder as páginas já carregadas: posts novos no topo, os conhecidos atualizados no lugar */
export function mergeFirstPage(feed, page) {
  return [...page].reverse().reduce((f, p) => upsert(f, p), feed);
}

/* Proporção guardada na publicação: o lugar da foto já nasce em pé ou deitado. Sem as medidas (publicação antiga), vale o quadrado do CSS (#148) */
const formaDaFoto = ({ image_width: largura, image_height: altura }) =>
  (largura > 0 && altura > 0 ? { "--forma": `${largura} / ${altura}` } : undefined);

/* Foto do post; se o arquivo não vier (o servidor gratuito perde as fotos ao reiniciar), um aviso ocupa o mesmo espaço (#146) */
function Foto({ post }) {
  const [falhou, setFalhou] = useState(false);
  if (falhou) {
    return (
      <div className="photo sem-foto" style={formaDaFoto(post)}>
        <Icon name="image" size={32} />
        <p>Esta foto não está mais guardada</p>
      </div>
    );
  }
  return <img className="photo" style={formaDaFoto(post)} src={post.image_url} alt={`Foto de ${post.author}${post.description ? `: ${post.description}` : ""}`} loading="lazy" width="560" onError={() => setFalhou(true)} />;
}

/* Cartão de espera: a forma de um post, no lugar onde o primeiro vai aparecer. O leitor de tela lê só o aviso (#145) */
function CartaoDeEspera() {
  return (
    <div className="post espera">
      <header aria-hidden="true">
        <span className="avatar" />
        <div className="user-info"><span className="barra" /><span className="barra curta" /></div>
      </header>
      <div className="photo">
        <p role="status">Carregando o feed… Na versão gratuita, o servidor pode levar até 1 minuto para acordar.</p>
      </div>
      <footer aria-hidden="true"><span className="barra curta" /><span className="barra" /></footer>
    </div>
  );
}

/* Lista de posts com estados de carregamento, vazio e erro */
export default function Feed() {
  const [feed, setFeed] = useState([]);
  const [state, setState] = useState({ loading: true, error: "" });
  const [curtidos, setCurtidos] = useState(() => new Set());
  const [tentativa, setTentativa] = useState(0);
  const [mais, setMais] = useState({ temMais: false, carregando: false });
  const [conexao, setConexao] = useState("conectando");

  useEffect(() => {
    let alive = true;
    let caiu = false;
    /* Primeira carga: a primeira página vira o feed */
    setState({ loading: true, error: "" });
    api(PRIMEIRA_PAGINA)
      .then((posts) => {
        if (!alive) return;
        setFeed(posts);
        setMais({ temMais: posts.length === PAGE_SIZE, carregando: false });
        setState({ loading: false, error: "" });
      })
      .catch((err) => alive && setState({ loading: false, error: err.message }));
    /* Depois de reconectar: busca a primeira página e junta ao que já está na tela */
    const atualizar = () => api(PRIMEIRA_PAGINA)
      .then((posts) => alive && setFeed((f) => mergeFirstPage(f, posts)))
      .catch((err) => alive && setState((s) => ({ ...s, error: `O feed pode estar desatualizado. ${err.message}` })));
    const socket = io(API_URL);
    socket.on("post", (p) => setFeed((f) => upsert(f, p)));
    socket.on("like", (p) => setFeed((f) => (f.some((x) => x._id === p._id) ? upsert(f, p) : f)));
    /* Tempo real: avisa quando cai (ou não consegue conectar) e, ao voltar, busca o que chegou enquanto estava fora */
    const caiuAgora = () => {
      if (!alive) return;
      caiu = true;
      setConexao("desconectado");
    };
    socket.on("connect_error", caiuAgora);
    socket.on("disconnect", (motivo) => {
      caiuAgora();
      /* Quando o servidor encerra a conexão, o cliente não tenta de novo sozinho */
      if (alive && motivo === "io server disconnect") socket.connect();
    });
    socket.on("connect", () => {
      if (!alive) return;
      setConexao("conectado");
      if (caiu) {
        caiu = false;
        atualizar();
      }
    });
    return () => { alive = false; socket.disconnect(); };
  }, [tentativa]);

  /* Pede os posts mais antigos que o último da lista (paginação por data) */
  async function carregarMais() {
    const ultimo = feed[feed.length - 1];
    if (!ultimo) return;
    setMais((m) => ({ ...m, carregando: true }));
    try {
      const page = await api(`/posts?limit=${PAGE_SIZE}&before=${encodeURIComponent(ultimo.createdAt)}`);
      setFeed((f) => appendPage(f, page));
      setMais({ temMais: page.length === PAGE_SIZE, carregando: false });
    } catch (err) {
      setMais((m) => ({ ...m, carregando: false }));
      setState((s) => ({ ...s, error: err.message }));
    }
  }

  /* Curte, marca o coração e atualiza com a resposta; desfaz a marca se falhar */
  async function handleLike(id) {
    setCurtidos((s) => new Set(s).add(id));
    try {
      const post = await api(`/posts/${id}/like`, { method: "POST" });
      setFeed((f) => upsert(f, post));
    } catch (err) {
      setCurtidos((s) => { const n = new Set(s); n.delete(id); return n; });
      setState((s) => ({ ...s, error: `A curtida não foi registrada. ${err.message}` }));
    }
  }

  return (
    <section id="post-list" aria-labelledby="feed-title" data-tempo-real={conexao}>
      <h1 id="feed-title" className="sr-only">Feed de fotos</h1>
      {state.error && (
        <div className="notice error" role="alert">
          <p>{state.error}</p>
          {feed.length === 0 && (
            <button type="button" className="btn" onClick={() => setTentativa((t) => t + 1)}>Tentar novamente</button>
          )}
        </div>
      )}
      {conexao === "desconectado" && (
        <p className="notice" role="status">Tempo real desconectado. Tentando reconectar…</p>
      )}
      {state.loading && feed.length === 0 && <CartaoDeEspera />}
      {!state.loading && !state.error && feed.length === 0 && (
        <p className="notice"><strong>Tá quietim por aqui.</strong>Nenhuma publicação ainda. <Link to="/new">Publique a primeira foto</Link>.</p>
      )}
      {feed.map((post) => {
        const tags = separarHashtags(post.hashtags);
        const quando = tempoRelativo(post.createdAt);
        return (
          <article key={post._id} className="post">
            <header>
              <span className="avatar" style={{ background: corDoAvatar(post.author) }} aria-hidden="true">{iniciais(post.author)}</span>
              <div className="user-info">
                <span className="author">{post.author}</span>
                <span className="meta">
                  {[post.place, quando].filter(Boolean).join(" · ")}
                </span>
              </div>
            </header>
            <Foto key={post.image_url} post={post} />
            <footer>
              <div className="actions">
                <button
                  type="button"
                  className={curtidos.has(post._id) ? "like liked" : "like"}
                  onClick={() => handleLike(post._id)}
                  aria-label={`Curtir a foto de ${post.author}`}
                >
                  <Icon name="heart" filled={curtidos.has(post._id)} />
                </button>
                <strong aria-live="polite">{post.likes} {post.likes === 1 ? "curtida" : "curtidas"}</strong>
              </div>
              {post.description && <p className="description"><span className="author">{post.author}</span> {post.description}</p>}
              {tags.length > 0 && (
                <ul className="tags" aria-label="Hashtags">
                  {tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              )}
            </footer>
          </article>
        );
      })}
      {mais.temMais && (
        <p className="more">
          <button type="button" className="btn" onClick={carregarMais} disabled={mais.carregando} aria-controls="post-list">
            {mais.carregando ? "Carregando…" : "Carregar mais fotos"}
          </button>
        </p>
      )}
      <p className="sr-only" role="status" aria-live="polite">{feed.length > 0 ? `${feed.length} ${feed.length === 1 ? "foto" : "fotos"} no feed` : ""}</p>
    </section>
  );
}
/* Fim de Feed.jsx */
