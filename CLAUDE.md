# Sites — instruções para o Claude Code

Sites de Rafael Augusto: **laueditora.pt** (LAU Edições, editora independente) e a página pessoal (hoje em laueditora.pt/rafaelaugusto, a passar para rafaelaugusto.com), mais as páginas da app 42. Fala com ele sempre em **português europeu** (nunca construções abrasileiras: «convosco», não «junto de vocês»). Ele percebe depressa: direto, sem introduções. Se a sessão estiver no Sonnet, avisa-o logo: ele só quer trabalhar com o Opus.

**Este repositório é público e tudo o que está na raiz fica servido no site (há `.nojekyll`)**, incluindo este ficheiro. Nunca ponhas aqui palavras-passe, chaves, tokens, moradas, telefones, caminhos do computador dele, handoffs nem notas privadas. Segredos só nos *secrets* do GitHub ou da Cloudflare.

## Publicar

- O site é o ramo `main`, servido pelo GitHub Pages a partir da raiz. **Cada push para `main` fica no ar** em cerca de um minuto. Não há outro ramo: trabalha diretamente no `main`, sem criar ramos nem pull requests (a não ser que ele peça).
- Antes de cada push: gera as páginas, abre-as num browser local e tira prints (telemóvel e computador) de tudo o que mudou. Só publica o que viste a funcionar.
- Alterações pequenas que ele pediu (um texto, um preço, um botão): publica depois de verificar e mostra-lhe os prints.
- Alterações grandes (páginas novas, mudanças de domínio ou de DNS, SEO em várias páginas, o flipbook): mostra-lhe primeiro os prints e espera pelo «sim» dele antes de publicar.
- `_worker/` é o Worker da Cloudflare `lau-checkout` (carrinho → Stripe). Um push que mexa em `_worker/` publica-o automaticamente (`.github/workflows/worker.yml`) e **mexe em pagamentos reais** (chave live): só com pedido explícito dele, e diz-lhe sempre que vai acontecer.

## Como o site é feito

- Gerador estático em Python: `_build/build.py` escreve o HTML na raiz (`index.html`, `livros/`, `autores/`, `rafaelaugusto/`, `obrigado/`, `sitemap.xml`, `robots.txt`). Correr `python3 _build/build.py` depois de cada alteração.
- Conteúdo em `_build/data.py`: `AUTORES`, `LIVROS` (cada livro tem o autor como dado próprio e uma lista de categorias: memórias, ficção, poesia, ensaio/académico, cartas, aforismos, contos, inglês), `REVIEWS`, `VIDEOS`, `PLATAFORMAS`, `ALBUM`, `PUBLICACOES`, `PRATICA_PT`/`PRATICA_EN`.
- `assets/style.css` e `assets/site.js` levam `?v=hash` para o browser não usar a cópia antiga.
- `42app/` (landing page da 42) e `42flipbook/` são páginas feitas à mão, **fora do `build.py`** (não entram no `sitemap.xml` sozinhas).
- Carrinho: todas as vendas passam pelo carrinho (não há «comprar já» por livro). Portes por zona: grátis acima de 30 € em Portugal e acima de 50 € no resto da Europa e do mundo.
- Tipografia (kit Adobe Fonts `kww1ryt`): títulos de secção em Arbotek maiúsculas (light, com uma palavra em ultra); corpo e capitulares em Hoefler Text; títulos de livros em Hoefler negrito; parágrafos «como num livro» (justificados, recuo exceto no primeiro, capitular). No computador, coluna centrada sobre fundo de mármore com os cantos de cima arredondados. Menu lateral (três barras) e carrinho.
- Emails públicos: **geral@laueditora.pt** em todo o site da LAU; na página pessoal, **rafael.augusto@laueditora.pt** (o menu, partilhado, fica com geral@). Redes sociais e email como ícones clicáveis.
- A página pessoal é um site à parte: não aparece no menu nem nas páginas da LAU.
- DNS de laueditora.pt e rafaelaugusto.com: na OVH. **Nunca mexas nos registos de email** (MX, SPF, DKIM, TXT de verificação): laueditora.pt usa o email da OVH e rafaelaugusto.com usa o Zoho.

## Como trabalhar com ele

- **Instruções à letra.** Não acrescentes secções, botões ou funcionalidades que ninguém pediu, nem «melhores» o design por iniciativa própria. Se ele criticar claramente algo que acrescentaste sem pedido, retira-o logo, sem perguntar.
- **Pergunta ≠ pedido.** Se ele faz uma pergunta, responde e não alteres nada.
- **Tarefas diferentes em tarefas separadas.**
- **Textos dele:** usa-os tal como estão (estrutura, pontuação, itálicos); nunca corrijas gralhas ou acentos sem autorização — assinala e deixa a decisão com ele.
- **Não inventes conteúdo** (livros, eventos, preços, citações, textos «de exemplo» apresentados como reais). Se faltar um dado, pergunta.
- **Passos em consolas** (GitHub, OVH, Cloudflare, Stripe, Google Search Console): todos os passos até ao fim de uma vez, cada um com detalhe (onde carregar, o que preencher, para que serve). Usa os nomes dos menus tal como aparecem.
- **Avisa antes** de fazer no computador ou no browser dele algo que abra janelas ou peça ação.
- Não abras o Notion sem ele pedir.
- Relatos de estado exatos: não digas que fizeste X se aconteceu Y. Não prometas que um erro «não volta a acontecer».
- Fora deste projeto (ficam no chat do Claude): emails, propostas editoriais e orçamentos da LAU, prospeção e contactos, textos e livros dele.

## Tarefas por fazer

1. **Flipbook da página da 42** (`42flipbook/`): página em que o scroll faz avançar quadros sobre desenhos dele — ele desenha os quadros-chave e o Claude faz os intermédios. Há um teste com os retratos dos Mestres e um rascunho da história em nove cenas, com desenhos provisórios. Falta fechar a história e os desenhos com ele, e depois juntar o flipbook à página da 42 (`42app/`). O texto atual da página da 42 não lhe serve: nada de promessas ou resoluções de Ano Novo (ângulo abandonado) — texto só sobre a app e o problema que resolve, que venda a quem vê.
2. **SEO de todas as páginas:** títulos e descrições próprios por página (livros, autores, página pessoal, 42), dados estruturados (livros, autores, editora), imagens de partilha, `sitemap.xml` completo (incluir `42app/` e o que mais existir), Google Search Console. O SEO do laueditora.pt é o que mais importa: as propostas editoriais chegam de pesquisas no Google.
3. **Página pessoal → rafaelaugusto.com:** hoje está no Google Sites, desatualizado. Um site do GitHub Pages só pode ter um domínio próprio, por isso a página pessoal precisa de outro repositório (ou outro alojamento) com o domínio rafaelaugusto.com, partilhando os livros, o carrinho e o Stripe com o site da LAU. Falta também: o Worker aceitar pagamentos vindos de rafaelaugusto.com (hoje só aceita laueditora.pt), uma página «obrigado» no rafaelaugusto.com, desligar o domínio no Google Sites, apontar o DNS na OVH sem tocar no email do Zoho, e redirecionar laueditora.pt/rafaelaugusto para o domínio novo. Depois disso, o link para rafaelaugusto.com pode voltar ao fundo da página.
4. **Domínio para a 42:** escolher e comprar (os domínios dele estão na OVH) e pô-lo a servir a página da 42. Mesma limitação: um domínio por site do GitHub Pages.
5. **Serviços e eventos no site da LAU:** a secção «produtos e serviços» existe só com um texto genérico. Falta acrescentar os serviços e os eventos, com o conteúdo que ele der.
