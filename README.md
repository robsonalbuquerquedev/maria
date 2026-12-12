# Mariá | Catálogo de Moda Feminina

<p align="center">
  <strong>Um catálogo digital de moda feminina, desenvolvido para apresentar produtos, consultar disponibilidade e facilitar o contato com a loja.</strong>
</p>

<p align="center">
  <a href="https://maria-three-ochre.vercel.app/">Acessar projeto</a>
</p>

---

## Sobre o projeto

**Mariá** é um catálogo digital de moda feminina desenvolvido para oferecer uma experiência simples, elegante e intuitiva na apresentação de produtos.

A aplicação permite que os visitantes explorem as coleções, visualizem detalhes dos produtos, consultem cores disponíveis e verifiquem a disponibilidade de estoque.

A comunicação entre clientes e loja acontece diretamente pelo WhatsApp, facilitando dúvidas, consultas e solicitações de reposição.

O projeto também possui um painel administrativo privado para gerenciamento do estoque.

## Demonstração

**Aplicação em produção:**  
https://maria-three-ochre.vercel.app/

## Funcionalidades

### Catálogo público
- Página inicial com apresentação da marca e produtos em destaque.
- Listagem de produtos disponíveis.
- Pesquisa de produtos por nome.
- Filtros por situação do estoque.
- Página individual com detalhes de cada produto.
- Exibição de imagens, cores e disponibilidade.
- Identificação de produtos disponíveis, com última unidade ou esgotados.

### Integração com WhatsApp
- Botões para contato direto com a loja.
- Mensagens personalizadas de acordo com o produto e a disponibilidade.
- Possibilidade de consultar reposição de produtos esgotados.

### Painel administrativo
- Autenticação de administrador.
- Acesso restrito ao gerenciamento de estoque.
- Consulta das quantidades disponíveis por produto e cor.
- Atualização das quantidades em estoque.
- Identificação de produtos esgotados e com poucas unidades.

### Experiência e otimização
- Interface responsiva para dispositivos móveis e desktops.
- Identidade visual própria da marca Mariá.
- Metadados para mecanismos de busca.
- Imagem Open Graph para compartilhamento nas redes sociais.
- Navegação com recursos do Next.js.

## Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| Next.js 16 | Framework da aplicação |
| React 19 | Construção da interface |
| TypeScript | Tipagem estática |
| Tailwind CSS 4 | Estilização |
| Supabase | Banco de dados e autenticação |
| Supabase Storage | Armazenamento de imagens |
| Supabase SSR | Integração com sessões no servidor |
| Lucide React | Ícones |
| Vercel | Hospedagem e publicação |

## Arquitetura do projeto

A aplicação utiliza a estrutura App Router do Next.js, com separação entre páginas públicas, área administrativa, componentes reutilizáveis, acesso aos dados e integração com serviços externos.

```text
maria/
├── app/
│   ├── (store)/
│   │   ├── produtos/
│   │   │   └── [slug]/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── admin/
│   │   ├── login/
│   │   └── estoque/
│   ├── api/
│   ├── globals.css
│   ├── layout.tsx
│   └── favicon.ico
├── public/
│   └── og-image.png
├── src/
│   ├── components/
│   │   ├── admin/
│   │   ├── layout/
│   │   └── ...
│   ├── data/
│   ├── lib/
│   │   └── supabase/
│   └── types/
├── .env.local
├── .gitignore
├── next.config.ts
├── package.json
└── README.md
```

## Como executar o projeto

### Pré-requisitos

- Node.js compatível com a versão do Next.js utilizada.
- npm.
- Projeto configurado no Supabase.

### 1. Clonar o repositório

```bash
git clone https://github.com/robsonalbuquerquedev/maria.git
```

### 2. Entrar na pasta

```bash
cd maria
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar as variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Substitua os valores de exemplo pelas credenciais correspondentes ao seu projeto Supabase.

**Importante:** nunca publique senhas, tokens privados ou chaves `service_role` no repositório.

### 5. Executar em desenvolvimento

```bash
npm run dev
```

Acesse:

http://localhost:3000

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção |
| `npm run start` | Inicia a aplicação em produção |
| `npm run lint` | Executa a verificação de código |
| `npx tsc --noEmit` | Verifica os tipos TypeScript |

## Banco de dados e segurança

O Supabase é responsável pela persistência dos dados, autenticação administrativa e armazenamento das imagens dos produtos.

A aplicação utiliza integração com Supabase no servidor e controle de acesso para proteger as operações administrativas.

As políticas de segurança do banco de dados devem permanecer habilitadas, garantindo que operações de gerenciamento de estoque sejam realizadas somente por usuários autorizados.

## Deploy

A aplicação está publicada na **Vercel**, com integração ao Supabase.

**Produção:** https://maria-three-ochre.vercel.app/

Para publicar uma nova versão utilizando a Vercel CLI:

```bash
vercel --prod
```

## Autor

**Robson Albuquerque**

Desenvolvedor Front-End | Análise e Desenvolvimento de Sistemas

- Portfólio: https://robson-next-portfolio.vercel.app/
- GitHub: https://github.com/robsonalbuquerquedev

---

<p align="center">
  Desenvolvido com dedicação para a <strong>Mariá</strong> 🌸
</p>