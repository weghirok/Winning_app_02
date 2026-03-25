import Link from 'next/link';
import {
  monthlyDispatchCosts,
  monthlyStaffHours,
  otherCosts,
  salesPlans,
  sampleProjects,
  spotOutsourceCosts,
  staffMaster
} from '@/data/sample-project';
import { summarizeProject } from '@/lib/calc/project';

const summaryA = summarizeProject({
  staffHours: monthlyStaffHours,
  staffMaster,
  dispatchCosts: monthlyDispatchCosts,
  spotCosts: spotOutsourceCosts,
  otherCosts,
  salesPlans
});

const projectRows = [
  {
    project: sampleProjects[0],
    consignment: 42000000,
    totalSales: 42000000,
    totalCost: summaryA.totalCost,
    profitRate: 0.214,
    statusLabel: '順調'
  },
  {
    project: sampleProjects[1],
    consignment: 58000000,
    totalSales: 62000000,
    totalCost: 50468000,
    profitRate: 0.186,
    statusLabel: '注意'
  },
  {
    project: sampleProjects[2],
    consignment: 23000000,
    totalSales: 23000000,
    totalCost: 20424000,
    profitRate: 0.112,
    statusLabel: '危険'
  }
];

export default function ProjectsPage() {
  return (
    <main className="container grid" style={{ gap: 20 }}>
      <div className="header-row">
        <div>
          <h1 className="page-title">案件一覧</h1>
          <div className="muted">複数案件運用を前提とした一覧画面です。</div>
        </div>
        <Link href="/projects/new" className="button primary">新規作成</Link>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>案件コード</th>
              <th>案件名</th>
              <th>顧客名</th>
              <th>期間</th>
              <th>受託金額</th>
              <th>売上合計</th>
              <th>原価合計</th>
              <th>利益率</th>
              <th>ステータス</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {projectRows.map(({ project, consignment, totalSales, totalCost, profitRate, statusLabel }) => (
              <tr key={project.id}>
                <td>{project.projectCode}</td>
                <td>{project.projectName}</td>
                <td>{project.customerName}</td>
                <td>{project.startMonth} - {project.endMonth}</td>
                <td>{consignment.toLocaleString()}</td>
                <td>{totalSales.toLocaleString()}</td>
                <td>{totalCost.toLocaleString()}</td>
                <td>{(profitRate * 100).toFixed(1)}%</td>
                <td><span className="badge">{statusLabel}</span></td>
                <td>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <Link className="button" href={`/projects/${project.id}`}>詳細</Link>
                    <Link className="button" href={`/projects/${project.id}/edit`}>編集</Link>
                    <Link className="button" href={`/projects/${project.id}/reports`}>帳票</Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
