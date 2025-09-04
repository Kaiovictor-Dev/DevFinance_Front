import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header>
      <div>
        <h1>DevFinance</h1>
        <Link to={"/transacoes"}>Transações</Link>
      </div>
    </header>
  );
};

export default Header;
