import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Download, 
  Search, 
  Calendar, 
  BookOpen, 
  CreditCard,
  Filter,
  ShoppingBag
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { DataService } from '@/lib/data';
import { Purchase, Exam } from '@/types';
import { FACULTIES } from '@/lib/constants';

export default function PurchasesPage() {
  const { user } = useAuth();
  const [purchases, setPurchases] = useState<(Purchase & { exam: Exam })[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date');

  useEffect(() => {
    loadPurchases();
  }, [user]);

  const loadPurchases = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      // Mock purchases with exam data - in real app, this would come from backend
      const mockPurchases: (Purchase & { exam: Exam })[] = [
        {
          id: '1',
          userId: user.id,
          correctionId: '1',
          examId: '1',
          amount: 2000,
          purchasedAt: new Date('2024-01-20'),
          paymentMethod: 'card',
          exam: {
            id: '1',
            title: 'Analyse Mathématique - Session Normale 2024',
            faculty: 'sciences',
            field: 'mathematiques',
            subject: 'Analyse',
            year: 2024,
            semester: 'S1' as const,
            examType: 'Normal' as const,
            fileUrl: '/mock-exam.pdf',
            correctionId: '1',
            correctionPrice: 2000,
            uploadedBy: 'admin',
            uploadedAt: new Date('2024-01-15'),
            isApproved: true,
            downloadCount: 245
          }
        },
        {
          id: '2',
          userId: user.id,
          correctionId: '2',
          examId: '2',
          amount: 2500,
          purchasedAt: new Date('2024-01-25'),
          paymentMethod: 'card',
          exam: {
            id: '2',
            title: 'Programmation Java - Session Normale 2024',
            faculty: 'sciences',
            field: 'informatique',
            subject: 'Programmation',
            year: 2024,
            semester: 'S1' as const,
            examType: 'Normal' as const,
            fileUrl: '/mock-exam.pdf',
            correctionId: '2',
            correctionPrice: 2500,
            uploadedBy: 'admin',
            uploadedAt: new Date('2024-01-20'),
            isApproved: true,
            downloadCount: 189
          }
        }
      ];
      
      setPurchases(mockPurchases);
    } catch (error) {
      console.error('Error loading purchases:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="text-center py-12">
            <ShoppingBag className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Accès non autorisé
            </h3>
            <p className="text-gray-600 mb-4">
              Vous devez être connecté pour voir vos achats.
            </p>
            <Link to="/login">
              <Button>Se connecter</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getFacultyName = (facultyId: string) => {
    return FACULTIES.find(f => f.id === facultyId)?.name || facultyId;
  };

  const getFieldName = (facultyId: string, fieldId: string) => {
    const faculty = FACULTIES.find(f => f.id === facultyId);
    return faculty?.fields.find(f => f.id === fieldId)?.name || fieldId;
  };

  const filteredPurchases = purchases.filter(purchase =>
    purchase.exam.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    purchase.exam.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedPurchases = [...filteredPurchases].sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return b.purchasedAt.getTime() - a.purchasedAt.getTime();
      case 'title':
        return a.exam.title.localeCompare(b.exam.title);
      case 'amount':
        return b.amount - a.amount;
      default:
        return 0;
    }
  });

  const totalSpent = purchases.reduce((sum, purchase) => sum + purchase.amount, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Mes achats</h1>
          <p className="text-gray-600">
            Retrouvez toutes vos corrections achetées et téléchargez-les à nouveau
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total des achats</CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{purchases.length}</div>
              <p className="text-xs text-muted-foreground">
                correction{purchases.length > 1 ? 's' : ''} achetée{purchases.length > 1 ? 's' : ''}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Montant total</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalSpent.toLocaleString()} FCFA</div>
              <p className="text-xs text-muted-foreground">
                Dépensé en corrections
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Dernier achat</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {purchases.length > 0 
                  ? purchases[0].purchasedAt.toLocaleDateString()
                  : 'Aucun'
                }
              </div>
              <p className="text-xs text-muted-foreground">
                Date du dernier achat
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filtres et recherche
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Rechercher dans vos achats..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Trier par" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date">Date d'achat</SelectItem>
                  <SelectItem value="title">Titre du sujet</SelectItem>
                  <SelectItem value="amount">Montant</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex items-center text-sm text-gray-600">
                {filteredPurchases.length} résultat{filteredPurchases.length > 1 ? 's' : ''}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Purchases List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Chargement de vos achats...</p>
          </div>
        ) : sortedPurchases.length > 0 ? (
          <div className="space-y-4">
            {sortedPurchases.map((purchase) => (
              <Card key={purchase.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                    {/* Purchase Info */}
                    <div className="lg:col-span-2">
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="secondary" className="text-xs">
                          {getFacultyName(purchase.exam.faculty)}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {purchase.exam.year} - {purchase.exam.semester}
                        </Badge>
                      </div>
                      
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {purchase.exam.title}
                      </h3>
                      
                      <div className="space-y-1 text-sm text-gray-600">
                        <div className="flex items-center">
                          <BookOpen className="h-3 w-3 mr-2" />
                          {purchase.exam.subject} • {getFieldName(purchase.exam.faculty, purchase.exam.field)}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="h-3 w-3 mr-2" />
                          Acheté le {purchase.purchasedAt.toLocaleDateString()}
                        </div>
                        <div className="flex items-center">
                          <CreditCard className="h-3 w-3 mr-2" />
                          {purchase.amount.toLocaleString()} FCFA
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="lg:col-span-2 flex flex-col justify-between">
                      <div className="flex items-center justify-end space-x-3">
                        <Link to={`/exam/${purchase.examId}`}>
                          <Button variant="outline" size="sm">
                            Voir le sujet
                          </Button>
                        </Link>
                        <Button size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Télécharger la correction
                        </Button>
                      </div>
                      
                      <div className="flex justify-end mt-4">
                        <Badge variant="outline" className="text-xs">
                          Accès illimité
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="text-center py-12">
              <ShoppingBag className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {searchQuery ? 'Aucun résultat trouvé' : 'Aucun achat effectué'}
              </h3>
              <p className="text-gray-600 mb-6">
                {searchQuery 
                  ? 'Essayez de modifier votre recherche'
                  : 'Commencez par acheter des corrections de sujets d\'examen'
                }
              </p>
              {!searchQuery && (
                <Link to="/search">
                  <Button>
                    Parcourir les sujets
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}