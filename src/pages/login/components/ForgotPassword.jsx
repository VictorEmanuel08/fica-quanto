// src/pages/login/components/ForgotPassword.jsx

import { useState } from "react";
import { auth } from "@/lib/firebase"; // Importe a instância do auth
import { sendPasswordResetEmail } from "firebase/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, CheckCircle, Loader2, Mail } from "lucide-react";

// Importações do Dialog
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Link } from "react-router-dom";

export function ForgotPassword({ isOpen, setIsOpen }) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    setMessage("");

    try {
      // Validação do formato do e-mail
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        setError("Por favor, insira um e-mail válido.");
        setIsSubmitting(false);
        return;
      }

      await sendPasswordResetEmail(auth, email);
      setMessage(
        "E-mail de redefinição enviado! Verifique sua caixa de entrada."
      );
      setTimeout(() => setMessage(""), 5000);
    } catch (err) {
      if (
        err.code === "auth/missing-email" ||
        err.code === "auth/user-not-found"
      ) {
        setError("Nenhuma conta encontrada com este e-mail.");
      } else {
        setError("Ocorreu um erro ao enviar o e-mail.");
      }
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Limpa o estado quando o modal é fechado
  const handleOpenChange = (open) => {
    if (!open) {
      setEmail("");
      setMessage("");
      setError("");
    }
    setIsOpen(open);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Redefinir Senha</DialogTitle>
          <DialogDescription>
            Digite seu e-mail e enviaremos um link para você voltar a acessar
            sua conta.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          {/* E-MAIL */}
          <div className="space-y-2">
            <Label htmlFor="email-reset">E-mail</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="email-reset"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10"
                required
              />
            </div>
          </div>
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {message ? (
            <Alert
              variant="success"
              className="border-green-500 text-green-700"
            >
              <CheckCircle className="h-4 w-4" />
              <AlertDescription>{message}</AlertDescription>
            </Alert>
          ) : (
            <DialogFooter>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  "Enviar E-link de redefinição"
                )}
              </Button>
            </DialogFooter>
          )}
        </form>
        <p>
          Lembrou?{" "}
          <button
            type="button"
            onClick={() => handleOpenChange(false)}
            className="cursor-pointer text-primary hover:underline"
          >
            Faça login
          </button>{" "}
        </p>
      </DialogContent>
    </Dialog>
  );
}
