import ProjectFormShell from '@/components/ProjectFormShell';

export default function EditProjectPage() {
  return (
    <main className="container grid" style={{ gap: 20 }}>
      <div>
        <h1 className="page-title">案件編集</h1>
        <div className="muted">基本情報、売上、マイルストン、工数、外注、経費の編集画面に広げる想定です。</div>
      </div>
      <ProjectFormShell />
    </main>
  );
}
