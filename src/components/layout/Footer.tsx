import { Link } from 'react-router-dom';
import { BookOpen, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <BookOpen className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold">iZiCampus</span>
            </div>
            <p className="text-gray-300 mb-4">
              Votre plateforme de référence pour accéder aux anciens sujets d'examen universitaires 
              et leurs corrections. Facilitez vos révisions avec une base de données complète 
              organisée par faculté et filière.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center text-sm text-gray-300">
                <Mail className="h-4 w-4 mr-2" />
                contact@izicampus.com
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/search" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Parcourir les sujets
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-blue-400 transition-colors">
                  À propos
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-300 hover:text-blue-400 transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Faculties */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Facultés</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/search?faculty=sciences" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Sciences
                </Link>
              </li>
              <li>
                <Link to="/search?faculty=medecine" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Médecine
                </Link>
              </li>
              <li>
                <Link to="/search?faculty=economie" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Économie
                </Link>
              </li>
              <li>
                <Link to="/search?faculty=droit" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Droit
                </Link>
              </li>
              <li>
                <Link to="/search?faculty=lettres" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Lettres
                </Link>
              </li>
              <li>
                <Link to="/search?faculty=agronomie" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Agronomie
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 iZiCampus. Tous droits réservés.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">
                Politique de confidentialité
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">
                Conditions d'utilisation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}