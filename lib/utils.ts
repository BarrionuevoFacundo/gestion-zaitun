
import { Sale, Expense, Product } from '../types';

// Make sure to declare these global variables provided by the scripts in index.html
declare var jsPDF: any;
declare var XLSX: any;

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(amount);
};

export const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

export const exportToExcel = (sales: Sale[], expenses: Expense[], products: Product[]) => {
  const wb = XLSX.utils.book_new();

  const salesData = sales.map(s => ({
    Fecha: formatDate(s.date),
    Producto: s.productName,
    Cantidad: s.quantity,
    'Precio Unitario': formatCurrency(s.unitPrice),
    Total: formatCurrency(s.total),
  }));
  const salesSheet = XLSX.utils.json_to_sheet(salesData);
  XLSX.utils.book_append_sheet(wb, salesSheet, 'Ventas');

  const expensesData = expenses.map(e => ({
    Fecha: formatDate(e.date),
    Categoría: e.category,
    Descripción: e.description,
    Monto: formatCurrency(e.amount),
  }));
  const expensesSheet = XLSX.utils.json_to_sheet(expensesData);
  XLSX.utils.book_append_sheet(wb, expensesSheet, 'Gastos');

  const stockData = products.map(p => ({
    Producto: p.name,
    'Stock Actual': p.stock,
  }));
  const stockSheet = XLSX.utils.json_to_sheet(stockData);
  XLSX.utils.book_append_sheet(wb, stockSheet, 'Stock');

  XLSX.writeFile(wb, 'Reporte_Gestion_Zaitun.xlsx');
};

export const exportToPDF = (sales: Sale[], expenses: Expense[], products: Product[]) => {
  const doc = new jsPDF.default();
  
  doc.text('Reporte de Gestión Zaitun', 14, 16);

  doc.text('Resumen de Ventas', 14, 30);
  doc.autoTable({
    startY: 32,
    head: [['Fecha', 'Producto', 'Cantidad', 'Precio Unit.', 'Total']],
    body: sales.map(s => [
      formatDate(s.date),
      s.productName,
      s.quantity,
      formatCurrency(s.unitPrice),
      formatCurrency(s.total),
    ]),
  });

  doc.addPage();
  doc.text('Resumen de Gastos', 14, 16);
  doc.autoTable({
    startY: 20,
    head: [['Fecha', 'Categoría', 'Descripción', 'Monto']],
    body: expenses.map(e => [
      formatDate(e.date),
      e.category,
      e.description,
      formatCurrency(e.amount),
    ]),
  });

  doc.addPage();
  doc.text('Resumen de Stock', 14, 16);
  doc.autoTable({
    startY: 20,
    head: [['Producto', 'Stock Actual']],
    body: products.map(p => [
      p.name,
      p.stock,
    ]),
  });

  doc.save('Reporte_Gestion_Zaitun.pdf');
};
