import React, { useMemo, useState } from 'react'

type Screen = 'list' | 'hours' | 'finance' | 'plan'

type TabButtonProps = {
  id: Screen
  label: string
  screen: Screen
  setScreen: (screen: Screen) => void
}

type CardProps = {
  children: React.ReactNode
  className?: string
}

type SectionTitleProps = {
  title: string
  sub?: string
}

type FieldProps = {
  label: string
  value: string
}

type SummaryCardProps = {
  label: string
  value: string
}

type SimpleRow = string[]

const months = ['2026/04', '2026/05', '2026/06', '2026/07', '2026/08', '2026/09']

const listRows: SimpleRow[] = [
  ['PJT-001', '遊技機映像開発Ａ', 'ABC Entertainment', 'こいでみつひろ', '2026/04 - 2026/09', '¥42,000,000', '¥22,108,000', '47.4%', '順調'],
  ['PJT-002', '遊技機映像開発Ｂ', 'XYZ Games', 'こいでみつひろ', '2026/05 - 2026/12', '¥58,000,000', '¥47,200,000', '18.6%', '注意'],
  ['PJT-003', '遊技機映像開発Ｃ', 'Sample Works', 'こいでみつひろ', '2026/06 - 2026/10', '¥23,000,000', '¥20,424,000', '11.2%', '危険'],
]

const hoursRows: SimpleRow[] = [
  ['田中', 'PROG', 'L2', 'OFF', '-', '120', '140', '120', '120', '100', '80', '680', '¥3,300', '¥2,244,000'],
  ['佐藤', 'CG', 'L2', 'OFF', '-', '80', '100', '120', '100', '80', '60', '540', '¥3,300', '¥1,782,000'],
  ['鈴木', 'PM', 'L3', 'ON', '¥4,200', '60', '60', '60', '40', '30', '20', '270', '¥4,200', '¥1,134,000'],
]

const paymentRows: SimpleRow[] = [
  ['手付金', 'DEPOSIT', '2026/05', '¥8,000,000', '開始月翌月'],
  ['α入金', 'ALPHA_PAY', '2026/06', '¥10,000,000', 'α翌月'],
  ['一部検収支払い', 'PARTIAL_ACCEPT', '2026/07', '¥3,000,000', '中間納品分'],
  ['F入金', 'FINAL_PAY', '2026/10', '¥14,000,000', 'F翌月'],
]

const outsourceRows: SimpleRow[] = [
  ['Partner A', 'プログラム支援', '750,000', '750,000', '750,000', '750,000', '0', '0', '¥3,000,000'],
  ['Studio B', '映像制作', '0', '500,000', '800,000', '800,000', '500,000', '0', '¥2,600,000'],
]

const otherCostRows: SimpleRow[] = [
  ['EQUIPMENT', '開発機材費', '300,000', '0', '0', '0', '0', '0', '¥300,000'],
  ['RESEARCH', '調査研究費用', '0', '120,000', '80,000', '0', '0', '0', '¥200,000'],
  ['TRAVEL', '出張費用', '0', '0', '50,000', '50,000', '0', '20,000', '¥120,000'],
]

const milestoneRows: SimpleRow[] = [
  ['α', '2026-05-20', '基本機能確認版', '主要機能が動作'],
  ['β', '2026-07-31', '結合確認版', '全体動作・調整完了'],
  ['F', '2026-09-25', '納品版', '検収条件を満たす'],
]

const monthlyProfitRows: SimpleRow[] = [
  ['2026-04', '¥0', '¥1,850,000', '¥-1,850,000', '¥-1,850,000'],
  ['2026-05', '¥8,000,000', '¥2,100,000', '¥5,900,000', '¥4,050,000'],
  ['2026-06', '¥10,000,000', '¥2,330,000', '¥7,670,000', '¥11,720,000'],
  ['2026-07', '¥3,000,000', '¥2,150,000', '¥850,000', '¥12,570,000'],
  ['2026-10', '¥14,000,000', '¥0', '¥14,000,000', '¥23,620,000'],
]

function TabButton({ id, label, screen, setScreen }: TabButtonProps) {
  const active = screen === id

  return (
    <button
      type="button"
      onClick={() => setScreen(id)}
      className={`px-4 py-2 rounded-2xl text-sm font-medium border transition ${
        active ? 'bg-black text-white border-black' : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
      }`}
    >
      {label}
    </button>
  )
}

function Card({ children, className = '' }: CardProps) {
  return <div className={`bg-white rounded-2xl shadow-sm border border-gray-200 ${className}`}>{children}</div>
}

function SectionTitle({ title, sub }: SectionTitleProps) {
  return (
    <div className="mb-4">
      <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      {sub ? <p className="text-sm text-gray-500 mt-1">{sub}</p> : null}
    </div>
  )
}

