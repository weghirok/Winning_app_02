import SummaryCards from '@/components/SummaryCards';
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
import { getMilestoneSummary, getMonthlySummary, summarizeProject } from '@/lib/calc/project';

export default function ProjectDetailPage() {
  const summary = summarizeProject({
    staffHours: monthlyStaffHours,
    staffMaster,
    dispatchCosts: monthlyDispatchCosts,
    spotCosts: spotOutsourceCosts,
    otherCosts,
    salesPlans
  });
  const monthly = getMonthlySummary({
    salesPlans,
    staffHours: monthlyStaffHours,
    staffMaster,
    dispatchCosts: monthlyDispatchCosts,
    spotCosts: spotOutsourceCosts,
    otherCosts
  });
  const milestoneSummary = getMilestoneSummary({
    milestones,
    salesPlans,
    staffHours: monthlyStaffHours,
    staffMaster,
    dispatchCosts: monthlyDispatchCosts,
    spotCosts: spotOutsourceCosts,
    otherCosts
  });

  return (
    <main className="container grid" style={{ gap: 20 }}>
      <div className="card">
        <h1 className="page-title">{sampleProject.projectName}</h1>
        <p className="muted">{sampleProject.projectSummary}</p>
      </div>

      <SummaryCards
        items={[
          { label: '売上合計', value: `${summary.totalSales.toLocaleString()}円` },
          { label: '開発原価合計', value: `${summary.totalCost.toLocaleString()}円` },
          { label: '利益率', value: `${(summary.profitRate * 100).toFixed(1)}%` }
        ]}
      />

      <div className="card">
        <h2 className="section-title">月別収支計画</h2>
        <table className="table">
          <thead>
            <tr>
              <th>月</th>
              <th>売上</th>
              <th>社内労務費</th>
              <th>外注派遣費</th>
              <th>スポット外注費</th>
              <th>その他経費</th>
              <th>原価合計</th>
              <th>月次利益</th>
              <th>累計利益</th>
            </tr>
          </thead>
          <tbody>
            {monthly.map((row) => (
              <tr key={row.month}>
                <td>{row.month}</td>
                <td>{row.sales.toLocaleString()}</td>
                <td>{row.staffCost.toLocaleString()}</td>
                <td>{row.dispatchCost.toLocaleString()}</td>
                <td>{row.spotCost.toLocaleString()}</td>
                <td>{row.otherCost.toLocaleString()}</td>
                <td>{row.totalCost.toLocaleString()}</td>
                <td>{row.monthlyProfit.toLocaleString()}</td>
                <td>{row.cumulativeProfit.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h2 className="section-title">マイルストン時点収支</h2>
        <table className="table">
          <thead>
            <tr>
              <th>マイルストン</th>
              <th>売上累計</th>
              <th>原価累計</th>
              <th>利益</th>
            </tr>
          </thead>
          <tbody>
            {milestoneSummary.map((row) => (
              <tr key={row.milestone}>
                <td>{row.milestone}</td>
                <td>{row.sales.toLocaleString()}</td>
                <td>{row.totalCost.toLocaleString()}</td>
                <td>{row.profit.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
