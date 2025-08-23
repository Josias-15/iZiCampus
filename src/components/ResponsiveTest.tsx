import { useState, useCallback, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, BookOpen, Users, FileText, TrendingUp, Smartphone, Monitor, Tablet } from 'lucide-react';

export default function ResponsiveTest() {
  const [currentView, setCurrentView] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');

  const getViewportClass = useCallback(() => {
    switch (currentView) {
      case 'mobile':
        return 'max-w-sm mx-auto';
      case 'tablet':
        return 'max-w-2xl mx-auto';
      case 'desktop':
        return 'max-w-7xl mx-auto';
      default:
        return 'max-w-7xl mx-auto';
    }
  }, [currentView]);

  const handleViewChange = useCallback((view: 'mobile' | 'tablet' | 'desktop') => {
    setCurrentView(view);
  }, []);

  // Générer les données des cartes de manière stable
  const cardData = useMemo(() => Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    faculty: `Faculté ${i + 1}`,
    semester: `S${(i % 2) + 1}`,
    subject: `Matière ${i + 1}`,
    downloads: Math.floor(Math.random() * 500)
  })), []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8">
      <div className="container-responsive">
        {/* Viewport Toggle */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-2 shadow-lg flex space-x-2">
            <Button
              variant={currentView === 'mobile' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleViewChange('mobile')}
              className="flex items-center space-x-2"
            >
              <Smartphone className="h-4 w-4" />
              <span className="hidden sm:inline">Mobile</span>
            </Button>
            <Button
              variant={currentView === 'tablet' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleViewChange('tablet')}
              className="flex items-center space-x-2"
            >
              <Tablet className="h-4 w-4" />
              <span className="hidden sm:inline">Tablet</span>
            </Button>
            <Button
              variant={currentView === 'desktop' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleViewChange('desktop')}
              className="flex items-center space-x-2"
            >
              <Monitor className="h-4 w-4" />
              <span className="hidden sm:inline">Desktop</span>
            </Button>
          </div>
        </div>

        {/* Responsive Container */}
        <div className={`${getViewportClass()} transition-all duration-300`}>
          {/* Hero Section */}
          <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="mobile-heading font-bold text-gray-900 mb-4 sm:mb-6">
                Test de Responsive Design
              </h1>
              <p className="mobile-text text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto">
                Cette page démontre les améliorations responsive de iZiCampus. 
                Testez différentes tailles d'écran pour voir la différence.
              </p>
            </div>
          </section>

          {/* Stats Section */}
          <section className="py-8 sm:py-12 lg:py-16 bg-white rounded-lg shadow-lg mb-8">
            <div className="px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 text-center">
                <div>
                  <FileText className="h-8 w-8 sm:h-12 sm:w-12 text-blue-600 mx-auto mb-2 sm:mb-4" />
                  <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">500+</div>
                  <div className="mobile-text text-gray-600">Sujets</div>
                </div>
                <div>
                  <BookOpen className="h-8 w-8 sm:h-12 sm:w-12 text-green-600 mx-auto mb-2 sm:mb-4" />
                  <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">6</div>
                  <div className="mobile-text text-gray-600">Facultés</div>
                </div>
                <div>
                  <Users className="h-8 w-8 sm:h-12 sm:w-12 text-purple-600 mx-auto mb-2 sm:mb-4" />
                  <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">10k+</div>
                  <div className="mobile-text text-gray-600">Étudiants</div>
                </div>
                <div>
                  <TrendingUp className="h-8 w-8 sm:h-12 sm:w-12 text-orange-600 mx-auto mb-2 sm:mb-4" />
                  <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">95%</div>
                  <div className="mobile-text text-gray-600">Réussite</div>
                </div>
              </div>
            </div>
          </section>

          {/* Responsive Cards */}
          <section className="space-y-6">
            <h2 className="mobile-heading font-bold text-gray-900 text-center mb-6">
              Cartes Responsives
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {cardData.map((item) => (
                <Card key={item.id} className="hover:shadow-lg transition-shadow mobile-card">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {item.faculty}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        2024 - {item.semester}
                      </Badge>
                    </div>
                    <CardTitle className="mobile-text line-clamp-2">
                      Sujet d'examen exemple {item.id}
                    </CardTitle>
                    <CardDescription className="text-xs sm:text-sm">
                      {item.subject} • {item.downloads} téléchargements
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Button variant="outline" size="sm" className="mobile-button">
                      Voir le sujet
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Responsive Form */}
          <section className="mt-12">
            <Card className="mobile-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5" />
                  Formulaire Responsive
                </CardTitle>
                <CardDescription>
                  Testez les formulaires sur différentes tailles d'écran
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mobile-form-grid">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Prénom
                      </label>
                      <input
                        type="text"
                        placeholder="Votre prénom"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nom
                      </label>
                      <input
                        type="text"
                        placeholder="Votre nom"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="votre@email.com"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Votre message..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button className="mobile-button">
                      Envoyer
                    </Button>
                    <Button variant="outline" className="mobile-button">
                      Annuler
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
}
