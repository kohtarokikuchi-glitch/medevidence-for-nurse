import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Timer, Smartphone } from 'lucide-react';
import { Button } from './Button';
import type { Variant } from '../lib/gtag';
import { handleCtaClick } from '../lib/gtag';

interface HeroProps {
  variant: Variant;
}

const copy = {
  A: {
    h1: ['医師に聞きにくい機序を、', '業務中の数分で。'],
    h2: '文献に基づいて答える、看護師のための専用AIアシスタント。',
  },
  B: {
    h1: ['あなたの判断を、', '文献で裏付ける。'],
    h2: '中堅看護師のためのエビデンスベースAIアシスタント。',
  },
} as const;

const trustItems = [
  { icon: BookOpen, label: '文献明示' },
  { icon: Timer, label: '数十秒で回答' },
  { icon: Smartphone, label: 'スマホで完結' },
];

export const Hero: React.FC<HeroProps> = ({ variant }) => {
  const { h1, h2 } = copy[variant];

  return (
    <section
      id="top"
      className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white"
    >
      {/* 背景の柔らかいブロブ */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 bg-blue-200/40 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-16 w-96 h-96 bg-indigo-200/40 rounded-full blur-3xl" />

      <div className="container mx-auto max-w-6xl px-4 sm:px-6 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* テキスト */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-sm md:text-base text-slate-500 mb-3 font-medium">
              3〜5年目の病棟看護師のあなたへ
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] leading-[1.25] font-black text-slate-900 tracking-tight">
              {h1.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-5 text-base md:text-lg text-slate-700 leading-relaxed">{h2}</p>

            {/* 信頼アイコン */}
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-3">
              {trustItems.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-full text-sm text-slate-700 shadow-sm"
                >
                  <Icon size={16} strokeWidth={2} className="text-blue-600" />
                  {label}
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
              <Button
                variant="primary"
                size="lg"
                onClick={() => handleCtaClick(variant, 'hero')}
                className="w-full sm:w-auto"
              >
                無料で始める
              </Button>
              <p className="text-xs text-slate-500 sm:ml-2">
                30秒で登録 ／ クレカ不要 ／ いつでも退会可
              </p>
            </div>
          </motion.div>

          {/* ヒーロー画像 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/10 ring-1 ring-slate-900/5 bg-white">
              <img
                src="/hero-nurse.jpg"
                alt="ナースステーションでスマートフォンを操作する病棟看護師"
                width={1920}
                height={1071}
                className="w-full h-auto object-cover"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            {/* スクリーンショットを浮かせる */}
            <div className="hidden md:block absolute -bottom-6 -left-6 w-44 lg:w-52 rounded-xl overflow-hidden shadow-xl ring-1 ring-slate-900/10 bg-white">
              <img
                src="/screenshots/screenshot-insulin-references.jpg"
                alt="参考文献が明示された回答画面のサンプル"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
