# pet-fe

Frontend web do projeto PetClinic, construido com Next.js (App Router), React e TypeScript.

## Stack

- Next.js 16.2.6
- React 19.2.4
- TypeScript 5
- Tailwind CSS 4

## Funcionalidades atuais

- Listagem e busca de proprietarios
- Cadastro e edicao de proprietarios
- Cadastro e edicao de pets
- Cadastro de visitas
- Listagem de veterinarios

## Integracao com o backend

O frontend se comunica com o backend `pet-clinic` usando duas URLs:

- `NEXT_PUBLIC_API_URL`: usada no navegador
- `INTERNAL_API_URL`: usada no lado servidor (SSR)

Arquivo de exemplo: `.env.example`

```env
NEXT_PUBLIC_API_URL=http://domain.com
INTERNAL_API_URL=http://host.internal.domain.com
```

Para ambiente local com os containers atuais, ajuste para:

```env
NEXT_PUBLIC_API_URL=http://localhost:7272
INTERNAL_API_URL=http://host.docker.internal:7272
```

## Executar local (sem Docker)

Requisitos:

- Node.js 22+
- npm

Comandos:

```bash
npm ci
npm run dev
```

Aplicacao: `http://localhost:3000`

## Executar com Docker

Requisitos:

- Docker + Docker Compose
- Backend `pet-clinic` rodando na porta `7272`

Na pasta `pet-fe`:

```bash
docker compose up --build -d
```

Portas:

- Host `7373` -> Container `3000`

Parar:

```bash
docker compose down
```

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Estrutura principal

- `app/owners`: fluxo de proprietarios
- `app/vets`: listagem de veterinarios
- `components/OwnerForm.tsx`: formulario de proprietarios
- `components/PetForm.tsx`: formulario de pets
- `components/VisitForm.tsx`: formulario de visitas
- `components/Breadcrumb.tsx`: breadcrumb reutilizavel
- `lib/api.ts`: cliente HTTP e tratamento de erros
