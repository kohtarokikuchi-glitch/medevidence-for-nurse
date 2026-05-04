import React from 'react';

const links = [
  { label: 'プライバシーポリシー', href: 'https://www.med-evidence.com/ja/privacy' },
  { label: '利用規約', href: 'https://www.med-evidence.com/ja/terms' },
  { label: 'お問い合わせ', href: 'https://www.med-evidence.com/ja/contact' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-sm text-slate-400">© 2026 Medical Horizon, Inc.</p>
            <p className="mt-1 text-xs text-slate-500">
              中堅看護師のためのエビデンスベースAIアシスタント
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="text-slate-300 hover:text-white transition-colors"
                  rel="noopener"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};
