# 🏠 RealToken Kazakhstan

Платформа для токенизации недвижимости на блокчейне Solana. Позволяет разделить недвижимость на квадратные метры и торговать ими как NFT токенами.

## 🚀 Особенности

- **Токенизация недвижимости**: Каждый квадратный метр недвижимости становится отдельным NFT токеном
- **Иерархическая структура**: Здание → Квартира → Квадратный метр
- **Маркетплейс**: Торговля частичными NFT токенами
- **Профиль инвестора**: Управление портфелем недвижимости
- **Phantom Wallet**: Интеграция с кошельком Solana

## 🛠 Технологии

- **Frontend**: Next.js 14, React, TypeScript
- **Стилизация**: Tailwind CSS
- **Блокчейн**: Solana, @solana/web3.js
- **Кошелек**: Phantom Wallet Adapter
- **UI компоненты**: Lucide React, Custom Components

## 📦 Установка

1. Клонируйте репозиторий:
```bash
git clone https://github.com/yourusername/realtoken-kazakhstan.git
cd realtoken-kazakhstan
```

2. Установите зависимости:
```bash
npm install
```

3. Запустите проект:
```bash
npm run dev
```

4. Откройте [http://localhost:3000](http://localhost:3000) в браузере

## 🏗 Структура проекта

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Главная страница
│   ├── marketplace/       # Маркетплейс
│   ├── profile/           # Профиль пользователя
│   └── create-apartment/  # Создание квартиры
├── components/            # React компоненты
│   ├── ui/               # UI компоненты
│   ├── WalletButton.tsx  # Кнопка подключения кошелька
│   └── UserProfile.tsx   # Профиль пользователя
├── contexts/             # React контексты
│   └── WalletContext.tsx # Контекст кошелька
├── lib/                  # Утилиты
│   ├── solana.ts         # Solana функции
│   └── utils.ts          # Общие утилиты
└── types/                # TypeScript типы
    └── index.ts          # Определения типов
```

## 🎯 Функциональность

### Главная страница
- Подключение Phantom кошелька
- Обзор платформы
- Навигация по разделам

### Маркетплейс
- Просмотр доступных NFT токенов
- Покупка квадратных метров
- Фильтрация и поиск

### Профиль пользователя
- Просмотр портфеля недвижимости
- Управление квадратными метрами
- История транзакций

## 🔧 Разработка

### Доступные команды

```bash
npm run dev          # Запуск в режиме разработки
npm run build        # Сборка для продакшена
npm run start        # Запуск продакшен сборки
npm run lint         # Проверка кода линтером
```

### Структура NFT

- **Здание**: NFT коллекция
- **Квартира**: Подколлекция здания
- **Квадратный метр**: Индивидуальный NFT токен

## 📱 Скриншоты

![Главная страница](screenshots/main-page.png)
![Маркетплейс](screenshots/marketplace.png)
![Профиль](screenshots/profile.png)

## 🤝 Вклад в проект

1. Форкните репозиторий
2. Создайте ветку для новой функции (`git checkout -b feature/amazing-feature`)
3. Зафиксируйте изменения (`git commit -m 'Add amazing feature'`)
4. Отправьте в ветку (`git push origin feature/amazing-feature`)
5. Откройте Pull Request

## 📄 Лицензия

Этот проект лицензирован под MIT License - см. файл [LICENSE](LICENSE) для деталей.

## 📞 Контакты

- **Проект**: [RealToken Kazakhstan](https://github.com/yourusername/realtoken-kazakhstan)
- **Issues**: [GitHub Issues](https://github.com/yourusername/realtoken-kazakhstan/issues)

## 🙏 Благодарности

- [Solana](https://solana.com/) - Блокчейн платформа
- [Next.js](https://nextjs.org/) - React фреймворк
- [Tailwind CSS](https://tailwindcss.com/) - CSS фреймворк
- [Phantom](https://phantom.app/) - Solana кошелек

---

**© 2025 RealToken Kazakhstan. Powered by Solana.**