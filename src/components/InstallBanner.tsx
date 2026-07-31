import { useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function InstallBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(() => {
    return localStorage.getItem('dawa-install-dismissed') === 'true';
  });

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
      setDismissed(true);
    }
  };

  const handleDismiss = () => {
    setDismissed(true);
    localStorage.setItem('dawa-install-dismissed', 'true');
  };

  if (!deferredPrompt || dismissed) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
      <div className="max-w-lg mx-auto bg-white dark:bg-[#1C2A43] border border-[#DFE1E6] dark:border-[#2C3E5D] rounded-xl shadow-lg flex items-center gap-3 p-4">
        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#00875A] flex items-center justify-center">
          <Download size={20} color="white" strokeWidth={2} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-600 text-[#172B4D] dark:text-white leading-snug">
            Install Dawa Scout for offline access in the field.
          </p>
          <button
            onClick={handleInstall}
            className="mt-1 text-xs font-semibold text-[#00875A] hover:text-[#006B4A] transition-colors touch-target"
          >
            Install now
          </button>
        </div>
        <button
          onClick={handleDismiss}
          className="flex-shrink-0 p-1 rounded-md text-[#6B778C] hover:text-[#172B4D] dark:text-[#A5ADBA] dark:hover:text-white transition-colors touch-target flex items-center justify-center"
          aria-label="Dismiss"
        >
          <X size={18} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
