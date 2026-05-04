import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircleQuestion, AlertCircle, Clock } from 'lucide-react';

const items = [
  {
    icon: MessageCircleQuestion,
    title: '医師の指示の機序が知りたいが、忙しそうで聞きにくい',
    body: '「これってどういう仕組みなんだろう？」と思っても、医師に聞くタイミングを逃すことがある。',
  },
  {
    icon: AlertCircle,
    title: 'ChatGPTで調べたけど、本当に正しいか不安',
    body: '一般的なAIは出典が曖昧で、患者ケアの根拠にするには心もとない。',
  },
  {
    icon: Clock,
    title: '書籍を開く時間がない、英語論文は読めない',
    body: '業務中の数分で答えにたどり着ける手段が、これまでなかった。',
  },
];

export const Problem: React.FC = () => {
  return (
    <section id="problem" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl md:text-4xl font-black text-slate-900 text-center mb-3">
          こんなこと、ありませんか？
        </h2>
        <p className="text-center text-slate-600 mb-10 md:mb-14">
          中堅期の看護師が抱える「聞きにくい・調べにくい」3つの壁
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group p-6 md:p-7 rounded-2xl bg-slate-50 border border-slate-100 hover:border-slate-200 hover:bg-white hover:shadow-md transition-all"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 text-blue-600 mb-5">
                <item.icon size={24} strokeWidth={1.75} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 leading-snug mb-2">
                {item.title}
              </h3>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                {item.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
