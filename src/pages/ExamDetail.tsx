import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { 
  Download, 
  FileText, 
  Calendar, 
  BookOpen, 
  Users, 
  Lock, 
  CreditCard,
  CheckCircle,
  ArrowLeft
} from 'lucide-react';
import { DataService } from '@/lib/data';
import { Exam, Correction } from '@/types';
import { FACULTIES } from '@/lib/constants';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';

export default function ExamDetail() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [exam, setExam] = useState<Exam | null>(null);
  const [correction, setCorrection] = useState<Correction | null>(null);
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState(false);

  useEffect(() => {
    loadExamDetails();
  }, [id]);

  const loadExamDetails = async () => {
    if (!id) return;
    
    try {
      const examData = await DataService.getExamById(id);
      setExam(examData);
      
      if (examData?.correctionId) {
        const correctionData = await DataService.getCorrectionById(examData.correctionId);
        setCorrection(correctionData);
      }
    } catch (error) {
      console.error('Error loading exam details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePurchaseCorrection = async () => {
    if (!user) {
      toast.error('Vous devez être connecté pour acheter une correction');
      return;
    }

    if (!correction) return;

    setPurchasing(true);
    try {
      await DataService.purchaseCorrection(correction.id, user.id);
      toast.success('Correction achetée avec succès !');
      // In real app, update user's purchases
    } catch (error) {
      toast.error('Erreur lors de l\'achat de la correction');
    } finally {
      setPurchasing(false);
    }
  };

  const getFacultyName = (facultyId: string) => {
    return FACULTIES.find(f => f.id === facultyId)?.name || facultyId;
  };

  const getFieldName = (facultyId: string, fieldId: string) => {
    const faculty = FACULTIES.find(f => f.id === facultyId);
    return faculty?.fields.find(f => f.id === fieldId)?.name || fieldId;
  };

  const hasPurchasedCorrection = user && correction && user.purchases.includes(correction.id);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement du sujet...</p>
        </div>
      </div>
    );
  }

  if (!exam) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Sujet introuvable
            </h3>
            <p className="text-gray-600 mb-4">
              Le sujet demandé n'existe pas ou a été supprimé.
            </p>
            <Link to="/search">
              <Button>Retour à la recherche</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link to="/search">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour à la recherche
            </Button>
          </Link>
        </div>

        {/* Exam Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Exam Info Card */}
            <Card>
              <CardHeader>
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="secondary">
                    {getFacultyName(exam.faculty)}
                  </Badge>
                  <Badge variant="outline">
                    {exam.year} - {exam.semester}
                  </Badge>
                  <Badge variant={exam.examType === 'Normal' ? 'default' : 'secondary'}>
                    {exam.examType === 'Normal' ? 'Session Normale' : 'Rattrapage'}
                  </Badge>
                </div>
                <CardTitle className="text-2xl">{exam.title}</CardTitle>
                <CardDescription className="text-base">
                  {getFieldName(exam.faculty, exam.field)} • {exam.subject}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center">
                    <Download className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                    <p className="text-sm font-medium">{exam.downloadCount}</p>
                    <p className="text-xs text-gray-500">Téléchargements</p>
                  </div>
                  <div className="text-center">
                    <Calendar className="h-6 w-6 text-green-600 mx-auto mb-2" />
                    <p className="text-sm font-medium">{exam.uploadedAt.toLocaleDateString()}</p>
                    <p className="text-xs text-gray-500">Date d'ajout</p>
                  </div>
                  <div className="text-center">
                    <BookOpen className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                    <p className="text-sm font-medium">{exam.semester}</p>
                    <p className="text-xs text-gray-500">Semestre</p>
                  </div>
                  <div className="text-center">
                    <FileText className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                    <p className="text-sm font-medium">PDF</p>
                    <p className="text-xs text-gray-500">Format</p>
                  </div>
                </div>
                
                <Separator className="my-6" />
                
                {/* Download Exam Button */}
                <div className="text-center">
                  <Button size="lg" className="mb-2">
                    <Download className="h-4 w-4 mr-2" />
                    Télécharger le sujet (Gratuit)
                  </Button>
                  <p className="text-sm text-gray-500">
                    Le téléchargement du sujet est toujours gratuit
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Exam Preview */}
            <Card>
              <CardHeader>
                <CardTitle>Aperçu du sujet</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-100 rounded-lg p-8 text-center">
                  <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">
                    Prévisualisation du document PDF
                  </p>
                  <p className="text-sm text-gray-500">
                    Cliquez sur "Télécharger le sujet" pour accéder au document complet
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Correction Card */}
            {correction && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lock className="h-5 w-5" />
                    Correction détaillée
                  </CardTitle>
                  <CardDescription>
                    Accédez à la correction complète de cet examen
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600 mb-1">
                        {correction.price.toLocaleString()} FCFA
                      </div>
                      <p className="text-sm text-gray-500">Prix unique</p>
                    </div>

                    <Alert>
                      <CheckCircle className="h-4 w-4" />
                      <AlertDescription>
                        Accès illimité après achat • {correction.purchaseCount} étudiants ont déjà acheté cette correction
                      </AlertDescription>
                    </Alert>

                    {hasPurchasedCorrection ? (
                      <Button className="w-full" variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Télécharger la correction
                      </Button>
                    ) : (
                      <div className="space-y-2">
                        {user ? (
                          <Button 
                            className="w-full" 
                            onClick={handlePurchaseCorrection}
                            disabled={purchasing}
                          >
                            <CreditCard className="h-4 w-4 mr-2" />
                            {purchasing ? 'Traitement...' : 'Acheter la correction'}
                          </Button>
                        ) : (
                          <div className="space-y-2">
                            <Alert>
                              <AlertDescription>
                                Connectez-vous pour acheter la correction
                              </AlertDescription>
                            </Alert>
                            <Link to="/login">
                              <Button className="w-full">
                                Se connecter
                              </Button>
                            </Link>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="text-xs text-gray-500 space-y-1">
                      <p>✓ Correction détaillée étape par étape</p>
                      <p>✓ Explications des concepts clés</p>
                      <p>✓ Méthodes de résolution</p>
                      <p>✓ Accès illimité après achat</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quick Info */}
            <Card>
              <CardHeader>
                <CardTitle>Informations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Faculté</span>
                  <span className="text-sm font-medium">{getFacultyName(exam.faculty)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Filière</span>
                  <span className="text-sm font-medium">{getFieldName(exam.faculty, exam.field)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Matière</span>
                  <span className="text-sm font-medium">{exam.subject}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Année académique</span>
                  <span className="text-sm font-medium">{exam.year}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Semestre</span>
                  <span className="text-sm font-medium">{exam.semester}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Type de session</span>
                  <span className="text-sm font-medium">
                    {exam.examType === 'Normal' ? 'Session Normale' : 'Rattrapage'}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Related Exams */}
            <Card>
              <CardHeader>
                <CardTitle>Sujets recommandés</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500 text-center py-4">
                  Fonctionnalité à venir : sujets similaires basés sur la même matière et filière
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}