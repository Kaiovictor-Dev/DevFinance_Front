import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";
import MonthYearSelect from "../components/MonthYearSelect";
import { useEffect, useState, type ChangeEvent } from "react";
import Input from "../components/Input";
import Card from "../components/Card";
import type { Transaction } from "../types/transactions";
import {
  deleteTransactions,
  getTransactions,
} from "../services/transactionService";
import Button from "../components/Button";
import { formatCurrency, formatDate } from "../utils/formatters";
import { toast } from "react-toastify";

const Transactions = () => {
  const currentDate = new Date();
  const [year, setYear] = useState<number>(currentDate.getFullYear());
  const [month, setMonth] = useState<number>(currentDate.getMonth() + 1);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<
    Transaction[]
  >([]);
  const [deleteId, setDeleteId] = useState<string>("");
  const [searchText, setSearchText] = useState<string>("");

  const fetchTransactions = async (): Promise<void> => {
    try {
      setLoading(true);
      setError("");

      const data = await getTransactions({ month, year });

      setTransactions(data);
      setFilteredTransactions(data);
    } catch (error) {
      setError("Erro ao buscar transações, tente novamente");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string): Promise<void> => {
    try {
      setDeleteId(id);
      await deleteTransactions(id);
      toast.success("Transação excluida com sucesso");

      setTransactions((prev) => prev.filter((t) => t.id !== id));
      setFilteredTransactions((prev) => prev.filter((t) => t.id !== id));
    } catch (error) {
      console.error(error);
      toast.error("Erro ao excluir transação");
    } finally {
      setDeleteId("");
    }
  };

  const confirmDelete = (id: string): void => {
    if (window.confirm("Tem certeza que deseja excluir essa transação?")) {
      handleDelete(id);
    }
  };

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchText(event.target.value);
    setFilteredTransactions(
      transactions.filter((transaction) =>
        transaction.description
          .toUpperCase()
          .includes(event.target.value.toUpperCase())
      )
    );
  };

  useEffect(() => {
    fetchTransactions();
  }, [month, year]);

  return (
    <div className="container-app py-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h1 className="text-2xl font-bold mb-4 md:mb-0">Transações</h1>
        <Link
          to="/transacoes/nova"
          className="bg-primary-500 text-[#051626] font-semibold px-4 py-2.5 rounded-xl flex items-center justify-center hover:bg-primary-600 transition-all"
        >
          <Plus className="w-4 h-4 mr-2" />
          Nova Transação
        </Link>
      </div>

      <Card className="mb-6">
        <MonthYearSelect
          month={month}
          onMonthChange={setMonth}
          onYearChange={setYear}
          year={year}
        />

        <Card className="mb-6 mt-5">
          <Input
            placeholder="Buscar Transações"
            icon={<Search className="w-4 h-4" />}
            fullWidth
            onChange={handleSearchChange}
            value={searchText}
          />
        </Card>
      </Card>

      <Card className="overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center ">
            <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin " />
          </div>
        ) : error ? (
          <div className="´-8 text-center">
            <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
            <p>{error}</p>
            <Button onClick={fetchTransactions} className="mx-auto mt-6">
              Tentar Novamente
            </Button>
          </div>
        ) : transactions?.length === 0 ? (
          <div className=" text-center py-12">
            <p className="text-gray-500 mb-4">Nenhuma transação encontrada</p>

            <Link
              to="/transacoes/nova"
              className=" w-fit mx-auto mt-6 bg-primary-500 text-[#051626] font-semibold px-4 py-2.5 rounded-xl flex items-center justify-center hover:bg-primary-600 transition-all"
            >
              <Plus className="w-4 h-4 mr-2" />
              Nova Transação
            </Link>
          </div>
        ) : (
          <div className=" overflow-x-auto">
            <table className="divide-y divide-gray-700 min-h-full w-full">
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="px-3 py-3 text-left text-xs font-medium text-gray-400 uppercase "
                  >
                    Descrição
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3 text-left text-xs font-medium text-gray-400 uppercase "
                  >
                    Data
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3 text-left text-xs font-medium text-gray-400 uppercase "
                  >
                    Categoria
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3 text-left text-xs font-medium text-gray-400 uppercase "
                  >
                    Valor
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3 text-left text-xs font-medium text-gray-400 uppercase "
                  >
                    {""}
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-700">
                {filteredTransactions.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-gray-800">
                    <td className="px-3 py-4 text-sm text-gray-400 white-space-nowrap">
                      <div className="flex items-center">
                        <div className="mr-2">
                          {transaction.type === "income" ? (
                            <ArrowUp className="w-4 h-4 text-green-500" />
                          ) : (
                            <ArrowDown className="w-4 h-4 text-red-600" />
                          )}
                        </div>
                        <span className="text-sm font-medium text-gray-50">
                          {transaction.description}
                        </span>
                      </div>
                    </td>

                    <td className="px-3 py-4 text-sm white-space-nowrap">
                      {formatDate(transaction.date)}
                    </td>

                    <td className="px-3 py-4 text-sm white-space-nowrap">
                      <div className="flex items-center">
                        <div
                          className="h-2 w-2 rounded-full mr-2"
                          style={{
                            backgroundColor: transaction.category.color,
                          }}
                        />
                        <span className="text-sm font-medium text-gray-400">
                          {transaction.category.name}
                        </span>
                      </div>
                    </td>

                    <td className=" px-3 py-4 white-space-nowrap">
                      <span
                        className={` ${
                          transaction.type === "income"
                            ? "text-primary-500"
                            : "text-red-600"
                        }`}
                      >
                        {formatCurrency(transaction.amount)}
                      </span>
                    </td>

                    <td className=" px-3 py-4 white-space-nowrap cursor-pointer">
                      <button
                        type="button"
                        onClick={() => confirmDelete(transaction.id)}
                        className=" text-red-600 hover:text-red-500 rounded-full cursor-pointer"
                        disabled={deleteId === transaction.id}
                      >
                        {deleteId === transaction.id ? (
                          <span className="inline-block w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></span>
                        ) : (
                          <Trash2 className="w-4 h-4 " />
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
};

export default Transactions;
