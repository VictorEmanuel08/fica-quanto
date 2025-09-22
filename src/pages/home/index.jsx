// src/pages/home/index.jsx
import { useNavigate } from "react-router-dom";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { useUser } from "../../context/UserContext";
import { Button } from "@/components/ui/button";

export function Home() {
  const { user } = useUser();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      // O UserContext vai detectar a mudança e a PrivateRoute vai te redirecionar para /login
      console.log("Usuário deslogado com sucesso!");
    } catch (error) {
      console.error("Erro ao deslogar:", error);
    }
  };

  // O user pode ser nulo brevemente enquanto o contexto carrega
  if (!user) {
    return <div>Carregando...</div>;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-2xl font-bold mb-4">
        Bem-vindo, {user.displayName || user.email}!
      </h1>
      <p className="mb-6">Seu UID é: {user.uid}</p>
      <Button onClick={handleLogout} variant="destructive">
        Sair
      </Button>
    </div>
  );
}
