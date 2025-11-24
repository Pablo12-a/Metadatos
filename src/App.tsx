import { useState } from 'react';
import { Shield, Video, FileText, Code, Wrench, BookOpen, Menu, X, Eye } from 'lucide-react';
import Hero from './components/Hero';
import Articles from './components/Articles';
import Videos from './components/Videos';
import CaseStudies from './components/CaseStudies';
import CodeExamples from './components/CodeExamples';
import Tools from './components/Tools';
import Tutorials from './components/Tutorials';

type Section = 'home' | 'articles' | 'videos' | 'cases' | 'code' | 'tools' | 'tutorials';

function App() {
  const [activeSection, setActiveSection] = useState<Section>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { id: 'home' as Section, label: 'Inicio', icon: Shield },
    { id: 'articles' as Section, label: 'Artículos', icon: FileText },
    { id: 'videos' as Section, label: 'Videos', icon: Video },
    { id: 'cases' as Section, label: 'Casos Reales', icon: Eye },
    { id: 'code' as Section, label: 'Ejemplos de Código', icon: Code },
    { id: 'tools' as Section, label: 'Herramientas', icon: Wrench },
    { id: 'tutorials' as Section, label: 'Tutoriales', icon: BookOpen },
  ];

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <Hero onNavigate={setActiveSection} />;
      case 'articles':
        return <Articles />;
      case 'videos':
        return <Videos />;
      case 'cases':
        return <CaseStudies />;
      case 'code':
        return <CodeExamples />;
      case 'tools':
        return <Tools />;
      case 'tutorials':
        return <Tutorials />;
      default:
        return <Hero onNavigate={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <nav className="bg-slate-900/95 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-50 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveSection('home')}>
              <Shield className="w-8 h-8 text-cyan-400" />
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-white">Vigilancia Digital</h1>
                <p className="text-xs text-slate-400">Metadatos y Privacidad</p>
              </div>
            </div>

            <div className="hidden md:flex space-x-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                      activeSection === item.id
                        ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/50'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              className="md:hidden text-slate-300 hover:text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-800 border-t border-slate-700">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveSection(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center space-x-3 w-full px-3 py-2 rounded-lg transition-all ${
                      activeSection === item.id
                        ? 'bg-cyan-500 text-white'
                        : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      <main className="transition-all duration-300">
        {renderSection()}
      </main>

      <footer className="bg-slate-900 border-t border-slate-700 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-slate-400">
            <p className="text-sm">
              Proyecto educativo sobre Vigilancia Masiva y Privacidad Digital
            </p>
            <p className="text-xs mt-2">
              Carrera de TICs - 2025
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
