'use client';

import React from 'react';
import WalletButton from '@/components/WalletButton';
import { useWallet } from '@solana/wallet-adapter-react';
import Link from 'next/link';

export default function Home() {
  const { connected } = useWallet();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">
                🏠 RealToken Kazakhstan
              </h1>
            </div>
            <WalletButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Токенизация недвижимости на блокчейне Solana
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Превратите каждый квадратный метр недвижимости в NFT токен. 
            Создавайте коллекции зданий, квартир и торгуйте частичными долями недвижимости.
          </p>
          
          {!connected && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 max-w-md mx-auto">
              <p className="text-yellow-800">
                🔗 Подключите кошелек Phantom для начала работы
              </p>
            </div>
          )}
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl mb-4">🏢</div>
            <h3 className="text-xl font-semibold mb-3">Многоквартирные дома</h3>
            <p className="text-gray-600">
              Создавайте NFT коллекции для целых зданий. Каждое здание - это отдельная коллекция.
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl mb-4">🏠</div>
            <h3 className="text-xl font-semibold mb-3">Квартиры</h3>
            <p className="text-gray-600">
              Каждая квартира - это подколлекция здания с собственными NFT токенами.
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl mb-4">📐</div>
            <h3 className="text-xl font-semibold mb-3">Квадратные метры</h3>
            <p className="text-gray-600">
              Каждый квадратный метр квартиры - это отдельный NFT токен для торговли.
            </p>
          </div>
        </div>

              {/* Action Buttons */}
              {connected && (
                <div className="text-center">
                  <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                    <Link
                      href="/marketplace"
                      className="bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-8 rounded-lg transition-colors"
                    >
                      Маркетплейс
                    </Link>
                    <Link
                      href="/profile"
                      className="bg-orange-600 hover:bg-orange-700 text-white font-semibold py-4 px-8 rounded-lg transition-colors"
                    >
                      Мой профиль
                    </Link>
                  </div>
                </div>
              )}

        {/* How it works */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center mb-12">Как это работает</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h4 className="font-semibold mb-2 text-lg">1. Выберите недвижимость</h4>
              <p className="text-sm text-gray-600">Выберите объект недвижимости из нашего каталога проверенных объектов</p>
            </div>
            
            <div className="text-center">
              <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-6 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h4 className="font-semibold mb-2 text-lg">2. Купите токены</h4>
              <p className="text-sm text-gray-600">Каждый токен равен 1 м² недвижимости. Покупайте столько, сколько хотите</p>
            </div>
            
            <div className="text-center">
              <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h4 className="font-semibold mb-2 text-lg">3. Получайте доход</h4>
              <p className="text-sm text-gray-600">Получайте арендный доход и прибыль от роста стоимости недвижимости</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2025 RealToken Kazakhstan. Powered by Solana.</p>
        </div>
      </footer>
    </div>
  );
}
