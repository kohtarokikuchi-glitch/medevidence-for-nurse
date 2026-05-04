import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { Button } from './Button';
import type { Variant } from '../lib/gtag';
import { handleCtaClick } from '../lib/gtag';

interface HowItWorksProps {
  variant: Variant;
}

const steps = [
  {
    n: 1,
    title: '無料登録',
    body: 'メールアドレスのみで登録',
    time: '30秒',
  },
  {
    n: 2,
    title: '質問する',
    body: '知りたい内容を日本語で入力',
    time: '10秒',
  },
  {
    n: 3,
    title: '文献付き回答',
    body: '出典文献付きの回答が返る',
    time: '数十秒',
  },
];

const highlights = [
  '完全無料で試せる',
  'アプリをインストールすればすぐに使える',
  'スマホ／PC両対応',
];

export const HowItWorks: React.FC<HowItWorksProps> = ({ variant }) => {
  return (
    <section id="how" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl md:text-4xl font-black text-slate-900 text-center mb-12 md:mb-14">
          3ステップで、すぐに始められる
        </h2>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {steps.map((s, i) => (
            <motion.li
              key={s.n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-7 ring-1 ring-blue-100 h-full flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white font-black text-lg">
                    {s.n}
                  </span>
                  <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2 py-1 rounded-full">
                    所要 {s.time}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed flex-1">{s.body}</p>
                {s.n === 1 && (
                  <div className="mt-5">
                    <Button
                      variant="primary"
                      size="md"
                      fullWidth
                      onClick={() => handleCtaClick(variant, 'step1')}
                    >
                      無料で始める
                    </Button>
                  </div>
                )}
              </div>
            </motion.li>
          ))}
        </ol>

        <div className="mt-10 md:mt-12 max-w-3xl mx-auto bg-blue-50 rounded-2xl p-5 md:p-6 ring-1 ring-blue-100">
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
            {highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-sm md:text-base text-slate-800">
                <CheckCircle2 size={20} className="text-blue-600 shrink-0 mt-0.5" strokeWidth={2} />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
