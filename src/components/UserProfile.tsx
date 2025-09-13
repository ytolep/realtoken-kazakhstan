import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Wallet, TrendingUp, Building2, Calendar, MapPin, Square, X } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface UserToken {
  id: string;
  propertyId: string;
  propertyTitle: string;
  propertyAddress: string;
  propertyImage: string;
  tokensOwned: number;
  purchasePrice: number;
  currentPrice: number;
  purchaseDate: string;
  propertyType: "apartment" | "house" | "commercial";
  apartmentNumber?: string;
  buildingName?: string;
  squareMeters?: SquareMeter[];
}

export interface SquareMeter {
  id: string;
  number: number;
  price: number;
  purchaseDate: string;
  isListed: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  joinDate: string;
  totalInvestment: number;
  currentPortfolioValue: number;
  totalTokens: number;
  totalProperties: number;
}

interface UserProfileProps {
  user: UserProfile;
  userTokens: UserToken[];
  onBack: () => void;
  onSellTokens: (tokenId: string, tokensCount: number) => void;
  onListSquare: (squareId: string) => void;
}

export function UserProfile({ user, userTokens, onBack, onSellTokens, onListSquare }: UserProfileProps) {
  const [selectedApartment, setSelectedApartment] = useState<UserToken | null>(null);
  const totalGainLoss = user.currentPortfolioValue - user.totalInvestment;
  const gainLossPercentage = user.totalInvestment > 0 ? (totalGainLoss / user.totalInvestment) * 100 : 0;

  const getPropertyTypeLabel = (type: string) => {
    switch (type) {
      case "apartment": return "Квартира";
      case "house": return "Дом";
      case "commercial": return "Коммерческая";
      default: return "Недвижимость";
    }
  };

  // Группируем токены по недвижимости
  const groupedTokens = userTokens.reduce((acc, token) => {
    const existing = acc.find(t => t.propertyId === token.propertyId);
    if (existing) {
      existing.tokensOwned += token.tokensOwned;
      existing.purchasePrice += token.purchasePrice;
      existing.currentPrice += token.currentPrice;
    } else {
      acc.push({ ...token });
    }
    return acc;
  }, [] as UserToken[]);

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="outline" onClick={onBack}>
          ← Назад
        </Button>
        <h1 className="text-2xl font-bold">Профиль инвестора</h1>
      </div>

      {/* Профиль пользователя */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start gap-6">
            <Avatar className="h-20 w-20">
              <AvatarImage src={user.avatar} />
              <AvatarFallback className="text-lg">{user.name[0]}</AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <h2 className="mb-1 text-xl font-semibold">{user.name}</h2>
              <p className="text-muted-foreground mb-4">{user.email}</p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <Wallet className="h-4 w-4" />
                    <span className="text-sm">Инвестировано</span>
                  </div>
                  <p className="text-lg font-medium">₸{user.totalInvestment.toLocaleString()}</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <TrendingUp className="h-4 w-4" />
                    <span className="text-sm">Текущая стоимость</span>
                  </div>
                  <p className="text-lg font-medium">₸{user.currentPortfolioValue.toLocaleString()}</p>
                  <div className={`text-sm ${gainLossPercentage >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {gainLossPercentage >= 0 ? '+' : ''}₸{totalGainLoss.toLocaleString()} ({gainLossPercentage.toFixed(1)}%)
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <Building2 className="h-4 w-4" />
                    <span className="text-sm">Объектов</span>
                  </div>
                  <p className="text-lg font-medium">{user.totalProperties}</p>
                  <div className="text-sm text-muted-foreground">{user.totalTokens} токенов</div>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">Инвестор с</span>
                  </div>
                  <p className="text-lg font-medium">
                    {new Date(user.joinDate).toLocaleDateString('ru-RU', { month: 'short', year: 'numeric' })}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Портфель токенов */}
      <Tabs defaultValue="portfolio" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="portfolio">Мой портфель</TabsTrigger>
          <TabsTrigger value="buildings">Мои здания</TabsTrigger>
          <TabsTrigger value="transactions">История транзакций</TabsTrigger>
        </TabsList>

        <TabsContent value="portfolio">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {groupedTokens.map((token) => {
              const tokenGainLoss = token.currentPrice - token.purchasePrice;
              const tokenGainLossPercentage = token.purchasePrice > 0 ? (tokenGainLoss / token.purchasePrice) * 100 : 0;
              
              return (
                <Card key={token.id} className="overflow-hidden">
                  <CardHeader className="p-0">
                    <div className="relative h-32 overflow-hidden">
                      <ImageWithFallback
                        src={token.propertyImage}
                        alt={token.propertyTitle}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2">
                        <Badge variant="secondary" className="flex items-center gap-1">
                          <Building2 className="h-3 w-3" />
                          {getPropertyTypeLabel(token.propertyType)}
                        </Badge>
                      </div>
                      <div className="absolute top-2 right-2">
                        <Badge className="bg-white/90 text-black">
                          {token.tokensOwned} токенов
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="p-4">
                    <h3 className="mb-2 font-semibold">{token.propertyTitle}</h3>
                    <div className="flex items-center gap-1 text-muted-foreground mb-3">
                      <MapPin className="h-4 w-4" />
                      <p className="text-sm">{token.propertyAddress}</p>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Куплено за:</span>
                        <span>₸{token.purchasePrice.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Текущая стоимость:</span>
                        <span>₸{token.currentPrice.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Доходность:</span>
                        <span className={tokenGainLossPercentage >= 0 ? 'text-green-600' : 'text-red-600'}>
                          {tokenGainLossPercentage >= 0 ? '+' : ''}₸{tokenGainLoss.toLocaleString()} ({tokenGainLossPercentage.toFixed(1)}%)
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Дата покупки:</span>
                        <span>{new Date(token.purchaseDate).toLocaleDateString('ru-RU')}</span>
                      </div>
                    </div>
                    
                    <Button 
                      variant="outline" 
                      onClick={() => onSellTokens(token.id, token.tokensOwned)}
                      className="w-full"
                      size="sm"
                    >
                      Продать токены
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {groupedTokens.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">У вас пока нет токенов недвижимости</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Начните инвестировать в недвижимость через токенизацию
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="buildings">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {groupedTokens.map((token) => {
              const tokenGainLoss = token.currentPrice - token.purchasePrice;
              const tokenGainLossPercentage = token.purchasePrice > 0 ? (tokenGainLoss / token.purchasePrice) * 100 : 0;
              
              return (
                <Card key={token.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                      onClick={() => setSelectedApartment(token)}>
                  <CardHeader className="p-0">
                    <div className="relative h-32 overflow-hidden">
                      <ImageWithFallback
                        src={token.propertyImage}
                        alt={token.propertyTitle}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2">
                        <Badge variant="secondary" className="flex items-center gap-1">
                          <Building2 className="h-3 w-3" />
                          {getPropertyTypeLabel(token.propertyType)}
                        </Badge>
                      </div>
                      <div className="absolute top-2 right-2">
                        <Badge className="bg-white/90 text-black">
                          {token.tokensOwned} м²
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="p-4">
                    <h3 className="mb-2 font-semibold">{token.propertyTitle}</h3>
                    <div className="flex items-center gap-1 text-muted-foreground mb-3">
                      <MapPin className="h-4 w-4" />
                      <p className="text-sm">{token.propertyAddress}</p>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Куплено за:</span>
                        <span>₸{token.purchasePrice.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Текущая стоимость:</span>
                        <span>₸{token.currentPrice.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Доходность:</span>
                        <span className={tokenGainLossPercentage >= 0 ? 'text-green-600' : 'text-red-600'}>
                          {tokenGainLossPercentage >= 0 ? '+' : ''}₸{tokenGainLoss.toLocaleString()} ({tokenGainLossPercentage.toFixed(1)}%)
                        </span>
                      </div>
                    </div>
                    
                    <Button 
                      variant="outline" 
                      className="w-full"
                      size="sm"
                    >
                      Просмотреть квадратные метры
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {groupedTokens.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">У вас пока нет недвижимости</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Начните инвестировать в недвижимость через токенизацию
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="transactions">
          <Card>
            <CardHeader>
              <CardTitle>История транзакций</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Дата</TableHead>
                    <TableHead>Недвижимость</TableHead>
                    <TableHead>Операция</TableHead>
                    <TableHead>Токенов</TableHead>
                    <TableHead>Цена за токен</TableHead>
                    <TableHead>Сумма</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {userTokens.map((token) => (
                    <TableRow key={token.id}>
                      <TableCell className="text-muted-foreground">
                        {new Date(token.purchaseDate).toLocaleDateString('ru-RU')}
                      </TableCell>
                      <TableCell className="font-medium">{token.propertyTitle}</TableCell>
                      <TableCell>
                        <Badge variant="outline">Покупка</Badge>
                      </TableCell>
                      <TableCell>{token.tokensOwned}</TableCell>
                      <TableCell>₸{Math.round(token.purchasePrice / token.tokensOwned).toLocaleString()}</TableCell>
                      <TableCell>₸{token.purchasePrice.toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Модальное окно для просмотра квадратных метров */}
      {selectedApartment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl">{selectedApartment.propertyTitle}</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">{selectedApartment.propertyAddress}</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedApartment(null)}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>
            
            <CardContent>
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-4">Ваши квадратные метры</h3>
                
                {selectedApartment.squareMeters && selectedApartment.squareMeters.length > 0 ? (
                  <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
                    {selectedApartment.squareMeters.map((square) => (
                      <div
                        key={square.id}
                        className={`p-3 border rounded-lg text-center ${
                          square.isListed 
                            ? 'border-yellow-300 bg-yellow-50' 
                            : 'border-gray-200 bg-white'
                        }`}
                      >
                        <div className="text-sm font-medium">#{square.number}</div>
                        <div className="text-xs text-muted-foreground mt-1">
                          ₸{square.price.toLocaleString()}
                        </div>
                        {square.isListed && (
                          <Badge variant="outline" className="mt-1 text-xs">
                            На продажу
                          </Badge>
                        )}
                        <Button
                          size="sm"
                          variant="outline"
                          className="w-full mt-2 text-xs"
                          onClick={() => onListSquare(square.id)}
                        >
                          {square.isListed ? 'Снять с продажи' : 'Продать'}
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Square className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">У вас пока нет квадратных метров в этой квартире</p>
                  </div>
                )}
              </div>
              
              <div className="flex justify-between items-center pt-4 border-t">
                <div className="text-sm text-muted-foreground">
                  Всего квадратных метров: {selectedApartment.tokensOwned}
                </div>
                <Button onClick={() => setSelectedApartment(null)}>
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
