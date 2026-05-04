// Google Ads (gtag.js) のグローバル型定義
declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (
      command: 'event' | 'config' | 'js',
      eventName: string | Date,
      eventParams?: {
        send_to?: string;
        event_category?: string;
        event_label?: string;
        event_callback?: () => void;
        value?: number;
        currency?: string;
        [key: string]: unknown;
      }
    ) => void;
  }
}

export {};
