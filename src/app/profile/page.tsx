'use client';

import React, { useState } from 'react';
import { UserProfile, UserProfile as UserProfileType, UserToken } from '@/components/UserProfile';
import { useWallet } from '@solana/wallet-adapter-react';
import Link from 'next/link';

export default function ProfilePage() {
  const { connected, publicKey } = useWallet();
  const [showProfile, setShowProfile] = useState(false);

  // Mock данные для демонстрации
  const mockUser: UserProfileType = {
    id: '1',
    name: 'Айдар Нурланов',
    email: 'aidar@example.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    joinDate: '2024-01-15',
    totalInvestment: 2500000,
    currentPortfolioValue: 2875000,
    totalTokens: 45,
    totalProperties: 3,
  };

  const mockUserTokens: UserToken[] = [
    {
      id: '1',
      propertyId: 'building-1',
      propertyTitle: 'ЖК "Астана Сити"',
      propertyAddress: 'ул. Абая 150, Астана',
      propertyImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop',
      tokensOwned: 15,
      purchasePrice: 1200000,
      currentPrice: 1380000,
      purchaseDate: '2024-01-15',
      propertyType: 'apartment',
      apartmentNumber: '101',
      buildingName: 'ЖК "Астана Сити"',
      squareMeters: [
        { id: 'sm1', number: 1, price: 150000, purchaseDate: '2024-01-15', isListed: false },
        { id: 'sm2', number: 2, price: 150000, purchaseDate: '2024-01-15', isListed: true },
        { id: 'sm3', number: 3, price: 150000, purchaseDate: '2024-01-15', isListed: false },
        { id: 'sm4', number: 4, price: 150000, purchaseDate: '2024-01-15', isListed: false },
        { id: 'sm5', number: 5, price: 150000, purchaseDate: '2024-01-15', isListed: true },
        { id: 'sm6', number: 6, price: 150000, purchaseDate: '2024-01-15', isListed: false },
        { id: 'sm7', number: 7, price: 150000, purchaseDate: '2024-01-15', isListed: false },
        { id: 'sm8', number: 8, price: 150000, purchaseDate: '2024-01-15', isListed: false },
        { id: 'sm9', number: 9, price: 150000, purchaseDate: '2024-01-15', isListed: false },
        { id: 'sm10', number: 10, price: 150000, purchaseDate: '2024-01-15', isListed: false },
        { id: 'sm11', number: 11, price: 150000, purchaseDate: '2024-01-15', isListed: false },
        { id: 'sm12', number: 12, price: 150000, purchaseDate: '2024-01-15', isListed: false },
        { id: 'sm13', number: 13, price: 150000, purchaseDate: '2024-01-15', isListed: false },
        { id: 'sm14', number: 14, price: 150000, purchaseDate: '2024-01-15', isListed: false },
        { id: 'sm15', number: 15, price: 150000, purchaseDate: '2024-01-15', isListed: false },
      ]
    },
    {
      id: '2',
      propertyId: 'building-2',
      propertyTitle: 'Бизнес-центр "Алматы Тауэрс"',
      propertyAddress: 'пр. Абая 1, Алматы',
      propertyImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop',
      tokensOwned: 20,
      purchasePrice: 800000,
      currentPrice: 920000,
      purchaseDate: '2024-02-20',
      propertyType: 'commercial',
      apartmentNumber: '301',
      buildingName: 'Бизнес-центр "Алматы Тауэрс"',
      squareMeters: [
        { id: 'sm16', number: 1, price: 200000, purchaseDate: '2024-02-20', isListed: false },
        { id: 'sm17', number: 2, price: 200000, purchaseDate: '2024-02-20', isListed: false },
        { id: 'sm18', number: 3, price: 200000, purchaseDate: '2024-02-20', isListed: true },
        { id: 'sm19', number: 4, price: 200000, purchaseDate: '2024-02-20', isListed: false },
        { id: 'sm20', number: 5, price: 200000, purchaseDate: '2024-02-20', isListed: false },
        { id: 'sm21', number: 6, price: 200000, purchaseDate: '2024-02-20', isListed: false },
        { id: 'sm22', number: 7, price: 200000, purchaseDate: '2024-02-20', isListed: false },
        { id: 'sm23', number: 8, price: 200000, purchaseDate: '2024-02-20', isListed: false },
        { id: 'sm24', number: 9, price: 200000, purchaseDate: '2024-02-20', isListed: false },
        { id: 'sm25', number: 10, price: 200000, purchaseDate: '2024-02-20', isListed: false },
        { id: 'sm26', number: 11, price: 200000, purchaseDate: '2024-02-20', isListed: false },
        { id: 'sm27', number: 12, price: 200000, purchaseDate: '2024-02-20', isListed: false },
        { id: 'sm28', number: 13, price: 200000, purchaseDate: '2024-02-20', isListed: false },
        { id: 'sm29', number: 14, price: 200000, purchaseDate: '2024-02-20', isListed: false },
        { id: 'sm30', number: 15, price: 200000, purchaseDate: '2024-02-20', isListed: false },
        { id: 'sm31', number: 16, price: 200000, purchaseDate: '2024-02-20', isListed: false },
        { id: 'sm32', number: 17, price: 200000, purchaseDate: '2024-02-20', isListed: false },
        { id: 'sm33', number: 18, price: 200000, purchaseDate: '2024-02-20', isListed: false },
        { id: 'sm34', number: 19, price: 200000, purchaseDate: '2024-02-20', isListed: false },
        { id: 'sm35', number: 20, price: 200000, purchaseDate: '2024-02-20', isListed: false },
      ]
    },
    {
      id: '3',
      propertyId: 'building-3',
      propertyTitle: 'Частный дом "Green Valley"',
      propertyAddress: 'ул. Сатпаева 45, Алматы',
      propertyImage: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop',
      tokensOwned: 10,
      purchasePrice: 500000,
      currentPrice: 575000,
      purchaseDate: '2024-03-10',
      propertyType: 'house',
      apartmentNumber: '1',
      buildingName: 'Частный дом "Green Valley"',
      squareMeters: [
        { id: 'sm36', number: 1, price: 100000, purchaseDate: '2024-03-10', isListed: false },
        { id: 'sm37', number: 2, price: 100000, purchaseDate: '2024-03-10', isListed: false },
        { id: 'sm38', number: 3, price: 100000, purchaseDate: '2024-03-10', isListed: false },
        { id: 'sm39', number: 4, price: 100000, purchaseDate: '2024-03-10', isListed: false },
        { id: 'sm40', number: 5, price: 100000, purchaseDate: '2024-03-10', isListed: false },
        { id: 'sm41', number: 6, price: 100000, purchaseDate: '2024-03-10', isListed: false },
        { id: 'sm42', number: 7, price: 100000, purchaseDate: '2024-03-10', isListed: false },
        { id: 'sm43', number: 8, price: 100000, purchaseDate: '2024-03-10', isListed: false },
        { id: 'sm44', number: 9, price: 100000, purchaseDate: '2024-03-10', isListed: false },
        { id: 'sm45', number: 10, price: 100000, purchaseDate: '2024-03-10', isListed: false },
      ]
    },
  ];

  const handleSellTokens = (tokenId: string, tokensCount: number) => {
    alert(`Продажа ${tokensCount} токенов (ID: ${tokenId})`);
  };

  const handleListSquare = (squareId: string) => {
    alert(`Размещение квадратного метра ${squareId} на продажу`);
  };

  if (!connected) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <Link href="/" className="text-2xl font-bold text-gray-900">
                  🏠 RealToken Kazakhstan
                </Link>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Профиль инвестора</h1>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 max-w-md mx-auto">
              <p className="text-yellow-800">
                🔗 Подключите кошелек Phantom для просмотра профиля
              </p>
            </div>
            <Link
              href="/"
              className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Вернуться на главную
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-gray-900">
                🏠 Real Estate Tokenization
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                {publicKey?.toString().slice(0, 8)}...
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <UserProfile
          user={mockUser}
          userTokens={mockUserTokens}
          onBack={() => window.history.back()}
          onSellTokens={handleSellTokens}
          onListSquare={handleListSquare}
        />
      </main>
    </div>
  );
}
