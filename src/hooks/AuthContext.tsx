import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { AuthState } from "../types/auth";
import { firebaseAuth, googleAuthProvider } from "../config/firebase";
import {
  /*   getRedirectResult, */
  onAuthStateChanged,
  signOut as firebaseSignOut,
  signInWithPopup,
} from "firebase/auth";

interface AuthContextProps {
  authState: AuthState;
  signWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    error: null,
    loading: true,
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      firebaseAuth,
      (user) => {
        console.log("✅Usuário logado ", user);
        if (user) {
          setAuthState({
            user: {
              uid: user.uid,
              displayName: user.displayName,
              email: user.email,
              photoURL: user.photoURL,
            },
            error: null,
            loading: false,
          });
        } else {
          setAuthState({
            user: null,
            error: null,
            loading: false,
          });
        }
      },
      (error) => {
        console.error("Erro ao verificar o estado de autenticação:", error);
        setAuthState({
          user: null,
          error: error.message,
          loading: false,
        });
      }
    );

    /*  getRedirectResult(firebaseAuth)
      .then((result) => {
        if (result?.user) {
          console.log("Usuário logado via getRedirectResult:", result.user);
          setAuthState({
            user: {
              uid: result.user.uid,
              displayName: result.user.displayName,
              email: result.user.email,
              photoURL: result.user.photoURL,
            },
            error: null,
            loading: false,
          });
        }
      })
      .catch((error) => {
        console.error(
          "Erro ao recuperar resultado do login com redirect:",
          error
        );
        setAuthState({
          user: null,
          error: "Erro no sistema",
          loading: false,
        });
      });
 */
    return () => unsubscribe();
  }, []);

  const signWithGoogle = async (): Promise<void> => {
    setAuthState((prev) => ({
      ...prev,
      loading: true,
    }));

    try {
      await signInWithPopup(firebaseAuth, googleAuthProvider);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Erro ao tentar logar";

      setAuthState((prev) => ({
        ...prev,
        error: message,
        loading: false,
      }));
    }
  };

  const signOut = async (): Promise<void> => {
    setAuthState((prev) => ({
      ...prev,
      loading: true,
    }));

    try {
      await firebaseSignOut(firebaseAuth);
      /*  setAuthState({
        user: null,
        error: null,
        loading: false,
      }); */
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Erro ao tentar logar";
      setAuthState((prev) => ({
        ...prev,
        error: message,
        loading: false,
      }));
    }
  };

  return (
    <AuthContext.Provider value={{ authState, signWithGoogle, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider");
  }
  return context;
};

export default AuthProvider;
