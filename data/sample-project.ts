import type {
  MilestonePlan,
  MonthlyDispatchCost,
  MonthlyStaffHour,
  OtherCost,
  Project,
  SalesPlan,
  SpotOutsourceCost,
  StaffMaster
} from '@/lib/types';

export const staffMaster: StaffMaster[] = [
  { id: 's1', staffName: '田中一郎', levelCode: 'L3' },
  { id: 's2', staffName: '佐藤花子', levelCode: 'L2' },
  { id: 's3', staffName: '鈴木次郎', levelCode: 'L1' }
];

export const sampleProjects: Project[] = [
  {
    id: 'p1',
    projectCode: 'PJT-001',
    projectName: '遊技機映像開発Ａ',
    customerName: 'ABC Entertainment',
    projectManagerName: 'こいでみつひろ',
    projectSummary: '遊技機映像開発Ａのテスト案件です。',
    projectPurpose: '開発計画書自動作成システムの運用確認。',
    startMonth: '2026-04',
    endMonth: '2026-09',
    statusCode: 'OK'
  },
  {
    id: 'p2',
    projectCode: 'PJT-002',
    projectName: '遊技機映像開発Ｂ',
    customerName: 'XYZ Games',
    projectManagerName: 'こいでみつひろ',
    projectSummary: '遊技機映像開発Ｂのテスト案件です。',
    projectPurpose: '複数案件一覧の表示確認。',
    startMonth: '2026-05',
    endMonth: '2026-12',
    statusCode: 'WARN'
  },
  {
    id: 'p3',
    projectCode: 'PJT-003',
    projectName: '遊技機映像開発Ｃ',
    customerName: 'Sample Works',
    projectManagerName: 'こいでみつひろ',
    projectSummary: '遊技機映像開発Ｃのテスト案件です。',
    projectPurpose: '複数案件一覧の表示確認。',
    startMonth: '2026-06',
    endMonth: '2026-10',
    statusCode: 'RISK'
  }
];

export const sampleProject: Project = sampleProjects[0];

export const milestones: MilestonePlan[] = [
  { projectId: 'p1', milestoneCode: 'ALPHA', milestoneDate: '2026-05-20', deliverable: 'α版ビルド', acceptanceCondition: '主要機能の動作確認' },
  { projectId: 'p1', milestoneCode: 'BETA', milestoneDate: '2026-07-20', deliverable: 'β版ビルド', acceptanceCondition: '全体統合確認' },
  { projectId: 'p1', milestoneCode: 'FINAL', milestoneDate: '2026-09-20', deliverable: '最終納品物', acceptanceCondition: '納品完了' }
];

export const salesPlans: SalesPlan[] = [
  { projectId: 'p1', salesTypeCode: 'DEPOSIT', plannedMonth: '2026-05', amount: 3000000 },
  { projectId: 'p1', salesTypeCode: 'ALPHA_PAY', plannedMonth: '2026-06', amount: 2000000 },
  { projectId: 'p1', salesTypeCode: 'BETA_PAY', plannedMonth: '2026-08', amount: 2500000 },
  { projectId: 'p1', salesTypeCode: 'FINAL_PAY', plannedMonth: '2026-10', amount: 2500000 },
  { projectId: 'p1', salesTypeCode: 'ROYALTY', plannedMonth: '2026-12', amount: 500000 }
];

export const monthlyStaffHours: MonthlyStaffHour[] = [
  { projectId: 'p1', staffId: 's1', workCategoryCode: 'PM', targetMonth: '2026-04', hours: 40 },
  { projectId: 'p1', staffId: 's2', workCategoryCode: 'PLAN', targetMonth: '2026-04', hours: 80 },
  { projectId: 'p1', staffId: 's3', workCategoryCode: 'PROG', targetMonth: '2026-04', hours: 120 },
  { projectId: 'p1', staffId: 's1', workCategoryCode: 'PM', targetMonth: '2026-05', hours: 40 },
  { projectId: 'p1', staffId: 's3', workCategoryCode: 'PROG', targetMonth: '2026-05', hours: 140 },
  { projectId: 'p1', staffId: 's2', workCategoryCode: 'CG', targetMonth: '2026-06', hours: 90 }
];

export const monthlyDispatchCosts: MonthlyDispatchCost[] = [
  { projectId: 'p1', vendorName: '派遣会社A', workCategoryCode: 'PROG', targetMonth: '2026-05', monthlyAmount: 700000 },
  { projectId: 'p1', vendorName: '派遣会社A', workCategoryCode: 'PROG', targetMonth: '2026-06', monthlyAmount: 700000 }
];

export const spotOutsourceCosts: SpotOutsourceCost[] = [
  { projectId: 'p1', vendorName: 'CG制作会社B', workCategoryCode: 'CG', description: '背景素材制作', targetMonth: '2026-06', amount: 450000 },
  { projectId: 'p1', vendorName: '音響会社C', workCategoryCode: 'SOUND', description: 'SE制作', targetMonth: '2026-08', amount: 280000 }
];

export const otherCosts: OtherCost[] = [
  { projectId: 'p1', costCategoryCode: 'TOOL', description: '開発ツール利用料', targetMonth: '2026-04', amount: 120000 },
  { projectId: 'p1', costCategoryCode: 'TRAVEL', description: '顧客訪問交通費', targetMonth: '2026-07', amount: 50000 }
];
