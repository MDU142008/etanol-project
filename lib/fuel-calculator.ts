import { FuelType, CalculatorInputs, CalculationResults, FuelCalculation } from '@/types/fuel';

export const FUEL_TYPES: Record<string, FuelType> = {
  gasoline: {
    id: 'gasoline',
    name: 'Gasolina',
    price: 6.19,
    efficiency: 12,
    color: 'bg-red-500',
    icon: '⛽'
  },
  ethanol: {
    id: 'ethanol',
    name: 'Etanol',
    price: 4.13,
    efficiency: 8.4,
    color: 'bg-green-500',
    icon: '🌱'
  }
};

export function calculateFuelCost(
  distance: number,
  fuelPrice: number,
  efficiency: number
): { litersNeeded: number; totalCost: number; costPerKm: number } {
  if (distance <= 0 || efficiency <= 0) {
    return { litersNeeded: 0, totalCost: 0, costPerKm: 0 };
  }

  const litersNeeded = distance / efficiency;
  const totalCost = litersNeeded * fuelPrice;
  const costPerKm = totalCost / distance;

  return {
    litersNeeded: Number(litersNeeded.toFixed(2)),
    totalCost: Number(totalCost.toFixed(2)),
    costPerKm: Number(costPerKm.toFixed(3))
  };
}

export function calculateAllFuels(inputs: CalculatorInputs): CalculationResults {
  const gasolineCalc = calculateFuelCost(
    inputs.distance,
    inputs.gasolinePrice,
    inputs.vehicleEfficiency.gasoline
  );

  const ethanolCalc = calculateFuelCost(
    inputs.distance,
    inputs.ethanolPrice,
    inputs.vehicleEfficiency.ethanol
  );

  const costPerKmOptions = [
    { type: 'gasoline', costPerKm: gasolineCalc.costPerKm, totalCost: gasolineCalc.totalCost },
    { type: 'ethanol', costPerKm: ethanolCalc.costPerKm, totalCost: ethanolCalc.totalCost }
  ];

  const sortedByKm = costPerKmOptions.sort((a, b) => a.costPerKm - b.costPerKm);
  const cheapestPerKm = sortedByKm[0];
  const mostExpensivePerKm = sortedByKm[sortedByKm.length - 1];
  const maxSavings = mostExpensivePerKm.totalCost - cheapestPerKm.totalCost;

  const gasolineResult: FuelCalculation = {
    fuelType: FUEL_TYPES.gasoline,
    ...gasolineCalc,
    savings: cheapestPerKm.type === 'gasoline' ? 0 : gasolineCalc.totalCost - cheapestPerKm.totalCost,
    savingsPercentage: cheapestPerKm.type === 'gasoline' ? 0 : 
      ((gasolineCalc.totalCost - cheapestPerKm.totalCost) / gasolineCalc.totalCost) * 100
  };

  const ethanolResult: FuelCalculation = {
    fuelType: FUEL_TYPES.ethanol,
    ...ethanolCalc,
    savings: cheapestPerKm.type === 'ethanol' ? 0 : ethanolCalc.totalCost - cheapestPerKm.totalCost,
    savingsPercentage: cheapestPerKm.type === 'ethanol' ? 0 :
      ((ethanolCalc.totalCost - cheapestPerKm.totalCost) / ethanolCalc.totalCost) * 100
  };

  return {
    gasoline: gasolineResult,
    ethanol: ethanolResult,
    bestOption: cheapestPerKm.type as 'gasoline' | 'ethanol',
    maxSavings: Number(maxSavings.toFixed(2))
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
}

export function formatNumber(value: number, decimals: number = 2): string {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(value);
}