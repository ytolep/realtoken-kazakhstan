# 🚀 Настройка GitHub репозитория

## Создание репозитория на GitHub

1. **Перейдите на GitHub.com** и войдите в свой аккаунт

2. **Создайте новый репозиторий:**
   - Нажмите кнопку "New" или "+" в правом верхнем углу
   - Выберите "New repository"

3. **Настройте репозиторий:**
   - **Repository name**: `realtoken-kazakhstan`
   - **Description**: `Real Estate Tokenization Platform on Solana Blockchain - Платформа для токенизации недвижимости на блокчейне Solana`
   - **Visibility**: Public (или Private по желанию)
   - **Initialize with README**: ❌ (не отмечайте, так как у нас уже есть README)
   - **Add .gitignore**: ❌ (не отмечайте, так как у нас уже есть .gitignore)
   - **Choose a license**: MIT License

4. **Создайте репозиторий** нажав кнопку "Create repository"

## Подключение локального репозитория к GitHub

После создания репозитория на GitHub, выполните следующие команды:

```bash
# Добавьте удаленный репозиторий (замените YOUR_USERNAME на ваш GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/realtoken-kazakhstan.git

# Переименуйте ветку в main (если нужно)
git branch -M main

# Отправьте код на GitHub
git push -u origin main
```

## Альтернативный способ через SSH

Если у вас настроен SSH ключ:

```bash
# Добавьте удаленный репозиторий через SSH
git remote add origin git@github.com:YOUR_USERNAME/realtoken-kazakhstan.git

# Переименуйте ветку в main
git branch -M main

# Отправьте код на GitHub
git push -u origin main
```

## Проверка подключения

После выполнения команд проверьте:

```bash
# Проверьте удаленные репозитории
git remote -v

# Проверьте статус
git status
```

## Дополнительные настройки

### 1. Настройка GitHub Pages (опционально)

Если хотите развернуть проект на GitHub Pages:

1. Перейдите в Settings → Pages
2. Выберите Source: "Deploy from a branch"
3. Выберите Branch: "main" / "root"
4. Нажмите Save

### 2. Настройка Issues и Projects

1. В репозитории перейдите в Issues
2. Включите Issues если они отключены
3. Создайте шаблоны для Issues и Pull Requests

### 3. Настройка веток

Рекомендуется настроить защиту ветки main:

1. Settings → Branches
2. Add rule для ветки main
3. Включите "Require pull request reviews before merging"

## Структура репозитория

После загрузки ваш репозиторий будет содержать:

```
realtoken-kazakhstan/
├── README.md                 # Описание проекта
├── .gitignore               # Игнорируемые файлы
├── package.json             # Зависимости Node.js
├── next.config.js           # Конфигурация Next.js
├── tailwind.config.js       # Конфигурация Tailwind CSS
├── tsconfig.json            # Конфигурация TypeScript
├── src/                     # Исходный код
│   ├── app/                # Next.js App Router
│   ├── components/         # React компоненты
│   ├── contexts/           # React контексты
│   ├── lib/                # Утилиты
│   └── types/              # TypeScript типы
└── public/                 # Статические файлы
```

## Следующие шаги

1. ✅ Создайте репозиторий на GitHub
2. ✅ Подключите локальный репозиторий
3. ✅ Загрузите код
4. 🔄 Настройте CI/CD (GitHub Actions)
5. 🔄 Настройте автоматическое развертывание
6. 🔄 Добавьте badges в README

## Полезные ссылки

- [GitHub Docs](https://docs.github.com/)
- [Git Handbook](https://guides.github.com/introduction/git-handbook/)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Vercel Deployment](https://vercel.com/docs)

---

**Удачной разработки! 🚀**
