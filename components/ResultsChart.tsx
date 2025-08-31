'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import Card from './ui/Card';
import { CalculationResults } from '@/types/fuel';
import { formatCurrency } from '@/lib/fuel-calculator';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

interface ResultsChartProps {
  results: CalculationResults | null;
}

export default function ResultsChart({ results }: ResultsChartProps) {
  if (!results) return null;

  const barData = {
    labels: ['Gasolina', 'Etanol'],
    datasets: [
      {
        label: 'Custo Total (R$)',
        data: [results.gasoline.totalCost, results.ethanol.totalCost],
        backgroundColor: [
          'rgba(239, 68, 68, 0.8)',
          'rgba(34, 197, 94, 0.8)',
        ],
        borderColor: [
          'rgba(239, 68, 68, 1)',
          'rgba(34, 197, 94, 1)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const doughnutData = {
    labels: ['Gasolina', 'Etanol'],
    datasets: [
      {
        label: 'Litros Necessários',
        data: [results.gasoline.litersNeeded, results.ethanol.litersNeeded],
        backgroundColor: [
          'rgba(239, 68, 68, 0.8)',
          'rgba(251, 191, 36, 0.8)',
          'rgba(34, 197, 94, 0.8)',
        ],
        borderColor: [
          'rgba(239, 68, 68, 1)',
          'rgba(34, 197, 94, 1)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: 'white',
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: 'white',
        bodyColor: 'white',
        borderColor: '#00ff00',
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        ticks: {
          color: 'white',
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
      },
      y: {
        ticks: {
          color: 'white',
          callback: function(value: any) {
            return 'R$ ' + value.toFixed(2);
          },
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: 'white',
          padding: 20,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: 'white',
        bodyColor: 'white',
        borderColor: '#00ff00',
        borderWidth: 1,
        callbacks: {
          label: function(context: any) {
            return `${context.label}: ${context.parsed.toFixed(2)}L`;
          },
        },
      },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="space-y-8"
    >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-2">
          Análise Visual
        </h2>
        <p className="text-gray-300">
          Gráficos detalhados dos custos e consumo
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card variant="glass" padding="lg">
          <h3 className="text-lg font-semibold text-white mb-4 text-center">
            Comparação de Custos
          </h3>
          <div className="h-64">
            <Bar data={barData} options={chartOptions} />
          </div>
        </Card>

        <Card variant="glass" padding="lg">
          <h3 className="text-lg font-semibold text-white mb-4 text-center">
            Consumo por Combustível
          </h3>
          <div className="h-64">
            <Doughnut data={doughnutData} options={doughnutOptions} />
          </div>
        </Card>
      </div>

      <Card variant="glass" padding="lg">
        <h3 className="text-lg font-semibold text-white mb-4 text-center">
          Resumo Detalhado
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-white">
            <thead>
              <tr className="border-b border-fuel-green/30">
                <th className="text-left py-3 px-4">Combustível</th>
                <th className="text-right py-3 px-4">Preço/L</th>
                <th className="text-right py-3 px-4">Litros</th>
                <th className="text-right py-3 px-4">Custo Total</th>
                <th className="text-right py-3 px-4">R$/km</th>
              </tr>
            </thead>
            <tbody>
              {[results.gasoline, results.ethanol].map((fuel) => (
                <tr 
                  key={fuel.fuelType.id}
                  className={`border-b border-fuel-green/10 ${
                    fuel.fuelType.id === results.bestOption ? 'bg-fuel-green/10' : ''
                  }`}
                >
                  <td className="py-3 px-4 flex items-center">
                    <span className="mr-2">{fuel.fuelType.icon}</span>
                    {fuel.fuelType.name}
                    {fuel.fuelType.id === results.bestOption && (
                      <span className="ml-2 text-fuel-green text-xs">✓ MELHOR</span>
                    )}
                  </td>
                  <td className="text-right py-3 px-4">
                    {formatCurrency(fuel.fuelType.price)}
                  </td>
                  <td className="text-right py-3 px-4">
                    {fuel.litersNeeded}L
                  </td>
                  <td className="text-right py-3 px-4 font-bold">
                    {formatCurrency(fuel.totalCost)}
                  </td>
                  <td className="text-right py-3 px-4">
                    {formatCurrency(fuel.costPerKm)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </motion.div>
  );
}