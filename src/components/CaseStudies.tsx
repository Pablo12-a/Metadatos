import { useEffect, useState } from 'react';
import { Eye, Loader2, ExternalLink, MapPin, Calendar, AlertTriangle } from 'lucide-react';
import { supabase, type CaseStudy } from '../lib/supabase';

export default function CaseStudies() {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    fetchCaseStudies();
  }, [selectedCategory]);

  async function fetchCaseStudies() {
    setLoading(true);
    try {
      let query = supabase
        .from('case_studies')
        .select('*')
        .order('year', { ascending: false });

      if (selectedCategory !== 'all') {
        query = query.eq('category', selectedCategory);
      }

      const { data, error } = await query;

      if (error) throw error;
      setCaseStudies(data || []);
    } catch (error) {
      console.error('Error fetching case studies:', error);
    } finally {
      setLoading(false);
    }
  }

  const categories = ['all', 'gobierno', 'corporativo', 'filtraciones', 'whistleblowers'];

  const getImpactColor = (impact: string) => {
    const lowerImpact = impact.toLowerCase();
    if (lowerImpact.includes('alto') || lowerImpact.includes('crítico') || lowerImpact.includes('severo')) {
      return 'text-red-400 bg-red-400/20';
    }
    if (lowerImpact.includes('medio') || lowerImpact.includes('moderado')) {
      return 'text-amber-400 bg-amber-400/20';
    }
    return 'text-blue-400 bg-blue-400/20';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white mb-4">Casos Reales de Vigilancia</h2>
        <p className="text-slate-400 text-lg">
          Incidentes documentados de vigilancia masiva y violaciones a la privacidad
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-10">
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
            {category === 'all' ? 'Todos' : category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
        </div>
      ) : caseStudies.length === 0 ? (
        <div className="text-center py-20">
          <Eye className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <p className="text-slate-400 text-lg">
            No hay casos disponibles en esta categoría
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {caseStudies.map((caseStudy) => (
            <div
              key={caseStudy.id}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div className="flex-1">
                  <div className="flex items-center flex-wrap gap-3 mb-3">
                    <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-xs font-medium">
                      {caseStudy.category}
                    </span>
                    <div className="flex items-center space-x-2 text-slate-400 text-sm">
                      <Calendar className="w-4 h-4" />
                      <span>{caseStudy.year}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-slate-400 text-sm">
                      <MapPin className="w-4 h-4" />
                      <span>{caseStudy.country}</span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3">
                    {caseStudy.title}
                  </h3>

                  <p className="text-slate-300 leading-relaxed mb-4">
                    {caseStudy.description}
                  </p>

                  <div className="flex items-start space-x-3 p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                    <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-slate-300 mb-1">Impacto:</p>
                      <p className={`text-sm font-semibold px-3 py-1 rounded-full inline-block ${getImpactColor(caseStudy.impact)}`}>
                        {caseStudy.impact}
                      </p>
                    </div>
                  </div>
                </div>

                {caseStudy.source_url && (
                  <a
                    href={caseStudy.source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg transition-colors flex-shrink-0 h-fit"
                  >
                    <span className="text-sm font-medium">Ver fuente</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
