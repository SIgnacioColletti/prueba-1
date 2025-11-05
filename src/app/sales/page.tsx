import { AppHeader } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { PlusCircle, FileDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { sales } from '@/lib/data';

export default function SalesPage() {
  return (
    <div className="flex h-full flex-1 flex-col">
      <AppHeader title="Sales">
        <Button size="sm" variant="outline">
          <FileDown className="h-4 w-4" />
          Export
        </Button>
        <Button size="sm">
          <PlusCircle className="h-4 w-4" />
          Add Sale
        </Button>
      </AppHeader>
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <Card>
          <CardHeader>
            <CardTitle>Sales History</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Sale ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead className="hidden md:table-cell">Date</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sales.map((sale) => (
                  <TableRow key={sale.id}>
                    <TableCell className="font-medium">{sale.id}</TableCell>
                    <TableCell>{sale.customerName}</TableCell>
                    <TableCell>{sale.productName}</TableCell>
                    <TableCell className="hidden md:table-cell">
                      {sale.date}
                    </TableCell>
                    <TableCell className="text-right">
                      ${sale.totalPrice.toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
