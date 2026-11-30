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
7. **Contato (`#contact`)** — Formulário estático com envio direto para Gmail via **EmailJS** e alternativa transparente via `mailto` + cópia estruturada.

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

## Configuração do Formulário de Contato (EmailJS + Gmail)

O formulário funciona 100% no front-end usando `@emailjs/browser`. Por segurança, **nunca armazene senhas de e-mail ou chaves privadas no repositório** — o EmailJS utiliza apenas uma **Public Key** restrita ao domínio publicado.

### Passo 1 — Criar conta e conectar o Gmail no EmailJS

1. Acesse [emailjs.com](https://www.emailjs.com/) e crie uma conta gratuita.
2. Em **Email Services → Add New Service**, escolha **Gmail**.
3. Conecte a conta `gustavovilela58@gmail.com` via OAuth oficial do Google e salve o **Service ID** gerado (ex.: `service_xxxxxx`).

### Passo 2 — Criar o Template de E-mail

Em **Email Templates → Create New Template**, configure:

- **To Email:** `gustavovilela58@gmail.com`
- **Reply To:** `{{reply_to}}`
- **Subject:** `[Portfólio] {{contact_type}} — {{subject}}`
- **Body (exemplo):**

```text
Novo contato recebido pelo portfólio:

Nome: {{from_name}}
E-mail: {{from_email}}
Organização: {{organization}}
Tipo de contato: {{contact_type}}
Assunto: {{subject}}
Data/Hora: {{sent_at}}

Mensagem:
{{message}}
```

Salve o **Template ID** gerado (ex.: `template_xxxxxx`).

### Passo 3 — Obter a Public Key e restringir domínios

1. Em **Account → General**, copie sua **Public Key**.
2. Em **Account → Security**, habilite a lista de domínios permitidos (**Allowed Origins**) adicionando a URL do seu GitHub Pages (ex.: `https://guscodex.github.io`) e `http://localhost:3000` para testes locais.

### Passo 4 — Configurar no projeto

Edite o arquivo `src/config/contactConfig.ts` substituindo os placeholders, **ou** defina as variáveis `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` e `VITE_EMAILJS_PUBLIC_KEY` no seu ambiente de build (GitHub Actions Secrets/Variables):

```ts
export const CONTACT_CONFIG = {
  DESTINATION_EMAIL: 'gustavovilela58@gmail.com',
  EMAILJS_SERVICE_ID: 'service_xxxxxx',
  EMAILJS_TEMPLATE_ID: 'template_xxxxxx',
  EMAILJS_PUBLIC_KEY: 'public_xxxxxx',
  RATE_LIMIT_MS: 30_000,
};
```

### Comportamento do fallback `mailto`

Enquanto os valores em `src/config/contactConfig.ts` permanecerem como placeholders (ou caso ocorra falha de rede no envio via EmailJS):
- O formulário **nunca simula um envio bem-sucedido**.
- Ele valida todos os campos, informa de forma transparente o estado da integração e disponibiliza o botão **Abrir no aplicativo de e-mail (`mailto:`)** já preenchido com assunto e corpo estruturado, além de **Copiar texto completo**.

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
2. Publique o conteúdo gerado em `dist/` via GitHub Actions (`actions/upload-pages-artifact` + `actions/deploy-pages`) ou branch `gh-pages`.
3. Todas as rotas funcionam via hash (`#home`, `#ux-ui`, `#projects`, `#consulting`, `#trajectory`, `#lab`, `#contact`) e todos os assets usam caminhos relativos (`./assets/...`), garantindo funcionamento tanto em domínio raiz quanto em subcaminho `usuario.github.io/repositorio/`.
