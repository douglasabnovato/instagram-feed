/* Celular de 375 px, com toque: publicar, ver no feed, curtir e carregar mais, sem rolagem lateral nem texto cortado (#116) */
import { fileURLToPath } from "node:url";
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.use({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });

const FOTO = fileURLToPath(new URL("./fixtures/foto.png", import.meta.url));

/* axe sem violações (WCAG 2.1 A e AA) e página da largura da tela */
async function confereTela(page, esperada = 375) {
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
  const largura = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
  expect(largura).toEqual([esperada, esperada]);
}

test("publica uma foto e curte pelo toque", async ({ page }) => {
  /* Sem espaço e no limite da API: 40 letras no autor, 60 no local e 30 na hashtag */
  const autor = `Maria${Date.now().toString(36)}`.padEnd(40, "m");
  const local = "Lagoa".padEnd(60, "a");
  const hashtag = "minas".padEnd(30, "m");

  await page.goto("/new");
  await expect(page.getByRole("heading", { name: "Nova publicação" })).toBeVisible();
  await page.locator("#image").setInputFiles(FOTO);
  await expect(page.getByAltText("Pré-visualização da imagem escolhida")).toBeVisible();
  await page.getByLabel("Seu nome").fill(autor);
  await page.getByLabel("Onde foi?").fill(local);
  await page.getByLabel("Conta o causo").fill("Teste no celular");
  await page.getByLabel("Hashtags").fill(`#${hashtag}`);
  await confereTela(page);
  await page.getByRole("button", { name: "Publicar" }).tap();

  await expect(page).toHaveURL(/\/$/);
  const foto = page.getByAltText(`Foto de ${autor}: Teste no celular`);
  await expect(foto).toBeVisible();
  const post = page.locator("article.post").filter({ has: foto });
  await expect(post).toContainText(`#${hashtag}`);
  await confereTela(page);

  /* O cartão esconde o que passa da borda: scrollWidth maior que clientWidth é texto cortado */
  expect(await post.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);

  /* A 320 px, a hashtag de 30 letras largas só cabe com a quebra de linha */
  await page.setViewportSize({ width: 320, height: 812 });
  expect(await post.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
  await confereTela(page, 320);
  await page.setViewportSize({ width: 375, height: 812 });

  const curtir = post.getByRole("button", { name: `Curtir a foto de ${autor}` });
  await curtir.scrollIntoViewIfNeeded();
  await expect(curtir).toBeInViewport({ ratio: 1 });
  await curtir.tap();
  await expect(post).toContainText("1 curtida");
});

test("carrega mais fotos pelo toque", async ({ page }) => {
  /* Feed de 21 fotos simulado: a API aceita só 20 publicações a cada 15 minutos */
  const fotos = Array.from({ length: 21 }, (_, i) => ({
    _id: `simulada-${i + 1}`,
    author: "Ana",
    place: "Ouro Preto",
    description: `Foto simulada ${i + 1}`,
    hashtags: "#teste",
    likes: 0,
    image_url: "/favicon.svg",
    createdAt: new Date(Date.UTC(2026, 0, 31, 12, 0, 0) - i * 60_000).toISOString(),
  }));
  await page.route(/\/posts\?/, (rota) =>
    rota.fulfill({ json: new URL(rota.request().url()).searchParams.has("before") ? fotos.slice(20) : fotos.slice(0, 20) }));

  await page.goto("/");
  await expect(page.locator("article.post")).toHaveCount(20);
  const mais = page.getByRole("button", { name: "Carregar mais fotos" });
  await mais.scrollIntoViewIfNeeded();
  await expect(mais).toBeInViewport({ ratio: 1 });
  await confereTela(page);
  await mais.tap();
  await expect(page.locator("article.post")).toHaveCount(21);
  await expect(page.getByAltText("Foto de Ana: Foto simulada 21")).toBeAttached();
  await expect(mais).toHaveCount(0);
});

test("a foto reserva o lugar antes de chegar, e o feed não salta (#120)", async ({ page }) => {
  let soltar;
  const liberada = new Promise((resolve) => { soltar = resolve; });
  await page.route("**/foto-lenta.png", async (rota) => {
    await liberada;
    await rota.fulfill({ path: FOTO });
  });
  await page.route(/\/posts\?/, (rota) => rota.fulfill({
    json: [{ _id: "lenta", author: "Ana", place: "Ouro Preto", description: "Foto lenta", hashtags: "", likes: 0, image_url: "/foto-lenta.png", createdAt: "2026-01-31T12:00:00.000Z" }],
  }));

  await page.goto("/");
  const foto = page.getByAltText("Foto de Ana: Foto lenta");
  await expect(foto).toBeAttached();
  const { width, height } = await foto.evaluate((el) => el.getBoundingClientRect().toJSON());
  expect(width).toBeGreaterThan(300);
  expect(Math.abs(height - width), `foto ainda sem chegar: ${width} × ${height}`).toBeLessThanOrEqual(1);

  soltar();
  await expect.poll(() => foto.evaluate((el) => el.complete && el.naturalWidth > 0)).toBe(true);
});

const POST_SIMULADO = { _id: "simulado", author: "Ana", place: "Ouro Preto", description: "Foto simulada", hashtags: "#minas", likes: 0, image_url: "/foto-simulada.png", createdAt: "2026-01-31T12:00:00.000Z" };
const caixa = (locator) => locator.evaluate((el) => { const { x, y, width, height } = el.getBoundingClientRect(); return { x, y, width, height }; });

test("o cartão de espera fica no lugar do primeiro post, e nada salta quando o feed chega (#145)", async ({ page }) => {
  let soltar;
  const liberado = new Promise((resolve) => { soltar = resolve; });
  /* Sem tempo real: o aviso de conexão não entra na conta */
  await page.route("**/socket.io/**", () => undefined);
  await page.route("**/foto-simulada.png", (rota) => rota.fulfill({ path: FOTO }));
  await page.route(/\/posts\?/, async (rota) => {
    await liberado;
    await rota.fulfill({ json: [POST_SIMULADO] });
  });
  await page.goto("/");

  const espera = page.locator(".espera");
  await expect(espera.getByRole("status")).toContainText("Carregando o feed…");
  /* O leitor de tela encontra só o aviso: as barras ficam escondidas dele */
  await expect(page.locator("#post-list")).toMatchAriaSnapshot(`
    - heading "Feed de fotos" [level=1]
    - status: /Carregando o feed…/
  `);
  await expect(page.locator("#site-footer")).not.toBeInViewport();
  const animacoes = () => espera.evaluate((el) => el.getAnimations({ subtree: true }).length);
  expect(await animacoes()).toBeGreaterThan(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(await animacoes()).toBe(0);
  await confereTela(page);
  const antes = [await caixa(espera), await caixa(espera.locator(".photo"))];

  soltar();
  const post = page.locator("article.post");
  await expect(post).toBeVisible();
  await expect(espera).toHaveCount(0);
  const depois = [await caixa(post), await caixa(post.locator(".photo"))];
  expect([depois[0].x, depois[0].y, depois[0].width]).toEqual([antes[0].x, antes[0].y, antes[0].width]);
  /* A altura das letras muda um pouco entre sistemas: até 4 px */
  for (const lado of ["x", "y", "width", "height"]) expect(Math.abs(depois[1][lado] - antes[1][lado]), lado).toBeLessThanOrEqual(4);
  /* Com um post só, o rodapé não pode subir para a tela quando o feed chega */
  await expect(page.locator("#site-footer")).not.toBeInViewport();
});

test("foto em 404 vira aviso no mesmo espaço, e a curtida continua (#146)", async ({ page }) => {
  let soltar;
  const liberada = new Promise((resolve) => { soltar = resolve; });
  await page.route("**/socket.io/**", () => undefined);
  await page.route(/\/posts\?/, (rota) => rota.fulfill({ json: [POST_SIMULADO] }));
  await page.route("**/posts/simulado/like", (rota) => rota.fulfill({ json: { ...POST_SIMULADO, likes: 1 } }));
  await page.route("**/foto-simulada.png", async (rota) => {
    await liberada;
    await rota.fulfill({ status: 404, body: "" });
  });
  await page.goto("/");
  const post = page.locator("article.post");
  await expect(post.locator("img.photo")).toBeAttached();
  const antes = await caixa(post);

  soltar();
  await expect(post.getByText("Esta foto não está mais guardada")).toBeVisible();
  await expect(post.locator("img")).toHaveCount(0);
  const depois = await caixa(post);
  for (const lado of ["y", "width", "height"]) expect(Math.abs(depois[lado] - antes[lado]), lado).toBeLessThanOrEqual(1);
  await expect(post.getByText("Foto simulada")).toBeVisible();
  await post.getByRole("button", { name: "Curtir a foto de Ana" }).tap();
  await expect(post.getByText("1 curtida")).toBeVisible();
  await confereTela(page);
  await page.setViewportSize({ width: 320, height: 812 });
  await confereTela(page, 320);
});
/* Fim de celular.e2e.js */
