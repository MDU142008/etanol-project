import { CalculatorInputs, CalculationResults, FuelCalculation } from '@/types/fuel';
import { calculateFuelCost, FUEL_TYPES } from '@/lib/fuel-calculator';

export class CalculationAgent {
  private static instance: CalculationAgent;

  static getInstance(): CalculationAgent {
    if (!CalculationAgent.instance) {
      CalculationAgent.instance = new CalculationAgent();
    }
    return CalculationAgent.instance;
  }

  async performCalculation(inputs: CalculatorInputs): Promise<CalculationResults> {
    return new Promise((resolve, reject) => {
      try {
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

        const results: CalculationResults = {
          gasoline: gasolineResult,
          ethanol: ethanolResult,
          bestOption: cheapestPerKm.type as 'gasoline' | 'ethanol',
          maxSavings: Number(maxSavings.toFixed(2))
        };

        resolve(results);
      } catch (error) {
        reject(error);
      }
    });
  }

  validateInputs(inputs: CalculatorInputs): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (inputs.distance <= 0) {
      errors.push('A distância deve ser maior que 0');
    }

    if (inputs.gasolinePrice <= 0) {
      errors.push('O preço da gasolina deve ser maior que 0');
    }

    if (inputs.ethanolPrice <= 0) {
      errors.push('O preço do etanol deve ser maior que 0');
    }

    if (inputs.vehicleEfficiency.gasoline <= 0) {
      errors.push('A eficiência para gasolina deve ser maior que 0');
    }

    if (inputs.vehicleEfficiency.ethanol <= 0) {
      errors.push('A eficiência para etanol deve ser maior que 0');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}