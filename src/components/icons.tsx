import { cn } from "@/lib/utils";

type IconProps = {
  className?: string;
};

export const BusinessIcon = ({ className }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn("h-4 w-4", className)}
  >
    <path d="M12 12h.01" />
    <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    <path d="M22 13v3a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-3" />
    <path d="M11.25 12.55a2.5 2.5 0 1 1 3.5 0" />
    <path d="M4 12V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
  </svg>
);

export const IdeaIcon = ({ className }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn("h-4 w-4", className)}
  >
    <path d="M12 2a5 5 0 0 0-5 5c0 1.66.84 3.12 2.12 4h5.76A4.83 4.83 0 0 0 17 7a5 5 0 0 0-5-5z" />
    <path d="M14.12 11H9.88A2.5 2.5 0 0 0 8 13.5V17h8v-3.5A2.5 2.5 0 0 0 14.12 11z" />
    <path d="M12 22v-3" />
    <path d="M12 17h.01" />
  </svg>
);

export const VideoIcon = ({ className }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn("h-4 w-4", className)}
  >
    <path d="m22 8-6 4 6 4V8Z" />
    <path d="M14 16H4a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2h10" />
    <path d="m10 12 4-2" />
    <path d="m10 12 4 2" />
  </svg>
);

export const FinalizeIcon = ({ className }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn("h-4 w-4", className)}
  >
    <path d="M9 11.25a1.25 1.25 0 1 0 2.5 0 1.25 1.25 0 0 0-2.5 0z" />
    <path d="M12.75 18a4.75 4.75 0 0 0 8.5-3.5 4.75 4.75 0 0 0-8.5-3.5" />
    <path d="M12.75 11v1.5" />
    <path d="M2.75 18v-5.5" />
    <path d="m2.75 18-1-1" />
    <path d="m2.75 18 1-1" />
    <path d="M2.75 12.5h1" />
    <path d="M2.75 12.5h-1" />
    <path d="M7 11.25a1.25 1.25 0 1 0-2.5 0 1.25 1.25 0 0 0 2.5 0z" />
    <path d="M6 8V6.5" />
    <path d="m3.25 6 1 1" />
    <path d="m8.75 6-1 1" />
  </svg>
);
