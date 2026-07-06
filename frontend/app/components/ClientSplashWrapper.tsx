'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';

const SplashScreen = dynamic(() => import('./SplashScreen'), { ssr: false });

export default function ClientSplashWrapper({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [showSplash, setShowSplash] = useState(false);

  useEffect(() => {
    setShowSplash(sessionStorage.getItem('siteAccessGranted') !== 'true');
    setReady(true);
  }, []);

  const handleFinishSplash = () => {
    setShowSplash(false);
    sessionStorage.setItem('siteAccessGranted', 'true');
  };

  // Keep server and first client render identical (null) until sessionStorage is read.
  if (!ready) {
    return null;
  }

  if (showSplash) {
    return <SplashScreen onFinish={handleFinishSplash} />;
  }

  return <>{children}</>;
}
