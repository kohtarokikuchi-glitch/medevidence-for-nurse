import React from 'react';
import { motion } from 'framer-motion';

interface Card {
  n: number;
  title: string;
  body: string;
  img: string;
}

const cards: Card[] = [
  {
    n: 1,
    title: 'メイン回答',
    body: '質問への核心的な答えを最初に提示',
    img: '/screenshots/screenshot-insulin-main.jpg',
  },
  {
    n: 2,
    title: 'エビデンス比較',
    body: '治療選択肢の臨床試験データを並列で比較',
    img: '/screenshots/screenshot-insulin-comparison.jpg',
  },
  {
    n: 3,
    title: 'サマリー',
    body: '重要ポイントを箇条書きで再整理',
    img: '/screenshots/screenshot-insulin-summary.jpg',
  },
  {
    n: 4,
    title: '参考文献',
    body: '出典文献をすべて明示、追跡可能',
    img: '/screenshots/screenshot-insulin-references.jpg',
  },
];

export const ResponseDemo: React.FC = () => {
  return (
    <section id="demo" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-2xl md:text-4xl font-black text-slate-900 mb-3">
            実際の回答は、4つのセクションで構成されます
          </h2>
          <p className="text-slate-600 text-sm md:text-base max-w-2xl mx-auto">
            インスリン療法に関する検索例 — メイン回答 → エビデンス比較 → サマリー → 参考文献の順で、構造化された回答が返ります
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="overflow-x-auto snap-x snap-mandatory -mx-4 sm:-mx-6 px-4 sm:px-6 pb-4 scroll-smooth"
          style={{ scrollbarWidth: 'thin' }}
          aria-label="回答セクションの例（横スクロール）"
        >
          <ol className="flex gap-4 md:gap-5">
            {cards.map((c) => (
              <li
                key={c.n}
                className="snap-center shrink-0 w-[80vw] sm:w-[55vw] md:w-[calc((100%-3*1.25rem)/4)]"
              >
                <article className="rounded-2xl ring-1 ring-slate-200 bg-white shadow-sm overflow-hidden h-full flex flex-col">
                  <div className="relative bg-slate-50">
                    <img
                      src={c.img}
                      alt={`${c.title}: ${c.body}`}
                      className="w-full h-auto object-cover"
                      loading="lazy"
                    />
                    <span
                      className="absolute top-3 left-3 inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white font-black text-sm shadow"
                      aria-hidden="true"
                    >
                      {c.n}
                    </span>
                  </div>
                  <div className="p-4 md:p-5">
                    <h3 className="font-bold text-slate-900 text-base md:text-lg leading-snug">
                      {c.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                      {c.body}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </motion.div>

        <p className="mt-4 text-xs text-slate-500 text-center md:hidden">
          ← スワイプで次のセクションへ →
        </p>
      </div>
    </section>
  );
};
