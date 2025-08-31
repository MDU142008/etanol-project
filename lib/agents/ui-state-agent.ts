import { CalculationResults } from '@/types/fuel';

export interface UIState {
  isCalculating: boolean;
  hasCalculated: boolean;
  showResults: boolean;
  showAdvanced: boolean;
  errors: string[];
  warnings: string[];
  currentStep: 'input' | 'calculating' | 'results' | 'error';
}

export class UIStateAgent {
  private static instance: UIStateAgent;
  private listeners: ((state: UIState) => void)[] = [];
  private state: UIState = {
    isCalculating: false,
    hasCalculated: false,
    showResults: false,
    showAdvanced: false,
    errors: [],
    warnings: [],
    currentStep: 'input'
  };

  static getInstance(): UIStateAgent {
    if (!UIStateAgent.instance) {
      UIStateAgent.instance = new UIStateAgent();
    }
    return UIStateAgent.instance;
  }

  getState(): UIState {
    return { ...this.state };
  }

  subscribe(listener: (state: UIState) => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener(this.getState()));
  }

  startCalculation() {
    this.state = {
      ...this.state,
      isCalculating: true,
      currentStep: 'calculating',
      errors: [],
      warnings: []
    };
    this.notifyListeners();
  }

  completeCalculation(results: CalculationResults) {
    this.state = {
      ...this.state,
      isCalculating: false,
      hasCalculated: true,
      showResults: true,
      currentStep: 'results'
    };
    this.notifyListeners();
  }

  setCalculationError(error: string) {
    this.state = {
      ...this.state,
      isCalculating: false,
      hasCalculated: false,
      showResults: false,
      currentStep: 'error',
      errors: [error]
    };
    this.notifyListeners();
  }

  setValidationErrors(errors: string[], warnings: string[] = []) {
    this.state = {
      ...this.state,
      errors,
      warnings
    };
    this.notifyListeners();
  }

  toggleAdvanced() {
    this.state = {
      ...this.state,
      showAdvanced: !this.state.showAdvanced
    };
    this.notifyListeners();
  }

  resetCalculation() {
    this.state = {
      ...this.state,
      hasCalculated: false,
      showResults: false,
      errors: [],
      warnings: [],
      currentStep: 'input'
    };
    this.notifyListeners();
  }

  reset() {
    this.state = {
      isCalculating: false,
      hasCalculated: false,
      showResults: false,
      showAdvanced: false,
      errors: [],
      warnings: [],
      currentStep: 'input'
    };
    this.notifyListeners();
  }
}