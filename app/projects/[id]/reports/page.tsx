import {
  milestones,
  monthlyDispatchCosts,
  monthlyStaffHours,
  otherCosts,
  sampleProject,
  salesPlans,
  spotOutsourceCosts,
  staffMaster
} from '@/data/sample-project';
import { LEVEL_RATES } from '@/lib/constants';
import { summarizeProject } from '@/lib/calc/project';

export default function ReportsPage() {
  const summary = summarizeProject({
    staffHours: monthlyStaffHours,
    staffMaster,
    dispatchCosts: monthlyDispatchCosts,
    spotCosts: spotOutsourceCosts,
    otherCosts,
    salesPlans
  });

  return (
    <main className="container grid" style={{ gap: 20 }}>
      <div>
        <h1 className="page-title">帳票表示</h1>
        <div className="muted">PDF出力なし。画面参照を前提にした初期版です。</div>
      </div>

      <div className="card">
        <h2 className="section-title">開発計画書</h2>
        <p><strong>案件名:</strong> {sampleProject.projectName}</p>
        <p><strong>顧客名:</strong> {sampleProject.customerName}</p>
        <p><strong>開発責任者:</strong> {sampleProject.projectManagerName}</p>
        <p><strong>概要:</strong> {sampleProject.projectSummary}</p>
        <table className="table">
          <thead><tr><th>マイルストン</th><th>日付</th><th>成果物</th></tr></thead>
          <tbody>
            {milestones.map((row) => (
              <tr key={row.milestoneCode}><td>{row.milestoneCode}</td><td>{row.milestoneDate}</td><td>{row.deliverable}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h2 className="section-title">工数計算書</h2>
        <table className="table">
          <thead><tr><th>氏名</th><th>区分</th><th>対象月</th><th>工数</th><th>時間単価</th><th>金額</th></tr></thead>
          <tbody>
            {monthlyStaffHours.map((row, index) => {
              const staff = staffMaster.find((item) => item.id === row.staffId);
              const rate = staff ? LEVEL_RATES[staff.levelCode] : 0;
              return (
                <tr key={index}>
                  <td>{staff?.staffName}</td>
                  <td>{row.workCategoryCode}</td>
                  <td>{row.targetMonth}</td>
                  <td>{row.hours}</td>
                  <td>{rate.toLocaleString()}</td>
                  <td>{(row.hours * rate).toLocaleString()}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h2 className="section-title">原価計算書</h2>
        <table className="table">
          <tbody>
            <tr><th>受託金額</th><td>{summary.consignment.toLocaleString()}</td></tr>
            <tr><th>ロイヤリティその他</th><td>{summary.royalty.toLocaleString()}</td></tr>
            <tr><th>売上合計</th><td>{summary.totalSales.toLocaleString()}</td></tr>
            <tr><th>社内労務費</th><td>{summary.staffCost.toLocaleString()}</td></tr>
            <tr><th>外注派遣費</th><td>{summary.dispatchCost.toLocaleString()}</td></tr>
            <tr><th>スポット外注費</th><td>{summary.spotCost.toLocaleString()}</td></tr>
            <tr><th>その他経費</th><td>{summary.otherCost.toLocaleString()}</td></tr>
            <tr><th>開発原価合計</th><td>{summary.totalCost.toLocaleString()}</td></tr>
            <tr><th>利益</th><td>{summary.profit.toLocaleString()}</td></tr>
            <tr><th>利益率</th><td>{(summary.profitRate * 100).toFixed(1)}%</td></tr>
          </tbody>
        </table>
      </div>
    </main>
  );
}
