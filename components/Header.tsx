import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './Button';
import type { Variant } from '../lib/gtag';
import { handleCtaClick } from '../lib/gtag';

interface HeaderProps {
  variant: Variant;
}

const navItems = [
  { id: 'problem', label: '課題' },
  { id: 'values', label: '特徴' },
  { id: 'comparison', label: '違い' },
  { id: 'faq', label: 'Q&A' },
];

const APP_LOGIN_URL = 'https://www.med-evidence.com/ja/login';

export const Header: React.FC<HeaderProps> = ({ variant }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const scrollTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const onCta = () => {
    setIsMobileMenuOpen(false);
    handleCtaClick(variant, 'header');
  };

  return (
    <>
      <header
        className={[
          'fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b',
          isScrolled
            ? 'py-2 bg-white/85 backdrop-blur-md border-slate-200'
            : 'py-3 bg-white/0 border-transparent',
        ].join(' ')}
      >
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 flex items-center justify-between">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 group"
            aria-label="ページトップへ戻る"
          >
            <img
              src="/logo.png"
              alt="メドエビデンス"
              className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          <nav className="hidden md:flex items-center gap-7" aria-label="メインナビゲーション">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={scrollTo(item.id)}
                className="text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={APP_LOGIN_URL}
              className="text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors"
            >
              ログイン
            </a>
            <Button variant="primary" size="sm" onClick={onCta}>
              無料で始める
            </Button>
          </nav>

          <button
            type="button"
            className="md:hidden p-2 -mr-2 rounded-lg text-slate-900 hover:bg-slate-100 transition-colors"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            aria-label={isMobileMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* モバイルメニュー */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 md:hidden bg-black/40"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
      <aside
        className={[
          'fixed top-0 right-0 h-full w-72 z-50 md:hidden bg-white shadow-xl',
          'transform transition-transform duration-300',
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full',
        ].join(' ')}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-5 border-b border-slate-200">
            <span className="font-bold text-base text-slate-900">メニュー</span>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 -mr-2 text-slate-700 hover:bg-slate-100 rounded-lg"
              aria-label="メニューを閉じる"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <nav className="flex-1 p-5 space-y-1" aria-label="モバイルナビゲーション">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={scrollTo(item.id)}
                className="block px-4 py-3 rounded-lg text-base font-medium text-slate-800 hover:bg-slate-100"
              >
                {item.label}
              </a>
            ))}
            <a
              href={APP_LOGIN_URL}
              className="block px-4 py-3 rounded-lg text-base font-medium text-slate-800 hover:bg-slate-100"
            >
              ログイン
            </a>
          </nav>
          <div className="p-5 border-t border-slate-200">
            <Button variant="primary" size="lg" fullWidth onClick={onCta}>
              無料で始める
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
};
