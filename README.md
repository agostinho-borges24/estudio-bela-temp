# Template de site para negócios locais

Template responsivo em português de Angola para criar rapidamente sites institucionais de salões de beleza, clínicas, restaurantes e outros negócios locais.

A implementação atual apresenta o conteúdo de demonstração do **Estúdio Bela**, em Benguela. O projeto foi desenhado para servir de base reutilizável: o conteúdo de um novo cliente deve ser alterado principalmente em `src/config.ts`, sem duplicar ou reescrever os componentes da página.

## Funcionalidades

- Página única institucional com navegação por secções
- Informações de serviços, preços em kwanzas e chamadas para marcação
- Integração com WhatsApp por número e mensagens configuráveis
- Galeria de imagens com apresentação em arco
- Secções de equipa, testemunhos, horário e localização
- Redes sociais e ligação para o Google Maps
- Metadados SEO e Open Graph por página
- Layout responsivo para mobile, tablet e desktop
- Estados acessíveis para navegação por teclado e redução de movimento
- Renderização SSR com TanStack Start
- Tratamento de erros 404 e 500
- Testes unitários e de routing

## Tecnologias

| Tecnologia | Utilização |
| --- | --- |
| React 19 | Interface e componentes |
| TanStack Start | Framework SSR, middleware e aplicação |
| TanStack Router | Routing file-based |
| TanStack Query | Provider e infraestrutura de dados |
| TypeScript | Tipagem do projeto |
| Vite 8 | Desenvolvimento e compilação |
| Tailwind CSS 4 | Estilos utilitários e sistema de tema |
| Radix UI | Base de componentes de interface |
| shadcn/ui | Padrões de componentes reutilizáveis |
| Lucide React | Ícones |
| Nitro | Empacotamento e servidor de produção |
| Vitest / Testing Library | Testes |
| ESLint / Prettier | Qualidade e formatação |

## Estrutura do projeto

```text
src/
├── config.ts                 # Conteúdo principal do cliente
├── styles.css                # Tokens visuais, fontes e estilos globais
├── routes/
│   ├── __root.tsx            # Shell HTML, metadados globais e providers
│   └── index.tsx             # Página principal
├── components/
│   ├── site/
│   │   └── WaButton.tsx      # Links para WhatsApp e navegação em cápsula
│   └── ui/                   # Biblioteca de componentes de interface
├── lib/
│   ├── whatsapp.ts           # Links, mensagens e formatação Kz
│   ├── whatsapp.test.ts      # Testes da integração WhatsApp
│   ├── error-capture.ts      # Captura de erros do servidor
│   ├── error-page.ts         # Página HTML de erro
│   └── lovable-error-reporting.ts
├── test/
│   ├── setup.ts
│   └── app-routing.test.tsx
├── router.tsx                # Criação do router
├── server.ts                 # Wrapper do servidor SSR e erros 5xx
└── start.ts                  # Middleware e proteção CSRF

public/
├── favicon.ico
└── robots.txt
```

## Como personalizar para um cliente

### 1. Edite o ficheiro de configuração

Todas as informações visíveis e editáveis da página atual devem ser definidas em [`src/config.ts`](src/config.ts).

A configuração está organizada nas seguintes áreas:

| Área | Dados configurados |
| --- | --- |
| `nome` | Nome comercial exibido no cabeçalho, hero e rodapé |
| `slogan` | Frase principal da apresentação |
| `descricao` | Texto introdutório do negócio |
| `seo` | Título e descrição usados pelo navegador e redes sociais |
| `whatsapp` | Número internacional com apenas dígitos |
| `mensagemGeral` | Mensagem da ligação geral para WhatsApp |
| `mensagemServico` | Modelo usado nos serviços; suporta `{servico}` e `{nome}` |
| `morada` | Endereço e URL do mapa |
| `horario` | Dias e períodos de atendimento |
| `redes` | URLs do Instagram e Facebook |
| `textos` | Títulos, etiquetas de botões e textos de navegação |
| `servicos` | Nome, descrição, preço e indicação de preço mínimo |
| `galeria` | Caminho das fotografias e texto alternativo |
| `equipa` | Membros da equipa, funções e biografias |
| `testemunhos` | Citações e autores |
| `freelancer` | Créditos e URL opcional no rodapé |

Exemplo mínimo para alterar o conteúdo principal:

```ts
export const siteConfig = {
  nome: "Clínica Exemplo",
  slogan: "Cuidar de si com conforto e confiança.",
  descricao: "Atendimento personalizado no centro da cidade.",
  whatsapp: "244923123456",
  // restante da configuração...
};
```

### 2. Ajuste a identidade visual

Para recolorir ou alterar tipografia, edite [`src/styles.css`](src/styles.css). O tema usa Tailwind CSS 4 e tokens OKLCH em `:root`.

Os principais tokens visuais são:

- `--background` e `--foreground`: fundo e texto
- `--primary` e `--primary-foreground`: cor principal e texto sobre ela
- `--card`: fundo das caixas
- `--border`, `--muted` e `--accent`: divisórias e estados neutros
- `--gradient-arch`: fundo dos arcos sem fotografia
- `--font-display` e `--font-sans`: famílias tipográficas

As fontes são carregadas pelo Google Fonts em `src/routes/__root.tsx`. Se forem trocadas, atualize também o `<link>` correspondente e o nome da família em `src/styles.css`.

### 3. Adicione fotografias

Coloque os ficheiros em `public/images/` e configure os caminhos em `src/config.ts`:

```text
public/
└── images/
    ├── hero.jpg
    ├── servico-1.jpg
    └── equipa-1.jpg
```

