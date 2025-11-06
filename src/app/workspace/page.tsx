"use client";

import { AppProvider } from '@/context/app-provider';
import dynamic from 'next/dynamic';

const MainPage = dynamic(
  () => import('@/components/app/main-page').then((mod) => mod.MainPage),
  { ssr: false }
);

export default function WorkspacePage() {
  return (
    <AppProvider>
      <MainPage />
    </AppProvider>
  );
}
