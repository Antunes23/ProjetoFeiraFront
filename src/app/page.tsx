"use client";

import Link from "next/link";
import { useLogin } from "./hooks/useLogin";
import { useRouter } from "next/navigation"; // importa o hook de navegação

export default function Home() {
  const { form, handleChange, handleLogin } = useLogin();
  const router = useRouter(); // inicializa o router

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const sucesso = await handleLogin(); // executa o login (ajuste conforme sua lógica)
    if (sucesso) {
      router.push("/dashboard/painelControle"); // redireciona após login bem-sucedido
    } else {
      alert("Usuário ou senha inválidos!");
    }
  };

  return (
    <main className="page-login">
      <div className="login-container">
        <h1><b>ENTRAR</b></h1>

        <form onSubmit={handleSubmit} className="login-form">
          <div>
            <input
              type="text"
              name="name"
              placeholder="Usuário"
              value={form.name}
              onChange={handleChange}
              className="login-input"
            />
          </div>

          <div>
            <input
              type="password"
              name="password"
              placeholder="Senha"
              value={form.password}
              onChange={handleChange}
              className="login-input"
            />
          </div>

          <button type="submit" className="login-button">
            Entrar
          </button>
        </form>

        <div className="register-link">
          <Link href="/registro" className="link">
            Não tem uma conta? Cadastre-se
          </Link>
        </div>
      </div>
    </main>
  );
}
