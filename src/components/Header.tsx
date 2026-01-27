import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/AuthContext";
import { useState } from "react";
import { Activity, LogIn, LogOut, Menu, X } from "lucide-react";

interface NavLink {
  name: string;
  path: string;
}

const Header = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const { authState, signOut } = useAuth();
  const { pathname } = useLocation();

  const isAuthenticated: boolean = !!authState.user;

  const navLinks: NavLink[] = [
    { name: "DashBoard", path: "/dashboard" },
    { name: "Transações", path: "/transacoes" },
  ];

  const handlesingOut = (): void => {
    setIsOpen(false);
    signOut();
  };

  const ChangeMenu = (): void => {
    setIsOpen(!isOpen);
  };

  const renderAvatar = () => {
    if (!authState.user) return null;

    if (authState.user.photoURL) {
      return (
        <img
          src={authState.user.photoURL}
          alt={`Foto de perfil do(a) ${authState.user.displayName}`}
          className="w-10 h-10 rounded-full border border-gray-700 object-cover"
          // Crucial para fotos do Google/Firebase aparecerem
          referrerPolicy="no-referrer"
        />
      );
    }

    return (
      <div className="w-10 h-10 rounded-full bg-primary-500 flex items-center justify-center text-white font-medium border border-gray-700">
        {authState.user.displayName?.charAt(0).toUpperCase()}
      </div>
    );
  };

  return (
    <header className="bg-gray-900 border-b border-gray-700">
      <div className="container-app">
        <div className="flex items-center justify-between py-4">
          {/* LOGO */}
          <Link
            to="/"
            className="flex gap-2 text-xl text-primary-500 items-center font-bold"
          >
            <Activity className="h-6 w-6" />
            FinCode
          </Link>

          {/* MENU DESKTOP */}
          {isAuthenticated && (
            <nav className="hidden md:flex space-x-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={
                    pathname === link.path
                      ? "text-primary-500 bg-primary-500/10 rounded-md h-10 px-3 py-2"
                      : "text-gray-400 h-10 px-3 py-2 hover:text-primary-500 hover:bg-primary-500/5 rounded-md"
                  }
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          )}

          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  {renderAvatar()}
                  <span className="text-base font-medium">
                    {authState.user?.displayName}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handlesingOut}
                  className="hover:text-white hover:bg-red-600 p-2 rounded-full transition-colors cursor-pointer"
                >
                  <LogOut className="text-gray-300" />
                </button>
              </div>
            ) : (
              <Link to="/login">
                <LogIn className="bg-primary-500 text-gray-900 font-semibold px-5 py-2.5 rounded-xl flex items-center justify-center hover:bg-primary-500 transition-all" />
              </Link>
            )}
          </div>

          {/* MENU MOBILE */}
          <div className="md:hidden flex items-center">
            <button
              type="button"
              className="text-gray-400 p-2 rounded-lg hover:bg-gray-800 transition-colors"
              onClick={ChangeMenu}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE NAV */}
      {isOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800">
          {isAuthenticated ? (
            <>
              <nav className="space-y-1 p-2">
                {navLinks.map((link) => (
                  <Link
                    to={link.path}
                    key={link.path}
                    className={`block p-4 rounded-lg ${
                      pathname === link.path
                        ? "text-primary-500 bg-gray-800 font-medium"
                        : "text-gray-400 hover:bg-gray-800 hover:text-primary-500"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>

              <div className="flex items-center justify-between p-4 border-t border-gray-700">
                <div className="flex items-center space-x-2">
                  {renderAvatar()}
                  <span>{authState.user?.displayName}</span>
                </div>
                <button
                  type="button"
                  onClick={handlesingOut}
                  className="text-gray-400 p-2 rounded-full hover:text-white hover:bg-red-600 transition-colors"
                >
                  <LogOut size={20} />
                </button>
              </div>
            </>
          ) : (
            <div className="p-4">
              <Link
                to="/login"
                className="bg-primary-500 text-gray-800 font-semibold px-5 py-2.5 rounded-xl flex items-center justify-center"
                onClick={() => setIsOpen(false)}
              >
                Entrar
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
