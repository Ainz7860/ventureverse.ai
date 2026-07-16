export type SimulationVariables = {
  priceIncrease: number; // percentage
  marketingSpend: number; // thousands
  teamSize: number; // headcount
  timelineMonths: number;
  riskTolerance: number; // 1-10
};

export const DEFAULT_BASELINE_VARIABLES: SimulationVariables = {
  priceIncrease: 0,
  marketingSpend: 10,
  teamSize: 5,
  timelineMonths: 12,
  riskTolerance: 5,
};

export const DEFAULT_SCENARIO_A_VARIABLES: SimulationVariables = {
  priceIncrease: 20,
  marketingSpend: 25,
  teamSize: 6,
  timelineMonths: 12,
  riskTolerance: 7,
};

export type ProjectedMonth = {
  month: string;
  revenue: number;
  costs: number;
  profit: number;
  churnRate: number;
  operatingCost: number;
  cashBalance: number;
};

export type TurningPoint = {
  month: string;
  message: string;
  type: 'positive' | 'negative' | 'neutral';
};

export type SimulationResults = {
  projections: ProjectedMonth[];
  summary: {
    totalRevenue: number;
    totalProfit: number;
    avgChurn: number;
    margin: number;
    operatingCost: number;
    roi: number;
    cac: number;
    ltv: number;
    cashBalance: number;
    breakEvenMonth: string | null;
    monthlyGrowthRate: number;
  };
  aiObservations: string[];
  recommendations: string[];
  riskLevel: 'Very Low' | 'Low' | 'Moderate' | 'High' | 'Critical';
  confidenceScore: number;
  confidenceReason: string;
  turningPoints: TurningPoint[];
};