```ts
galeria: [
  { src: "/images/hero.jpg", alt: "Interior do salão" },
  { src: "/images/servico-1.jpg", alt: "Cliente a fazer uma trança" },
],
```

Quando `src` estiver vazio, o componente continua a apresentar um arco em degradê em vez de uma imagem quebrada. Use formatos modernos como WebP sempre que possível e mantenha uma proporção aproximada de `3:4` para as fotografias da galeria.

### 4. Configure WhatsApp

O número deve incluir o código internacional, sem espaços, `+`, parênteses ou hífen. Em Angola, por exemplo:

```ts
whatsapp: "244923123456",
```

As funções em [`src/lib/whatsapp.ts`](src/lib/whatsapp.ts) removem caracteres não numéricos, codificam a mensagem e formam o endereço `https://wa.me/...`.

Para mensagens específicas por serviço, use placeholders:

```ts
mensagemServico: "Olá! Quero marcar {servico} no {nome}.",
```

Se houver um número ou mensagem diferente para um tipo de serviço, poderá ser necessário ampliar a configuração e passar parâmetros próprios para `WaLink`.

### 5. Atualize os metadados

Os metadados desta página são definidos por `c.seo` em `src/routes/index.tsx`:

- `<title>`
- descrição
- Open Graph title e description
- tipo de página
- locale `pt_AO`
- Twitter Card

Para um novo domínio ou negócio, revise também o idioma em `src/routes/__root.tsx` e a configuração de imagens quando forem adicionadas. Não adicione `og:image` ou `twitter:image` no layout raíz sem uma imagem própria definida para cada página; uma página herdaria a imagem incorreta.

## Desenvolvimento local

### Pré-requisitos

- Node.js 20 ou superior recomendado
- Bun 1.2 ou superior, opcional
- npm incluído com Node.js

### Com npm

```sh
npm install
npm run dev
```

### Com Bun

```sh
bun install
bun run dev
```

O servidor de desenvolvimento é iniciado pelo Vite. Os testes e a compilação podem ser executados com npm ou com os comandos equivalentes do Bun.

## Scripts disponíveis

| Comando | Função |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Cria a versão de produção |
| `npm run build:dev` | Cria com o modo de desenvolvimento |
| `npm run preview` | Serve localmente a compilação |
| `npm run lint` | Executa ESLint |
| `npm run format` | Formata os ficheiros com Prettier |
| `npm run test` | Executa os testes uma vez |
| `npm run test:watch` | Executa os testes em modo watch |

Substitua `npm run` por `bun run` se estiver a usar Bun.

## Testes

O projeto inclui testes para:

- Codificação de ligações do WhatsApp
- Substituição do nome e serviço nas mensagens
- Formatação de valores em kwanzas
- Matching da rota `/`

```sh
npm run test
```

Ao adicionar novas páginas ou comportamento, mantenha testes próximos da unidade ou no ficheiro [`src/test/app-routing.test.tsx`](src/test/app-routing.test.tsx).

## Build e publicação

Gere a versão de produção:

```sh
npm run build
```

O projeto usa TanStack Start com o Nitro. A configuração em `vite.config.ts` reutiliza o preset configurado pela integração Lovable e direciona o servidor SSR para `src/server.ts`.

Não edite manualmente `src/routeTree.gen.ts`: esta árvore é gerada pelo TanStack Router.

Não adicione manualmente os plugins já fornecidos pela integração Lovable em `vite.config.ts`, e não configure `ssr.external`, `resolve.external` ou compressão adicional. A publicação da integração depende desses padrões.

## Estado atual da implementação

- Não é necessária uma base de dados para o template atual.
- Não há variáveis de ambiente obrigatórias para a página estática.
- Não há formulário com envio de dados no backend.
- Todas as marcações dependem de ligação externa ao WhatsApp.
- Os dados do `siteConfig` são carregados e renderizados no cliente e no servidor.
- A galeria aceita URLs vazias e apresenta um substituto visual em degradê.
- Existe página personalizada para rota inexistente e para falhas de renderização.
- A integração Lovable fornece wrappers de erro e configuração de servidor; não remova esses ficheiros sem substituir a sua funcionalidade.

## Checklist para entrega ao cliente

- [ ] Substituir todos os dados de demonstração em `src/config.ts`
- [ ] Confirmar o número internacional do WhatsApp
- [ ] Testar todas as mensagens com nomes de serviços contendo caracteres especiais
- [ ] Substituir a favicon e as imagens públicas
- [ ] Adicionar fotografias reais com texto alternativo correto
- [ ] Rever título, descrição, idioma e URLs das redes sociais
- [ ] Validar morada e ligação do Google Maps
- [ ] Confirmar horários e feriados
- [ ] Confirmar preços e indicar os que são “a partir de”
- [ ] Rever nome e link dos créditos do freelancer
- [ ] Verificar contraste e navegação por teclado
- [ ] Executar `npm run lint`
- [ ] Executar `npm run test`
- [ ] Executar `npm run build`
- [ ] Testar página em mobile, tablet e desktop
- [ ] Testar contacto WhatsApp em dispositivo real
- [ ] Configurar domínio e analytics, caso necessários

## Convenções do template

- Mantenha todo o conteúdo específico do cliente em `src/config.ts`.
- Coloque imagens em `public/`, não dentro de `src/`.
- Preserve o `<Outlet />` em `src/routes/__root.tsx`.
- Defina novas rotas usando ficheiros em `src/routes/`.
- Não crie rotas dentro de `src/pages/` ou `src/routes/_app/`.
- Não altere `src/routeTree.gen.ts` manualmente.
- Não coloque chave Lovable, API keys ou secrets no código do browser.
- Novos serviços de banco de dados ou integrações devem ser realizados pelos mecanismos geridos pela plataforma Lovable.
