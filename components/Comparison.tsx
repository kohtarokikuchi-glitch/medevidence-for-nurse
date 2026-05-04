import React from 'react';
import { Check, Minus, X } from 'lucide-react';

type Mark = 'best' | 'good' | 'mid' | 'bad';

interface Row {
  label: string;
  values: { mark: Mark; note: string }[]; // [メドエビデンス, 汎用AI, 論文DB, 書籍]
}

const headers = ['メドエビデンス', '汎用AI', '論文DB', '書籍'];

const rows: Row[] = [
  {
    label: '信頼性',
    values: [
      { mark: 'best', note: '文献明示' },
      { mark: 'mid', note: 'ハルシネーション' },
      { mark: 'best', note: '古い場合あり' },
      { mark: 'best', note: '古い' },
    ],
  },
  {
    label: '即時性',
    values: [
      { mark: 'best', note: '数十秒' },
      { mark: 'good', note: '速いが不安' },
      { mark: 'bad', note: '検索スキル要' },
      { mark: 'bad', note: '手元にない' },
    ],
  },
  {
    label: '専門性',
    values: [
      { mark: 'best', note: '医療特化' },
      { mark: 'mid', note: '汎用' },
      { mark: 'best', note: '研究者向け' },
      { mark: 'best', note: '—' },
    ],
  },
  {
    label: '言語',
    values: [
      { mark: 'best', note: '日本語完結' },
      { mark: 'best', note: '日本語' },
      { mark: 'mid', note: '英語' },
      { mark: 'best', note: '—' },
    ],
  },
  {
    label: '環境',
    values: [
      { mark: 'best', note: 'スマホ完結' },
      { mark: 'good', note: '—' },
      { mark: 'mid', note: 'PC前提' },
      { mark: 'mid', note: '紙／重い' },
    ],
  },
];

const markIcon: Record<Mark, { symbol: React.ReactNode; cls: string }> = {
  best: {
    symbol: <Check size={16} strokeWidth={3} />,
    cls: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200',
  },
  good: {
    symbol: <Check size={16} strokeWidth={2} />,
    cls: 'bg-slate-50 text-slate-700 ring-1 ring-slate-200',
  },
  mid: {
    symbol: <Minus size={16} strokeWidth={2.5} />,
    cls: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
  },
  bad: {
    symbol: <X size={16} strokeWidth={2.5} />,
    cls: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200',
  },
};

export const Comparison: React.FC = () => {
  return (
    <section id="comparison" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl md:text-4xl font-black text-slate-900 text-center mb-3">
          他のツールとの違い
        </h2>
        <p className="text-center text-slate-600 mb-10 md:mb-12">
          業務中の「数分で、信頼できる答え」が必要な看護師に最適化
        </p>

        <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
          <table className="w-full min-w-[640px] border-separate border-spacing-0 rounded-2xl overflow-hidden ring-1 ring-slate-200 bg-white">
            <thead>
              <tr>
                <th className="text-left text-sm font-semibold text-slate-600 bg-slate-50 px-4 py-4 w-28">
                  比較項目
                </th>
                {headers.map((h, i) => (
                  <th
                    key={h}
                    className={[
                      'text-sm font-bold px-3 py-4 text-center',
                      i === 0 ? 'bg-blue-600 text-white' : 'bg-slate-50 text-slate-700',
                    ].join(' ')}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={row.label} className={ri % 2 ? 'bg-slate-50/40' : 'bg-white'}>
                  <th className="text-left text-sm font-semibold text-slate-700 px-4 py-4 border-t border-slate-200">
                    {row.label}
                  </th>
                  {row.values.map((v, ci) => {
                    const mark = markIcon[v.mark];
                    return (
                      <td
                        key={ci}
                        className={[
                          'px-3 py-4 border-t border-slate-200 text-center align-middle',
                          ci === 0 ? 'bg-blue-50/40' : '',
                        ].join(' ')}
                      >
                        <div className="flex flex-col items-center gap-1">
                          <span
                            className={[
                              'inline-flex items-center justify-center w-8 h-8 rounded-full',
                              mark.cls,
                            ].join(' ')}
                            aria-label={v.mark}
                          >
                            {mark.symbol}
                          </span>
                          <span className="text-xs text-slate-600">{v.note}</span>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs text-slate-500 text-center">
          ※ 各カテゴリの一般的傾向を示すものです。特定の製品との優劣を主張するものではありません。
        </p>
      </div>
    </section>
  );
};
