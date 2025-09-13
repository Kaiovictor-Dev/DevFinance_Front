import { useId, type InputHTMLAttributes, type ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: ReactNode;
  fullWidth?: boolean;
  label?: string;
  error?: string;
  id?: string;
}

const Input = ({
  icon,
  fullWidth,
  error,
  label,
  id,
  className,
  ...rest
}: InputProps) => {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className={`${fullWidth ? "w-full" : ""} mb-4`}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-gray-50 mb-2"
        >
          {label}
        </label>
      )}

      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 flex items-center pointer-events-none text-gray-400 z-10">
            {icon}
          </div>
        )}

        <input
          id={inputId}
          className={`
            block w-full rounded-xl border transition-all
            ${error ? "border-red-500" : "border-gray-700"}
            bg-gray-800 px-4 py-3 text-sm text-gray-50 
            focus:outline-none focus:ring-2
            ${
              error
                ? "focus:border-red-600 focus:ring-red-600/20"
                : "focus:border-primary-500 focus:ring-primary-500/20"
            }
            ${icon ? "pl-10" : ""}
            ${className || ""}
          `}
          {...rest}
        />
      </div>

      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};

export default Input;
