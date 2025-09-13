'use client';

import React, { useState, useEffect } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton, WalletDisconnectButton } from '@solana/wallet-adapter-react-ui';

const WalletButton: React.FC = () => {
  const { connected, publicKey } = useWallet();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Показываем заглушку во время гидратации
  if (!isClient) {
    return (
      <div className="bg-gray-300 animate-pulse px-8 py-3 rounded-lg h-12 w-48"></div>
    );
  }

  if (connected && publicKey) {
    return (
      <div className="flex items-center space-x-4">
        <div className="text-sm text-gray-600 font-medium">
          {publicKey.toString().slice(0, 4)}...{publicKey.toString().slice(-4)}
        </div>
        <WalletDisconnectButton className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg transition-colors font-medium" />
      </div>
    );
  }

  return (
    <WalletMultiButton className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg transition-colors font-medium text-base min-w-[200px]" />
  );
};

export default WalletButton;
