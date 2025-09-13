// Типы для недвижимости
export interface Building {
  id: string;
  name: string;
  address: string;
  totalArea: number; // общая площадь в м²
  floors: number;
  apartments: Apartment[];
  collectionMint: string; // адрес NFT коллекции здания
  createdAt: Date;
  owner: string; // адрес владельца
}

export interface Apartment {
  id: string;
  buildingId: string;
  number: string; // номер квартиры
  area: number; // площадь квартиры в м²
  floor: number;
  rooms: number;
  squareMeters: SquareMeter[]; // массив квадратных метров
  collectionMint: string; // адрес NFT коллекции квартиры
  createdAt: Date;
  owner: string; // адрес владельца
}

export interface SquareMeter {
  id: string;
  apartmentId: string;
  meterNumber: number; // номер квадратного метра (1, 2, 3...)
  nftMint: string; // адрес NFT токена
  owner: string; // адрес владельца
  price?: number; // цена в SOL (если выставлено на продажу)
  isForSale: boolean;
  createdAt: Date;
}

// Типы для маркетплейса
export interface MarketplaceListing {
  id: string;
  squareMeterId: string;
  seller: string;
  price: number; // цена в SOL
  createdAt: Date;
  expiresAt?: Date;
  isActive: boolean;
}

// Типы для NFT метаданных
export interface NFTMetadata {
  name: string;
  description: string;
  image: string;
  attributes: {
    trait_type: string;
    value: string | number;
  }[];
}

// Типы для создания недвижимости
export interface CreateBuildingData {
  name: string;
  address: string;
  totalArea: number;
  floors: number;
}

export interface CreateApartmentData {
  buildingId: string;
  number: string;
  area: number;
  floor: number;
  rooms: number;
}

// Типы для API ответов
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// Типы для статистики
export interface PlatformStats {
  totalBuildings: number;
  totalApartments: number;
  totalSquareMeters: number;
  totalVolume: number; // общий объем торгов в SOL
  activeListings: number;
}
