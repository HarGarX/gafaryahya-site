/// <reference types="astro/client" />

declare global {
  interface Window {
    trackClarity?: (eventName: string, key?: string, value?: string) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

export {};
