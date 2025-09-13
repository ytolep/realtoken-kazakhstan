import { Connection, PublicKey, Keypair, Transaction, SystemProgram, LAMPORTS_PER_SOL } from '@solana/web3.js';
import { WalletContextState } from '@solana/wallet-adapter-react';

// Настройка подключения к Solana
export const SOLANA_RPC_URL = process.env.NEXT_PUBLIC_SOLANA_RPC_URL || 'https://api.devnet.solana.com';
export const connection = new Connection(SOLANA_RPC_URL, 'confirmed');

// Упрощенная функция для работы с кошельком
export const getWalletInfo = (wallet: WalletContextState) => {
  if (!wallet.publicKey) {
    throw new Error('Кошелек не подключен');
  }
  
  return {
    publicKey: wallet.publicKey,
    connected: wallet.connected,
    signTransaction: wallet.signTransaction,
    signAllTransactions: wallet.signAllTransactions,
  };
};

// Утилиты для работы с SOL
export const lamportsToSol = (lamports: number): number => {
  return lamports / LAMPORTS_PER_SOL;
};

export const solToLamports = (sol: number): number => {
  return sol * LAMPORTS_PER_SOL;
};

// Функция для создания NFT коллекции здания (заглушка)
export const createBuildingCollection = async (
  wallet: WalletContextState,
  buildingData: {
    name: string;
    description: string;
    image: string;
    symbol: string;
  }
) => {
  if (!wallet.publicKey || !wallet.signTransaction) {
    throw new Error('Кошелек не подключен');
  }

  // Имитируем создание NFT коллекции
  const mockCollection = {
    publicKey: new PublicKey('11111111111111111111111111111111'), // Mock address
    signature: 'mock-signature',
    response: {
      signature: 'mock-signature',
      publicKey: wallet.publicKey,
    }
  };

  console.log('Создана коллекция здания:', buildingData.name);
  return mockCollection;
};

// Функция для создания NFT коллекции квартиры (заглушка)
export const createApartmentCollection = async (
  wallet: WalletContextState,
  apartmentData: {
    name: string;
    description: string;
    image: string;
    symbol: string;
    parentCollection: string; // адрес родительской коллекции здания
  }
) => {
  if (!wallet.publicKey || !wallet.signTransaction) {
    throw new Error('Кошелек не подключен');
  }

  // Имитируем создание NFT коллекции квартиры
  const mockCollection = {
    publicKey: new PublicKey('22222222222222222222222222222222'), // Mock address
    signature: 'mock-apartment-signature',
    response: {
      signature: 'mock-apartment-signature',
      publicKey: wallet.publicKey,
    }
  };

  console.log('Создана коллекция квартиры:', apartmentData.name);
  return mockCollection;
};

// Функция для создания NFT токена квадратного метра (заглушка)
export const createSquareMeterNFT = async (
  wallet: WalletContextState,
  squareMeterData: {
    name: string;
    description: string;
    image: string;
    attributes: Array<{ trait_type: string; value: string | number }>;
    parentCollection: string; // адрес коллекции квартиры
  }
) => {
  if (!wallet.publicKey || !wallet.signTransaction) {
    throw new Error('Кошелек не подключен');
  }

  // Имитируем создание NFT токена
  const mockNFT = {
    publicKey: new PublicKey('33333333333333333333333333333333'), // Mock address
    signature: 'mock-square-meter-signature',
    response: {
      signature: 'mock-square-meter-signature',
      publicKey: wallet.publicKey,
    }
  };

  console.log('Создан NFT квадратного метра:', squareMeterData.name);
  return mockNFT;
};

// Функция для получения баланса кошелька
export const getWalletBalance = async (publicKey: PublicKey): Promise<number> => {
  try {
    const balance = await connection.getBalance(publicKey);
    return lamportsToSol(balance);
  } catch (error) {
    console.error('Ошибка получения баланса:', error);
    throw error;
  }
};

// Функция для проверки существования адреса
export const isValidAddress = (address: string): boolean => {
  try {
    new PublicKey(address);
    return true;
  } catch {
    return false;
  }
};
