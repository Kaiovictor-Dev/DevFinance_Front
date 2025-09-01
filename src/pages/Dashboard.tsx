import { useEffect, useState } from "react";
import MonthYearSelect from "../components/MonthYearSelect";
import { getTransactions } from "../services/transactionService";

const Dashboard = () => {
  const currentDate = new Date();
  const [year, setYear] = useState<number>(currentDate.getFullYear());
  const [month, setMonth] = useState(currentDate.getMonth() + 1);

  useEffect(() => {
    async function getTransactionsUser() {
      const response = await getTransactions({
        categoryId: "68a62f9de1ad4be3ad5993dd",
      });

      console.log(response);
    }

    getTransactionsUser();
  }, []);

  return (
    <div className="container-app py-6">
      <div className="flex flex-col md:flex-row items-center justify-between md:itens-center mb-6">
        <h1 className="text-2xl font-bold mb-4 md:mb-0">Dashboard</h1>

        <MonthYearSelect
          month={month}
          onMonthChange={setMonth}
          year={year}
          onYearChange={setYear}
        />
      </div>
    </div>
  );
};

export default Dashboard;
