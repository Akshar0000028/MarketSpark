'use client';

import { useStep } from '@/components/app/main-page';
import { cn } from '@/lib/utils';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '../ui/sidebar';
import { BusinessIcon, FinalizeIcon, IdeaIcon, VideoIcon } from '../icons';

const steps = [
  { id: 1, name: 'Business Details', icon: BusinessIcon },
  { id: 2, name: 'Select Idea', icon: IdeaIcon },
  { id: 3, name: 'Generate Video', icon: VideoIcon },
  { id: 4, name: 'Finalize', icon: FinalizeIcon },
];

export default function StepIndicator() {
  const { step } = useStep();

  return (
    <div className="px-2">
      <p className="px-2 py-1 text-xs font-semibold text-muted-foreground/80 group-data-[collapsible=icon]:hidden">
        STEPS
      </p>
      <SidebarMenu>
        {steps.map((s) => (
          <SidebarMenuItem key={s.id}>
            <SidebarMenuButton
              isActive={step === s.id}
              className={cn(
                'font-semibold',
                step > s.id && 'text-muted-foreground hover:text-primary',
                step < s.id && 'pointer-events-none text-muted-foreground/50'
              )}
              tooltip={{ children: s.name, side: 'right' }}
            >
              <s.icon
                className={cn(
                  'h-5 w-5',
                  step === s.id
                    ? 'text-primary'
                    : step > s.id
                    ? 'text-accent'
                    : 'text-muted-foreground/50'
                )}
              />
              <span>{s.name}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </div>
  );
}