export function runSimulation(vars: SimulationVariables): SimulationResults {
  const projections: ProjectedMonth[] = [];
  const baseRevenue = 100000;
  const baseCosts = 60000;
  let startingCash = 200000;
  
  let currentRevenue = baseRevenue;
  let currentCash = startingCash;
  let breakEvenMonth: string | null = null;
  const turningPoints: TurningPoint[] = [];
  let hasTurnedNegativeProfit = false;
  let hasReachedTargetRevenue = false;
  
  for (let i = 1; i <= vars.timelineMonths; i++) {
    const marketingEffect = i > 2 ? (vars.marketingSpend * 200) : 0;
    const priceEffect = (vars.priceIncrease / 100) * baseRevenue;
    const teamCost = vars.teamSize * 6000;
    
    const initialChurnSpike = vars.priceIncrease * 0.2; 
    const churnDecay = Math.max(0, initialChurnSpike - (i * 0.5));
    const teamChurnReduction = vars.teamSize * 0.2; 
    const netChurn = Math.max(1, 2 + churnDecay - teamChurnReduction); 
    
    const revenueLostToChurn = currentRevenue * (netChurn / 100);
    currentRevenue = currentRevenue + (priceEffect / vars.timelineMonths) + marketingEffect - revenueLostToChurn;
    
    const operatingCost = baseCosts + teamCost;
    const totalCosts = operatingCost + (vars.marketingSpend * 1000);
    const profit = currentRevenue - totalCosts;
    currentCash += profit;
    
    const monthLabel = `M${i}`;

    // Turning points detection
    if (profit > 0 && !breakEvenMonth) {
      breakEvenMonth = monthLabel;
      turningPoints.push({ month: monthLabel, message: 'Break-even reached', type: 'positive' });
    }
    
    if (profit < 0 && breakEvenMonth && !hasTurnedNegativeProfit) {
      hasTurnedNegativeProfit = true;
      turningPoints.push({ month: monthLabel, message: 'Profit becomes negative', type: 'negative' });
    }

    if (currentRevenue > 150000 && !hasReachedTargetRevenue) {
      hasReachedTargetRevenue = true;
      turningPoints.push({ month: monthLabel, message: 'Revenue exceeds $150k target', type: 'positive' });
    }

    if (currentCash < 50000 && currentCash + profit < 50000) {
      // Only push once if we cross the threshold
      if (projections.length > 0 && projections[projections.length - 1].cashBalance >= 50000) {
        turningPoints.push({ month: monthLabel, message: 'Cash reserve drops below safe threshold', type: 'negative' });
      }
    }

    projections.push({
      month: monthLabel,
      revenue: Math.round(currentRevenue),
      costs: Math.round(totalCosts),
      operatingCost: Math.round(operatingCost),
      profit: Math.round(profit),
      churnRate: Number(netChurn.toFixed(1)),
      cashBalance: Math.round(currentCash),
    });
  }

  // Summary Metrics
  const totalRevenue = projections.reduce((sum, p) => sum + p.revenue, 0);
  const totalProfit = projections.reduce((sum, p) => sum + p.profit, 0);
  const totalCosts = projections.reduce((sum, p) => sum + p.costs, 0);
  const avgChurn = projections.reduce((sum, p) => sum + p.churnRate, 0) / projections.length;
  const margin = (totalProfit / totalRevenue) * 100;
  const operatingCost = projections.reduce((sum, p) => sum + p.operatingCost, 0) / projections.length;
  
  const roi = totalCosts > 0 ? (totalProfit / totalCosts) * 100 : 0;
  // Mock CAC and LTV logic based on marketing spend and churn
  const newCustomers = (vars.marketingSpend * 10) * vars.timelineMonths;
  const cac = newCustomers > 0 ? (vars.marketingSpend * 1000 * vars.timelineMonths) / newCustomers : 0;
  const ltv = avgChurn > 0 ? (currentRevenue / 1000) / (avgChurn / 100) : 0; // simplified logic

  let monthlyGrowthRate = 0;
  if (projections.length > 1) {
    const firstMonthRev = projections[0].revenue;
    const lastMonthRev = projections[projections.length - 1].revenue;
    monthlyGrowthRate = ((lastMonthRev / firstMonthRev) ** (1 / (projections.length - 1)) - 1) * 100;
  }

  // Risk and Confidence Logic
  let riskLevel: 'Very Low' | 'Low' | 'Moderate' | 'High' | 'Critical' = 'Moderate';
  let riskScore = (vars.priceIncrease * 1.5) + (vars.marketingSpend * 0.5) - (vars.teamSize * 2);
  if (riskScore < 10) riskLevel = 'Very Low';
  else if (riskScore < 20) riskLevel = 'Low';
  else if (riskScore < 35) riskLevel = 'Moderate';
  else if (riskScore < 50) riskLevel = 'High';
  else riskLevel = 'Critical';

  let confidenceScore = 95 - (vars.priceIncrease * 0.5) - Math.abs(5 - vars.riskTolerance) * 2;
  confidenceScore = Math.max(30, Math.min(99, confidenceScore));
  let confidenceReason = "Baseline models are highly predictable based on historical data.";
  if (confidenceScore < 60) confidenceReason = "High pricing variations reduce predictability of customer churn.";
  else if (confidenceScore < 80) confidenceReason = "Increased marketing spend introduces some volatility in acquisition costs.";

  // AI Observations
  const aiObservations: string[] = [];
  if (vars.priceIncrease > 15) {
    aiObservations.push(`Revenue increases significantly, but a ${avgChurn.toFixed(1)}% churn rate poses a long-term threat.`);
  }
  if (vars.marketingSpend > 30) {
    aiObservations.push("Customer acquisition becomes expensive, diminishing Marketing ROI over time.");
  }
  if (vars.teamSize < 3 && vars.priceIncrease > 10) {
    aiObservations.push("A smaller team will struggle to handle support tickets caused by the price hike.");
  }
  if (currentCash < startingCash) {
    aiObservations.push("This strategy carries a higher cash-flow risk, burning through reserves quickly.");
  }
  if (aiObservations.length === 0) {
    aiObservations.push("The simulation is stable with balanced growth and manageable costs.");
  }

  // Recommendations
  const recommendations: string[] = [];
  if (vars.marketingSpend > 20 && roi < 10) {
    recommendations.push("Reduce marketing spend to improve ROI.");
  }
  if (avgChurn > 5) {
    recommendations.push("Increase team size to improve customer retention.");
  }
  if (currentCash < 100000) {
    recommendations.push("Reduce operational costs to extend runway.");
  }
  if (vars.priceIncrease === 0 && margin < 15) {
    recommendations.push("Increase pricing slightly to improve margins.");
  }
  if (recommendations.length === 0) {
    recommendations.push("Maintain current variables and monitor closely.");
  }

  return {
    projections,
    summary: {
      totalRevenue,
      totalProfit,
      avgChurn: Number(avgChurn.toFixed(1)),
      margin: Number(margin.toFixed(1)),
      operatingCost: Math.round(operatingCost),
      roi: Number(roi.toFixed(1)),
      cac: Math.round(cac),
      ltv: Math.round(ltv),
      cashBalance: Math.round(currentCash),
      breakEvenMonth,
      monthlyGrowthRate: Number(monthlyGrowthRate.toFixed(2)),
    },
    aiObservations,
    recommendations,
    riskLevel,
    confidenceScore: Math.round(confidenceScore),
    confidenceReason,
    turningPoints
  };
}

