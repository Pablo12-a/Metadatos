import { useEffect, useState } from 'react';
import { Wrench, Loader2, ExternalLink, DollarSign, Monitor } from 'lucide-react';
import { supabase, type Tool } from '../lib/supabase';

export default function Tools() {
  const [tools, setTools] = useState<Tool[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPricing, setSelectedPricing] = useState<string>('all');

  useEffect(() => {
    fetchTools();
  }, [selectedCategory, selectedPricing]);

  async function fetchTools() {
    setLoading(true);
    try {
      let query = supabase
        .from('tools')
        .select('*')
        .order('created_at', { ascending: false });

      if (selectedCategory !== 'all') {
        query = query.eq('category', selectedCategory);
      }

      if (selectedPricing !== 'all') {
        query = query.eq('pricing', selectedPricing);
      }

      const { data, error } = await query;

      if (error) throw error;
      setTools(data || []);
    } catch (error) {
      console.error('Error fetching tools:', error);
    } finally {
      setLoading(false);
    }
  }

  const categories = ['all', 'vpn', 'encryption', 'messaging', 'browser', 'password', 'metadata'];
  const pricings = ['all', 'free', 'paid', 'freemium'];

  const getPricingColor = (pricing: string) => {
    switch (pricing) {
      case 'free':
        return 'text-green-400 bg-green-400/20';
      case 'paid':
        return 'text-amber-400 bg-amber-400/20';
      case 'freemium':
        return 'text-blue-400 bg-blue-400/20';
      default:
        return 'text-slate-400 bg-slate-400/20';
    }
  };

  const getPricingLabel = (pricing: string) => {
    switch (pricing) {
      case 'free':
        return 'Gratis';
      case 'paid':
        return 'De pago';
      case 'freemium':
        return 'Freemium';
      default:
        return pricing;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white mb-4">Herramientas de Seguridad</h2>
        <p className="text-slate-400 text-lg">
          Software y servicios para proteger tu privacidad y datos personales
        </p>
      </div>

      <div className="mb-8 space-y-4">
        <div>
          <p className="text-slate-300 text-sm mb-2 font-medium">Categoría:</p>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/50'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                }`}
              >
                {category === 'all' ? 'Todas' : category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-slate-300 text-sm mb-2 font-medium">Precio:</p>
          <div className="flex flex-wrap gap-3">
            {pricings.map((pricing) => (
              <button
                key={pricing}
                onClick={() => setSelectedPricing(pricing)}
                className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                  selectedPricing === pricing
                    ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/50'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                }`}
              >
                {pricing === 'all' ? 'Todos' : getPricingLabel(pricing)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
        </div>
      ) : tools.length === 0 ? (
        <div className="text-center py-20">
          <Wrench className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <p className="text-slate-400 text-lg">
            No hay herramientas disponibles con los filtros seleccionados
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <div
              key={tool.id}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10 flex flex-col"
            >
              <div className="flex-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-cyan-500/10 w-12 h-12 rounded-lg flex items-center justify-center">
                    <Wrench className="w-6 h-6 text-cyan-400" />
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPricingColor(tool.pricing)}`}>
                    {getPricingLabel(tool.pricing)}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2">
                  {tool.name}
                </h3>

                <span className="inline-block px-3 py-1 bg-slate-700 text-slate-300 rounded-full text-xs font-medium mb-3">
                  {tool.category}
                </span>

                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                  {tool.description}
                </p>

                {tool.features.length > 0 && (
                  <div className="mb-4">
                    <p className="text-white font-semibold text-sm mb-2">Características:</p>
                    <ul className="space-y-1">
                      {tool.features.slice(0, 4).map((feature, index) => (
                        <li key={index} className="text-slate-400 text-sm flex items-start space-x-2">
                          <span className="text-cyan-400 mt-1">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {tool.platform.length > 0 && (
                  <div className="mb-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Monitor className="w-4 h-4 text-slate-400" />
                      <p className="text-white font-semibold text-sm">Plataformas:</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {tool.platform.map((platform, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-slate-900 text-slate-300 rounded text-xs"
                        >
                          {platform}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="text-sm text-slate-400 mb-4">
                  <span className="font-medium">Dificultad:</span> {tool.difficulty}
                </div>
              </div>

              <a
                href={tool.website_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 w-full px-4 py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg transition-colors font-medium"
              >
                <span>Visitar sitio web</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
