import { CalculatorInputs } from '@/types/fuel';

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

export class ValidationAgent {
  private static instance: ValidationAgent;

  static getInstance(): ValidationAgent {
    if (!ValidationAgent.instance) {
      ValidationAgent.instance = new ValidationAgent();
    }
    return ValidationAgent.instance;
  }

  validateInputs(inputs: CalculatorInputs): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (inputs.distance <= 0) {
      errors.push('A distância deve ser maior que 0');
    } else if (inputs.distance > 10000) {
      warnings.push('Distância muito alta - verifique se está correta');
    }

    if (inputs.gasolinePrice <= 0) {
      errors.push('O preço da gasolina deve ser maior que 0');
    } else if (inputs.gasolinePrice > 15) {
      warnings.push('Preço da gasolina parece muito alto');
    }


    if (inputs.ethanolPrice <= 0) {
      errors.push('O preço do etanol deve ser maior que 0');
    } else if (inputs.ethanolPrice > 10) {
      warnings.push('Preço do etanol parece muito alto');
    }

    if (inputs.vehicleEfficiency.gasoline <= 0) {
      errors.push('A eficiência para gasolina deve ser maior que 0');
    } else if (inputs.vehicleEfficiency.gasoline > 30) {
      warnings.push('Eficiência da gasolina parece muito alta');
    }


    if (inputs.vehicleEfficiency.ethanol <= 0) {
      errors.push('A eficiência para etanol deve ser maior que 0');
    } else if (inputs.vehicleEfficiency.ethanol > 25) {
      warnings.push('Eficiência do etanol parece muito alta');
    }

    if (inputs.ethanolPrice > inputs.gasolinePrice * 0.75) {
      warnings.push('O etanol não está vantajoso - preço acima de 75% da gasolina');
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }

  sanitizeInputs(inputs: CalculatorInputs): CalculatorInputs {
    return {
      distance: Math.max(0, Number(inputs.distance) || 0),
      gasolinePrice: Math.max(0, Number(inputs.gasolinePrice) || 0),
      ethanolPrice: Math.max(0, Number(inputs.ethanolPrice) || 0),
      vehicleEfficiency: {
        gasoline: Math.max(0.1, Number(inputs.vehicleEfficiency.gasoline) || 0.1),
        ethanol: Math.max(0.1, Number(inputs.vehicleEfficiency.ethanol) || 0.1)
      }
    };
  }
}