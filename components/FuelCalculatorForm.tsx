'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, RotateCcw } from 'lucide-react';
import Input from './ui/Input';
import Button from './ui/Button';
import Card from './ui/Card';
import { useFuelCalculator } from '@/hooks/useFuelCalculator';

interface FuelCalculatorFormProps {
  calculatorData: ReturnType<typeof useFuelCalculator>;
}

export default function FuelCalculatorForm({ calculatorData }: FuelCalculatorFormProps) {
  const {
    inputs,
    isCalculating,
    calculate,
    updateDistance,
    updateFuelPrice,
    updateEfficiency,
    resetToDefaults,
    validation,
    uiState
  } = calculatorData;

  const [showAdvanced, setShowAdvanced] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Card variant="glass" padding="lg">
        <div className="space-y-6">
          <div className="text-center">
            <Calculator className="mx-auto h-12 w-12 text-fuel-green mb-4" />
            <h1 className="text-3xl font-bold text-white mb-2">
              Calculadora de Combustível
            </h1>
            <p className="text-gray-300">
              Compare custos e descubra quanto você pode economizar
            </p>
          </div>

          {/* Error and Warning Display */}
          {(validation.errors.length > 0 || validation.warnings.length > 0) && (
            <div className="space-y-2">
              {validation.errors.map((error, index) => (
                <div key={`error-${index}`} className="bg-red-500/20 border border-red-500 text-red-200 px-4 py-2 rounded-lg">
                  {error}
                </div>
              ))}
              {validation.warnings.map((warning, index) => (
                <div key={`warning-${index}`} className="bg-yellow-500/20 border border-yellow-500 text-yellow-200 px-4 py-2 rounded-lg">
                  {warning}
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Dados da Viagem</h3>
              
              <Input
                label="Distância (km)"
                type="number"
                value={inputs.distance}
                onChange={(e) => updateDistance(Number(e.target.value))}
                min="1"
                step="1"
                suffix="km"
                placeholder="Ex: 100"
              />

              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                >
                  {showAdvanced ? 'Ocultar' : 'Mostrar'} Avançado
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={resetToDefaults}
                >
                  <RotateCcw className="w-4 h-4 mr-1" />
                  Resetar
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Preços dos Combustíveis</h3>
              
              <Input
                label="⛽ Gasolina (R$/L)"
                type="number"
                value={inputs.gasolinePrice}
                onChange={(e) => updateFuelPrice('gasoline', Number(e.target.value))}
                min="0"
                step="0.01"
                prefix="R$"
                placeholder="6,15"
              />


              <Input
                label="🌱 Etanol (R$/L)"
                type="number"
                value={inputs.ethanolPrice}
                onChange={(e) => updateFuelPrice('ethanol', Number(e.target.value))}
                min="0"
                step="0.01"
                prefix="R$"
                placeholder="4,12"
              />
            </div>
          </div>

          {showAdvanced && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="border-t border-fuel-green/20 pt-6"
            >
              <h3 className="text-lg font-semibold text-white mb-4">
                Consumo do Veículo (km/L)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Gasolina"
                  type="number"
                  value={inputs.vehicleEfficiency.gasoline}
                  onChange={(e) => updateEfficiency('gasoline', Number(e.target.value))}
                  min="0.1"
                  step="0.1"
                  suffix="km/L"
                />
                <Input
                  label="Etanol"
                  type="number"
                  value={inputs.vehicleEfficiency.ethanol}
                  onChange={(e) => updateEfficiency('ethanol', Number(e.target.value))}
                  min="0.1"
                  step="0.1"
                  suffix="km/L"
                />
              </div>
            </motion.div>
          )}

          {/* Botão Calcular */}
          <div className="flex justify-center pt-4">
            <Button
              onClick={calculate}
              disabled={isCalculating || inputs.distance <= 0}
              size="lg"
              className="px-8"
            >
              <Calculator className="w-5 h-5 mr-2" />
              {isCalculating ? 'Calculando...' : 'Calcular'}
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}