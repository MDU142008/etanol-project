import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Calculadora de Combustível - Compare Gasolina, Diesel e Etanol',
  description: 'Compare custos de combustível e descubra quanto você pode economizar escolhendo etanol. Calculadora gratuita com preços atualizados do Brasil.',
  keywords: ['combustível', 'etanol', 'gasolina', 'diesel', 'economia', 'calculadora', 'Brasil'],
  authors: [{ name: 'Calculadora de Combustível' }],
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <div className="min-h-screen bg-fuel-gradient">
          <header className="border-b border-fuel-green/20 bg-black/20 backdrop-blur-sm">
            <div className="container mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl">🌱</span>
                  <h1 className="text-xl font-bold text-white">
                    Calculadora de Combustível
                  </h1>
                </div>
                <div className="text-sm text-gray-300">
                  Economize com Etanol
                </div>
              </div>
            </div>
          </header>

          <main className="container mx-auto px-4 py-8">
            {children}
          </main>

          <footer className="border-t border-fuel-green/20 bg-black/20 backdrop-blur-sm mt-16">
            <div className="container mx-auto px-4 py-6">
              <div className="text-center text-gray-300 text-sm">
                <p className="mb-2">
                  💡 Preços baseados em dados da ANP (Agência Nacional do Petróleo)
                </p>
                <p>
                  🌱 Etanol: Combustível renovável e sustentável produzido no Brasil
                </p>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}