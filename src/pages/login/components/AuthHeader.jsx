// src/pages/login/components/AuthHeader.jsx
export function AuthHeader() {
  return (
    <div className="text-center space-y-2">
      <div className="flex items-center justify-center space-x-2">
        <div className="w-auto p-2 bg-primary rounded-lg flex items-center justify-center">
          <span className="text-primary-foreground font-bold text-xl">
            Fica Quanto?
          </span>
        </div>
      </div>
      <p className="text-muted-foreground">Entre na sua conta para continuar</p>
    </div>
  );
}
