import { useEffect, useState } from 'react';
import { Code, Loader2, Shield, AlertTriangle, Copy, Check } from 'lucide-react';
import { supabase, type CodeExample } from '../lib/supabase';

export default function CodeExamples() {
  const [codeExamples, setCodeExamples] = useState<CodeExample[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    fetchCodeExamples();
  }, [selectedType, selectedDifficulty]);

  async function fetchCodeExamples() {
    setLoading(true);
    try {
      let query = supabase
        .from('code_examples')
        .select('*')
        .order('created_at', { ascending: false });

      if (selectedType !== 'all') {
        query = query.eq('type', selectedType);
      }

      if (selectedDifficulty !== 'all') {
        query = query.eq('difficulty', selectedDifficulty);
      }

      const { data, error } = await query;

      if (error) throw error;
      setCodeExamples(data || []);
    } catch (error) {
      console.error('Error fetching code examples:', error);
    } finally {
      setLoading(false);
    }
  }

  const copyToClipboard = async (code: string, id: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const types = ['all', 'vulnerability', 'protection'];
  const difficulties = ['all', 'beginner', 'intermediate', 'advanced'];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'text-green-400 bg-green-400/20';
      case 'intermediate':
        return 'text-amber-400 bg-amber-400/20';
      case 'advanced':
        return 'text-red-400 bg-red-400/20';
      default:
        return 'text-slate-400 bg-slate-400/20';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white mb-4">Ejemplos de Código</h2>
        <p className="text-slate-400 text-lg">
          Demostraciones prácticas de vulnerabilidades y técnicas de protección
        </p>
      </div>

      <div className="mb-8 space-y-4">
        <div>
          <p className="text-slate-300 text-sm mb-2 font-medium">Tipo:</p>
          <div className="flex flex-wrap gap-3">
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                  selectedType === type
                    ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/50'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                }`}
              >
                {type === 'all' ? 'Todos' : type === 'vulnerability' ? 'Vulnerabilidades' : 'Protecciones'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-slate-300 text-sm mb-2 font-medium">Dificultad:</p>
          <div className="flex flex-wrap gap-3">
            {difficulties.map((difficulty) => (
              <button
                key={difficulty}
                onClick={() => setSelectedDifficulty(difficulty)}
                className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                  selectedDifficulty === difficulty
                    ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/50'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                }`}
              >
                {difficulty === 'all' ? 'Todas' : difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
        </div>
      ) : codeExamples.length === 0 ? (
        <div className="text-center py-20">
          <Code className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <p className="text-slate-400 text-lg">
            No hay ejemplos disponibles con los filtros seleccionados
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {codeExamples.map((example) => (
            <div
              key={example.id}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center flex-wrap gap-3 mb-3">
                      <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${
                        example.type === 'vulnerability'
                          ? 'bg-red-400/20 text-red-400'
                          : 'bg-green-400/20 text-green-400'
                      }`}>
                        {example.type === 'vulnerability' ? (
                          <AlertTriangle className="w-4 h-4" />
                        ) : (
                          <Shield className="w-4 h-4" />
                        )}
                        <span className="text-xs font-medium">
                          {example.type === 'vulnerability' ? 'Vulnerabilidad' : 'Protección'}
                        </span>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(example.difficulty)}`}>
                        {example.difficulty.charAt(0).toUpperCase() + example.difficulty.slice(1)}
                      </span>
                      <span className="px-3 py-1 bg-slate-700 text-slate-300 rounded-full text-xs font-medium">
                        {example.language}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-3">
                      {example.title}
                    </h3>

                    <p className="text-slate-300 leading-relaxed mb-4">
                      {example.description}
                    </p>
                  </div>
                </div>

                <div className="relative">
                  <div className="flex items-center justify-between bg-slate-900 px-4 py-2 rounded-t-lg border border-slate-700">
                    <span className="text-slate-400 text-sm font-mono">
                      {example.language}
                    </span>
                    <button
                      onClick={() => copyToClipboard(example.code, example.id)}
                      className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors"
                    >
                      {copiedId === example.id ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span className="text-sm">Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span className="text-sm">Copiar</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="bg-slate-900 border border-t-0 border-slate-700 rounded-b-lg p-4 overflow-x-auto">
                    <code className="text-sm text-slate-300 font-mono">
                      {example.code}
                    </code>
                  </pre>
                </div>

                <div className="mt-4 p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                  <h4 className="text-white font-semibold mb-2 flex items-center space-x-2">
                    <Code className="w-4 h-4" />
                    <span>Explicación:</span>
                  </h4>
                  <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">
                    {example.explanation}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