function Field({ label, value }: FieldProps) {
  return (
    <div>
      <div className="text-xs text-gray-500 mb-1">{label}</div>
      <div className="h-10 rounded-xl border border-gray-200 bg-gray-50 px-3 flex items-center text-sm text-gray-800">{value}</div>
    </div>
  )
}

function SummaryCard({ label, value }: SummaryCardProps) {
  return (
    <Card className="p-5">
      <div className="text-sm text-gray-500">{label}</div>
      <div className="text-2xl font-semibold mt-2">{value}</div>
    </Card>
  )
}

function StatusBadge({ value }: { value: string }) {
  const className =
    value === '順調'
      ? 'bg-green-100 text-green-700'
      : value === '注意'
        ? 'bg-yellow-100 text-yellow-800'
        : 'bg-red-100 text-red-700'

  return <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${className}`}>{value}</span>
}

function BasicTable({ headers, rows, minWidth }: { headers: string[]; rows: SimpleRow[]; minWidth?: string }) {
  return (
    <div className="overflow-x-auto">
      <table className={`w-full text-sm ${minWidth ?? ''}`}>
        <thead>
          <tr className="text-left text-gray-500 border-b border-gray-200">
            {headers.map((header) => (
              <th key={header} className="py-3 pr-4">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={`row-${rowIndex}`} className="border-b border-gray-100">
              {row.map((cell, cellIndex) => (
                <td key={`cell-${rowIndex}-${cellIndex}`} className="py-3 pr-4 text-gray-800">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function MonthAmountTable({ title, headers, rows, totalLabel, totalValue }: { title: string; headers: string[]; rows: SimpleRow[]; totalLabel: string; totalValue: string }) {
  return (
    <div>
      <div className="text-sm font-medium mb-2">{title}</div>
      <BasicTable headers={headers} rows={rows} minWidth="min-w-[980px]" />
      <div className="mt-3 flex justify-end">
        <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-2 text-sm">
          <span className="text-gray-500 mr-3">{totalLabel}</span>
          <span className="font-semibold text-gray-900">{totalValue}</span>
        </div>
      </div>
    </div>
  )
}

export default function DevPlanningSystemPreview() {
  const [screen, setScreen] = useState<Screen>('list')

  const hoursHeaders = useMemo(
    () => ['氏名', '業務区分', '単価レベル', '特例', '特例単価', ...months, '合計工数', '適用時間単価', '労務費'],
    []
  )

  const monthValueHeaders = useMemo(() => ['外注先', '内容', ...months, '合計'], [])
  const otherCostHeaders = useMemo(() => ['費用項目', '内容', ...months, '合計'], [])

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-sm text-gray-500 mb-2">受託開発 計画管理システム</div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">新要件反映プレビュー</h1>
            <p className="text-sm text-gray-600 mt-2">案件一覧 / 工数計画書 / 開発収支計画書 / 開発計画書 を確認できます。</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <TabButton id="list" label="案件一覧" screen={screen} setScreen={setScreen} />
            <TabButton id="hours" label="工数計画書" screen={screen} setScreen={setScreen} />
            <TabButton id="finance" label="開発収支計画書" screen={screen} setScreen={setScreen} />
            <TabButton id="plan" label="開発計画書" screen={screen} setScreen={setScreen} />
          </div>
        </div>

        {screen === 'list' ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <SummaryCard label="案件数" value="12件" />
              <SummaryCard label="受託金額合計" value="¥148,000,000" />
              <SummaryCard label="原価合計" value="¥112,400,000" />
              <SummaryCard label="平均利益率" value="24.1%" />
            </div>
            <Card className="p-5">
              <SectionTitle title="案件一覧" sub="複数案件を前提にした管理画面" />
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-gray-500 border-b border-gray-200">
                      <th className="py-3 pr-4">案件コード</th>
                      <th className="py-3 pr-4">案件名</th>
                      <th className="py-3 pr-4">顧客名</th>
                      <th className="py-3 pr-4">プロデューサ</th>
                      <th className="py-3 pr-4">期間</th>
                      <th className="py-3 pr-4">受託金額</th>
                      <th className="py-3 pr-4">原価合計</th>
                      <th className="py-3 pr-4">利益率</th>
                      <th className="py-3 pr-4">状態</th>
                    </tr>
                  </thead>
                  <tbody>
                    {listRows.map((row, rowIndex) => (
                      <tr key={`list-${rowIndex}`} className="border-b border-gray-100">
                        {row.map((cell, cellIndex) => (
                          <td key={`list-cell-${rowIndex}-${cellIndex}`} className="py-4 pr-4 text-gray-800">
                            {cellIndex === 8 ? <StatusBadge value={cell} /> : cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        ) : null}

        {screen === 'hours' ? (
          <div className="space-y-6">
            <Card className="p-5">
              <SectionTitle title="工数計画書" sub="社内スタッフの月別工数と労務費を1画面で入力" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <Field label="案件名" value="遊技機映像開発Ａ" />
                <Field label="プロデューサ" value="こいでみつひろ" />
                <Field label="開発期間" value="2026/04 - 2026/09" />
              </div>
              <BasicTable headers={hoursHeaders} rows={hoursRows} minWidth="min-w-[1200px]" />
            </Card>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <SummaryCard label="総工数" value="1,490h" />
              <SummaryCard label="総労務費" value="¥5,160,000" />
              <SummaryCard label="業務区分数" value="3区分" />
            </div>
          </div>
        ) : null}

        {screen === 'finance' ? (
          <div className="space-y-6">
            <Card className="p-5">
              <SectionTitle title="開発収支計画書" sub="入金計画と原価計画を月別に管理" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <Field label="案件名" value="遊技機映像開発Ａ" />
                <Field label="プロデューサ" value="こいでみつひろ" />
                <Field label="開発期間" value="2026/04 - 2026/09" />
              </div>
              <div className="space-y-6">
                <div>
                  <div className="text-sm font-medium mb-2">入金計画</div>
                  <BasicTable headers={['入金項目名', '入金区分', '入金予定月', '金額', '備考']} rows={paymentRows} />
                  <div className="mt-3 flex justify-end">
                    <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-2 text-sm">
                      <span className="text-gray-500 mr-3">入金計画合計</span>
                      <span className="font-semibold text-gray-900">¥35,000,000</span>
                    </div>
                  </div>
                </div>

                <MonthAmountTable title="外注費" headers={monthValueHeaders} rows={outsourceRows} totalLabel="外注費合計" totalValue="¥5,600,000" />

                <MonthAmountTable title="その他開発費" headers={otherCostHeaders} rows={otherCostRows} totalLabel="その他開発費合計" totalValue="¥620,000" />
              </div>
            </Card>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <SummaryCard label="受託金額" value="¥35,000,000" />
              <SummaryCard label="社内労務費" value="¥5,160,000" />
              <SummaryCard label="外注費" value="¥5,600,000" />
              <SummaryCard label="利益率" value="61.9%" />
            </div>
          </div>
        ) : null}

        {screen === 'plan' ? (
          <div className="space-y-6">
            <Card className="p-8">
              <div className="flex items-start justify-between gap-6 border-b border-gray-200 pb-6">
                <div>
                  <div className="text-sm text-gray-500">開発計画書</div>
                  <h2 className="text-2xl font-bold mt-2">遊技機映像開発Ａ</h2>
                  <div className="text-sm text-gray-600 mt-2">顧客名: ABC Entertainment / プロデューサ: こいでみつひろ</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500">ステータス</div>
                  <div className="mt-2">
                    <StatusBadge value="順調" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                <div>
                  <div className="text-sm text-gray-500">期間</div>
                  <div className="font-medium mt-1">2026年4月 〜 2026年9月</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">受託金額</div>
                  <div className="font-medium mt-1">¥35,000,000</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">利益率</div>
                  <div className="font-medium mt-1">61.9%</div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-5">
                  <SectionTitle title="プロジェクト概要" />
                  <div className="space-y-3 text-sm text-gray-700">
                    <p>遊技機向け映像開発案件。演出映像制作と制御連携を行う。</p>
                    <p>開発目的: 期限内納品と受託開発案件としての収支確保。</p>
                  </div>
                </Card>
                <Card className="p-5">
                  <SectionTitle title="収支サマリー" />
                  <div className="space-y-2 text-sm">
                    {[
                      ['社内労務費', '¥5,160,000'],
                      ['外注費', '¥5,600,000'],
                      ['その他開発費', '¥620,000'],
                      ['開発原価合計', '¥11,380,000'],
                      ['利益', '¥23,620,000'],
                    ].map(([label, value]) => (
                      <div key={label} className="flex items-center justify-between border-b border-gray-100 pb-2">
                        <span className="text-gray-500">{label}</span>
                        <span className="font-medium">{value}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              <div className="mt-8">
                <SectionTitle title="マイルストン計画" />
                <BasicTable headers={['区分', '予定日', '成果物', '判定条件']} rows={milestoneRows} />
              </div>

              <div className="mt-8">
                <SectionTitle title="月別収支計画" />
                <BasicTable headers={['月', '入金', '原価', '月次収支', '累計収支']} rows={monthlyProfitRows} />
              </div>
            </Card>
          </div>
        ) : null}
      </div>
    </div>
  )
}
