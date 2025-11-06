'use client';

import dynamic from 'next/dynamic';

const MainPage = dynamic(() => import('@/components/app/main-page').then(mod => mod.MainPage), {
  ssr: false,
});

export default function Home() {
  return <MainPage />;
}
