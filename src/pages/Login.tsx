import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../services/auth";

export default function Login() {
  const [email, setEmail] = useState(""); // vai como "username"
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const navigate = useNavigate();

  const handleSubmit = async () => {
    setErrorMsg(null);
    setLoading(true);

    try {
      await login(email, password);
      navigate("/books");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Erro ao logar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        autoComplete="username"
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Senha"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        autoComplete="current-password"
      />

      <br />
      <br />

      <button onClick={handleSubmit} disabled={loading || !email || !password}>
        {loading ? "Entrando..." : "Entrar"}
      </button>

      <p>
        Não tem conta? <Link to="/register">Cadastrar</Link>
      </p>

      {errorMsg && (
        <p style={{ color: "red" }}>
          {errorMsg}
        </p>
      )}
    </div>
  );
}