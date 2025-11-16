import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

interface Sale {
  id: string;
  total: number;
  payment_method: string;
  created_at: string;
  profiles: {
    full_name: string;
    email: string;
  };
}

export function SalesReport() {
  const [sales, setSales] = useState<Sale[]>([]);

  useEffect(() => {
    fetchSales();
  }, []);

  const fetchSales = async () => {
    const { data, error } = await supabase
      .from('sales')
      .select(`
        *,
        profiles (
          full_name,
          email
        )
      `)
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) {
      toast.error('Erreur lors du chargement des ventes');
      return;
    }
    setSales(data || []);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Historique des ventes (50 dernières)</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Caissier</TableHead>
              <TableHead>Montant</TableHead>
              <TableHead>Paiement</TableHead>
              <TableHead>Statut</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sales.map((sale) => (
              <TableRow key={sale.id}>
                <TableCell>
                  {format(new Date(sale.created_at), 'dd MMM yyyy HH:mm', { locale: fr })}
                </TableCell>
                <TableCell>
                  {sale.profiles?.full_name || sale.profiles?.email || 'Inconnu'}
                </TableCell>
                <TableCell className="font-bold">
                  {Number(sale.total).toFixed(2)} DZD
                </TableCell>
                <TableCell>
                  <Badge variant="outline">
                    {sale.payment_method}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="default">Complétée</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}