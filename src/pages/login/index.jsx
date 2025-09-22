// src/pages/login/index.jsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../context/UserContext";

// Componentes UI
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/theme-toggle";

// Nossos novos componentes de página
import { AuthHeader } from "./components/AuthHeader";
import { GoogleLoginButton } from "./components/GoogleLoginButton";
import { EmailLoginForm } from "./components/EmailLoginForm";

export function Login() {
  const { user, isLoading: isLoadingAuth } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoadingAuth && user) {
      navigate("/home");
    }
  }, [user, isLoadingAuth, navigate]);

  if (isLoadingAuth) {
    return (
      <div className="flex h-screen items-center justify-center">
        Carregando...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <AuthHeader />

        <Card>
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-2xl">Entrar</CardTitle>
            <CardDescription>Escolha como deseja fazer login</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <GoogleLoginButton />
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">ou</span>
              </div>
            </div>
            <EmailLoginForm />
          </CardContent>
        </Card>

        <div className="flex justify-center">
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
