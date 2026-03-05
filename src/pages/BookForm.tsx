import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { createBook, getBook, updateBook } from "../services/books";

export default function BookForm() {
  const navigate = useNavigate();
  const params = useParams();

  const bookId = params.id ? Number(params.id) : null;
  const isEdit = Boolean(bookId);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isEdit || !bookId) return;

    const load = async () => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const b = await getBook(bookId);
        setTitle(b.title ?? "");
        setAuthor(b.author ?? "");
        setStatus(b.status ?? "");
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : "Erro ao carregar book");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [isEdit, bookId]);

  const handleSubmit = async () => {
    setLoading(true);
    setErrorMsg(null);

    try {
      if (isEdit && bookId) {
        await updateBook(bookId, { title, author, status });
      } else {
        await createBook({ title, author, status });
      }

      navigate("/books");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Erro ao salvar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>{isEdit ? "Editar book" : "Novo book"}</h2>

      <p>
        <Link to="/books">← Voltar</Link>
      </p>

      {loading && <p>Carregando...</p>}
      {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}

      <div>
        <input
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br />
        <br />
        <input
          placeholder="Autor"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <br />
        <br />
        <input
          placeholder="Status (ex: reading)"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        />
        <br />
        <br />

        <button
          onClick={handleSubmit}
          disabled={loading || !title || !author || !status}
        >
          {loading ? "Salvando..." : "Salvar"}
        </button>
      </div>
    </div>
  );
}