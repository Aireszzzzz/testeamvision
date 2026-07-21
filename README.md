# A&M Vision — Site Institucional

Site institucional premium, responsivo e otimizado, construído com **HTML5 + Tailwind CSS + JavaScript puro + GSAP**.

## Estrutura de arquivos

```
amvision/
├── index.html          → estrutura e conteúdo (SEO, Open Graph, favicon)
├── css/
│   └── style.css       → identidade visual, componentes e animações
├── js/
│   └── main.js         → interações, GSAP, filtros, contadores, WhatsApp
└── assets/
    ├── images/         → logo_amvision.jpeg (usada em logo, favicon e OG)
    ├── videos/         → (opcional) hero.mp4 para vídeo de fundo
    └── icons/          → (opcional) ícones adicionais
```

## Como rodar

Abra `index.html` no navegador. É um site estático — não precisa de build.
Para desenvolvimento local, sirva a pasta (ex.: `python3 -m http.server`) para
que os caminhos relativos e as fontes funcionem sem restrições.

## Personalização rápida

### 1) Número do WhatsApp (obrigatório)
Abra `js/main.js` e edite o topo do arquivo:

```js
const CONFIG = {
  whatsappNumber: "5512988888888", // 55 = Brasil, 12 = DDD, resto = número
  whatsappMessage: "Olá, A&M Vision! ...",
};
```

Todos os botões com `data-whatsapp` passam a apontar para o seu número.

### 2) Vídeo no Hero (opcional)
Coloque um arquivo em `assets/videos/hero.mp4` e **descomente** o bloco
`<video>` no `index.html` (dentro da seção `#inicio`). O fundo animado em
canvas continua como fallback automático.

### 3) Portfólio
Os cards são pôsteres cinematográficos gerados em CSS (sem imagens externas).
Para usar fotos reais, troque o conteúdo de cada `.poster` por uma `<img>` e
ajuste o `data-category` (`video`, `drone`, `social`, `web`) para os filtros.

### 4) Redes sociais / e-mail
No rodapé (`index.html`), atualize os links de Instagram e o e-mail
`contato@amvision.com.br`.

### 5) Cores da marca
Os tokens ficam no `tailwind.config` (dentro do `index.html`) e nas variáveis
`:root` do `css/style.css`. O realce neon é o degradê indigo → violeta.

## Recursos incluídos

- Navbar fixa transparente que vira glass ao rolar + menu mobile animado
- Hero com fundo animado (canvas), timecode, spotlight que segue o cursor
- Scroll reveals (GSAP ScrollTrigger, com fallback em IntersectionObserver)
- Contadores animados, botões magnéticos, tilt 3D leve, grão de filme
- Portfólio com filtros e hover sofisticado
- Timeline de processo e depoimentos em marquee contínuo
- Botão voltar ao topo, scroll suave, foco visível, `prefers-reduced-motion`
- SEO básico, Open Graph, Twitter Card, favicon e HTML semântico

## Observações técnicas

- **Tailwind via Play CDN** e **GSAP via CDN** são carregados no navegador.
  Para produção com performance máxima, considere gerar um CSS do Tailwind
  compilado e hospedar as libs localmente.
- Se as CDNs falharem, o site continua funcional: o conteúdo aparece
  (fallback) e as animações essenciais são substituídas por versões leves.

© A&M Vision. Todos os direitos reservados.
