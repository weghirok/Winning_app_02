import { LEVEL_RATES, MILESTONES } from '@/lib/constants';
import type {
  MilestonePlan,
  MonthlyDispatchCost,
  MonthlyStaffHour,
  OtherCost,
  SalesPlan,
  SpotOutsourceCost,
  StaffMaster
} from '@/lib/types';

export function calcStaffCost(rows: MonthlyStaffHour[], staffMaster: StaffMaster[]) {
  return rows.reduce((sum, row) => {
    const staff = staffMaster.find((item) => item.id === row.staffId);
    const rate = staff ? LEVEL_RATES[staff.levelCode] : 0;
    return sum + row.hours * rate;
  }, 0);
}

export function calcDispatchCost(rows: MonthlyDispatchCost[]) {
  return rows.reduce((sum, row) => sum + row.monthlyAmount, 0);
}

export function calcSpotCost(rows: SpotOutsourceCost[]) {
  return rows.reduce((sum, row) => sum + row.amount, 0);
}

export function calcOtherCost(rows: OtherCost[]) {
  return rows.reduce((sum, row) => sum + row.amount, 0);
}

export function calcSales(rows: SalesPlan[]) {
  const consignment = rows
    .filter((row) => row.salesTypeCode !== 'ROYALTY')
    .reduce((sum, row) => sum + row.amount, 0);
  const royalty = rows
    .filter((row) => row.salesTypeCode === 'ROYALTY')
    .reduce((sum, row) => sum + row.amount, 0);
  return {
    consignment,
    royalty,
    totalSales: consignment + royalty
  };
}

export function summarizeProject(params: {
  staffHours: MonthlyStaffHour[];
  staffMaster: StaffMaster[];
  dispatchCosts: MonthlyDispatchCost[];
  spotCosts: SpotOutsourceCost[];
  otherCosts: OtherCost[];
  salesPlans: SalesPlan[];
}) {
  const staffCost = calcStaffCost(params.staffHours, params.staffMaster);
  const dispatchCost = calcDispatchCost(params.dispatchCosts);
  const spotCost = calcSpotCost(params.spotCosts);
  const otherCost = calcOtherCost(params.otherCosts);
  const { consignment, royalty, totalSales } = calcSales(params.salesPlans);
  const totalCost = staffCost + dispatchCost + spotCost + otherCost;
  const profit = totalSales - totalCost;
  const profitRate = totalSales === 0 ? 0 : profit / totalSales;

  return {
    consignment,
    royalty,
    totalSales,
    staffCost,
    dispatchCost,
    spotCost,
    otherCost,
    totalCost,
    profit,
    profitRate
  };
}

function monthKey(dateText: string) {
  return dateText.slice(0, 7);
}

export function getMonthlySummary(params: {
  salesPlans: SalesPlan[];
  staffHours: MonthlyStaffHour[];
  staffMaster: StaffMaster[];
  dispatchCosts: MonthlyDispatchCost[];
  spotCosts: SpotOutsourceCost[];
  otherCosts: OtherCost[];
}) {
  const monthSet = new Set<string>();
  params.salesPlans.forEach((row) => monthSet.add(row.plannedMonth));
  params.staffHours.forEach((row) => monthSet.add(row.targetMonth));
  params.dispatchCosts.forEach((row) => monthSet.add(row.targetMonth));
  params.spotCosts.forEach((row) => monthSet.add(row.targetMonth));
  params.otherCosts.forEach((row) => monthSet.add(row.targetMonth));

  const months = Array.from(monthSet).sort();
  let cumulativeSales = 0;
  let cumulativeCost = 0;

  return months.map((month) => {
    const sales = params.salesPlans.filter((r) => r.plannedMonth === month).reduce((s, r) => s + r.amount, 0);
    const staffCost = calcStaffCost(params.staffHours.filter((r) => r.targetMonth === month), params.staffMaster);
    const dispatchCost = calcDispatchCost(params.dispatchCosts.filter((r) => r.targetMonth === month));
    const spotCost = calcSpotCost(params.spotCosts.filter((r) => r.targetMonth === month));
    const otherCost = calcOtherCost(params.otherCosts.filter((r) => r.targetMonth === month));
    const totalCost = staffCost + dispatchCost + spotCost + otherCost;
    cumulativeSales += sales;
    cumulativeCost += totalCost;
    return {
      month,
      sales,
      staffCost,
      dispatchCost,
      spotCost,
      otherCost,
      totalCost,
      monthlyProfit: sales - totalCost,
      cumulativeProfit: cumulativeSales - cumulativeCost
    };
  });
}

export function getMilestoneSummary(params: {
  milestones: MilestonePlan[];
  salesPlans: SalesPlan[];
  staffHours: MonthlyStaffHour[];
  staffMaster: StaffMaster[];
  dispatchCosts: MonthlyDispatchCost[];
  spotCosts: SpotOutsourceCost[];
  otherCosts: OtherCost[];
}) {
  return MILESTONES.map((milestone) => {
    const plan = params.milestones.find((row) => row.milestoneCode === milestone.code);
    const limitMonth = plan ? monthKey(plan.milestoneDate) : '9999-12';
    const sales = params.salesPlans.filter((row) => row.plannedMonth <= limitMonth).reduce((sum, row) => sum + row.amount, 0);
    const staffCost = calcStaffCost(params.staffHours.filter((row) => row.targetMonth <= limitMonth), params.staffMaster);
    const dispatchCost = calcDispatchCost(params.dispatchCosts.filter((row) => row.targetMonth <= limitMonth));
    const spotCost = calcSpotCost(params.spotCosts.filter((row) => row.targetMonth <= limitMonth));
    const otherCost = calcOtherCost(params.otherCosts.filter((row) => row.targetMonth <= limitMonth));
    const totalCost = staffCost + dispatchCost + spotCost + otherCost;
    return {
      milestone: milestone.label,
      sales,
      totalCost,
      profit: sales - totalCost
    };
  });
}
