import { CalculationResults, FuelCalculation } from '@/types/fuel';
import { formatCurrency, formatNumber } from '@/lib/fuel-calculator';

export interface ProcessedResults extends CalculationResults {
  formattedResults: {
    gasoline: FormattedFuelData;
    ethanol: FormattedFuelData;
  };
  summary: {
    bestOptionName: string;
    maxSavingsFormatted: string;
    recommendationText: string;
  };
}

export interface FormattedFuelData {
  totalCostFormatted: string;
  litersNeededFormatted: string;
  costPerKmFormatted: string;
  savingsFormatted?: string;
  savingsPercentageFormatted?: string;
}

export class ResultsProcessingAgent {
  private static instance: ResultsProcessingAgent;

  static getInstance(): ResultsProcessingAgent {
    if (!ResultsProcessingAgent.instance) {
      ResultsProcessingAgent.instance = new ResultsProcessingAgent();
    }
    return ResultsProcessingAgent.instance;
  }

  processResults(results: CalculationResults): ProcessedResults {
    const formattedResults = {
      gasoline: this.formatFuelData(results.gasoline),
      ethanol: this.formatFuelData(results.ethanol)
    };

    const bestOptionName = results.gasoline.fuelType.name;
    const maxSavingsFormatted = formatCurrency(results.maxSavings);
    
    const recommendationText = this.generateRecommendation(results);

    return {
      ...results,
      formattedResults,
      summary: {
        bestOptionName: results[results.bestOption].fuelType.name,
        maxSavingsFormatted,
        recommendationText
      }
    };
  }

  private formatFuelData(fuelCalc: FuelCalculation): FormattedFuelData {
    return {
      totalCostFormatted: formatCurrency(fuelCalc.totalCost),
      litersNeededFormatted: formatNumber(fuelCalc.litersNeeded, 2) + 'L',
      costPerKmFormatted: formatCurrency(fuelCalc.costPerKm),
      savingsFormatted: fuelCalc.savings ? formatCurrency(fuelCalc.savings) : undefined,
      savingsPercentageFormatted: fuelCalc.savingsPercentage ? 
        formatNumber(fuelCalc.savingsPercentage, 1) + '%' : undefined
    };
  }

  private generateRecommendation(results: CalculationResults): string {
    const bestFuel = results[results.bestOption];
    const savings = results.maxSavings;

    if (savings > 50) {
      return `Excelente economia! Use ${bestFuel.fuelType.name} e economize ${formatCurrency(savings)}.`;
    } else if (savings > 20) {
      return `Boa economia! ${bestFuel.fuelType.name} é a melhor opção com ${formatCurrency(savings)} de economia.`;
    } else if (savings > 5) {
      return `Pequena economia com ${bestFuel.fuelType.name}: ${formatCurrency(savings)}.`;
    } else {
      return `Os combustíveis têm custos similares. ${bestFuel.fuelType.name} é ligeiramente melhor.`;
    }
  }

  generateChartData(results: CalculationResults) {
    return {
      labels: ['Gasolina', 'Etanol'],
      datasets: [{
        label: 'Custo Total (R$)',
        data: [
          results.gasoline.totalCost,
          results.ethanol.totalCost
        ],
        backgroundColor: [
          'rgba(239, 68, 68, 0.8)',
          'rgba(34, 197, 94, 0.8)'
        ],
        borderColor: [
          'rgba(239, 68, 68, 1)',
          'rgba(34, 197, 94, 1)'
        ],
        borderWidth: 2
      }]
    };
  }
}