export interface FuelType {
  id: 'gasoline' | 'ethanol';
  name: string;
  price: number;
  efficiency: number;
  color: string;
  icon: string;
}

export interface FuelCalculation {
  fuelType: FuelType;
  litersNeeded: number;
  totalCost: number;
  costPerKm: number;
  savings?: number;
  savingsPercentage?: number;
}

export interface CalculatorInputs {
  distance: number;
  gasolinePrice: number;
  ethanolPrice: number;
  vehicleEfficiency: {
    gasoline: number;
    ethanol: number;
  };
}

export interface CalculationResults {
  gasoline: FuelCalculation;
  ethanol: FuelCalculation;
  bestOption: 'gasoline' | 'ethanol';
  maxSavings: number;
}