'use client';

import FuelCalculatorForm from '@/components/FuelCalculatorForm';
import FuelComparison from '@/components/FuelComparison';
import EthanolHighlight from '@/components/EthanolHighlight';
import ResultsChart from '@/components/ResultsChart';
import { useFuelCalculator } from '@/hooks/useFuelCalculator';

export default function Home() {
  const calculatorData = useFuelCalculator();
  const { results, hasCalculated, isEthanolBest, ethanolAdvantage } = calculatorData;

  return (
    <div className="space-y-8">
      <FuelCalculatorForm calculatorData={calculatorData} />
      
      {hasCalculated && results && (
        <>
          <EthanolHighlight 
            results={results}
          />
          
          <FuelComparison results={results} />
          
          <ResultsChart results={results} />
        </>
      )}
    </div>
  );
}