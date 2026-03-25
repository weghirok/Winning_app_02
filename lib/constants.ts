export const STATUS_OPTIONS = [
  { code: 'OK', label: '順調' },
  { code: 'WARN', label: '注意' },
  { code: 'RISK', label: '危険' }
] as const;

export const WORK_CATEGORIES = [
  { code: 'PM', label: 'PM' },
  { code: 'PLAN', label: '企画' },
  { code: 'PROG', label: '制御（プログラム）' },
  { code: 'CG', label: '映像（CG制作）' },
  { code: 'SOUND', label: 'サウンドその他' }
] as const;

export const MILESTONES = [
  { code: 'ALPHA', label: 'α' },
  { code: 'BETA', label: 'β' },
  { code: 'FINAL', label: 'F' }
] as const;

export const SALES_TYPES = [
  { code: 'DEPOSIT', label: '手付金' },
  { code: 'ALPHA_PAY', label: 'α入金' },
  { code: 'BETA_PAY', label: 'β入金' },
  { code: 'FINAL_PAY', label: 'F入金' },
  { code: 'ROYALTY', label: 'ロイヤリティその他' }
] as const;

export const OTHER_COST_TYPES = [
  { code: 'TOOL', label: 'ツール' },
  { code: 'MEETING', label: '会議' },
  { code: 'TRAVEL', label: '出張' },
  { code: 'OTHER', label: 'その他' }
] as const;

export const LEVEL_RATES = {
  L1: 3000,
  L2: 3300,
  L3: 3600
} as const;
