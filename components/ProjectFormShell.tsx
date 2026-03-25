import { STATUS_OPTIONS } from '@/lib/constants';

export default function ProjectFormShell() {
  return (
    <div className="grid" style={{ gap: 20 }}>
      <div className="card">
        <h2 className="section-title">案件基本情報</h2>
        <div className="grid grid-2">
          <div><label className="label">案件コード</label><input className="input" defaultValue="DEV-001" /></div>
          <div><label className="label">案件名</label><input className="input" defaultValue="受託ゲーム開発A" /></div>
          <div><label className="label">顧客名</label><input className="input" defaultValue="サンプル顧客" /></div>
          <div><label className="label">開発責任者</label><input className="input" defaultValue="こいでみつひろ" /></div>
          <div><label className="label">開始予定月</label><input className="input" type="month" defaultValue="2026-04" /></div>
          <div><label className="label">終了予定月</label><input className="input" type="month" defaultValue="2026-09" /></div>
          <div>
            <label className="label">ステータス</label>
            <select className="select" defaultValue="OK">
              {STATUS_OPTIONS.map((item) => (
                <option value={item.code} key={item.code}>{item.label}</option>
              ))}
            </select>
          </div>
        </div>
        <div style={{ marginTop: 16 }}>
          <label className="label">案件概要</label>
          <textarea className="textarea" defaultValue="受託開発プロジェクトのテスト案件です。" />
        </div>
      </div>
      <div className="card">
        <h2 className="section-title">売上計画</h2>
        <div className="grid grid-3">
          <div><label className="label">手付金</label><input className="input" type="number" defaultValue="3000000" /></div>
          <div><label className="label">α入金</label><input className="input" type="number" defaultValue="2000000" /></div>
          <div><label className="label">β入金</label><input className="input" type="number" defaultValue="2500000" /></div>
          <div><label className="label">F入金</label><input className="input" type="number" defaultValue="2500000" /></div>
          <div><label className="label">ロイヤリティその他</label><input className="input" type="number" defaultValue="500000" /></div>
        </div>
      </div>
    </div>
  );
}
