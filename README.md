# HMHL Treinamentos — Rota da Confiança

Site institucional premium, responsivo e acessível para a **HMHL Treinamentos**,
empresa de treinamento prático de direção (categorias A e B) em São Sebastião — SP.

Construído como site estático — **HTML5 semântico + Tailwind CSS (CDN) + JavaScript puro**,
sem dependências de build, para publicação imediata (GitHub Pages, Netlify, Vercel estático,
qualquer hospedagem HTTP simples).

## Estrutura de arquivos

```
├── index.html          → site completo (24 seções, SEO, Open Graph, dados estruturados)
├── privacidade.html     → Política de Privacidade
├── cookies.html         → Política de Cookies
├── termos.html          → Termos de Uso
├── robots.txt
├── sitemap.xml
├── css/
│   └── style.css        → identidade visual "Rota da Confiança", componentes, animações
├── js/
│   └── main.js           → menu mobile, WhatsApp, seletor de objetivos, FAQ, formulário, reveals
└── assets/
    └── images/
        ├── favicon.svg
        └── og-cover.svg  → capa de compartilhamento (placeholder até fotografia real)
```

## Como rodar

Site estático — abra `index.html` no navegador, ou sirva a pasta localmente:

```bash
python3 -m http.server 8000
```

## ⚠️ Itens pendentes de confirmação antes da publicação definitiva

O conteúdo segue rigorosamente o briefing recebido: **nenhum dado foi inventado**
(credenciamento, preços, horários, veículos, documentos, avaliações etc.). Os pontos
abaixo estão marcados no próprio site como "a confirmar" e precisam de validação da
equipe da HMHL antes de publicar em produção:

- **Instrutores**: nome completo de Helder e Isa, número de credenciamento DETRAN-SP,
  validade, categorias ministradas por cada um, dias/horários de atendimento.
- **Credenciamento/homologação**: documento ou número de credenciamento, órgão responsável,
  forma correta de apresentação da homologação SENATRAN, autorização de uso de marcas oficiais.
- **Formato de atuação**: confirmar se a HMHL é CFC registrado, autoescola completa ou
  treinamento complementar (o site atualmente usa "treinamento complementar", conforme
  instruído na ausência de confirmação).
- **Horários**: grade semanal completa (dias, abertura/fechamento, aulas noturnas/fins de semana,
  duração de cada aula). Enquanto não confirmado, o site usa: *"Aulas realizadas com horário
  agendado. Consulte a disponibilidade pelo WhatsApp."*
- **Veículos e equipamentos**: modelo/cilindrada da moto, modelo do carro, câmbio, duplo comando,
  equipamentos fornecidos, fotografias reais (instrutores, veículos, fachada, área de treinamento).
- **Planos e valores**: nenhum preço, pacote ou forma de pagamento foi criado — o site direciona
  para consulta via WhatsApp.
- **Links pendentes**: perfil e URL do Instagram, e-mail institucional, link direto de avaliação
  do Google (Perfil da Empresa), domínio definitivo do site (usado em `canonical`, Open Graph,
  `sitemap.xml` e dados estruturados — atualmente com URLs relativas/placeholders comentados
  como `TODO`).
- **Avaliações**: nenhum depoimento foi criado; a seção convida clientes reais a avaliar no Google.

## Personalização rápida

### 1) Números de WhatsApp
Em `js/main.js`, no topo do arquivo:
```js
var WHATSAPP = {
  main: '5512981906077',
  helder: '5512982694378',
  isa: '5512981906077'
};
```
Todos os botões com `data-wa="main|helder|isa"` e `data-wa-msg="..."` usam esse mapa
para montar o link `wa.me` com mensagem pré-preenchida.

### 2) Formulário de contato
Não há backend: ao enviar, o formulário monta uma mensagem formatada e abre o WhatsApp
do instrutor selecionado (ou do número principal). Nenhum dado é armazenado pelo site
— consistente com a diretriz de privacidade mínima do briefing.

### 3) Fotografias reais
As seções de instrutores, veículos e equipamentos usam `.photo-frame` (placeholders
ilustrados em SVG/CSS) até que fotografias reais e autorizadas sejam fornecidas. Basta
substituir o conteúdo do bloco por uma tag `<img>` real com `loading="lazy"` e dimensões
definidas.

### 4) Cores e tipografia
Tokens de cor em `tailwind.config` (dentro de cada HTML) e em `:root` de `css/style.css`,
seguindo a paleta oficial provisória (asfalto, grafite, azuis de sinalização, amarelo de
segurança, verde). Tipografia: Sora (títulos), Inter (texto), IBM Plex Mono (números/marcadores).

## Recursos incluídos

- Identidade "Rota da Confiança": cruzamento inicial, placas de objetivo, rotas de ensino,
  paradas da primeira aula, rotatória final — tudo com motivos de sinalização viária.
- Menu de rota com marcação ativa (faixa amarela) e menu mobile em tela cheia estilo placa.
- Barra inferior mobile fixa (WhatsApp, Ligar, Rota) sem cobrir conteúdo.
- Botões de WhatsApp separados por instrutor (Helder/Isa) e mensagens contextuais por seção.
- FAQ em `<details>/<summary>` nativos (acessível, sem JS extra), organizado por tema.
- Formulário curto, sem coleta de documentos, com aceite obrigatório da Política de Privacidade.
- Animações leves (opacidade + transform), com suporte total a `prefers-reduced-motion`.
- SEO local: metadados, Open Graph, dados estruturados `LocalBusiness`, `robots.txt`, `sitemap.xml`.
- Acessibilidade: HTML semântico, skip link, foco visível, labels em todos os campos, contraste
  AA, nenhuma informação transmitida somente por cor.

## Observações técnicas

- **Tailwind via Play CDN** e fontes via Google Fonts CDN, como no restante do projeto.
  Para produção com performance máxima (Core Web Vitals), recomenda-se compilar o Tailwind
  localmente e hospedar as fontes (`font-display: swap` já configurado como mitigação).
- O briefing sugere Next.js/React/TypeScript/Framer Motion como stack preferencial; este
  entregável prioriza publicação imediata sem pipeline de build. Uma migração para Next.js
  é um próximo passo natural, reaproveitando a mesma estrutura de seções e conteúdo.
- Mapa incorporado via `iframe` do Google Maps (sem chave de API) usando o endereço confirmado.

© HMHL Treinamentos. Todos os direitos reservados.
