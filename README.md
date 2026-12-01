# Gustavo Vilela Santos — Portfólio Profissional (PT-BR | EN)

Site estático bilíngue (Português do Brasil e Inglês) construído com **React + TypeScript + Tailwind CSS v4 + Vite**, preparado para hospedagem 100% estática no **GitHub Pages** sem necessidade de backend ou banco de dados.

Posiciona a atuação profissional na interseção entre **UX/UI Design, Consultoria de Inovação (12 frentes), Gestão de Projetos (PMO), Estruturação de Projetos, Captação de Recursos (FINEP, BNDES, EMBRAPII, FAPESP, Lei do Bem), Inovação Pública (CPSI) e Desenvolvimento de Negócios**.

---

## Principais módulos

1. **Início (`#home`)** — Posicionamento executivo, métricas verificadas do currículo, 4 pilares de atuação (com destaque para UX/UI), showcase de cases, resumo de consultoria e CTA de contato.
2. **UX/UI Design (`#ux-ui`)** — Seção estratégica dedicada com 3 pilares de competências (UX, UI e Product/Strategic Design), processo em 5 etapas, **Design System Specimen interativo** e explorador de cases reais em 15 dimensões.
3. **Projetos & Cases (`#projects`)** — 12 cases documentados com busca, filtro por categoria, espaços estruturados para documentação visual, projetos relacionados e navegação entre cases.
4. **Consultoria & Funding Hub (`#consulting`)** — Grade executiva das 12 frentes de consultoria com filtro por pilar estratégico e modal de escopo completo, Radar de Maturidade em 11 dimensões, Estratégia, Inovação Aberta, Transformação Digital & IA, Estruturação em 6 fases, Funding Intelligence, Triagem de Aderência, Pipeline de 12 etapas, 7 blocos FINEP e 7 etapas CPSI.
5. **Trajetória (`#trajectory`)** — Linha do tempo interativa, narrativa de carreira, formação acadêmica, certificações, reconhecimentos e matriz de competências.
6. **Lab, PMO & Insights (`#lab`)** — Dashboard PMO demonstrativo (KPIs, Gantt, Kanban arrastável e Matriz de Riscos 5×5), Innovation Lab (8 iniciativas) e Insights (artigos técnicos).
7. **Contato (`#contact`)** — Formulário estático com envio direto para o Gmail via **Web3Forms** e alternativa transparente via `mailto` + cópia estruturada.

---

## Sistema Bilíngue (PT-BR | EN)

- **Idioma padrão:** `pt-BR`.
- **Persistência:** salva a escolha do visitante em `localStorage` (`gvs:v2:lang`), sincroniza `<html lang="...">`, `<title>` e `<meta name="description">`.
- **Fallback seguro:** caso alguma chave não exista em inglês, o dicionário retorna automaticamente a versão em `pt-BR`.
- **Arquivos de idioma:**
  - Interface e textos estruturais: `src/data/translations/pt-BR.json` e `src/data/translations/en.json`
  - Conteúdo de domínio (cases, serviços, experiências, frameworks, UX/UI): `src/data/localizedContent.ts` e `src/data/uxUiData.ts`
  - Contexto e hook: `src/i18n/LanguageContext.tsx`

---

## Configuração do Formulário de Contato (Web3Forms → Gmail)

