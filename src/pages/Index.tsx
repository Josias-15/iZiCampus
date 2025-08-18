import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, BookOpen, Users, FileText, TrendingUp } from 'lucide-react';
import { DataService } from '@/lib/data';
import { Exam } from '@/types';
import { FACULTIES } from '@/lib/constants';

export default function Index() {
  const [popularExams, setPopularExams] = useState<Exam[]>([]);
  const [recentExams, setRecentExams] = useState<Exam[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const loadData = async () => {
      const [popular, recent] = await Promise.all([
        DataService.getPopularExams(4),
        DataService.getRecentExams(4)
      ]);
      setPopularExams(popular);
      setRecentExams(recent);
    };
    loadData();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  const getFacultyName = (facultyId: string) => {
    return FACULTIES.find(f => f.id === facultyId)?.name || facultyId;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Réussissez vos examens avec{' '}
            <span className="text-blue-600">iZiCampus</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Accédez à une vaste collection d'anciens sujets d'examen universitaires 
            et leurs corrections pour optimiser vos révisions.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-md mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Rechercher des sujets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-3 text-lg"
              />
              <Button type="submit" className="absolute right-2 top-1/2 transform -translate-y-1/2">
                Rechercher
              </Button>
            </div>
          </form>

          <Link to="/search">
            <Button size="lg" className="text-lg px-8 py-3">
              Parcourir tous les sujets
            </Button>
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <FileText className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">500+</div>
              <div className="text-gray-600">Sujets d'examen</div>
            </div>
            <div>
              <BookOpen className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">6</div>
              <div className="text-gray-600">Facultés couvertes</div>
            </div>
            <div>
              <Users className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">10k+</div>
              <div className="text-gray-600">Étudiants actifs</div>
            </div>
            <div>
              <TrendingUp className="h-12 w-12 text-orange-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">95%</div>
              <div className="text-gray-600">Taux de réussite</div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Exams Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Sujets populaires</h2>
            <p className="text-gray-600">Les sujets les plus consultés par nos étudiants</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularExams.map((exam) => (
              <Card key={exam.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {getFacultyName(exam.faculty)}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {exam.year} - {exam.semester}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg line-clamp-2">{exam.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {exam.subject} • {exam.downloadCount} téléchargements
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Link to={`/exam/${exam.id}`}>
                    <Button variant="outline" size="sm" className="w-full">
                      Voir le sujet
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/search">
              <Button variant="outline">Voir tous les sujets populaires</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Exams Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nouveaux sujets</h2>
            <p className="text-gray-600">Les derniers sujets ajoutés à notre collection</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentExams.map((exam) => (
              <Card key={exam.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {getFacultyName(exam.faculty)}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {exam.year} - {exam.semester}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg line-clamp-2">{exam.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {exam.subject} • Ajouté le {exam.uploadedAt.toLocaleDateString()}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Link to={`/exam/${exam.id}`}>
                    <Button variant="outline" size="sm" className="w-full">
                      Voir le sujet
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/search">
              <Button variant="outline">Voir tous les nouveaux sujets</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Faculties Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Parcourir par faculté</h2>
            <p className="text-gray-600">Trouvez rapidement les sujets de votre domaine d'études</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FACULTIES.map((faculty) => (
              <Link key={faculty.id} to={`/search?faculty=${faculty.id}`}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <CardHeader>
                    <CardTitle className="text-lg">{faculty.name}</CardTitle>
                    <CardDescription>
                      {faculty.fields.length} filière{faculty.fields.length > 1 ? 's' : ''} disponible{faculty.fields.length > 1 ? 's' : ''}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {faculty.fields.slice(0, 3).map((field) => (
                        <Badge key={field.id} variant="outline" className="text-xs">
                          {field.name}
                        </Badge>
                      ))}
                      {faculty.fields.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{faculty.fields.length - 3} autres
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">
            Prêt à améliorer vos résultats ?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Rejoignez des milliers d'étudiants qui utilisent iZiCampus pour réussir leurs examens.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button size="lg" variant="secondary" className="px-8">
                Créer un compte gratuit
              </Button>
            </Link>
            <Link to="/search">
              <Button size="lg" variant="outline" className="px-8 text-white border-white hover:bg-white hover:text-blue-600">
                Explorer les sujets
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}