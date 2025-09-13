# 🚀 Развертывание RealToken Kazakhstan

## Варианты развертывания

### 1. Vercel (Рекомендуется для Next.js)

#### Автоматическое развертывание:
1. Подключите GitHub репозиторий к Vercel
2. Vercel автоматически определит настройки Next.js
3. Нажмите "Deploy"

#### Ручное развертывание:
```bash
# Установите Vercel CLI
npm i -g vercel

# Войдите в аккаунт
vercel login

# Разверните проект
vercel

# Для продакшена
vercel --prod
```

### 2. Netlify

#### Через Netlify CLI:
```bash
# Установите Netlify CLI
npm install -g netlify-cli

# Соберите проект
npm run build

# Разверните
netlify deploy --prod --dir=out
```

#### Через веб-интерфейс:
1. Подключите GitHub репозиторий
2. Настройки сборки:
   - Build command: `npm run build`
   - Publish directory: `out`

### 3. GitHub Pages

#### Настройка:
1. В `next.config.js` добавьте:
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  }
}

module.exports = nextConfig
```

2. Создайте GitHub Action в `.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - name: Checkout
      uses: actions/checkout@v3
      
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Build
      run: npm run build
      
    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./out
```

### 4. Docker

#### Создайте Dockerfile:
```dockerfile
FROM node:18-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT 3000

CMD ["node", "server.js"]
```

#### Сборка и запуск:
```bash
# Соберите образ
docker build -t realtoken-kazakhstan .

# Запустите контейнер
docker run -p 3000:3000 realtoken-kazakhstan
```

## Переменные окружения

Создайте файл `.env.local` для локальной разработки:

```env
# Solana RPC URL
NEXT_PUBLIC_SOLANA_RPC_URL=https://api.mainnet-beta.solana.com

# Phantom Wallet
NEXT_PUBLIC_PHANTOM_WALLET_URL=https://phantom.app

# App Configuration
NEXT_PUBLIC_APP_NAME=RealToken Kazakhstan
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Для продакшена настройте переменные в панели управления хостинга.

## Оптимизация для продакшена

### 1. Next.js конфигурация:
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  poweredByHeader: false,
  generateEtags: false,
  images: {
    domains: ['example.com'],
    formats: ['image/webp', 'image/avif']
  },
  experimental: {
    optimizeCss: true
  }
}

module.exports = nextConfig
```

### 2. Bundle анализ:
```bash
# Установите analyzer
npm install --save-dev @next/bundle-analyzer

# Добавьте в package.json
"analyze": "ANALYZE=true next build"
```

### 3. Performance мониторинг:
```bash
# Установите Web Vitals
npm install web-vitals

# Добавьте в _app.tsx
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals'

function sendToAnalytics(metric) {
  // Отправка метрик в аналитику
}

getCLS(sendToAnalytics)
getFID(sendToAnalytics)
getFCP(sendToAnalytics)
getLCP(sendToAnalytics)
getTTFB(sendToAnalytics)
```

## Мониторинг и аналитика

### 1. Vercel Analytics:
```bash
# Установите Vercel Analytics
npm install @vercel/analytics

# Добавьте в _app.tsx
import { Analytics } from '@vercel/analytics/react'

export default function App({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <Analytics />
    </>
  )
}
```

### 2. Error мониторинг (Sentry):
```bash
# Установите Sentry
npm install @sentry/nextjs

# Настройте в sentry.client.config.js
import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1.0,
})
```

## Безопасность

### 1. Content Security Policy:
```javascript
// next.config.js
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline';"
          }
        ]
      }
    ]
  }
}
```

### 2. Rate Limiting:
```bash
# Установите rate limiter
npm install express-rate-limit
```

## Резервное копирование

### 1. База данных:
```bash
# Создайте скрипт backup.sh
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mongodump --out backup_$DATE
```

### 2. Файлы:
```bash
# Синхронизация с S3
aws s3 sync ./public s3://your-bucket/public
```

## Troubleshooting

### Частые проблемы:

1. **Build ошибки**:
   - Проверьте версии Node.js и npm
   - Очистите кэш: `npm run clean`
   - Переустановите зависимости: `rm -rf node_modules && npm install`

2. **Runtime ошибки**:
   - Проверьте переменные окружения
   - Включите debug режим
   - Проверьте логи в панели управления хостинга

3. **Performance проблемы**:
   - Используйте Lighthouse для анализа
   - Оптимизируйте изображения
   - Включите кэширование

---

**Удачного развертывания! 🚀**
