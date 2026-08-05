# Dr. João Lucas Aquino Rangel — Reumatologia

Site institucional autoral do Dr. João Lucas Aquino Rangel, médico
reumatologista com atendimento para adultos na Clínica La Vita e Bella,
em Canas – SP.

Conceito criativo: **"Sinais em Conexão"** — a ideia de que diferentes
sinais (dor, rigidez, exames, histórico, sono, movimento...) se conectam
para formar uma visão mais organizada de cada situação clínica. O layout
usa pontos, linhas e conexões finas em vez do formato tradicional de
site hospitalar.

Site 100% estático — **HTML5 + CSS puro + JavaScript puro**, sem build,
sem frameworks e sem dependências externas além das fontes do Google
Fonts. Isso garante alto desempenho, simplicidade de hospedagem e
facilidade de manutenção por quem não é desenvolvedor.

## Estrutura de arquivos

```
├── index.html            → todas as seções do site (conteúdo + SEO)
├── privacidade.html       → Política de Privacidade
├── cookies.html           → Política de Cookies
├── termos.html            → Termos de Uso
├── robots.txt
├── sitemap.xml
├── css/
│   └── style.css          → identidade visual, componentes, animações
├── js/
│   ├── network.js         → gera os campos de pontos/linhas conectados
│   └── main.js             → CONFIG editável + todas as interações
└── assets/
    └── images/
        ├── favicon.svg
        └── compartilhamento.png   → imagem placeholder de Open Graph
```

## ⚠️ Antes de publicar — checklist obrigatório

O conteúdo foi escrito de forma responsável, **sem inventar nenhuma
informação médica, legal ou institucional**. Vários campos estão
marcados com `[A CONFIRMAR]` e precisam de validação direta do
Dr. João Lucas antes de o site ir ao ar:

- [ ] **CRM e RQE em Reumatologia** (`js/main.js` → `CONFIG.crm` / `CONFIG.rqe`,
      além do JSON-LD em `index.html` e do rodapé)
- [ ] **CEP** da clínica (`js/main.js` → `CONFIG.cep`)
- [ ] **E-mail profissional** (`js/main.js` → `CONFIG.email`)
- [ ] **Horários de atendimento** completos (`js/main.js` → `CONFIG.hoursShort`
      e FAQ "Quais são os horários?")
- [ ] **Modalidades**: telemedicina, convênios, reembolso, formas de
      pagamento, retorno (ver seções "Sobre", FAQ "Agendamento" e rodapé)
- [ ] **Instagram** e link de agendamento on-line, se existirem
- [ ] **Link do Google Maps** oficial (hoje o botão "Traçar rota" usa uma
      busca do Google Maps gerada automaticamente a partir do endereço)
- [ ] **Formação completa, sociedades médicas, cursos, atuação hospitalar**
      (seção "Dr. João Lucas Aquino Rangel")
