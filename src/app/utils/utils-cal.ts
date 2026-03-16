export class UtilsCal {
  static formatCurrency(value: number): string {
    if (value == null) return '';
    return value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  // Formata o valor como moeda BR ao sair do input
  formatCurrency(value: string) {
    const numericValue = Number(value.toString().replace(/\D/g, ''));
    if (isNaN(numericValue)) return;
    UtilsCal.formatCurrency(numericValue / 100);
  }

  static parseCurrency(value: string): number {
    return Number(
      value
        .replace(/[R$\s]/g, '')
        .replace(/\./g, '')
        .replace(',', '.'),
    );
  }
}
