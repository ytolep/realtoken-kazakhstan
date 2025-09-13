'use client';

import React, { useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { useRouter, useSearchParams } from 'next/navigation';
import WalletButton from '@/components/WalletButton';
import { createApartmentCollection, createSquareMeterNFT } from '@/lib/solana';
import { CreateApartmentData } from '@/types';

export default function CreateApartmentPage() {
  const { connected, publicKey } = useWallet();
  const router = useRouter();
  const searchParams = useSearchParams();
  const buildingId = searchParams.get('buildingId');
  
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<CreateApartmentData>({
    buildingId: buildingId || '',
    number: '',
    area: 0,
    floor: 0,
    rooms: 0,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'area' || name === 'floor' || name === 'rooms' ? Number(value) : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!connected || !publicKey) {
      alert('Пожалуйста, подключите кошелек');
      return;
    }

    if (!buildingId) {
      alert('Не указан ID здания');
      return;
    }

    setIsLoading(true);
    
    try {
      // Создаем NFT коллекцию квартиры
      const apartmentCollection = await createApartmentCollection(
        { publicKey, signTransaction: async () => new Promise(() => {}) } as any,
        {
          name: `Квартира №${formData.number}`,
          description: `Квартира №${formData.number}, ${formData.floor} этаж, ${formData.rooms} комнат, ${formData.area} м²`,
          image: '', // Здесь можно добавить загрузку изображения
          symbol: 'APT', // Apartment
          parentCollection: buildingId,
        }
      );

      console.log('Коллекция квартиры создана:', apartmentCollection);

      // Создаем NFT токены для каждого квадратного метра
      const squareMeterPromises = [];
      for (let i = 1; i <= formData.area; i++) {
        squareMeterPromises.push(
          createSquareMeterNFT(
            { publicKey, signTransaction: async () => new Promise(() => {}) } as any,
            {
              name: `Кв.м №${i} - Квартира ${formData.number}`,
              description: `${i} квадратный метр квартиры №${formData.number}`,
              image: '', // Здесь можно добавить загрузку изображения
              attributes: [
                { trait_type: 'Apartment', value: formData.number },
                { trait_type: 'Floor', value: formData.floor },
                { trait_type: 'Square Meter', value: i },
                { trait_type: 'Total Area', value: formData.area },
                { trait_type: 'Rooms', value: formData.rooms },
              ],
              parentCollection: apartmentCollection.publicKey.toString(),
            }
          )
        );
      }

      // Ждем создания всех NFT токенов
      const squareMeters = await Promise.all(squareMeterPromises);
      console.log('Квадратные метры созданы:', squareMeters);
      
      alert(`Квартира успешно создана! Создано ${formData.area} NFT токенов для квадратных метров.`);
      
      // Перенаправляем на главную страницу
      router.push('/');
    } catch (error) {
      console.error('Ошибка создания квартиры:', error);
      alert('Ошибка создания квартиры. Попробуйте еще раз.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!connected) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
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
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Создание квартиры
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Подключите кошелек для создания NFT коллекции квартиры
            </p>
            <WalletButton />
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
              <h1 className="text-2xl font-bold text-gray-900">
                🏠 Real Estate Tokenization
              </h1>
            </div>
            <WalletButton />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Создание NFT коллекции квартиры
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="number" className="block text-sm font-medium text-gray-700 mb-2">
                Номер квартиры
              </label>
              <input
                type="text"
                id="number"
                name="number"
                value={formData.number}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="Например: 15"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label htmlFor="area" className="block text-sm font-medium text-gray-700 mb-2">
                  Площадь квартиры (м²)
                </label>
                <input
                  type="number"
                  id="area"
                  name="area"
                  value={formData.area}
                  onChange={handleInputChange}
                  required
                  min="1"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="50"
                />
              </div>

              <div>
                <label htmlFor="floor" className="block text-sm font-medium text-gray-700 mb-2">
                  Этаж
                </label>
                <input
                  type="number"
                  id="floor"
                  name="floor"
                  value={formData.floor}
                  onChange={handleInputChange}
                  required
                  min="1"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="5"
                />
              </div>

              <div>
                <label htmlFor="rooms" className="block text-sm font-medium text-gray-700 mb-2">
                  Количество комнат
                </label>
                <input
                  type="number"
                  id="rooms"
                  name="rooms"
                  value={formData.rooms}
                  onChange={handleInputChange}
                  required
                  min="1"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="2"
                />
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="font-semibold text-green-900 mb-2">Что произойдет:</h3>
              <ul className="text-sm text-green-800 space-y-1">
                <li>• Будет создана NFT коллекция для квартиры</li>
                <li>• Создастся {formData.area || 0} NFT токенов (по одному на каждый м²)</li>
                <li>• Каждый токен будет содержать метаданные о квартире</li>
                <li>• Токены можно будет продавать на маркетплейсе</li>
              </ul>
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                disabled={isLoading}
                className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
              >
                {isLoading ? 'Создание...' : 'Создать квартиру'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
