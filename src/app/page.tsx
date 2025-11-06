'use client';

import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-tr from-gray-900 via-gray-900 to-black"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
      </div>
      
      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center p-4 text-center">
        <header className="flex flex-col items-center justify-center py-8">
          <Logo className="text-5xl md:text-6xl" />
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Your AI-Powered Social Media Marketing Assistant
          </p>
        </header>

        <div className="mt-8">
          <Link href="/workspace">
            <Button size="lg" className="group">
              Get Started
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        <div className="mt-16 w-full max-w-4xl rounded-xl border border-white/10 bg-white/5 p-8 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] backdrop-blur-sm">
          <h3 className="text-2xl font-bold">Unleash Your Marketing Genius</h3>
          <p className="mt-2 text-muted-foreground">
            Generate viral marketing ideas, write compelling captions, plan entire campaigns, and create high-converting ad copy—all with the power of AI.
          </p>
        </div>
      </main>
    </div>
  );
}