O formulário envia a mensagem **direto para `gustavovilela58@gmail.com`**, sem servidor próprio, usando o [Web3Forms](https://web3forms.com) (gratuito até 250 envios/mês). O visitante só preenche e clica em **Enviar**; ao responder o e-mail recebido, a resposta vai para o endereço que o visitante informou (`Reply-To`).

### Passo 1 — Gerar a Access Key

1. Acesse [web3forms.com](https://web3forms.com), digite `gustavovilela58@gmail.com` em **Create Access Key**.
2. A chave chega por e-mail (formato `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`).
3. (Opcional) No painel do Web3Forms, restrinja os domínios permitidos ao seu GitHub Pages.

A Access Key é **pública**: ela só consegue entregar mensagens para o e-mail em que foi criada, então pode ficar no bundle do site.

### Passo 2 — Configurar no projeto

A chave já está definida como padrão em `src/config/contactConfig.ts` (`DEFAULT_WEB3FORMS_ACCESS_KEY`), então o envio funciona sem configuração extra. Para trocá-la sem editar o código, defina a variável de ambiente de build `VITE_WEB3FORMS_ACCESS_KEY`:

- **Local:** crie um arquivo `.env.local` na raiz com
  ```bash
  VITE_WEB3FORMS_ACCESS_KEY="sua-access-key"
  ```
- **GitHub Pages (GitHub Actions):** em *Settings → Secrets and variables → Actions*, crie a variável/secret `VITE_WEB3FORMS_ACCESS_KEY` e passe-a no passo de build (`env: VITE_WEB3FORMS_ACCESS_KEY: ${{ secrets.VITE_WEB3FORMS_ACCESS_KEY }}`).

### O que chega no seu e-mail

- **Assunto:** `[Portfólio] <Tipo de contato> — <Assunto>`
- **Corpo:** Nome, E-mail, Organização, Tipo de contato, Assunto, Mensagem e data/hora do envio.

### Proteções e fallback

- Validação de campos, campo *honeypot* anti-spam e limite de 1 envio a cada 30 s por navegador.
- Sem a Access Key configurada (ou se o envio falhar), o formulário **nunca simula sucesso**: ele oferece **Abrir no aplicativo de e-mail (`mailto:`)** já preenchido e **Copiar texto completo**.

---

## Agendamento pelo Google Calendar (a partir das 18h)

A página de Contato exibe a **página de agendamento** do Google Calendar (*appointment schedule*). Os horários, conflitos com a sua agenda, convites e o link do Google Meet são todos gerenciados pelo próprio Google Calendar — o site só exibe a página.

1. No [Google Calendar](https://calendar.google.com), clique em **Criar → Agenda de horários** (*Appointment schedule*).
2. Defina a duração (ex.: 30 min) e a **disponibilidade semanal a partir das 18:00** (ex.: seg–sex, 18:00–21:00), fuso `(GMT-03:00) Brasília`.
3. Em **Agenda verificada**, deixe sua agenda principal marcada para bloquear horários ocupados; ative **Google Meet**.
4. Salve, clique em **Compartilhar → Página de agendamento** e copie o link.
5. Cole o link em `DEFAULT_GOOGLE_CALENDAR_BOOKING_URL` (`src/config/contactConfig.ts`) ou na variável de build `VITE_GOOGLE_CALENDAR_BOOKING_URL`.

Links completos (`https://calendar.google.com/calendar/appointments/...`) aparecem **embutidos** na página; links curtos (`https://calendar.app.google/...`) aparecem como botão que abre em nova aba. Sem link configurado, a seção fica oculta.

---

## Desenvolvimento local e publicação no GitHub Pages

```bash
# Instalar dependências
npm install

# Rodar localmente (porta 3000)
npm run dev

# Verificar tipagem e lint
npm run lint

# Gerar build estático em /dist (com caminhos relativos via base: './')
npm run build
```

Para publicar no **GitHub Pages**:
1. Faça push do repositório para o GitHub.
2. Em *Settings → Pages → Build and deployment → Source*, selecione **GitHub Actions** (uma única vez).
   O workflow `.github/workflows/deploy-pages.yml` publica o site automaticamente a cada push na `main` (ou manualmente em *Actions → Deploy to GitHub Pages → Run workflow*).
3. Todas as rotas funcionam via hash (`#home`, `#ux-ui`, `#projects`, `#consulting`, `#trajectory`, `#lab`, `#contact`) e todos os assets usam caminhos relativos (`./assets/...`), garantindo funcionamento tanto em domínio raiz quanto em subcaminho `usuario.github.io/repositorio/`.
