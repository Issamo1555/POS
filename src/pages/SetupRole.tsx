import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Shield, CreditCard } from 'lucide-react';

const SetupRole = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const setupRole = async (role: 'admin' | 'cashier') => {
    if (!user) return;
    setIsLoading(true);

    try {
      const { error } = await supabase
        .from('user_roles')
        .insert({ user_id: user.id, role });

      if (error) throw error;

      toast.success(`Rôle ${role === 'admin' ? 'Administrateur' : 'Caissier'} configuré !`);
      navigate(role === 'admin' ? '/admin' : '/cashier');
    } catch (error: any) {
      toast.error(error.message || 'Erreur lors de la configuration du rôle');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-accent/5 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Choisissez votre rôle</CardTitle>
          <CardDescription>
            Sélectionnez le rôle qui correspond à votre fonction
          </CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-4">
          <Card className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-primary"
            onClick={() => setupRole('admin')}>
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-primary-foreground" />
              </div>
              <CardTitle>Administrateur</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Gestion complète du système</li>
                <li>• Gestion des produits</li>
                <li>• Gestion des utilisateurs</li>
                <li>• Rapports et statistiques</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-accent"
            onClick={() => setupRole('cashier')}>
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mb-4">
                <CreditCard className="w-8 h-8 text-accent-foreground" />
              </div>
              <CardTitle>Caissier</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Enregistrement des ventes</li>
                <li>• Scan de codes-barres</li>
                <li>• Gestion du panier</li>
                <li>• Impression de tickets</li>
              </ul>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
};

export default SetupRole;