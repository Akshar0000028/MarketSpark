"use client";

import { AppProvider } from '@/context/app-provider';
import { MainPage } from '@/components/app/main-page';

export default function Home() {
  return (
    <AppProvider>
      <MainPage />
    </AppProvider>
  );
}
