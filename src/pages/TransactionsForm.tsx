import { useEffect, useId, useState, type ChangeEvent } from "react";
import type { TransactionType } from "../types/transactions";
import { getCategories } from "../services/categoryService";
import type { Category } from "../types/category";
import Card from "../components/Card";
import TransactionTypesSelector from "../components/TransactionTypesSelector";
import Input from "../components/Input";
import { Calendar, DollarSign, Tag } from "lucide-react";
import Select from "../components/Select";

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
  const [categories, setCategories] = useState<Category[]>([]);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const formId = useId();

  useEffect(() => {
    const fetchCategories = async (): Promise<void> => {
      const response = await getCategories();
      setCategories(response);
    };

    fetchCategories();
  }, []);

  const filteredCategories = categories.filter(
    (category) => category.type === formData.type
  );

  const handleTransactionType = (itemType: TransactionType) => {
    setFormData((prev) => ({
      ...prev,
      type: itemType,
    }));
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ): void => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {};

  return (
    <div>
      <div>
        <h1>Nova Transação</h1>

        <Card>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor={formId}></label>
              <TransactionTypesSelector
                id={formId}
                value={formData.type}
                onChange={handleTransactionType}
              />
            </div>

            <Input
              label="Descricão"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Ex:Supermercado, Aluguel, etc..."
            />
            <Input
              label="Valor"
              name="amount"
              type="number"
              step="0.01"
              min="0.01"
              value={formData.amount}
              onChange={handleChange}
              placeholder="R$0,00"
              icon={<DollarSign className="w-4 h-4" />}
              required
            />
            <Input
              label="Data"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              icon={<Calendar />}
              required
            />
          </form>
        </Card>

        <Select
          label="Categoria"
          name="category"
          value={formData.category}
          onChange={handleChange}
          icon={<Tag className="w-4 h-4" />}
          required
          options={[
            { value: "", label: "Selecione uma categoria" },
            ...filteredCategories.map((category) => ({
              value: category.id,
              label: category.name,
            })),
          ]}
        />
      </div>
    </div>
  );
};

export default TransactionsForm;
