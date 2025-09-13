'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Building2, Home, MapPin, Square, TrendingUp, Search, Filter, SortAsc, X } from 'lucide-react';
import { ImageWithFallback } from '@/components/figma/ImageWithFallback';
import { useWallet } from '@solana/wallet-adapter-react';
import Link from 'next/link';

interface ListedSquare {
  id: string;
  buildingName: string;
  apartmentNumber: string;
  squareNumber: number;
  price: number;
  seller: string;
  listedAt: string;
  image: string;
  area: number;
  rooms: number;
  availableSquares?: AvailableSquare[];
}

interface AvailableSquare {
  id: string;
  number: number;
  price: number;
  isAvailable: boolean;
  seller: string;
}

interface MarketStats {
  totalListings: number;
  totalVolume: number;
  averagePrice: number;
  activeSellers: number;
}

export default function MarketplacePage() {
  const { connected } = useWallet();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'price' | 'date' | 'area'>('price');
  const [filterBy, setFilterBy] = useState<'all' | 'apartment' | 'commercial'>('all');
  const [selectedListing, setSelectedListing] = useState<ListedSquare | null>(null);

  // Mock данные
  const mockListings: ListedSquare[] = [
    {
      id: '1',
      buildingName: 'ЖК "Астана Сити"',
      apartmentNumber: '101',
      squareNumber: 15,
      price: 150000,
      seller: '0x1234...5678',
      listedAt: '2024-01-15',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
      area: 65,
      rooms: 2,
      availableSquares: [
        { id: 'sm1', number: 1, price: 150000, isAvailable: true, seller: '0x1234...5678' },
        { id: 'sm2', number: 2, price: 150000, isAvailable: true, seller: '0x1234...5678' },
        { id: 'sm3', number: 3, price: 150000, isAvailable: false, seller: '0x1234...5678' },
        { id: 'sm4', number: 4, price: 150000, isAvailable: true, seller: '0x1234...5678' },
        { id: 'sm5', number: 5, price: 150000, isAvailable: true, seller: '0x1234...5678' },
        { id: 'sm6', number: 6, price: 150000, isAvailable: false, seller: '0x1234...5678' },
        { id: 'sm7', number: 7, price: 150000, isAvailable: true, seller: '0x1234...5678' },
        { id: 'sm8', number: 8, price: 150000, isAvailable: true, seller: '0x1234...5678' },
        { id: 'sm9', number: 9, price: 150000, isAvailable: false, seller: '0x1234...5678' },
        { id: 'sm10', number: 10, price: 150000, isAvailable: true, seller: '0x1234...5678' },
        { id: 'sm11', number: 11, price: 150000, isAvailable: true, seller: '0x1234...5678' },
        { id: 'sm12', number: 12, price: 150000, isAvailable: false, seller: '0x1234...5678' },
        { id: 'sm13', number: 13, price: 150000, isAvailable: true, seller: '0x1234...5678' },
        { id: 'sm14', number: 14, price: 150000, isAvailable: true, seller: '0x1234...5678' },
        { id: 'sm15', number: 15, price: 150000, isAvailable: true, seller: '0x1234...5678' },
      ]
    },
    {
      id: '2',
      buildingName: 'ЖК "Астана Сити"',
      apartmentNumber: '205',
      squareNumber: 23,
      price: 155000,
      seller: '0x2345...6789',
      listedAt: '2024-01-16',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
      area: 85,
      rooms: 3,
      availableSquares: [
        { id: 'sm16', number: 1, price: 155000, isAvailable: true, seller: '0x2345...6789' },
        { id: 'sm17', number: 2, price: 155000, isAvailable: false, seller: '0x2345...6789' },
        { id: 'sm18', number: 3, price: 155000, isAvailable: true, seller: '0x2345...6789' },
        { id: 'sm19', number: 4, price: 155000, isAvailable: true, seller: '0x2345...6789' },
        { id: 'sm20', number: 5, price: 155000, isAvailable: false, seller: '0x2345...6789' },
        { id: 'sm21', number: 6, price: 155000, isAvailable: true, seller: '0x2345...6789' },
        { id: 'sm22', number: 7, price: 155000, isAvailable: true, seller: '0x2345...6789' },
        { id: 'sm23', number: 8, price: 155000, isAvailable: true, seller: '0x2345...6789' },
        { id: 'sm24', number: 9, price: 155000, isAvailable: false, seller: '0x2345...6789' },
        { id: 'sm25', number: 10, price: 155000, isAvailable: true, seller: '0x2345...6789' },
        { id: 'sm26', number: 11, price: 155000, isAvailable: true, seller: '0x2345...6789' },
        { id: 'sm27', number: 12, price: 155000, isAvailable: false, seller: '0x2345...6789' },
        { id: 'sm28', number: 13, price: 155000, isAvailable: true, seller: '0x2345...6789' },
        { id: 'sm29', number: 14, price: 155000, isAvailable: true, seller: '0x2345...6789' },
        { id: 'sm30', number: 15, price: 155000, isAvailable: true, seller: '0x2345...6789' },
        { id: 'sm31', number: 16, price: 155000, isAvailable: false, seller: '0x2345...6789' },
        { id: 'sm32', number: 17, price: 155000, isAvailable: true, seller: '0x2345...6789' },
        { id: 'sm33', number: 18, price: 155000, isAvailable: true, seller: '0x2345...6789' },
        { id: 'sm34', number: 19, price: 155000, isAvailable: false, seller: '0x2345...6789' },
        { id: 'sm35', number: 20, price: 155000, isAvailable: true, seller: '0x2345...6789' },
        { id: 'sm36', number: 21, price: 155000, isAvailable: true, seller: '0x2345...6789' },
        { id: 'sm37', number: 22, price: 155000, isAvailable: true, seller: '0x2345...6789' },
        { id: 'sm38', number: 23, price: 155000, isAvailable: true, seller: '0x2345...6789' },
      ]
    },
    {
      id: '3',
      buildingName: 'Бизнес-центр "Алматы Тауэрс"',
      apartmentNumber: '301',
      squareNumber: 45,
      price: 200000,
      seller: '0x3456...7890',
      listedAt: '2024-01-17',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
      area: 120,
      rooms: 4,
      availableSquares: [
        { id: 'sm39', number: 1, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm40', number: 2, price: 200000, isAvailable: false, seller: '0x3456...7890' },
        { id: 'sm41', number: 3, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm42', number: 4, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm43', number: 5, price: 200000, isAvailable: false, seller: '0x3456...7890' },
        { id: 'sm44', number: 6, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm45', number: 7, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm46', number: 8, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm47', number: 9, price: 200000, isAvailable: false, seller: '0x3456...7890' },
        { id: 'sm48', number: 10, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm49', number: 11, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm50', number: 12, price: 200000, isAvailable: false, seller: '0x3456...7890' },
        { id: 'sm51', number: 13, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm52', number: 14, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm53', number: 15, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm54', number: 16, price: 200000, isAvailable: false, seller: '0x3456...7890' },
        { id: 'sm55', number: 17, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm56', number: 18, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm57', number: 19, price: 200000, isAvailable: false, seller: '0x3456...7890' },
        { id: 'sm58', number: 20, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm59', number: 21, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm60', number: 22, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm61', number: 23, price: 200000, isAvailable: false, seller: '0x3456...7890' },
        { id: 'sm62', number: 24, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm63', number: 25, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm64', number: 26, price: 200000, isAvailable: false, seller: '0x3456...7890' },
        { id: 'sm65', number: 27, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm66', number: 28, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm67', number: 29, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm68', number: 30, price: 200000, isAvailable: false, seller: '0x3456...7890' },
        { id: 'sm69', number: 31, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm70', number: 32, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm71', number: 33, price: 200000, isAvailable: false, seller: '0x3456...7890' },
        { id: 'sm72', number: 34, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm73', number: 35, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm74', number: 36, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm75', number: 37, price: 200000, isAvailable: false, seller: '0x3456...7890' },
        { id: 'sm76', number: 38, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm77', number: 39, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm78', number: 40, price: 200000, isAvailable: false, seller: '0x3456...7890' },
        { id: 'sm79', number: 41, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm80', number: 42, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm81', number: 43, price: 200000, isAvailable: true, seller: '0x3456...7890' },
        { id: 'sm82', number: 44, price: 200000, isAvailable: false, seller: '0x3456...7890' },
        { id: 'sm83', number: 45, price: 200000, isAvailable: true, seller: '0x3456...7890' },
      ]
    }
  ];

  const mockStats: MarketStats = {
    totalListings: 156,
    totalVolume: 23400000,
    averagePrice: 175000,
    activeSellers: 89
  };

  const filteredListings = mockListings
    .filter(listing => 
      listing.buildingName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.apartmentNumber.includes(searchQuery)
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.price - b.price;
        case 'date':
          return new Date(b.listedAt).getTime() - new Date(a.listedAt).getTime();
        case 'area':
          return a.area - b.area;
        default:
          return 0;
      }
    });

  const handleBuySquare = (listing: ListedSquare) => {
    if (!connected) {
      alert('Подключите кошелек для покупки');
      return;
    }
    setSelectedListing(listing);
  };

  const handlePurchaseSquare = (squareId: string) => {
    alert(`Покупка квадратного метра ${squareId}`);
    // Здесь будет логика покупки
  };

  const handleListSquare = () => {
    if (!connected) {
      alert('Подключите кошелек для размещения на продажу');
      return;
    }
    alert('Размещение квадратного метра на продажу');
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
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Маркетплейс</h1>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 max-w-md mx-auto">
              <p className="text-yellow-800">
                🔗 Подключите кошелек Phantom для торговли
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
              <Link
                href="/"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                На главную
              </Link>
              <Link
                href="/profile"
                className="bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                Мой профиль
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Маркетплейс</h1>
          
          {/* Статистика */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <Square className="h-4 w-4" />
                  <span className="text-sm">Всего лотов</span>
                </div>
                <p className="text-2xl font-bold">{mockStats.totalListings}</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-sm">Объем торгов</span>
                </div>
                <p className="text-2xl font-bold">₸{mockStats.totalVolume.toLocaleString()}</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <Building2 className="h-4 w-4" />
                  <span className="text-sm">Средняя цена</span>
                </div>
                <p className="text-2xl font-bold">₸{mockStats.averagePrice.toLocaleString()}</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <Home className="h-4 w-4" />
                  <span className="text-sm">Продавцов</span>
                </div>
                <p className="text-2xl font-bold">{mockStats.activeSellers}</p>
              </CardContent>
            </Card>
          </div>

          {/* Фильтры и поиск */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Поиск по зданию или квартире..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div className="flex gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'price' | 'date' | 'area')}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="price">По цене</option>
                <option value="date">По дате</option>
                <option value="area">По площади</option>
              </select>
              
              <Button onClick={handleListSquare} className="bg-green-600 hover:bg-green-700">
                Разместить на продажу
              </Button>
            </div>
          </div>

          <Tabs defaultValue="grid" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="grid">Сетка</TabsTrigger>
              <TabsTrigger value="table">Таблица</TabsTrigger>
            </TabsList>

            {/* Сетка лотов */}
            <TabsContent value="grid">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredListings.map((listing) => (
                  <Card key={listing.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <CardHeader className="p-0">
                      <div className="relative h-32 overflow-hidden">
                        <ImageWithFallback
                          src={listing.image}
                          alt={`Квартира ${listing.apartmentNumber}`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 left-2">
                          <Badge variant="secondary">
                            {listing.rooms} комн.
                          </Badge>
                        </div>
                        <div className="absolute top-2 right-2">
                          <Badge className="bg-white/90 text-black">
                            м² #{listing.squareNumber}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="p-4">
                      <h3 className="font-semibold mb-2">{listing.buildingName}</h3>
                      <p className="text-sm text-muted-foreground mb-2">Квартира {listing.apartmentNumber}</p>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Площадь квартиры:</span>
                          <span>{listing.area} м²</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Продавец:</span>
                          <span className="font-mono text-xs">{listing.seller}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Размещено:</span>
                          <span>{new Date(listing.listedAt).toLocaleDateString('ru-RU')}</span>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-2xl font-bold text-green-600">
                          ₸{listing.price.toLocaleString()}
                        </span>
                      </div>
                      
                      <Button 
                        onClick={() => handleBuySquare(listing)}
                        className="w-full"
                      >
                        Купить
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Таблица лотов */}
            <TabsContent value="table">
              <Card>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Недвижимость</TableHead>
                        <TableHead>Квадрат</TableHead>
                        <TableHead>Площадь</TableHead>
                        <TableHead>Продавец</TableHead>
                        <TableHead>Цена</TableHead>
                        <TableHead>Дата</TableHead>
                        <TableHead>Действие</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredListings.map((listing) => (
                        <TableRow key={listing.id}>
                          <TableCell>
                            <div>
                              <div className="font-medium">{listing.buildingName}</div>
                              <div className="text-sm text-muted-foreground">Квартира {listing.apartmentNumber}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">#{listing.squareNumber}</Badge>
                          </TableCell>
                          <TableCell>{listing.area} м²</TableCell>
                          <TableCell className="font-mono text-xs">{listing.seller}</TableCell>
                          <TableCell className="font-bold text-green-600">
                            ₸{listing.price.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {new Date(listing.listedAt).toLocaleDateString('ru-RU')}
                          </TableCell>
                          <TableCell>
                            <Button 
                              size="sm"
                              onClick={() => handleBuySquare(listing)}
                            >
                              Купить
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Модальное окно для покупки квадратных метров */}
      {selectedListing && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-6xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl">{selectedListing.buildingName}</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">Квартира {selectedListing.apartmentNumber} • {selectedListing.area} м² • {selectedListing.rooms} комнат</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedListing(null)}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>
            
            <CardContent>
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-4">Доступные квадратные метры для покупки</h3>
                
                {selectedListing.availableSquares && selectedListing.availableSquares.length > 0 ? (
                  <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
                    {selectedListing.availableSquares.map((square) => (
                      <div
                        key={square.id}
                        className={`p-3 border rounded-lg text-center cursor-pointer transition-colors ${
                          square.isAvailable 
                            ? 'border-green-300 bg-green-50 hover:bg-green-100' 
                            : 'border-gray-200 bg-gray-100 cursor-not-allowed opacity-50'
                        }`}
                        onClick={() => square.isAvailable && handlePurchaseSquare(square.id)}
                      >
                        <div className="text-sm font-medium">#{square.number}</div>
                        <div className="text-xs text-muted-foreground mt-1">
                          ₸{square.price.toLocaleString()}
                        </div>
                        {square.isAvailable ? (
                          <Badge variant="outline" className="mt-1 text-xs bg-green-100 text-green-800">
                            Доступен
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="mt-1 text-xs bg-gray-100 text-gray-600">
                            Продано
                          </Badge>
                        )}
                        {square.isAvailable && (
                          <Button
                            size="sm"
                            className="w-full mt-2 text-xs"
                            onClick={(e) => {
                              e.stopPropagation();
                              handlePurchaseSquare(square.id);
                            }}
                          >
                            Купить
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Square className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Нет доступных квадратных метров для покупки</p>
                  </div>
                )}
              </div>
              
              <div className="flex justify-between items-center pt-4 border-t">
                <div className="text-sm text-muted-foreground">
                  Всего квадратных метров: {selectedListing.area} • 
                  Доступно: {selectedListing.availableSquares?.filter(s => s.isAvailable).length || 0} • 
                  Продано: {selectedListing.availableSquares?.filter(s => !s.isAvailable).length || 0}
                </div>
                <Button onClick={() => setSelectedListing(null)}>
                  Закрыть
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}