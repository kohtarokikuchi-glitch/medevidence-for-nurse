// Google広告コンバージョン計測ヘルパー
// メインCV「新規登録完了」はWebアプリ側で発火するため、LPからは送信しない。
// LPからはサブCV「LP CTA クリック（看護師LP）」のみ送る。

const NURSE_LP_CTA_LABEL = 'AW-17783682823/ccuTCJPYkaccEIfu9Z9C';
// CTA着地点: 新規登録ページに直接遷移（旧 /login 動線で離脱が大きかったため、2026-05-21 変更）
const APP_URL = 'https://www.med-evidence.com/ja/register';

export type Variant = 'A' | 'B';

// CTAクリック時に新ラベルを発火し、Webアプリへ遷移する
export const handleCtaClick = (variant: Variant, location: string) => {
  const navigate = () => {
    window.location.href = APP_URL;
  };

  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    navigate();
    return;
  }

  // gtag が応答しない / ブロックされる環境でも遷移を保証するため、
  // 1秒後にフォールバックで遷移する。
  let navigated = false;
  const safeNavigate = () => {
    if (!navigated) {
      navigated = true;
      navigate();
    }
  };
  window.setTimeout(safeNavigate, 1000);

  window.gtag('event', 'conversion', {
    send_to: NURSE_LP_CTA_LABEL,
    value: 1.0,
    currency: 'JPY',
    variant,
    cta_location: location,
    event_callback: safeNavigate,
  });
};
