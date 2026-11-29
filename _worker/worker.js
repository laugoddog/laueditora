// LAU Edições — checkout do carrinho (Cloudflare Worker)
// Recebe o carrinho do site e cria uma página de pagamento da Stripe com todos os livros.
// Variáveis no painel da Cloudflare (Settings → Variables and Secrets):
//   STRIPE_SECRET_KEY  (Secret)  chave secreta da Stripe, sk_live_... ou sk_test_...
//   PORTES_PT   portes para Portugal, em cêntimos (ex.: 350 = 3,50€)
//   PORTES_EU   portes para o resto da Europa, em cêntimos
//   PORTES_INT  portes para fora da Europa, em cêntimos
//   GRATIS_PT   portes grátis em Portugal a partir deste total, em cêntimos (ex.: 3000 = 30€)
//   GRATIS_OUTROS  portes grátis fora de Portugal a partir deste total, em cêntimos (ex.: 5000 = 50€)

const SITE = "https://laueditora.pt";
const CATALOGO = {
  "o-meu-corpo-de-barro-e-ferro": {
    "name": "O Meu Corpo de Barro e Ferro",
    "cents": 1800,
    "img": "/img/livro-corpo-de-barro-e-ferro.webp"
  },
  "thinking-animal-mole": {
    "name": "Thinking Animal: From Automatic-Nonconscious Processes to Controlled-Conscious Thought (capa mole)",
    "cents": 1855,
    "img": "/img/livro-thinking-animal.webp"
  },
  "thinking-animal-rija": {
    "name": "Thinking Animal: From Automatic-Nonconscious Processes to Controlled-Conscious Thought (capa rija)",
    "cents": 3178,
    "img": "/img/livro-thinking-animal.webp"
  },
  "travessa-do-cinema": {
    "name": "Travessa do Cinema",
    "cents": 1200,
    "img": "/img/livro-travessa-do-cinema.webp"
  },
  "leonel-coelho-meu-avo": {
    "name": "Leonel Coelho, Meu Avô",
    "cents": 1000,
    "img": "/img/livro-leonel-coelho-meu-avo.webp"
  },
  "cartas-da-prisao": {
    "name": "Cartas da Prisão: 1970",
    "cents": 1200,
    "img": "/img/livro-cartas-da-prisao.webp"
  },
  "maria-celina": {
    "name": "Maria Celina",
    "cents": 1200,
    "img": "/img/livro-maria-celina.webp"
  },
  "o-homem-que-tinha-medo": {
    "name": "O homem que tinha medo de que ninguém fosse ao seu funeral",
    "cents": 1400,
    "img": "/img/livro-o-homem-que-tinha-medo.webp"
  },
  "fragmentos-de-verdade": {
    "name": "Fragmentos de Verdade",
    "cents": 900,
    "img": "/img/livro-fragmentos-de-verdade.webp"
  }
}; // gerado a partir do site: preços confirmados aqui, nunca no browser

const EUROPA = ["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","RO","SK","SI","ES","SE","GB","CH","NO","IS","LI","AD","MC","SM","VA","AL","BA","ME","MK","RS","MD","UA"];
const RESTO = ["US","CA","BR","AR","CL","CO","MX","PE","UY","AO","MZ","CV","GW","ST","TL","ZA","MA","AU","NZ","JP","KR","CN","HK","SG","IN","IL","AE","TR"];
const ZONAS = { pt: ["PT"], eu: EUROPA, int: RESTO };

// sites que podem abrir pagamentos; o cliente volta ao site de onde veio
const ORIGENS = ["https://laueditora.pt", "https://www.laueditora.pt", "https://rafaelaugusto.com", "https://www.rafaelaugusto.com"];
const origem = (origin) => (ORIGENS.includes(origin) ? origin.replace("://www.", "://") : SITE);

const cors = (origin) => ({
  "Access-Control-Allow-Origin": ORIGENS.includes(origin) ? origin : SITE,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
});

export default {
  async fetch(req, env) {
    const h = cors(req.headers.get("Origin"));
    if (req.method === "OPTIONS") return new Response(null, { headers: h });
    if (req.method !== "POST") return new Response("LAU checkout", { headers: h });

    let items, zona;
    try { const d = await req.json(); items = d.items; zona = d.zona; } catch { return json({ error: "pedido inválido" }, 400, h); }
    if (!Array.isArray(items) || !items.length) return json({ error: "carrinho vazio" }, 400, h);

    const p = new URLSearchParams();
    p.append("mode", "payment");
    p.append("locale", "pt");
    const volta = origem(req.headers.get("Origin"));
    p.append("success_url", volta + "/obrigado/?s={CHECKOUT_SESSION_ID}");
    p.append("cancel_url", volta + "/?carrinho=1");
    p.append("billing_address_collection", "auto");
    p.append("phone_number_collection[enabled]", "true");
    p.append("tax_id_collection[enabled]", "true");
    if (!["pt", "eu", "int"].includes(zona)) zona = "pt";
    ZONAS[zona].forEach((c, i) => p.append(`shipping_address_collection[allowed_countries][${i}]`, c));

    let total = 0, n = 0;
    for (const it of items.slice(0, 30)) {
      const b = CATALOGO[it.slug];
      const q = Math.max(1, Math.min(20, parseInt(it.q) || 1));
      if (!b) continue;
      p.append(`line_items[${n}][quantity]`, String(q));
      p.append(`line_items[${n}][price_data][currency]`, "eur");
      p.append(`line_items[${n}][price_data][unit_amount]`, String(b.cents));
      p.append(`line_items[${n}][price_data][product_data][name]`, b.name);
      p.append(`line_items[${n}][price_data][product_data][images][0]`, SITE + b.img);
      total += b.cents * q; n++;
    }
    if (!n) return json({ error: "livros desconhecidos" }, 400, h);

    const custo = parseInt({ pt: env.PORTES_PT, eu: env.PORTES_EU, int: env.PORTES_INT }[zona]) || 0;
    const limite = parseInt(zona === "pt" ? env.GRATIS_PT : env.GRATIS_OUTROS) || 0;
    const valor = limite && total >= limite ? 0 : custo;
    const nome = { pt: "Envio para Portugal", eu: "Envio para a Europa", int: "Envio internacional" }[zona];
    p.append("shipping_options[0][shipping_rate_data][type]", "fixed_amount");
    p.append("shipping_options[0][shipping_rate_data][display_name]", valor ? nome : nome + " (grátis)");
    p.append("shipping_options[0][shipping_rate_data][fixed_amount][amount]", String(valor));
    p.append("shipping_options[0][shipping_rate_data][fixed_amount][currency]", "eur");

    const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: { Authorization: "Bearer " + env.STRIPE_SECRET_KEY, "Content-Type": "application/x-www-form-urlencoded" },
      body: p,
    });
    const s = await r.json();
    if (!r.ok) return json({ error: (s.error && s.error.message) || "erro na Stripe" }, 502, h);
    return json({ url: s.url }, 200, h);
  },
};

const json = (o, status, h) => new Response(JSON.stringify(o), { status, headers: { ...h, "Content-Type": "application/json" } });
