import { Shield, AlertTriangle, Eye, Lock, Database, Fingerprint } from 'lucide-react';

type Section = 'home' | 'articles' | 'videos' | 'cases' | 'code' | 'tools' | 'tutorials';

interface HeroProps {
  onNavigate: (section: Section) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const features = [
    {
      icon: Eye,
      title: 'Vigilancia Masiva',
      description: 'Explora cómo los gobiernos y corporaciones recopilan datos a gran escala',
      action: () => onNavigate('cases'),
    },
    {
      icon: Database,
      title: 'Metadatos',
      description: 'Comprende qué son los metadatos y por qué son tan reveladores',
      action: () => onNavigate('articles'),
    },
    {
      icon: Lock,
      title: 'Protección',
      description: 'Aprende técnicas y herramientas para proteger tu privacidad',
      action: () => onNavigate('tools'),
    },
    {
      icon: Fingerprint,
      title: 'Hacking Ético',
      description: 'Tutoriales de seguridad informática y hacking defensivo',
      action: () => onNavigate('tutorials'),
    },
  ];

  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <Shield className="w-20 h-20 text-cyan-400 animate-pulse" />
              <div className="absolute inset-0 bg-cyan-400/20 blur-xl rounded-full"></div>
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Metadatos y Vigilancia Masiva
          </h1>

          <p className="text-xl md:text-2xl text-slate-300 mb-4 max-w-3xl mx-auto">
            Amenazas a la Privacidad en la Era Digital
          </p>

          <div className="flex items-center justify-center space-x-2 text-amber-400 bg-amber-400/10 border border-amber-400/30 rounded-lg px-6 py-3 max-w-2xl mx-auto">
            <AlertTriangle className="w-5 h-5" />
            <p className="text-sm font-medium">
              Tu privacidad está en riesgo. Conoce cómo protegerte.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <button
                key={index}
                onClick={feature.action}
                className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:bg-slate-800 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10 hover:-translate-y-1 text-left"
              >
                <div className="bg-cyan-500/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:bg-cyan-500/20 transition-colors">
                  <Icon className="w-7 h-7 text-cyan-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </button>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-slate-800/80 to-slate-700/80 backdrop-blur-sm border border-slate-600 rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">
                ¿Qué aprenderás aquí?
              </h2>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-start space-x-3">
                  <div className="bg-cyan-500 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">✓</span>
                  </div>
                  <span>Cómo funcionan los sistemas de vigilancia masiva modernos</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="bg-cyan-500 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">✓</span>
                  </div>
                  <span>Casos reales de violaciones a la privacidad a nivel mundial</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="bg-cyan-500 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">✓</span>
                  </div>
                  <span>Técnicas de hacking ético y ciberseguridad defensiva</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="bg-cyan-500 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">✓</span>
                  </div>
                  <span>Herramientas gratuitas y de pago para proteger tu privacidad</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="bg-cyan-500 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">✓</span>
                  </div>
                  <span>Ejemplos de código con vulnerabilidades y soluciones</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-600">
              <h3 className="text-xl font-bold text-white mb-4">Explora por categoría</h3>
              <div className="space-y-3">
                <button
                  onClick={() => onNavigate('articles')}
                  className="w-full bg-slate-800 hover:bg-cyan-600 text-white rounded-lg px-4 py-3 text-left transition-colors duration-200 border border-slate-700 hover:border-cyan-500"
                >
                  <span className="font-medium">Artículos Educativos</span>
                </button>
                <button
                  onClick={() => onNavigate('videos')}
                  className="w-full bg-slate-800 hover:bg-cyan-600 text-white rounded-lg px-4 py-3 text-left transition-colors duration-200 border border-slate-700 hover:border-cyan-500"
                >
                  <span className="font-medium">Videos y Documentales</span>
                </button>
                <button
                  onClick={() => onNavigate('code')}
                  className="w-full bg-slate-800 hover:bg-cyan-600 text-white rounded-lg px-4 py-3 text-left transition-colors duration-200 border border-slate-700 hover:border-cyan-500"
                >
                  <span className="font-medium">Ejemplos de Código</span>
                </button>
                <button
                  onClick={() => onNavigate('tutorials')}
                  className="w-full bg-slate-800 hover:bg-cyan-600 text-white rounded-lg px-4 py-3 text-left transition-colors duration-200 border border-slate-700 hover:border-cyan-500"
                >
                  <span className="font-medium">Tutoriales Paso a Paso</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
