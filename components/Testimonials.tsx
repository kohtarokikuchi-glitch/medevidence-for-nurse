import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const voices = [
  {
    body: 'メドエビデンスを使い始めてから、ChatGPTやGeminiは使わなくなりました。回答が直感的で、求めている情報が返ってきます。同僚にも紹介しています。',
    role: '看護師 3年目',
  },
  {
    body: '明日メドエビデンスが使えなくなったら、悲しいです。患者の介入前に毎朝使っています。',
    role: '理学療法士 3年目',
  },
];

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-slate-50">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-2xl md:text-4xl font-black text-slate-900 text-center mb-3">
          看護師・医療従事者から届いた声
        </h2>
        <p className="text-center text-slate-500 text-sm mb-10 md:mb-14">
          ※ ヒアリング協力者の許可を得て掲載しています
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {voices.map((v, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-white rounded-2xl p-6 md:p-8 shadow-sm ring-1 ring-slate-200 flex flex-col"
            >
              <Quote size={32} className="text-blue-200 shrink-0" strokeWidth={2} />
              <blockquote className="mt-4 text-slate-800 leading-relaxed text-base md:text-lg flex-1">
                {v.body}
              </blockquote>
              <figcaption className="mt-6 pt-4 border-t border-slate-100 text-sm">
                <span className="font-bold text-slate-900">— {v.role}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};
