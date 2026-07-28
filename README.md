# Kali Portfolio

Next.js portfolio foundation available at:

```text
http://localhost:3023
```

## Local Development

```bash
nvm use
pnpm install
pnpm dev
```

## Docker Development

```bash
cp .env.example .env
pnpm docker:dev
```

## Docker Production

```bash
pnpm docker:build
pnpm docker:run
```
