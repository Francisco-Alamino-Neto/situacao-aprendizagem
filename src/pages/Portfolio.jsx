import { useEffect, useState } from "react";
import Breadcrumb from "../components/Breadcrumb";

export default function Portfolio() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(res => {
        setData(res.slice(0, 5));
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <Breadcrumb />

      <h2 style={{ padding: "20px 60px" }}>Portfólio</h2>

      {loading && <p>Carregando...</p>}
      {error && <p>Erro ao carregar</p>}

      {data.map(item => (
        <div key={item.id} style={{ padding: "10px 60px" }}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </div>
      ))}
    </div>
  );
}