import { useEffect, useState } from 'react';
import { BookOpen, Loader2, Clock, CheckCircle, ChevronRight } from 'lucide-react';
import { supabase, type Tutorial } from '../lib/supabase';

export default function Tutorials() {
  const [tutorials, setTutorials] = useState<Tutorial[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedTutorial, setSelectedTutorial] = useState<Tutorial | null>(null);

  useEffect(() => {
    fetchTutorials();
  }, [selectedCategory, selectedDifficulty]);

  async function fetchTutorials() {
    setLoading(true);
    try {
      let query = supabase
        .from('tutorials')
        .select('*')
        .order('created_at', { ascending: false });

      if (selectedCategory !== 'all') {
        query = query.eq('category', selectedCategory);
      }

      if (selectedDifficulty !== 'all') {
        query = query.eq('difficulty', selectedDifficulty);
      }

      const { data, error } = await query;

      if (error) throw error;
      setTutorials(data || []);
    } catch (error) {
      console.error('Error fetching tutorials:', error);
    } finally {
      setLoading(false);
    }
  }

  const categories = ['all', 'privacidad', 'encriptacion', 'anonimato', 'hacking-etico', 'forense'];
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

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'Principiante';
      case 'intermediate':
        return 'Intermedio';
      case 'advanced':
        return 'Avanzado';
      default:
        return difficulty;
    }
  };

  if (selectedTutorial) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={() => setSelectedTutorial(null)}
          className="mb-6 text-cyan-400 hover:text-cyan-300 flex items-center space-x-2 transition-colors"
        >
          <span>← Volver a tutoriales</span>
        </button>

        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(selectedTutorial.difficulty)}`}>
              {getDifficultyLabel(selectedTutorial.difficulty)}
            </span>
            <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-xs font-medium">
              {selectedTutorial.category}
            </span>
            <div className="flex items-center space-x-2 text-slate-400 text-sm">
              <Clock className="w-4 h-4" />
              <span>{selectedTutorial.estimated_time}</span>
            </div>
          </div>

          <h1 className="text-4xl font-bold text-white mb-4">{selectedTutorial.title}</h1>

          <p className="text-slate-300 text-lg leading-relaxed mb-8">
            {selectedTutorial.description}
          </p>

          {selectedTutorial.tools_required.length > 0 && (
            <div className="mb-8 p-4 bg-slate-900/50 rounded-lg border border-slate-700">
              <h3 className="text-white font-semibold mb-3">Herramientas necesarias:</h3>
              <div className="flex flex-wrap gap-2">
                {selectedTutorial.tools_required.map((tool, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-slate-700 text-slate-300 rounded-lg text-sm"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Pasos a seguir:</h2>

            {selectedTutorial.steps.map((step, index) => (
              <div
                key={index}
                className="bg-slate-900/50 border border-slate-700 rounded-lg p-6 hover:border-cyan-500/50 transition-all"
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-cyan-500 text-white rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold">
                    {step.step}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {selectedTutorial.content && (
            <div className="mt-8 p-6 bg-slate-900/50 rounded-lg border border-slate-700">
              <h3 className="text-xl font-bold text-white mb-4">Información adicional:</h3>
              <div className="prose prose-invert prose-cyan max-w-none">
                <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">
                  {selectedTutorial.content}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white mb-4">Tutoriales Paso a Paso</h2>
        <p className="text-slate-400 text-lg">
          Guías completas sobre seguridad, privacidad y hacking ético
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
                {difficulty === 'all' ? 'Todas' : getDifficultyLabel(difficulty)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
        </div>
      ) : tutorials.length === 0 ? (
        <div className="text-center py-20">
          <BookOpen className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <p className="text-slate-400 text-lg">
            No hay tutoriales disponibles con los filtros seleccionados
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tutorials.map((tutorial) => (
            <div
              key={tutorial.id}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10 cursor-pointer group"
              onClick={() => setSelectedTutorial(tutorial)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="bg-cyan-500/10 w-12 h-12 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-cyan-400" />
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(tutorial.difficulty)}`}>
                  {getDifficultyLabel(tutorial.difficulty)}
                </span>
              </div>

              <span className="inline-block px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-xs font-medium mb-3">
                {tutorial.category}
              </span>

              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                {tutorial.title}
              </h3>

              <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-2">
                {tutorial.description}
              </p>

              <div className="flex items-center justify-between text-sm border-t border-slate-700 pt-4">
                <div className="flex items-center space-x-4 text-slate-400">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{tutorial.estimated_time}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="w-4 h-4" />
                    <span>{tutorial.steps.length} pasos</span>
                  </div>
                </div>

                <div className="flex items-center space-x-1 text-cyan-400 group-hover:translate-x-1 transition-transform">
                  <span className="font-medium">Ver tutorial</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
