import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";
import type {
  TDocumentDefinitions,
  Content,
  ContentText,
} from "pdfmake/interfaces";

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

  private generateHistoricalSection(historical: HistoricalData): Content[] {
    if (!historical.history.length) return [];

    // O segredo está em tipar o body como any[][] para evitar o erro de tocItem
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
      ],
      styles: {
        header: { fontSize: 22, bold: true, color: COLORS.primary },
        subheader: { fontSize: 14, color: COLORS.gray },
        sectionTitle: { fontSize: 12, bold: true, margin: [0, 15, 0, 5] },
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
