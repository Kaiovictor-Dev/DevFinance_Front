import type { TransactionType } from "../types/transactions";

interface TransactionTypesSelectorProps {
  value: TransactionType;
  id?: string;
  onChange: (type: TransactionType) => void;
}

const TransactionTypesSelector = ({
  value,
  onChange,
  id,
}: TransactionTypesSelectorProps) => {
  const transactionTypesButtons = [
    {
      type: "expense" as TransactionType,
      label: "Despesa",
      activeClasses:
        "bg-red-500 text-red-800 border-red-500 border font-medium ",
      inactiveClasses:
        "bg-transparent border-red-300 text-red-500 hover:bg-red-50",
    },
    {
      type: "income" as TransactionType,
      label: "Receita",
      activeClasses: "bg-green-100 border-green-00 text-green-800 font-medium",
      inactiveClasses:
        "bg-transparent border-green-300 text-green-500 hover:bg-green-50",
    },
  ];

  return (
    <fieldset id={id} className="grid grid-cols-2 gap-4">
      <legend>Tipos de transações</legend>

      {transactionTypesButtons.map((item) => (
        <button
          key={item.type}
          type="button"
          onClick={() => onChange(item.type)}
          className={`cursor-pointer flex items-center justify-center border rounded-md py-2 px-4 transition-all 
           ${value === item.type ? item.activeClasses : item.inactiveClasses}
          
          `}
        >
          {item.label}
        </button>
      ))}
    </fieldset>
  );
};

export default TransactionTypesSelector;
