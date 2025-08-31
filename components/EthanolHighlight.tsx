'use client';

import { motion } from 'framer-motion';
import { Leaf, TrendingDown, Heart } from 'lucide-react';
import Card from './ui/Card';
import { formatCurrency } from '@/lib/fuel-calculator';
import { CalculationResults } from '@/types/fuel';

interface EthanolHighlightProps {
  results: CalculationResults | null;
}

export default function EthanolHighlight({ results }: EthanolHighlightProps) {
  if (!results || results.bestOption !== 'ethanol') return null;

  const ethanolData = results.ethanol;
  const gasolineData = results.gasoline;
  
  // Calcular dados dinâmicos
  const savings = results.maxSavings;
  const savingsPercentage = gasolineData.totalCost > 0 ? 
    ((gasolineData.totalCost - ethanolData.totalCost) / gasolineData.totalCost * 100) : 0;
  
  // Calcular redução estimada de CO2 baseada na eficiência e consumo
  const co2ReductionPercentage = Math.min(85, Math.max(70, 
    (gasolineData.litersNeeded - ethanolData.litersNeeded) / gasolineData.litersNeeded * 100 + 75
  ));
  
  const costDifference = gasolineData.totalCost - ethanolData.totalCost;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="mb-8"
    >
      <Card variant="ethanol" padding="lg" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-ethanol-gradient opacity-20" />
        <div className="relative z-10">
          <div className="text-center mb-6">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block"
            >
              <Leaf className="h-16 w-16 text-white mx-auto mb-4" />
            </motion.div>
            <h2 className="text-2xl font-bold text-white mb-2">
              🎉 Etanol é sua Melhor Opção!
            </h2>
            <p className="text-green-100">
              Combustível sustentável e econômico
            </p>
          </div>

          <div className="text-center mb-6">
            <div className="inline-flex items-center bg-white/20 rounded-full px-6 py-3">
              <TrendingDown className="h-6 w-6 text-white mr-2" />
              <span className="text-xl font-bold text-white">
                Economia de {formatCurrency(savings)}
              </span>
              <span className="text-green-100 ml-2">
                ({savingsPercentage.toFixed(1)}%)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="bg-white/20 rounded-lg p-4">
                <Leaf className="h-8 w-8 text-white mx-auto mb-2" />
                <h4 className="font-semibold text-white mb-1">Sustentável</h4>
                <p className="text-green-100 text-sm">
                  {co2ReductionPercentage.toFixed(0)}% menos CO₂ que gasolina
                </p>
              </div>
            </div>

            <div className="text-center">
              <div className="bg-white/20 rounded-lg p-4">
                <TrendingDown className="h-8 w-8 text-white mx-auto mb-2" />
                <h4 className="font-semibold text-white mb-1">Econômico</h4>
                <p className="text-green-100 text-sm">
                  {formatCurrency(ethanolData.fuelType.price)}/L vs {formatCurrency(gasolineData.fuelType.price)}/L
                </p>
              </div>
            </div>

            <div className="text-center">
              <div className="bg-white/20 rounded-lg p-4">
                <Heart className="h-8 w-8 text-white mx-auto mb-2" />
                <h4 className="font-semibold text-white mb-1">Nacional</h4>
                <p className="text-green-100 text-sm">
                  Produzido no Brasil
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-green-100 text-sm">
              Com etanol, você economiza {formatCurrency(costDifference)} nesta viagem e reduz significativamente 
              as emissões de CO₂, contribuindo para um planeta mais sustentável.
            </p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}