import React from 'react';
import { Download } from 'lucide-react';
import { useInstallPrompt } from '../hooks/useInstallPrompt';

export const InstallButton: React.FC = () => {
  const { isInstallable, promptInstall } = useInstallPrompt();

  if (!isInstallable) return null;

  const handleInstall = async () => {
    const success = await promptInstall();
    if (success) {
      console.log('App installed successfully');
    }
  };

  return (
    <button
      onClick={handleInstall}
      className="fixed bottom-6 right-6 bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-full shadow-lg transition-all duration-300 flex items-center space-x-2 z-50"
    >
      <Download className="w-5 h-5" />
      <span className="font-medium">ऍप इन्स्टॉल करा</span>
    </button>
  );
};