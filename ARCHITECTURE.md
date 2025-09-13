# 🏗 Архитектура Real Estate Tokenization Platform

## Общая схема системы

```mermaid
graph TB
    subgraph "Frontend (Next.js)"
        A[Главная страница] --> B[Подключение кошелька]
        A --> C[Создание здания]
        A --> D[Мои здания]
        A --> E[Маркетплейс]
        
        C --> F[Создание квартиры]
        F --> G[Токенизация м²]
        
        D --> H[Визуализация зданий]
        H --> I[Просмотр квартир]
        I --> J[Просмотр квадратных метров]
        
        E --> K[Фильтрация объявлений]
        E --> L[Покупка NFT токенов]
    end
    
    subgraph "Blockchain (Solana)"
        M[Phantom Wallet] --> N[Solana RPC]
        N --> O[NFT Коллекция здания]
        O --> P[NFT Коллекция квартиры]
        P --> Q[NFT Токены м²]
        
        R[Metaplex] --> O
        R --> P
        R --> Q
    end
    
    subgraph "Data Layer"
        S[Локальное состояние] --> T[Моковые данные]
        T --> U[Типы TypeScript]
    end
    
    B --> M
    C --> O
    F --> P
    G --> Q
    L --> Q
```

## Структура NFT коллекций

```mermaid
graph TD
    A[🏢 Здание] --> B[🏠 Квартира 1]
    A --> C[🏠 Квартира 2]
    A --> D[🏠 Квартира N]
    
    B --> E[📐 м² 1]
    B --> F[📐 м² 2]
    B --> G[📐 м² N]
    
    C --> H[📐 м² 1]
    C --> I[📐 м² 2]
    C --> J[📐 м² N]
    
    D --> K[📐 м² 1]
    D --> L[📐 м² 2]
    D --> M[📐 м² N]
    
    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style C fill:#f3e5f5
    style D fill:#f3e5f5
    style E fill:#e8f5e8
    style F fill:#e8f5e8
    style G fill:#e8f5e8
    style H fill:#e8f5e8
    style I fill:#e8f5e8
    style J fill:#e8f5e8
    style K fill:#e8f5e8
    style L fill:#e8f5e8
    style M fill:#e8f5e8
```

## Поток данных

```mermaid
sequenceDiagram
    participant U as Пользователь
    participant W as Phantom Wallet
    participant F as Frontend
    participant S as Solana RPC
    participant M as Metaplex
    
    U->>F: Подключение кошелька
    F->>W: Запрос подключения
    W->>F: Подтверждение
    F->>S: Проверка баланса
    
    U->>F: Создание здания
    F->>M: Создание NFT коллекции
    M->>S: Транзакция создания
    S->>F: Адрес коллекции
    
    U->>F: Создание квартиры
    F->>M: Создание подколлекции
    M->>S: Транзакция создания
    S->>F: Адрес подколлекции
    
    U->>F: Токенизация м²
    loop Для каждого м²
        F->>M: Создание NFT токена
        M->>S: Транзакция создания
        S->>F: Адрес токена
    end
    
    U->>F: Просмотр маркетплейса
    F->>S: Запрос NFT данных
    S->>F: Данные токенов
    F->>U: Отображение объявлений
```

## Компоненты системы

### Frontend (Next.js 14)
- **App Router**: Современная маршрутизация Next.js
- **TypeScript**: Типизация для безопасности
- **Tailwind CSS**: Стилизация компонентов
- **React Hooks**: Управление состоянием

### Blockchain Integration
- **Solana Web3.js**: Взаимодействие с блокчейном
- **Metaplex**: Создание и управление NFT
- **Phantom Wallet**: Подключение кошелька
- **Wallet Adapter**: Универсальный интерфейс кошельков

### Data Models
```typescript
Building {
  id: string
  name: string
  address: string
  totalArea: number
  floors: number
  collectionMint: string
  owner: string
}

Apartment {
  id: string
  buildingId: string
  number: string
  area: number
  floor: number
  rooms: number
  collectionMint: string
  owner: string
}

SquareMeter {
  id: string
  apartmentId: string
  meterNumber: number
  nftMint: string
  owner: string
  price?: number
  isForSale: boolean
}
```

## Безопасность

1. **Wallet Integration**: Безопасное подключение через Phantom
2. **Transaction Signing**: Подписание транзакций пользователем
3. **Input Validation**: Валидация всех пользовательских данных
4. **Error Handling**: Обработка ошибок блокчейна

## Масштабируемость

1. **Modular Architecture**: Модульная архитектура компонентов
2. **Type Safety**: TypeScript для предотвращения ошибок
3. **State Management**: Эффективное управление состоянием
4. **API Ready**: Готовность к интеграции с API

## Развертывание

1. **Development**: `npm run dev` - локальная разработка
2. **Production**: `npm run build` - сборка для продакшена
3. **Environment**: Настройка через `.env.local`
4. **RPC**: Переключение между devnet/mainnet
