import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";
import type {
  TDocumentDefinitions,
  Content,
  ContentText,
} from "pdfmake/interfaces";
import type { Transaction } from "../types/transactions";

if (pdfMake.vfs === undefined) {
  const fonts = pdfFonts as any;
  pdfMake.vfs = fonts.pdfMake ? fonts.pdfMake.vfs : fonts.vfs;
}

export interface ExpenseByCategory {
  categoryId: string;
  categoryName: string;
  categoryColor: string;
  amount: number;
  percentage: number;
}

export interface SummaryData {
  totalExpenses: number;
  totalIncomes: number;
  balance: number;
  expensesByCategory: ExpenseByCategory[];
}

export interface HistoricalMonth {
  name: string;
  income: number;
  expenses: number;
}

export interface HistoricalData {
  history: HistoricalMonth[];
}

export interface ReportData {
  summary: SummaryData;
  historical: HistoricalData;
  transactions: Transaction[];
  month: number;
  year: number;
}

const COLORS = {
  primary: "#1a73e8",
  success: "#34a853",
  danger: "#ea4335",
  gray: "#5f6368",
  light: "#f1f3f4",
};

const MONTHS = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

class FinancialReportGenerator {
  private formatCurrency(value: number): string {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  }

  private formatDate(dateString: string | Date): string {
    const date =
      typeof dateString === "string" ? new Date(dateString) : dateString;
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  }

  private generateHeader(month: number, year: number): Content[] {
    return [
      {
        text: "RELATÓRIO FINANCEIRO",
        style: "header",
        alignment: "center",
      } as ContentText,
      {
        text: `${MONTHS[month - 1]} de ${year}`,
        style: "subheader",
        alignment: "center",
        margin: [0, 0, 0, 20],
      } as ContentText,
    ];
  }

  private generateSummarySection(summary: SummaryData): Content[] {
    return [
      {
        text: "RESUMO FINANCEIRO",
        style: "sectionTitle",
        margin: [0, 10, 0, 10],
      } as ContentText,
      {
        columns: [
          {
            stack: [
              { text: "Receitas", style: "cardTitle" },
              {
                text: this.formatCurrency(summary.totalIncomes),
                color: COLORS.success,
                bold: true,
              },
            ],
          },
          {
            stack: [
              { text: "Despesas", style: "cardTitle" },
              {
                text: this.formatCurrency(summary.totalExpenses),
                color: COLORS.danger,
                bold: true,
              },
            ],
          },
          {
            stack: [
              { text: "Saldo", style: "cardTitle" },
              {
                text: this.formatCurrency(summary.balance),
                color: summary.balance >= 0 ? COLORS.success : COLORS.danger,
                bold: true,
              },
            ],
          },
        ],
        margin: [0, 0, 0, 20],
      },
    ];
  }

