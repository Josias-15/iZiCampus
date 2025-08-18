import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { 
  Upload, 
  FileText, 
  Users, 
  DollarSign, 
  TrendingUp,
  Eye,
  Trash2,
  CheckCircle,
  XCircle,
  Settings
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { FACULTIES, YEARS, SEMESTERS } from '@/lib/constants';
import { toast } from 'sonner';

export default function AdminPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalExams: 156,
    totalUsers: 1243,
    totalRevenue: 450000,
    pendingApprovals: 8
  });

  const [uploadForm, setUploadForm] = useState({
    title: '',
    faculty: '',
    field: '',
    subject: '',
    year: '',
    semester: '',
    examType: 'Normal',
    correctionPrice: ''
  });

  // Redirect if not admin
  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="text-center py-12">
            <Settings className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Accès non autorisé
            </h3>
            <p className="text-gray-600 mb-4">
              Vous devez être administrateur pour accéder à cette page.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const selectedFaculty = FACULTIES.find(f => f.id === uploadForm.faculty);
  const availableFields = selectedFaculty?.fields || [];
  const selectedField = availableFields.find(f => f.id === uploadForm.field);
  const availableSubjects = selectedField?.subjects || [];

  const handleUploadFormChange = (field: string, value: string) => {
    setUploadForm({
      ...uploadForm,
      [field]: value,
      ...(field === 'faculty' ? { field: '', subject: '' } : {}),
      ...(field === 'field' ? { subject: '' } : {})
    });
  };

  const handleUploadExam = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock upload - in real app, this would upload to backend
    toast.success('Sujet téléchargé avec succès !');
    setUploadForm({
      title: '',
      faculty: '',
      field: '',
      subject: '',
      year: '',
      semester: '',
      examType: 'Normal',
      correctionPrice: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Administration</h1>
          <p className="text-gray-600">
            Gérez les sujets, utilisateurs et paramètres de la plateforme
          </p>
        </div>

        {/* Stats Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Sujets</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalExams}</div>
              <p className="text-xs text-muted-foreground">sujets publiés</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Utilisateurs</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers}</div>
              <p className="text-xs text-muted-foreground">étudiants inscrits</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenus</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalRevenue.toLocaleString()} FCFA</div>
              <p className="text-xs text-muted-foreground">corrections vendues</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">En attente</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pendingApprovals}</div>
              <p className="text-xs text-muted-foreground">sujets à approuver</p>
            </CardContent>
          </Card>
        </div>

        {/* Admin Tabs */}
        <Tabs defaultValue="upload" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="upload">Télécharger</TabsTrigger>
            <TabsTrigger value="manage">Gérer les sujets</TabsTrigger>
            <TabsTrigger value="users">Utilisateurs</TabsTrigger>
            <TabsTrigger value="settings">Paramètres</TabsTrigger>
          </TabsList>

          {/* Upload Tab */}
          <TabsContent value="upload">
            <Card>
              <CardHeader>
                <CardTitle>Télécharger un nouveau sujet</CardTitle>
                <CardDescription>
                  Ajoutez un nouveau sujet d'examen à la plateforme
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleUploadExam} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="title">Titre du sujet</Label>
                    <Input
                      id="title"
                      placeholder="Ex: Analyse Mathématique - Session Normale 2024"
                      value={uploadForm.title}
                      onChange={(e) => handleUploadFormChange('title', e.target.value)}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Faculté</Label>
                      <Select
                        value={uploadForm.faculty}
                        onValueChange={(value) => handleUploadFormChange('faculty', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner" />
                        </SelectTrigger>
                        <SelectContent>
                          {FACULTIES.map((faculty) => (
                            <SelectItem key={faculty.id} value={faculty.id}>
                              {faculty.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Filière</Label>
                      <Select
                        value={uploadForm.field}
                        onValueChange={(value) => handleUploadFormChange('field', value)}
                        disabled={!selectedFaculty}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner" />
                        </SelectTrigger>
                        <SelectContent>
                          {availableFields.map((field) => (
                            <SelectItem key={field.id} value={field.id}>
                              {field.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Matière</Label>
                      <Select
                        value={uploadForm.subject}
                        onValueChange={(value) => handleUploadFormChange('subject', value)}
                        disabled={!selectedField}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner" />
                        </SelectTrigger>
                        <SelectContent>
                          {availableSubjects.map((subject) => (
                            <SelectItem key={subject} value={subject}>
                              {subject}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <Label>Année</Label>
                      <Select
                        value={uploadForm.year}
                        onValueChange={(value) => handleUploadFormChange('year', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Année" />
                        </SelectTrigger>
                        <SelectContent>
                          {YEARS.map((year) => (
                            <SelectItem key={year} value={year.toString()}>
                              {year}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Semestre</Label>
                      <Select
                        value={uploadForm.semester}
                        onValueChange={(value) => handleUploadFormChange('semester', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Semestre" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="S1">S1</SelectItem>
                          <SelectItem value="S2">S2</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Type de session</Label>
                      <Select
                        value={uploadForm.examType}
                        onValueChange={(value) => handleUploadFormChange('examType', value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Normal">Session Normale</SelectItem>
                          <SelectItem value="Rattrapage">Rattrapage</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Prix correction (FCFA)</Label>
                      <Input
                        type="number"
                        placeholder="2000"
                        value={uploadForm.correctionPrice}
                        onChange={(e) => handleUploadFormChange('correctionPrice', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Fichier du sujet</Label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">
                          Glissez votre fichier PDF ici ou cliquez pour sélectionner
                        </p>
                        <input type="file" accept=".pdf" className="hidden" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Fichier de correction (optionnel)</Label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">
                          Fichier PDF de la correction
                        </p>
                        <input type="file" accept=".pdf" className="hidden" />
                      </div>
                    </div>
                  </div>

                  <Button type="submit" className="w-full">
                    <Upload className="h-4 w-4 mr-2" />
                    Télécharger le sujet
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Manage Tab */}
          <TabsContent value="manage">
            <Card>
              <CardHeader>
                <CardTitle>Gérer les sujets</CardTitle>
                <CardDescription>
                  Approuvez, modifiez ou supprimez les sujets
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Alert className="mb-6">
                  <AlertDescription>
                    Fonctionnalité de gestion des sujets - Interface complète à implémenter avec table, filtres et actions batch.
                  </AlertDescription>
                </Alert>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-medium">Sujets en attente d'approbation</h3>
                    <Badge variant="secondary">{stats.pendingApprovals} en attente</Badge>
                  </div>
                  
                  <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium">Chimie Organique - Session Normale 2024</h4>
                          <p className="text-sm text-gray-600">Sciences • Chimie • Soumis par étudiant123</p>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4 mr-1" />
                            Voir
                          </Button>
                          <Button size="sm" variant="default">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approuver
                          </Button>
                          <Button size="sm" variant="destructive">
                            <XCircle className="h-4 w-4 mr-1" />
                            Rejeter
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>Gestion des utilisateurs</CardTitle>
                <CardDescription>
                  Gérez les comptes utilisateurs et leurs permissions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Alert>
                  <AlertDescription>
                    Interface de gestion des utilisateurs - Table avec recherche, filtres par faculté, actions de modération et statistiques détaillées.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Paramètres de la plateforme</CardTitle>
                <CardDescription>
                  Configurez les paramètres généraux de iZiCampus
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Alert>
                  <AlertDescription>
                    Paramètres système - Configuration des prix, méthodes de paiement, notifications, maintenance et sauvegardes.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}