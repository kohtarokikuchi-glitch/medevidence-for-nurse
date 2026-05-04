import React from 'react';
import { motion } from 'framer-motion';
import { BookCheck, Timer, Sparkles } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface ValueItem {
  icon: LucideIcon;
  title: string;
  body: string;
  voice: string;
  voiceAttribution: string;
  image: string;
  imageAlt: string;
  reverse?: boolean;
}

const items: ValueItem[] = [
  {
    icon: BookCheck,
    title: 'すべての回答に、文献を明示',
    body: 'ハルシネーションを起こさない設計。回答の根拠となる論文・ガイドラインがそのまま参照できるので、自信を持って判断・説明ができます。',
    voice: '「文献などが分かりやすくまとめられている」',
    voiceAttribution: '理学療法士 3年目 / 整形外科',
    image: '/screenshots/screenshot-insulin-comparison.jpg',
    imageAlt: '臨床試験の数値（SSI: 8.6% vs 24.3%, p=0.003 など）が比較表示された回答画面',
  },
  {
    icon: Timer,
    title: '業務中の数分で、機序が分かる',
    body: 'スマホアプリで開いて数十秒。書籍を開く時間も、PubMedで英語を読む時間も不要です。',
    voice: '「アクセス速度が大幅に改善された」',
    voiceAttribution: '理学療法士 3年目 / 整形外科',
    image: '/screenshots/screenshot-early-mobilization.jpg',
    imageAlt: '術後早期離床のエビデンスが即座に表示された回答画面',
    reverse: true,
  },
  {
    icon: Sparkles,
    title: '医師に聞かなくても、自分で答えに辿り着ける',
    body: '「これで合っているか」を文献で裏付け。中堅期のあなたが自立して判断するための支援ツールです。',
    voice: '「自分の解釈の補完・肯定に役立つ」',
    voiceAttribution: '理学療法士 3年目 / 整形外科',
    image: '/screenshots/screenshot-decubitus.jpg',
    imageAlt: '褥瘡予防の体位変換頻度に関する文献付き回答',
  },
];

export const Values: React.FC = () => {
  return (
    <section id="values" className="py-16 md:py-24 bg-slate-50">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-4xl font-black text-slate-900 mb-3">
            メドエビデンスが、すべて解決します
          </h2>
          <p className="text-slate-600 text-base md:text-lg">
            看護師の業務中の疑問を、文献ベースで即座にサポート
          </p>
        </div>

        <div className="space-y-14 md:space-y-20">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
              className={[
                'grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center',
                item.reverse ? 'md:[&>div:first-child]:order-2' : '',
              ].join(' ')}
            >
              <div>
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 mb-5">
                  <item.icon size={28} strokeWidth={1.75} />
                </div>
                <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-2">
                  Value {i + 1}
                </p>
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 leading-snug mb-4">
                  {item.title}
                </h3>
                <p className="text-slate-700 leading-relaxed mb-5">{item.body}</p>
                <blockquote className="border-l-4 border-blue-300 bg-white pl-4 pr-4 py-3 rounded-r-md">
                  <p className="text-sm text-slate-700">{item.voice}</p>
                  <footer className="text-xs text-slate-500 mt-1">
                    — {item.voiceAttribution}
                  </footer>
                </blockquote>
              </div>
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-xl shadow-slate-900/5 ring-1 ring-slate-200 bg-white">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