  private generateTransactionsSection(transactions: Transaction[]): Content[] {
    if (!transactions.length) return [];

    // Separar transações por tipo
    const incomes = transactions.filter((t) => t.type === "income");
    const expenses = transactions.filter((t) => t.type === "expense");

    const content: Content[] = [
      {
        text: "TRANSAÇÕES DO MÊS",
        style: "sectionTitle",
        margin: [0, 15, 0, 10],
        pageBreak: "before",
      } as ContentText,
    ];

    // Seção de Receitas
    if (incomes.length > 0) {
      const incomesTableBody: any[][] = [
        [
          { text: "Data", style: "tableHeader" },
          { text: "Descrição", style: "tableHeader" },
          { text: "Categoria", style: "tableHeader" },
          { text: "Valor", style: "tableHeader", alignment: "right" },
        ],
      ];

      incomes.forEach((transaction) => {
        incomesTableBody.push([
          {
            text: this.formatDate(transaction.date),
            style: "tableCell",
            fontSize: 9,
          },
          {
            text: transaction.description,
            style: "tableCell",
            fontSize: 9,
          },
          {
            text: transaction.category.name,
            style: "tableCell",
            fontSize: 9,
          },
          {
            text: this.formatCurrency(transaction.amount),
            style: "tableCell",
            alignment: "right",
            color: COLORS.success,
            bold: true,
            fontSize: 9,
          },
        ]);
      });

      content.push(
        {
          text: "RECEITAS",
          style: "subsectionTitle",
          margin: [0, 10, 0, 5],
        } as ContentText,
        {
          table: {
            headerRows: 1,
            widths: ["auto", "*", "auto", "auto"],
            body: incomesTableBody,
          },
          layout: "lightHorizontalLines",
          margin: [0, 0, 0, 15],
        },
      );
    }

    // Seção de Despesas
    if (expenses.length > 0) {
      const expensesTableBody: any[][] = [
        [
          { text: "Data", style: "tableHeader" },
          { text: "Descrição", style: "tableHeader" },
          { text: "Categoria", style: "tableHeader" },
          { text: "Valor", style: "tableHeader", alignment: "right" },
        ],
      ];

      expenses.forEach((transaction) => {
        expensesTableBody.push([
          {
            text: this.formatDate(transaction.date),
            style: "tableCell",
            fontSize: 9,
          },
          {
            text: transaction.description,
            style: "tableCell",
            fontSize: 9,
          },
          {
            text: transaction.category.name,
            style: "tableCell",
            fontSize: 9,
          },
          {
            text: this.formatCurrency(transaction.amount),
            style: "tableCell",
            alignment: "right",
            color: COLORS.danger,
            bold: true,
            fontSize: 9,
          },
        ]);
      });

      content.push(
        {
          text: "DESPESAS",
          style: "subsectionTitle",
          margin: [0, 10, 0, 5],
        } as ContentText,
        {
          table: {
            headerRows: 1,
            widths: ["auto", "*", "auto", "auto"],
            body: expensesTableBody,
          },
          layout: "lightHorizontalLines",
        },
      );
    }

    return content;
  }

  private generateHistoricalSection(historical: HistoricalData): Content[] {
    if (!historical.history.length) return [];

    const tableBody: any[][] = [
      [
        { text: "Mês", style: "tableHeader" },
        { text: "Receitas", style: "tableHeader", alignment: "right" },
        { text: "Despesas", style: "tableHeader", alignment: "right" },
        { text: "Saldo", style: "tableHeader", alignment: "right" },
      ],
    ];

    historical.history.forEach((month) => {
      const balance = month.income - month.expenses;
      tableBody.push([
        { text: month.name, style: "tableCell" },
        {
          text: this.formatCurrency(month.income),
          style: "tableCell",
          alignment: "right",
          color: COLORS.success,
        },
        {
          text: this.formatCurrency(month.expenses),
          style: "tableCell",
          alignment: "right",
          color: COLORS.danger,
        },
        {
          text: this.formatCurrency(balance),
          style: "tableCell",
          alignment: "right",
          bold: true,
          color: balance >= 0 ? COLORS.success : COLORS.danger,
        },
      ]);
    });

    return [
      {
        text: "EVOLUÇÃO HISTÓRICA",
        style: "sectionTitle",
        margin: [0, 15, 0, 10],
      } as ContentText,
      {
        table: {
          headerRows: 1,
          widths: ["*", "auto", "auto", "auto"],
          body: tableBody,
        },
        layout: "lightHorizontalLines",
      },
    ];
  }

  public generate(data: ReportData): void {
    const docDefinition: TDocumentDefinitions = {
      pageSize: "A4",
      content: [
        ...this.generateHeader(data.month, data.year),
        ...this.generateSummarySection(data.summary),
        ...this.generateHistoricalSection(data.historical),
        ...this.generateTransactionsSection(data.transactions),
      ],
      styles: {
        header: { fontSize: 22, bold: true, color: COLORS.primary },
        subheader: { fontSize: 14, color: COLORS.gray },
        sectionTitle: { fontSize: 12, bold: true, margin: [0, 15, 0, 5] },
        subsectionTitle: { fontSize: 11, bold: true, color: COLORS.gray },
        cardTitle: { fontSize: 10, bold: true, color: COLORS.gray },
        tableHeader: { fontSize: 10, bold: true, fillColor: COLORS.light },
        tableCell: { fontSize: 10 },
      },
      defaultStyle: { font: "Roboto" },
    };

    pdfMake
      .createPdf(docDefinition)
      .download(`relatorio-${data.month}-${data.year}.pdf`);
  }
}

export const generateFinancialReport = (data: ReportData): void => {
  new FinancialReportGenerator().generate(data);
};
