/* Tags que adiantam o feed: o navegador abre a conexão e pede a primeira página à API enquanto ainda baixa o JavaScript (#120) */
export const PAGE_SIZE = 20;

/* Caminho da primeira página do feed: o preload só vale se for igual ao pedido que o Feed faz */
export const PRIMEIRA_PAGINA = `/posts?limit=${PAGE_SIZE}`;

/* Tags no formato do transformIndexHtml do Vite; sem o endereço da API, nenhuma */
export function tagsDoFeed(apiUrl) {
  const base = String(apiUrl || "").replace(/\/$/, "");
  if (!base) return [];
  return [
    { tag: "link", attrs: { rel: "preconnect", href: base, crossorigin: "" }, injectTo: "head-prepend" },
    { tag: "link", attrs: { rel: "preload", as: "fetch", href: `${base}${PRIMEIRA_PAGINA}`, crossorigin: "" }, injectTo: "head-prepend" },
  ];
}
/* Fim de anteciparFeed.js */
