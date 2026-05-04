import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface QA {
  q: string;
  a: string;
}

const items: QA[] = [
  {
    q: 'ChatGPTと何が違うの？',
    a: 'メドエビデンスは医療文献のみを参照し、回答に必ず出典を明示します。一般的なAIで起きる「ハルシネーション（事実と異なる情報の生成）」を起こさない設計です。',
  },
  {
    q: '無料で使えるの？',
    a: 'はい、基本機能は無料でご利用いただけます。',
  },
  {
    q: '回答の精度はどれくらい正確？',
    a: 'メドエビデンスは医療文献のみを参照し、ハルシネーションを起こさない設計です。回答には必ず出典文献が明示されるため、ご自身でも論文・ガイドラインを確認できます。最終的な臨床判断はご自身の責任のもとで行ってください。',
  },
  {
    q: '患者の個人情報を入力しても大丈夫？',
    a: '個人を特定できる情報の入力はお控えください。システムは高度なセキュリティで守られていますが、本サービスは医学情報の検索・整理を目的としています。症例について検索される際は、氏名や特定可能なIDなどを伏せ、抽象化した状態でご入力ください。',
  },
  {
    q: '対応している医療領域は？',
    a: '内科系・外科系・看護領域全般のエビデンスに対応しています。',
  },
  {
    q: '出典の文献はどこから？',
    a: '国内外の主要な医学論文DB・診療ガイドライン等を情報源としています。',
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 md:py-24 bg-slate-50">
      <div className="container mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-2xl md:text-4xl font-black text-slate-900 text-center mb-10 md:mb-14">
          よくあるご質問
        </h2>

        <ul className="space-y-3">
          {items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <li
                key={item.q}
                className="bg-white rounded-2xl ring-1 ring-slate-200 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  className="w-full px-5 md:px-6 py-4 md:py-5 flex items-center justify-between text-left gap-4 hover:bg-slate-50 transition-colors"
                >
                  <span className="flex items-start gap-3 text-base md:text-lg font-bold text-slate-900">
                    <span className="text-blue-600 font-black">Q.</span>
                    <span className="leading-snug">{item.q}</span>
                  </span>
                  <ChevronDown
                    size={20}
                    className={[
                      'text-slate-500 transition-transform shrink-0',
                      isOpen ? 'rotate-180' : '',
                    ].join(' ')}
                  />
                </button>
                <div
                  id={`faq-panel-${i}`}
                  className={[
                    'grid transition-all duration-300 ease-out',
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                  ].join(' ')}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 md:px-6 pb-5 md:pb-6 pt-0">
                      <div className="flex items-start gap-3 text-sm md:text-base text-slate-700 leading-relaxed">
                        <span className="text-slate-400 font-black">A.</span>
                        <span>{item.a}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
