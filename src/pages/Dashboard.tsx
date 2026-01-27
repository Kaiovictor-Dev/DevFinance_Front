import { useEffect, useState } from "react";
import MonthYearSelect from "../components/MonthYearSelect";
import {
  getTransactionsMonthly,
  getTransactionsSummary,
  getTransactions,
} from "../services/transactionService";
import type {
  MonthlyItem,
  TransactionSummary,
  Transaction,
} from "../types/transactions";
import Card from "../components/Card";
import {
  ArrowDown,
  ArrowUp,
  Calendar,
  TrendingUp,
  Wallet,
  FileText,
} from "lucide-react";
import { formatCurrency } from "../utils/formatters";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { generateFinancialReport } from "../utils/PdfGenerator";

const initialSummary: TransactionSummary = {
  balance: 0,
  totalExpenses: 0,
  totalIncomes: 0,
  expensesByCategory: [],
};

const Dashboard = () => {
  const currentDate = new Date();
  const [year, setYear] = useState<number>(currentDate.getFullYear());
  const [month, setMonth] = useState(currentDate.getMonth() + 1);
  const [summary, setSummary] = useState<TransactionSummary>(initialSummary);
  const [monthlyItemsData, setMonthlyItemsData] = useState<MonthlyItem[]>([]);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  useEffect(() => {
    async function loadTransactionsSummary() {
      const response = await getTransactionsSummary(month, year);
      setSummary(response);
    }
    loadTransactionsSummary();
  }, [month, year]);

  useEffect(() => {
    async function loadTransactionsMonthly() {
      const response = await getTransactionsMonthly(month, year, 4);
      setMonthlyItemsData(response.history);
    }
    loadTransactionsMonthly();
  }, [month, year]);

  const formatToolTipValue = (value: number | string): string => {
    return formatCurrency(typeof value === "number" ? value : 0);
  };

  const handleGenerateReport = async () => {
    try {
      setIsGeneratingPDF(true);

      // Buscar todas as transações do mês selecionado
      const transactions = await getTransactions({
        month,
        year,
      });

      // Gerar o relatório com todas as informações
      generateFinancialReport({
        summary: {
          totalExpenses: summary.totalExpenses,
          totalIncomes: summary.totalIncomes,
          balance: summary.balance,
          expensesByCategory: summary.expensesByCategory.map((cat) => ({
            ...cat,
            percentage: (cat.amount / (summary.totalExpenses || 1)) * 100,
          })),
        },
        historical: {
          history: monthlyItemsData,
        },
        transactions: transactions,
        month,
        year,
      });
    } catch (error) {
      console.error("Erro ao gerar relatório:", error);
      alert("Erro ao gerar o relatório.");
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  return (
    <div className="container-app py-6">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-6 gap-4">
        <h1 className="text-2xl font-bold">Dashboard</h1>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
          <MonthYearSelect
            month={month}
            onMonthChange={setMonth}
            year={year}
            onYearChange={setYear}
          />

          <button
            onClick={handleGenerateReport}
            disabled={isGeneratingPDF}
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 active:bg-primary-800 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 font-medium shadow-sm hover:shadow-md disabled:shadow-none whitespace-nowrap min-w-[160px]"
          >
            {isGeneratingPDF ? (
              <>
                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                <span>Gerando...</span>
              </>
            ) : (
              <>
                <FileText size={20} />
                <span>Gerar Relatório</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card
          icon={<Wallet size={20} className="text-primary-600" />}
          title="Saldo"
          hover
          glowEffect={summary.balance > 0}
        >
          <p
            className={`text-xl font-semibold mt-2 ${summary.balance > 0 ? "text-primary-500" : "text-red-600"}`}
          >
            {formatCurrency(summary.balance)}
          </p>
        </Card>

        <Card
          icon={<ArrowUp size={20} className="text-primary-500" />}
          title="Receitas"
        >
          <p className="text-xl font-semibold mt-2 text-primary-500">
            {formatCurrency(summary.totalIncomes)}
          </p>
        </Card>

        <Card
          icon={<ArrowDown size={20} className="text-red-600" />}
          title="Despesas"
        >
          <p className="text-xl font-semibold mt-2 text-red-600">
            {formatCurrency(summary.totalExpenses)}
          </p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-3 mb-6">
        <Card
          icon={<TrendingUp size={20} className="text-primary-500" />}
          title="Despesas por Categoria"
          className="min-h-80"
        >
          {summary.expensesByCategory.length > 0 ? (
            <div className="h-72 mt-4">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={summary.expensesByCategory}
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    innerRadius={30}
                    dataKey="amount"
                    nameKey="categoryName"
                  >
                    {summary.expensesByCategory.map((entry) => (
                      <Cell key={entry.categoryId} fill={entry.categoryColor} />
                    ))}
                  </Pie>
                  <Tooltip formatter={formatToolTipValue} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex items-center justify-center h-64 text-gray-500">
              <p>Sem dados cadastrados nesse período</p>
            </div>
          )}
        </Card>

        <Card
          icon={<Calendar size={20} className="text-primary-500" />}
          title="Histórico Mensal"
          className="min-h-80 p-2.5"
        >
          <div className="h-72 mt-4">
            {monthlyItemsData.length > 0 ? (
              <ResponsiveContainer>
                <BarChart data={monthlyItemsData} margin={{ left: 40 }}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255, 0.1)"
                  />
                  <XAxis
                    dataKey="name"
                    stroke="#94A3B8"
                    tick={{ style: { textTransform: "capitalize" } }}
                  />
                  <YAxis
                    stroke="#94A3B8"
                    tickFormatter={formatCurrency}
                    tick={{ style: { fontSize: 13 } }}
                  />
                  <Tooltip
                    formatter={formatCurrency}
                    contentStyle={{
                      backgroundColor: "#1A1A1A",
                      borderColor: "#2A2A2A",
                    }}
                    labelStyle={{ color: "#f8f8f8" }}
                  />
                  <Legend />
                  <Bar dataKey="expenses" name="Despesas" fill="#FF6394" />
                  <Bar dataKey="income" name="Receitas" fill="#37E359" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-500">
                <p>Sem dados cadastrados nesse período</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
