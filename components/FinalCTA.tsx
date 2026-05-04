import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './Button';
import type { Variant } from '../lib/gtag';
import { handleCtaClick } from '../lib/gtag';

interface FinalCTAProps {
  variant: Variant;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ variant }) => {
  return (
    <section className="relative py-20 md:py-28 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 overflow-hidden">
      {/* 背景の装飾 */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-16 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-16 w-96 h-96 bg-indigo-300/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto max-w-3xl px-4 sm:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-blue-100 text-sm font-medium mb-3">
            3〜5年目の病棟看護師のあなたへ
          </p>
          <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-5">
            「医師に聞きにくい」「ChatGPTでは不安」を、<br className="hidden md:block" />
            文献ベースで解決します。
          </h2>
          <p className="text-base md:text-lg text-blue-100 mb-8">
            今すぐ無料で試してみませんか？
          </p>

          <div className="flex justify-center">
            <Button
              variant="secondary"
              size="lg"
              onClick={() => handleCtaClick(variant, 'final')}
              className="!bg-white !text-blue-700 hover:!bg-blue-50 hover:!text-blue-800 shadow-2xl shadow-blue-900/30 px-10"
            >
              無料で始める
            </Button>
          </div>

          <p className="mt-5 text-xs md:text-sm text-blue-100">
            30秒で登録 ／ クレカ不要 ／ いつでも退会可
          </p>
        </motion.div>
      </div>
    </section>
  );
};
