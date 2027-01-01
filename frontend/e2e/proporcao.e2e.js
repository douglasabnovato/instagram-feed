/* Foto em pé e foto deitada, publicadas de verdade na API: o cartão já nasce na altura certa (#148) */
import { test, expect } from "@playwright/test";

const API = `http://localhost:${Number(process.env.E2E_API_PORT) || 3333}`;
const marca = Date.now().toString(36);

/* PNG liso com as medidas pedidas, desenhado pelo próprio navegador */
async function png(page, largura, altura) {
  const base64 = await page.evaluate(([w, h]) => {
    const tela = Object.assign(document.createElement("canvas"), { width: w, height: h });
    tela.getContext("2d").fillRect(0, 0, w, h);
    return tela.toDataURL("image/png").split(",")[1];
  }, [largura, altura]);
  return Buffer.from(base64, "base64");
}

const alturaDe = (locator) => locator.evaluate((el) => el.getBoundingClientRect().height);

for (const [forma, largura, altura] of [["em pé", 600, 900], ["deitada", 1200, 675]]) {
  test(`foto ${forma}: o cartão não muda de altura quando ela chega nem quando falta (#148)`, async ({ page }) => {
    const resposta = await page.request.post(`${API}/posts`, {
      multipart: { author: `Ana ${marca}`, description: `Foto ${forma}`, image: { name: "foto.png", mimeType: "image/png", buffer: await png(page, largura, altura) } },
    });
    expect(resposta.status()).toBe(201);
    const post = await resposta.json();

    /* O feed mostra só esta publicação, com a resposta que a API deu; sem tempo real, o aviso de conexão não entra na conta */
    await page.route("**/socket.io/**", () => undefined);
    await page.route(/\/posts\?/, (rota) => rota.fulfill({ json: [post] }));
    await page.addInitScript(() => {
      window.saltos = 0;
      new PerformanceObserver((l) => l.getEntries().forEach((e) => { window.saltos += e.value; })).observe({ type: "layout-shift", buffered: true });
    });

    for (const tela of [360, 375, 1280]) {
      for (const falta of [false, true]) {
        const caso = `${tela} px, ${falta ? "foto em 404" : "foto que chega"}`;
        let soltar;
        const liberada = new Promise((resolve) => { soltar = resolve; });
        await page.unroute("**/files/**");
        await page.route("**/files/**", async (rota) => {
          await liberada;
          await (falta ? rota.fulfill({ status: 404, body: "" }) : rota.continue());
        });
        await page.setViewportSize({ width: tela, height: 800 });
        await page.goto("/");
        const cartao = page.locator("article.post");
        const foto = cartao.locator("img.photo");
        await expect(foto).toBeAttached();
        const antes = await alturaDe(cartao);
        const { width, height } = await foto.evaluate((el) => el.getBoundingClientRect().toJSON());
        expect(Math.abs(height - (width * altura) / largura), `${caso}: lugar reservado ${width} × ${height}`).toBeLessThanOrEqual(1);

        soltar();
        if (falta) await expect(cartao.getByText("Esta foto não está mais guardada")).toBeVisible();
        else await expect.poll(() => foto.evaluate((el) => el.complete && el.naturalWidth)).toBe(500);
        expect(Math.abs((await alturaDe(cartao)) - antes), caso).toBeLessThanOrEqual(1);
        expect(await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(window.saltos))))), `${caso}: CLS`).toBeLessThan(0.01);
      }
    }
  });
}
/* Fim de proporcao.e2e.js */
