import { useState, useEffect } from 'react';
import { ShoppingCart, Package, TrendingUp, Users, ArrowRight } from 'lucide-react';

interface FloatingProduct {
  id: number;
  icon: typeof Package;
  color: string;
  delay: number;
  x: number;
  y: number;
}

export default function LandingPage({ onGetStarted }: { onGetStarted: () => void }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const floatingProducts: FloatingProduct[] = [
    { id: 1, icon: Package, color: 'text-green-500', delay: 0, x: -20, y: -10 },
    { id: 2, icon: ShoppingCart, color: 'text-blue-500', delay: 1, x: 20, y: 10 },
    { id: 3, icon: TrendingUp, color: 'text-orange-500', delay: 2, x: -15, y: 15 },
    { id: 4, icon: Users, color: 'text-purple-500', delay: 3, x: 15, y: -15 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-slate-900 text-white overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDI0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0xMiAxNmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHptMCAyNGMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>

      <nav className="relative z-10 container mx-auto px-6 py-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center shadow-lg">
            <ShoppingCart className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold">GroceryPro</span>
        </div>
        <button
          onClick={onGetStarted}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          Admin Login
        </button>
      </nav>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Manage Your
                <span className="block bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                  Grocery Business
                </span>
                <span className="block">Effortlessly</span>
              </h1>
              <p className="text-xl text-gray-300">
                A comprehensive management system for tracking products, orders, inventory, and analytics in real-time.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={onGetStarted}
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center space-x-2 group"
              >
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 border border-white/20">
                Learn More
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400">500+</div>
                <div className="text-sm text-gray-400">Products</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">1000+</div>
                <div className="text-sm text-gray-400">Orders</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400">99%</div>
                <div className="text-sm text-gray-400">Uptime</div>
              </div>
            </div>
          </div>

          <div className="relative h-[600px] hidden md:block">
            <div
              className="absolute inset-0 transition-transform duration-300 ease-out"
              style={{
                transform: `perspective(1000px) rotateY(${mousePosition.x}deg) rotateX(${-mousePosition.y}deg)`,
              }}
            >
              {floatingProducts.map((product) => {
                const Icon = product.icon;
                return (
                  <div
                    key={product.id}
                    className="absolute animate-float"
                    style={{
                      left: `${50 + product.x}%`,
                      top: `${50 + product.y}%`,
                      animationDelay: `${product.delay}s`,
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-2xl hover:shadow-green-500/20 transition-all duration-500 hover:scale-110">
                      <Icon className={`w-16 h-16 ${product.color}`} />
                    </div>
                  </div>
                );
              })}

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="w-64 h-64 bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Package,
              title: 'Product Management',
              description: 'Add, edit, and organize your products with ease. Track inventory in real-time.',
              color: 'from-green-500 to-green-600',
            },
            {
              icon: ShoppingCart,
              title: 'Order Processing',
              description: 'Manage orders efficiently with automated workflows and status tracking.',
              color: 'from-blue-500 to-blue-600',
            },
            {
              icon: TrendingUp,
              title: 'Analytics Dashboard',
              description: 'Get insights with powerful analytics and beautiful data visualizations.',
              color: 'from-orange-500 to-orange-600',
            },
          ].map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:shadow-2xl group"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translate(-50%, -50%) translateY(0px);
          }
          50% {
            transform: translate(-50%, -50%) translateY(-20px);
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
