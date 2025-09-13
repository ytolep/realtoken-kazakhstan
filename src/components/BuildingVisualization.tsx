'use client';

import React, { useState } from 'react';
import { Building, Apartment, SquareMeter } from '@/types';

interface BuildingVisualizationProps {
  building: Building;
  apartments: Apartment[];
  squareMeters: SquareMeter[];
  onSquareMeterClick?: (squareMeter: SquareMeter) => void;
}

const BuildingVisualization: React.FC<BuildingVisualizationProps> = ({
  building,
  apartments,
  squareMeters,
  onSquareMeterClick,
}) => {
  const [selectedApartment, setSelectedApartment] = useState<string | null>(null);

  // Группируем квадратные метры по квартирам
  const squareMetersByApartment = squareMeters.reduce((acc, sm) => {
    if (!acc[sm.apartmentId]) {
      acc[sm.apartmentId] = [];
    }
    acc[sm.apartmentId].push(sm);
    return acc;
  }, {} as Record<string, SquareMeter[]>);

  // Сортируем квадратные метры по номеру
  Object.keys(squareMetersByApartment).forEach(aptId => {
    squareMetersByApartment[aptId].sort((a, b) => a.meterNumber - b.meterNumber);
  });

  const getSquareMeterColor = (squareMeter: SquareMeter) => {
    if (squareMeter.isForSale) {
      return 'bg-green-200 hover:bg-green-300 border-green-400';
    }
    return 'bg-gray-200 hover:bg-gray-300 border-gray-400';
  };

  const renderApartment = (apartment: Apartment) => {
    const apartmentSquareMeters = squareMetersByApartment[apartment.id] || [];
    const isSelected = selectedApartment === apartment.id;
    
    return (
      <div
        key={apartment.id}
        className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
          isSelected 
            ? 'border-blue-500 bg-blue-50' 
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onClick={() => setSelectedApartment(isSelected ? null : apartment.id)}
      >
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-semibold text-lg">Квартира №{apartment.number}</h3>
          <span className="text-sm text-gray-600">{apartment.area} м²</span>
        </div>
        
        <div className="text-sm text-gray-600 mb-3">
          <p>Этаж: {apartment.floor}</p>
          <p>Комнат: {apartment.rooms}</p>
        </div>

        {isSelected && (
          <div className="mt-4">
            <h4 className="font-medium mb-2">Квадратные метры:</h4>
            <div className="grid grid-cols-5 gap-2">
              {apartmentSquareMeters.map((sm) => (
                <div
                  key={sm.id}
                  className={`w-8 h-8 border rounded text-xs flex items-center justify-center cursor-pointer transition-colors ${getSquareMeterColor(sm)}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSquareMeterClick?.(sm);
                  }}
                  title={`Кв.м №${sm.meterNumber}${sm.isForSale ? ' - В продаже' : ''}`}
                >
                  {sm.meterNumber}
                </div>
              ))}
            </div>
            
            {apartmentSquareMeters.length === 0 && (
              <p className="text-gray-500 text-sm">Квадратные метры не созданы</p>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{building.name}</h2>
        <p className="text-gray-600">{building.address}</p>
        <div className="flex gap-4 mt-2 text-sm text-gray-500">
          <span>Общая площадь: {building.totalArea} м²</span>
          <span>Этажей: {building.floors}</span>
          <span>Квартир: {apartments.length}</span>
        </div>
      </div>

      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-3">Квартиры</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {apartments.map(renderApartment)}
        </div>
      </div>

      {apartments.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <div className="text-4xl mb-2">🏠</div>
          <p>Квартиры не созданы</p>
        </div>
      )}
    </div>
  );
};

export default BuildingVisualization;
