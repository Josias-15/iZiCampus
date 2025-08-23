import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter, Download, Calendar, BookOpen } from 'lucide-react';
import { DataService } from '@/lib/data';
import { Exam, SearchFilters } from '@/types';
import { FACULTIES, YEARS, SEMESTERS } from '@/lib/constants';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [exams, setExams] = useState<Exam[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({
    query: searchParams.get('q') || '',
    faculty: searchParams.get('faculty') || undefined,
    field: searchParams.get('field') || undefined,
    subject: searchParams.get('subject') || undefined,
    year: searchParams.get('year') ? parseInt(searchParams.get('year')!) : undefined,
    semester: (searchParams.get('semester') as 'S1' | 'S2') || undefined,
  });

  const selectedFaculty = FACULTIES.find(f => f.id === filters.faculty);
  const availableFields = selectedFaculty?.fields || [];
  const selectedField = availableFields.find(f => f.id === filters.field);
  const availableSubjects = selectedField?.subjects || [];

  useEffect(() => {
    searchExams();
  }, []);

  const searchExams = async () => {
    setLoading(true);
    try {
      const results = await DataService.searchExams(filters);
      setExams(results);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateFilters = (newFilters: Partial<SearchFilters>) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);

    // Update URL params
    const newSearchParams = new URLSearchParams();
    Object.entries(updatedFilters).forEach(([key, value]) => {
      if (value) {
        newSearchParams.set(key, value.toString());
      }
    });
    setSearchParams(newSearchParams);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    searchExams();
  };

  const clearFilters = () => {
    setFilters({});
    setSearchParams({});
    setExams([]);
  };

  const getFacultyName = (facultyId: string) => {
    return FACULTIES.find(f => f.id === facultyId)?.name || facultyId;
  };

  const getFieldName = (facultyId: string, fieldId: string) => {
    const faculty = FACULTIES.find(f => f.id === facultyId);
    return faculty?.fields.find(f => f.id === fieldId)?.name || fieldId;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Rechercher des sujets</h1>
          <p className="text-gray-600">
            Trouvez les sujets d'examen qui correspondent à vos besoins
          </p>
        </div>

        {/* Search Form */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Recherche et filtres
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSearch} className="space-y-4">
              {/* Search Query */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Recherche par mots-clés
                </label>
                <Input
                  type="text"
                  placeholder="Titre du sujet, matière..."
                  value={filters.query || ''}
                  onChange={(e) => updateFilters({ query: e.target.value })}
                />
              </div>

              {/* Filters Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                {/* Faculty */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Faculté
                  </label>
                  <Select
                    value={filters.faculty || ''}
                    onValueChange={(value) => updateFilters({ 
                      faculty: value || undefined, 
                      field: undefined, 
                      subject: undefined 
                    })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Toutes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Toutes les facultés</SelectItem>
                      {FACULTIES.map((faculty) => (
                        <SelectItem key={faculty.id} value={faculty.id}>
                          {faculty.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Filière
                  </label>
                  <Select
                    value={filters.field || ''}
                    onValueChange={(value) => updateFilters({ 
                      field: value || undefined, 
                      subject: undefined 
                    })}
                    disabled={!selectedFaculty}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Toutes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Toutes les filières</SelectItem>
                      {availableFields.map((field) => (
                        <SelectItem key={field.id} value={field.id}>
                          {field.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Matière
                  </label>
                  <Select
                    value={filters.subject || ''}
                    onValueChange={(value) => updateFilters({ subject: value || undefined })}
                    disabled={!selectedField}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Toutes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Toutes les matières</SelectItem>
                      {availableSubjects.map((subject) => (
                        <SelectItem key={subject} value={subject}>
                          {subject}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Year */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Année
                  </label>
                  <Select
                    value={filters.year?.toString() || ''}
                    onValueChange={(value) => updateFilters({ 
                      year: value ? parseInt(value) : undefined 
                    })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Toutes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Toutes les années</SelectItem>
                      {YEARS.map((year) => (
                        <SelectItem key={year} value={year.toString()}>
                          {year}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Semester */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Semestre
                  </label>
                  <Select
                    value={filters.semester || ''}
                    onValueChange={(value) => updateFilters({ 
                      semester: (value as 'S1' | 'S2') || undefined 
                    })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Tous" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Tous les semestres</SelectItem>
                      {SEMESTERS.map((semester) => (
                        <SelectItem key={semester} value={semester}>
                          {semester}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <Button type="submit" disabled={loading}>
                  <Search className="h-4 w-4 mr-2" />
                  {loading ? 'Recherche...' : 'Rechercher'}
                </Button>
                <Button type="button" variant="outline" onClick={clearFilters}>
                  Effacer les filtres
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="space-y-6">
          {/* Results Header */}
          {exams.length > 0 && (
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900">
                {exams.length} sujet{exams.length > 1 ? 's' : ''} trouvé{exams.length > 1 ? 's' : ''}
              </h2>
            </div>
          )}

          {/* Results Grid */}
          {exams.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {exams.map((exam) => (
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
                    <CardDescription className="space-y-1">
                      <div className="flex items-center text-sm text-gray-600">
                        <BookOpen className="h-3 w-3 mr-1" />
                        {exam.subject}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Download className="h-3 w-3 mr-1" />
                        {exam.downloadCount} téléchargements
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="h-3 w-3 mr-1" />
                        {exam.uploadedAt.toLocaleDateString()}
                      </div>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-2">
                      <p className="text-sm text-gray-600">
                        {getFieldName(exam.faculty, exam.field)}
                      </p>
                      {exam.correctionPrice && (
                        <Badge variant="outline" className="text-xs">
                          Correction: {exam.correctionPrice} FCFA
                        </Badge>
                      )}
                      <Link to={`/exam/${exam.id}`}>
                        <Button size="sm" className="w-full">
                          Voir le sujet
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : !loading && (
            <Card>
              <CardContent className="text-center py-12">
                <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Aucun sujet trouvé
                </h3>
                <p className="text-gray-600 mb-4">
                  Essayez de modifier vos critères de recherche ou d'effacer les filtres.
                </p>
                <Button variant="outline" onClick={clearFilters}>
                  Effacer les filtres
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}