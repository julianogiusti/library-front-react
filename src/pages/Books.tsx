import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { clearAccessToken } from "../services/api";
import { listBooks } from "../services/books";
import type { Book } from "../types/book";

export default function Books() {
  const navigate = useNavigate();

  const [items, setItems] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // filtros + paginação
  const [page, setPage] = useState(1);
  const [size] = useState(10);
  const [status, setStatus] = useState("");
  const [author, setAuthor] = useState("");

  const [total, setTotal] = useState(0);

  const load = async () => {
    setLoading(true);
    setErrorMsg(null);

    try {
      const data = await listBooks({
        page,
        size,
        status: status || undefined,
        author: author || undefined,
      });

      setItems(data.items);
      setTotal(data.total);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Erro ao listar books";
      setErrorMsg(msg);

      // se token inválido/expirado você pode fazer logout forçado depois (melhoraremos)
      // por ora, deixa o erro aparecer
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const handleLogout = () => {
    clearAccessToken();
    navigate("/", { replace: true });
  };

  const totalPages = Math.max(1, Math.ceil(total / size));

  return (
    <div>
      <h2>Books</h2>

      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <Link to="/books/new">Novo book</Link>
        <button onClick={handleLogout}>Sair</button>
      </div>

      <hr />

      <h3>Filtros</h3>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <input
          placeholder="Author contém..."
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <input
          placeholder="Status (ex: reading)"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        />

        <button
          onClick={() => {
            setPage(1);
            load();
          }}
          disabled={loading}
        >
          Aplicar
        </button>

        <button
          onClick={() => {
            setAuthor("");
            setStatus("");
            setPage(1);
            // carregar sem filtros
            setTimeout(load, 0);
          }}
          disabled={loading}
        >
          Limpar
        </button>
      </div>

      <hr />

      {loading && <p>Carregando...</p>}
      {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}

      {!loading && !errorMsg && (
        <>
          <p>
            Página {page} de {totalPages} | Total: {total}
          </p>

          <ul>
            {items.map((b) => (
              <li key={b.id}>
                <strong>{b.title}</strong> — {b.author} — {b.status} —{" "}
                <Link to={`/books/${b.id}`}>Editar</Link>
              </li>
            ))}
          </ul>

          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1 || loading}>
              Anterior
            </button>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages || loading}
            >
              Próxima
            </button>
          </div>
        </>
      )}
    </div>
  );
}