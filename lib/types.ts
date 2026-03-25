export type StatusCode = 'OK' | 'WARN' | 'RISK';
export type LevelCode = 'L1' | 'L2' | 'L3';
export type WorkCategoryCode = 'PM' | 'PLAN' | 'PROG' | 'CG' | 'SOUND';
export type MilestoneCode = 'ALPHA' | 'BETA' | 'FINAL';
export type SalesTypeCode = 'DEPOSIT' | 'ALPHA_PAY' | 'BETA_PAY' | 'FINAL_PAY' | 'ROYALTY';

export interface Project {
  id: string;
  projectCode: string;
  projectName: string;
  customerName: string;
  projectManagerName: string;
  projectSummary: string;
  projectPurpose: string;
  startMonth: string;
  endMonth: string;
  statusCode: StatusCode;
}

export interface StaffMaster {
  id: string;
  staffName: string;
  levelCode: LevelCode;
}

export interface MilestonePlan {
  projectId: string;
  milestoneCode: MilestoneCode;
  milestoneDate: string;
  deliverable: string;
  acceptanceCondition: string;
}

export interface SalesPlan {
  projectId: string;
  salesTypeCode: SalesTypeCode;
  plannedMonth: string;
  amount: number;
}

export interface MonthlyStaffHour {
  projectId: string;
  staffId: string;
  workCategoryCode: WorkCategoryCode;
  targetMonth: string;
  hours: number;
}

export interface MonthlyDispatchCost {
  projectId: string;
  vendorName: string;
  workCategoryCode: WorkCategoryCode;
  targetMonth: string;
  monthlyAmount: number;
}

export interface SpotOutsourceCost {
  projectId: string;
  vendorName: string;
  workCategoryCode: WorkCategoryCode;
  description: string;
  targetMonth: string;
  amount: number;
}

export interface OtherCost {
  projectId: string;
  costCategoryCode: 'TOOL' | 'MEETING' | 'TRAVEL' | 'OTHER';
  description: string;
  targetMonth: string;
  amount: number;
}