- [ ] **Condições efetivamente acompanhadas** (seção "Doenças autoimunes
      e inflamatórias")
- [ ] **Procedimentos guiados** — a seção inteira foi propositalmente
      deixada de fora (comentário no `index.html`, procurar por
      "15. PROCEDIMENTOS GUIADOS") até que o médico confirme quais
      procedimentos realiza, técnica utilizada, local, indicações,
      contraindicações e cuidados. O item "Procedimentos" também não
      aparece no menu até essa confirmação.
- [ ] **Fotografias reais**: retrato do médico, fachada, recepção,
      consultório e sala de espera. Hoje esses espaços usam formas
      orgânicas com a paleta de cores como placeholder — nunca fotos
      genéricas ou geradas por IA.
- [ ] **Avaliações de pacientes**: nenhum depoimento foi inventado. A
      seção está pronta para receber avaliações reais assim que
      existirem (texto, nome autorizado, origem e data).
- [ ] Revisão jurídica da Política de Privacidade, Cookies e Termos de Uso
- [ ] Domínio real (hoje o canonical/sitemap usam
      `https://www.drjoaolucasrangel.com.br/` como placeholder)

## Como editar

### 1) Dados de contato, CRM, RQE, horários
Tudo isso está centralizado no topo de `js/main.js`, no objeto `CONFIG`.
Qualquer elemento HTML com `data-field="crm"`, `data-wa`, `data-tel`,
`data-route`, `data-phone-display` ou `data-address-display` é
preenchido automaticamente a partir desse objeto — não é necessário
editar o HTML em vários lugares.

### 2) Número de WhatsApp
```js
whatsappNumber: "5512920006171",
whatsappBase: "https://wa.me/5512920006171",
```

### 3) Mensagens automáticas do seletor "Qual sinal levou você a buscar
uma avaliação?"
Ficam no objeto `MOTIVES`, em `js/main.js`. Cada motivo tem um texto
explicativo (sem diagnóstico) e uma mensagem de WhatsApp pronta.

### 4) Novas perguntas no FAQ
Basta duplicar um bloco `<details class="faq-item">...</details>` em
`index.html`, dentro do grupo correspondente.

### 5) Conteúdo educativo
A lista em "Conexões para compreender melhor a saúde" está marcada como
"Em preparação". Ao publicar um artigo, troque o `<span class="status">`
por um link para o texto (sempre escrito ou revisado pelo médico).

### 6) Cores e tipografia
Todos os tokens de cor, tipografia, espaçamento e raio de borda ficam em
`:root` no topo de `css/style.css`.

## Como rodar localmente

Site estático — basta abrir `index.html` no navegador. Para testar como
em produção (URLs relativas, fontes, etc.), sirva a pasta:

```bash
python3 -m http.server 8000
```

## Deploy na Vercel

O repositório já está configurado para publicar automaticamente na
Vercel a cada push, via `.github/workflows/deploy-vercel.yml`
(GitHub Actions) + `vercel.json` (cabeçalhos de segurança e cache).
Como é site estático, não há build — o próprio Vercel CLI publica os
arquivos diretamente.

> **Atenção:** este repositório é compartilhado por vários projetos de
> clientes diferentes, cada um em sua própria branch. A branch `main`
> está atualmente ocupada pelo site de outro cliente (HMHL Treinamentos).
> Por isso, o deploy deste projeto (Dr. João Lucas Aquino Rangel) é
> disparado por push na própria branch `claude/dr-joao-lucas-website-0lxhyv`,
> **não** em `main`. Se algum dia este site for promovido a `main`
> (ex.: repositório dedicado só para ele), ajuste o gatilho em
> `.github/workflows/deploy-vercel.yml`.

**Passo único de configuração** (feito uma vez pelo dono do repositório):

1. Gere um token em [vercel.com/account/tokens](https://vercel.com/account/tokens)
2. No GitHub, vá em **Settings → Secrets and variables → Actions →
   New repository secret**
3. Nome: `VERCEL_TOKEN` · Valor: o token gerado no passo 1
4. Pronto. A partir daí, todo push na branch `claude/dr-joao-lucas-website-0lxhyv`
   publica em produção. Também é possível disparar manualmente pela aba
   **Actions** do GitHub (workflow "Deploy to Vercel" → Run workflow).

Na primeira execução o Vercel CLI cria o projeto automaticamente — não
é necessário configurar `VERCEL_ORG_ID` nem `VERCEL_PROJECT_ID` à mão.

Alternativa sem GitHub Actions: importar o repositório diretamente pelo
[dashboard da Vercel](https://vercel.com/new) (Add New → Project →
selecionar `aireszzzzz/testeamvision` → escolher a branch
`claude/dr-joao-lucas-website-0lxhyv`). Nesse caso a Vercel usa sua
própria integração nativa com o GitHub, sem depender do workflow acima.

## Regras de conteúdo seguidas neste projeto

- Nenhuma informação médica, procedimento, convênio, valor, horário ou
  avaliação de paciente foi inventada.
- Nenhuma promessa de cura, diagnóstico garantido ou ausência de dor.
- A ferramenta de seleção de motivo **não diagnostica** — apenas
  organiza a mensagem de contato.
- Nenhum upload de exame, interpretação por IA ou chatbot clínico.
- `prefers-reduced-motion` é respeitado em todas as animações.
- Formulário não solicita dados sensíveis nem substitui atendimento de
  emergência (avisos fixos no próprio formulário e no rodapé).
