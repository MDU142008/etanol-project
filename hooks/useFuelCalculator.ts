import { useState, useCallback, useEffect } from 'react';
import { CalculatorInputs, CalculationResults } from '@/types/fuel';
import { FUEL_TYPES } from '@/lib/fuel-calculator';
import { 
  CalculationAgent, 
  ValidationAgent, 
  ResultsProcessingAgent, 
  UIStateAgent,
  type ValidationResult,
  type ProcessedResults 
} from '@/lib/agents';

export function useFuelCalculator() {
  const [inputs, setInputs] = useState<CalculatorInputs>({
    distance: 100,
    gasolinePrice: FUEL_TYPES.gasoline.price,
    ethanolPrice: FUEL_TYPES.ethanol.price,
    vehicleEfficiency: {
      gasoline: FUEL_TYPES.gasoline.efficiency,
      ethanol: FUEL_TYPES.ethanol.efficiency
    }
  });

  const [results, setResults] = useState<CalculationResults | null>(null);
  const [processedResults, setProcessedResults] = useState<ProcessedResults | null>(null);
  const [validation, setValidation] = useState<ValidationResult>({ isValid: true, errors: [], warnings: [] });

  const calculationAgent = CalculationAgent.getInstance();
  const validationAgent = ValidationAgent.getInstance();
  const resultsAgent = ResultsProcessingAgent.getInstance();
  const uiStateAgent = UIStateAgent.getInstance();

  const [uiState, setUIState] = useState(uiStateAgent.getState());

  useEffect(() => {
    const unsubscribe = uiStateAgent.subscribe(setUIState);
    return unsubscribe;
  }, [uiStateAgent]);

  const calculate = useCallback(() => {
    console.log('Button clicked! Starting calculation...', inputs);
    
    if (inputs.distance <= 0) {
      console.log('Distance validation failed');
      return;
    }
    
    uiStateAgent.startCalculation();
    
    setTimeout(() => {
      try {
        // Use original calculation logic temporarily
        import('@/lib/fuel-calculator').then(({ calculateAllFuels }) => {
          const calculationResults = calculateAllFuels(inputs);
          console.log('Calculation results:', calculationResults);
          
          setResults(calculationResults);
          uiStateAgent.completeCalculation(calculationResults);
          console.log('Calculation completed successfully!');
        });
      } catch (error) {
        console.error('Erro no cálculo:', error);
        setResults(null);
        uiStateAgent.setCalculationError('Erro durante o cálculo. Tente novamente.');
      }
    }, 100);
  }, [inputs, uiStateAgent]);

  const updateInputs = useCallback((updates: Partial<CalculatorInputs>) => {
    setInputs(prev => ({ ...prev, ...updates }));
    if (uiState.hasCalculated) {
      uiStateAgent.resetCalculation();
      setResults(null);
      setProcessedResults(null);
    }
  }, [uiState.hasCalculated, uiStateAgent]);

  const updateDistance = useCallback((distance: number) => {
    setInputs(prev => ({ ...prev, distance }));
    if (uiState.hasCalculated) {
      uiStateAgent.resetCalculation();
      setResults(null);
      setProcessedResults(null);
    }
  }, [uiState.hasCalculated, uiStateAgent]);

  const updateFuelPrice = useCallback((fuelType: 'gasoline' | 'ethanol', price: number) => {
    setInputs(prev => ({
      ...prev,
      [`${fuelType}Price`]: price
    }));
    if (uiState.hasCalculated) {
      uiStateAgent.resetCalculation();
      setResults(null);
      setProcessedResults(null);
    }
  }, [uiState.hasCalculated, uiStateAgent]);

  const updateEfficiency = useCallback((fuelType: 'gasoline' | 'ethanol', efficiency: number) => {
    setInputs(prev => ({
      ...prev,
      vehicleEfficiency: {
        ...prev.vehicleEfficiency,
        [fuelType]: efficiency
      }
    }));
    if (uiState.hasCalculated) {
      uiStateAgent.resetCalculation();
      setResults(null);
      setProcessedResults(null);
    }
  }, [uiState.hasCalculated, uiStateAgent]);

  const resetToDefaults = useCallback(() => {
    setInputs({
      distance: 100,
      gasolinePrice: FUEL_TYPES.gasoline.price,
      ethanolPrice: FUEL_TYPES.ethanol.price,
      vehicleEfficiency: {
        gasoline: FUEL_TYPES.gasoline.efficiency,
        ethanol: FUEL_TYPES.ethanol.efficiency
      }
    });
    setResults(null);
    setProcessedResults(null);
    uiStateAgent.reset();
  }, [uiStateAgent]);

  const isEthanolBest = results?.bestOption === 'ethanol';

  const ethanolAdvantage = (() => {
    if (!results || !isEthanolBest) return null;
    
    const ethanolCost = results.ethanol.totalCost;
    const gasolineCost = results.gasoline.totalCost;
    
    const gasolineSavings = gasolineCost - ethanolCost;
    
    return {
      savings: gasolineSavings,
      percentage: (gasolineSavings / gasolineCost) * 100
    };
  })();

  return {
    inputs,
    results,
    processedResults,
    validation,
    isCalculating: uiState.isCalculating,
    hasCalculated: uiState.hasCalculated,
    isEthanolBest,
    ethanolAdvantage,
    calculate,
    updateInputs,
    updateDistance,
    updateFuelPrice,
    updateEfficiency,
    resetToDefaults,
    uiState
  };
}