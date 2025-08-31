'use client';

import { motion } from 'framer-motion';
import { Trophy, Zap } from 'lucide-react';
import Card from './ui/Card';
import { formatCurrency, formatNumber } from '@/lib/fuel-calculator';
import { CalculationResults } from '@/types/fuel';

interface FuelComparisonProps {
  results: CalculationResults | null;
}

export default function FuelComparison({ results }: FuelComparisonProps) {
  if (!results) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400">
          Insira os dados acima para ver a comparação de custos
        </p>
      </div>
    );
  }

  const fuels = [results.gasoline, results.ethanol];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="space-y-8"
    >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-2">
          Comparação de Custos
        </h2>
        <p className="text-gray-300">
          Veja quanto cada combustível custará para sua viagem
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {fuels.map((fuel, index) => {
          const isBest = fuel.fuelType.id === results.bestOption;
          const isEthanol = fuel.fuelType.id === 'ethanol';
          
          return (
            <motion.div
              key={fuel.fuelType.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              <Card 
                variant={isEthanol ? 'ethanol' : 'glass'}
                className={`relative overflow-hidden ${isBest ? 'ring-2 ring-fuel-green shadow-lg shadow-fuel-green/20' : ''}`}
              >
                {isBest && (
                  <div className="absolute top-4 right-4">
                    <div className="bg-fuel-green text-black px-3 py-1 rounded-full text-xs font-bold flex items-center">
                      <Trophy className="w-3 h-3 mr-1" />
                      MELHOR
                    </div>
                  </div>
                )}

                <div className="text-center">
                  <div className="text-4xl mb-3">{fuel.fuelType.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-4">
                    {fuel.fuelType.name}
                  </h3>

                  <div className="space-y-3">
                    <div className="bg-black/30 rounded-lg p-3">
                      <p className="text-gray-300 text-sm">Custo Total</p>
                      <p className="text-2xl font-bold text-white">
                        {formatCurrency(fuel.totalCost)}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="bg-black/20 rounded-lg p-2">
                        <p className="text-gray-300">Litros</p>
                        <p className="font-semibold text-white">
                          {formatNumber(fuel.litersNeeded)}L
                        </p>
                      </div>
                      <div className="bg-black/20 rounded-lg p-2">
                        <p className="text-gray-300">R$/km</p>
                        <p className="font-semibold text-white">
                          {formatCurrency(fuel.costPerKm)}
                        </p>
                      </div>
                    </div>

                    {fuel.savings && fuel.savings > 0 && (
                      <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-3">
                        <p className="text-red-300 text-xs">Você gastará mais</p>
                        <p className="text-red-200 font-semibold">
                          +{formatCurrency(fuel.savings)}
                        </p>
                      </div>
                    )}

                    {isBest && (
                      <div className="bg-fuel-green/20 border border-fuel-green/50 rounded-lg p-3">
                        <div className="flex items-center justify-center">
                          <Zap className="w-4 h-4 text-fuel-green mr-1" />
                          <span className="text-fuel-green font-semibold text-sm">
                            Economia Máxima
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="text-center">
        <Card variant="glass" padding="md">
          <p className="text-white text-lg">
            <span className="text-fuel-green font-bold">
              Economia máxima: {formatCurrency(results.maxSavings)}
            </span>
            {results.bestOption === 'ethanol' && (
              <span className="text-gray-300 ml-2">
                escolhendo etanol! 🌱
              </span>
            )}
          </p>
        </Card>
      </div>
    </motion.div>
  );
}