import { useEffect, useId, useState } from "react";
import type { TransactionType } from "../types/transactions";
import { getCategories } from "../services/categoryService";
import type { Category } from "../types/category";
import Card from "../components/Card";
import TransactionTypesSelector from "../components/TransactionTypesSelector";

interface FormData {
  description: string;
  amount: number;
  date: string;
  category: string;
  type: TransactionType;
}

const initialFormData: FormData = {
  description: "",
  amount: 0,
  date: "",
  category: "",
  type: "expense",
};

const TransactionsForm = () => {
  const [catergories, setCategories] = useState<Category[]>([]);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const formId = useId();

  useEffect(() => {
    const fetchCategories = async (): Promise<void> => {
      const response = await getCategories();
      setCategories(response);
    };

    fetchCategories();
  }, []);

  const handleTransactionType = (itemType: TransactionType) => {
    setFormData((prev) => ({
      ...prev,
      type: itemType,
    }));
  };

  const handleSubmit = () => {};

  return (
    <div>
      <div>
        <h1>Nova Transação</h1>

        <Card>
          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor={formId}></label>
              <TransactionTypesSelector
                id={formId}
                value={formData.type}
                onChange={handleTransactionType}
              />
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default TransactionsForm;
