import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUser } from "../services/users";

export default function Register() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [okMsg, setOkMsg] = useState<string | null>(null);

  const handleSubmit = async () => {
    setErrorMsg(null);
    setOkMsg(null);
    setLoading(true);

    try {
      await createUser({ email, password });
      setOkMsg("Usuário criado. Agora faça login.");
      // redireciona pro login depois de um instante (simples)
      setTimeout(() => navigate("/", { replace: true }), 600);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Erro ao cadastrar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Cadastro</h2>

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
        autoComplete="new-password"
      />

      <br />
      <br />

      <button onClick={handleSubmit} disabled={loading || !email || !password}>
        {loading ? "Cadastrando..." : "Criar conta"}
      </button>

      <p>
        Já tem conta? <Link to="/">Login</Link>
      </p>

      {okMsg && <p style={{ color: "green" }}>{okMsg}</p>}
      {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}
    </div>
  );
}