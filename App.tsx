import { useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { Values } from './components/Values';
import { Comparison } from './components/Comparison';
import { Testimonials } from './components/Testimonials';
import { HowItWorks } from './components/HowItWorks';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import type { Variant } from './lib/gtag';

// パスから variant を判定。/b で始まれば B、それ以外（/, /a など）は A。
const detectVariant = (): Variant => {
  if (typeof window === 'undefined') return 'A';
  return window.location.pathname.toLowerCase().startsWith('/b') ? 'B' : 'A';
};

const META: Record<
  Variant,
  { title: string; description: string; ogTitle: string; ogDescription: string; url: string }
> = {
  A: {
    title:
      'メドエビデンス｜看護師向けエビデンス検索AI - 業務中の数分で文献ベースの回答',
    description:
      '中堅看護師のためのエビデンス検索AI。文献明示で信頼性◎、業務中の数分で機序が分かる。スマホで使える専用アプリ。無料登録。',
    ogTitle: '医師に聞きにくい機序を、業務中の数分で。',
    ogDescription: '文献に基づいて答える、看護師のための専用AIアシスタント。',
    url: 'https://medevidence-for-nurse.vercel.app/a',
  },
  B: {
    title: 'メドエビデンス｜看護師向けエビデンス検索AI - 文献で判断を裏付ける',
    description:
      '中堅看護師のためのエビデンス検索AI。あなたの判断を文献で裏付け、自信を持って業務にあたれます。無料登録。',
    ogTitle: 'あなたの判断を、文献で裏付ける。',
    ogDescription: '中堅看護師のためのエビデンスベースAIアシスタント。',
    url: 'https://medevidence-for-nurse.vercel.app/b',
  },
};

const setMetaContent = (selector: string, content: string) => {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) el.setAttribute('content', content);
};

export default function App() {
  const variant = useMemo(detectVariant, []);

  // ルート（/）アクセス時は /a に置き換え（履歴に残さない）
  useEffect(() => {
    const path = window.location.pathname;
    if (path === '/' || path === '') {
      window.history.replaceState(null, '', '/a' + window.location.search + window.location.hash);
    }
  }, []);

  // メタタグを variant に応じて差し替え
  useEffect(() => {
    const m = META[variant];
    document.title = m.title;
    setMetaContent('meta[name="description"]', m.description);
    setMetaContent('meta[property="og:title"]', m.ogTitle);
    setMetaContent('meta[property="og:description"]', m.ogDescription);
    setMetaContent('meta[property="og:url"]', m.url);
  }, [variant]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header variant={variant} />
      <main className="flex-1">
        <Hero variant={variant} />
        <Problem />
        <Values />
        <Comparison />
        <Testimonials />
        <HowItWorks />
        <FAQ />
        <FinalCTA variant={variant} />
      </main>
      <Footer />
    </div>
  );
}