// Function to calculate summary and AI observations based on a dynamic timeline (Decision Replay)
export function recalculateForReplay(vars: SimulationVariables, allProjections: ProjectedMonth[], replayMonth: number): Partial<SimulationResults> {
  const projections = allProjections.slice(0, replayMonth);
  if (projections.length === 0) return {};

  const totalRevenue = projections.reduce((sum, p) => sum + p.revenue, 0);
  const totalProfit = projections.reduce((sum, p) => sum + p.profit, 0);
  const totalCosts = projections.reduce((sum, p) => sum + p.costs, 0);
  const avgChurn = projections.reduce((sum, p) => sum + p.churnRate, 0) / projections.length;
  const margin = (totalProfit / totalRevenue) * 100;
  const operatingCost = projections.reduce((sum, p) => sum + p.operatingCost, 0) / projections.length;
  const currentCash = projections[projections.length - 1].cashBalance;
  
  const roi = totalCosts > 0 ? (totalProfit / totalCosts) * 100 : 0;
  const newCustomers = (vars.marketingSpend * 10) * replayMonth;
  const cac = newCustomers > 0 ? (vars.marketingSpend * 1000 * replayMonth) / newCustomers : 0;
  
  const currentRevenue = projections[projections.length - 1].revenue;
  const ltv = avgChurn > 0 ? (currentRevenue / 1000) / (avgChurn / 100) : 0;

  let monthlyGrowthRate = 0;
  if (projections.length > 1) {
    const firstMonthRev = projections[0].revenue;
    const lastMonthRev = projections[projections.length - 1].revenue;
    monthlyGrowthRate = ((lastMonthRev / firstMonthRev) ** (1 / (projections.length - 1)) - 1) * 100;
  }
  
  // Look for break even inside this slice
  let breakEvenMonth: string | null = null;
  for (let i = 0; i < projections.length; i++) {
    if (projections[i].profit > 0 && !breakEvenMonth) {
      breakEvenMonth = projections[i].month;
    }
  }

  // Recalculate AI Observations for current point in time
  const aiObservations: string[] = [];
  const latestProfit = projections[projections.length - 1].profit;
  
  if (vars.priceIncrease > 15) {
    aiObservations.push(`At Month ${replayMonth}, revenue is up but we see a high ${avgChurn.toFixed(1)}% churn rate.`);
  }
  if (latestProfit < 0) {
    aiObservations.push(`We are operating at a loss of $${Math.abs(Math.round(latestProfit/1000))}k this month. Focus on reducing costs or acquiring faster.`);
  }
  if (currentCash < 100000) {
    aiObservations.push(`Warning: Cash flow is dropping fast. You have $${Math.round(currentCash/1000)}k remaining.`);
  }
  if (aiObservations.length === 0) {
    aiObservations.push(`By Month ${replayMonth}, the business model appears stable and profitable.`);
  }

  return {
    summary: {
      totalRevenue,
      totalProfit,
      avgChurn: Number(avgChurn.toFixed(1)),
      margin: Number(margin.toFixed(1)),
      operatingCost: Math.round(operatingCost),
      roi: Number(roi.toFixed(1)),
      cac: Math.round(cac),
      ltv: Math.round(ltv),
      cashBalance: Math.round(currentCash),
      breakEvenMonth,
      monthlyGrowthRate: Number(monthlyGrowthRate.toFixed(2)),
    },
    aiObservations,
  };
}
