import React from 'react';
import { Button } from './Button';
import { handleCtaClick } from '../lib/gtag';
import type { Variant } from '../lib/gtag';
import {
  APP_STORE_URL,
  GOOGLE_PLAY_URL,
  APP_STORE_BADGE_URL,
} from '../lib/constants';

interface Props {
  variant: Variant;
}

export const StickyCta: React.FC<Props> = ({ variant }) => (
  <div
    role="region"
    aria-label="無料登録フローティングバー"
    className="fixed bottom-0 left-0 right-0 md:hidden z-50 bg-white border-t border-slate-200 px-4 py-3 shadow-2xl"
    style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))' }}
  >
    <div className="flex flex-col gap-2">
      <Button
        variant="primary"
        size="lg"
        fullWidth
        onClick={() => handleCtaClick(variant, 'sticky')}
        className="h-14 text-base"
      >
        無料で始める
      </Button>
      <div className="flex justify-center items-center gap-2">
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="App Store からダウンロード"
          className="inline-flex"
        >
          <img
            src={APP_STORE_BADGE_URL}
            alt="Download on the App Store"
            className="h-10 w-auto object-contain"
          />
        </a>
        <a
          href={GOOGLE_PLAY_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Google Play で手に入れよう"
          className="inline-flex"
        >
          <img
            src="/google-play-badge.png"
            alt="Get it on Google Play"
            className="h-10 w-auto object-contain"
          />
        </a>
      </div>
    </div>
  </div>
);
