import './globals.css';
import Link from 'next/link';
import type { ReactNode } from 'react';

export const metadata = {
  title: '開発計画書システム',
  description: '受託開発向け 開発計画書・工数計算書・原価計算書'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <nav className="nav">
          <Link href="/">ホーム</Link>
          <Link href="/projects">案件一覧</Link>
          <Link href="/projects/new">新規作成</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
