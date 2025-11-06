'use client';

import { MainPage } from '@/components/app/main-page';
import { useEffect, useState } from 'react';

export default function WorkspacePage() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return <>{isClient && <MainPage />}</>;
}