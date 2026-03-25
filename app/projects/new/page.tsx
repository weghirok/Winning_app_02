import ProjectFormShell from '@/components/ProjectFormShell';

export default function NewProjectPage() {
  return (
    <main className="container grid" style={{ gap: 20 }}>
      <div>
        <h1 className="page-title">新規案件作成</h1>
        <div className="muted">GitHubへアップロード後、ここを入力画面として拡張します。</div>
      </div>
      <ProjectFormShell />
    </main>
  );
}
