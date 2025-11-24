import { useEffect, useState } from 'react';
import { FileText, Calendar, Tag, Loader2 } from 'lucide-react';
import { supabase, type Article } from '../lib/supabase';

export default function Articles() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  useEffect(() => {
    fetchArticles();
  }, [selectedCategory]);

  async function fetchArticles() {
    setLoading(true);
    try {
      let query = supabase
        .from('articles')
        .select('*')
        .order('published_date', { ascending: false });

      if (selectedCategory !== 'all') {
        query = query.eq('category', selectedCategory);
      }

      const { data, error } = await query;

      // DEBUG LOGS - Quita estos después de probar
      console.log('DEBUG: Raw Data from Supabase:', data);
      console.log('DEBUG: Error:', error);
      console.log('DEBUG: Category Filter:', selectedCategory);

      if (error) throw error;
      setArticles(data || []);
    } catch (error) {
      console.error('Error fetching articles:', error);
    } finally {
      setLoading(false);
    }
  }

  const categories = ['all', 'metadatos', 'vigilancia', 'privacidad', 'seguridad', 'casos'];

  if (selectedArticle) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={() => setSelectedArticle(null)}
          className="mb-6 text-cyan-400 hover:text-cyan-300 flex items-center space-x-2 transition-colors"
        >
          <span>← Volver a artículos</span>
        </button>

        <article className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden">
          {selectedArticle.image_url && (
            <img
              src={selectedArticle.image_url}
              alt={selectedArticle.title}
              className="w-full h-64 object-cover"
            />
          )}

          <div className="p-8">
            <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-slate-400">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>{new Date(selectedArticle.published_date).toLocaleDateString('es-ES')}</span>
              </div>
              <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-xs font-medium">
                {selectedArticle.category}
              </span>
              <span>Por {selectedArticle.author}</span>
            </div>

            <h1 className="text-4xl font-bold text-white mb-6">{selectedArticle.title}</h1>

            <div className="prose prose-invert prose-cyan max-w-none">
              <div className="text-slate-300 leading-relaxed whitespace-pre-wrap">
                {selectedArticle.content}
              </div>
            </div>

            {selectedArticle.tags.length > 0 && (
              <div className="mt-8 pt-6 border-t border-slate-700">
                <div className="flex items-center flex-wrap gap-2">
                  <Tag className="w-4 h-4 text-slate-400" />
                  {selectedArticle.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-slate-700 text-slate-300 rounded-full text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white mb-4">Artículos Educativos</h2>
        <p className="text-slate-400 text-lg">
          Recursos profundos sobre vigilancia, metadatos y privacidad digital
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
      ) : articles.length === 0 ? (
        <div className="text-center py-20">
          <FileText className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <p className="text-slate-400 text-lg">
            No hay artículos disponibles en esta categoría
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <article
              key={article.id}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10 cursor-pointer group"
              onClick={() => setSelectedArticle(article)}
            >
              {article.image_url && (
                <div className="h-48 overflow-hidden">
                  <img
                    src={article.image_url}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}

              <div className="p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-xs font-medium">
                    {article.category}
                  </span>
                  <span className="text-slate-500 text-xs">
                    {new Date(article.published_date).toLocaleDateString('es-ES')}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                  {article.title}
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">
                  {article.summary}
                </p>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Por {article.author}</span>
                  <span className="text-cyan-400 group-hover:translate-x-1 transition-transform">
                    Leer más →
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}