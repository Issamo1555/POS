import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { ShoppingCart, ArrowRight } from 'lucide-react';

const Index = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-accent/10">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary rounded-3xl mb-8 animate-in fade-in zoom-in duration-500">
            <ShoppingCart className="w-10 h-10 text-primary-foreground" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-700">
            Système POS Moderne
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-5 duration-700 delay-150">
            Une solution de caisse complète et modulaire pour votre commerce. 
            Gérez vos ventes, vos produits et votre équipe en toute simplicité.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-12 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
            <div className="p-6 rounded-2xl bg-card border border-border hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <ShoppingCart className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Interface Caissier</h3>
              <p className="text-sm text-muted-foreground">
                Enregistrement rapide des ventes avec scan de codes-barres
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-card border border-border hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <ShoppingCart className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Gestion Admin</h3>
              <p className="text-sm text-muted-foreground">
                Contrôle total : produits, utilisateurs et statistiques
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-card border border-border hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <ShoppingCart className="w-6 h-6 text-success" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Mode Offline</h3>
              <p className="text-sm text-muted-foreground">
                Continuez à vendre même sans connexion internet
              </p>
            </div>
          </div>

          <div className="pt-8 animate-in fade-in slide-in-from-bottom-7 duration-700 delay-500">
            <Button 
              size="lg" 
              className="text-lg px-8 group"
              onClick={() => navigate('/auth')}
            >
              Commencer
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
