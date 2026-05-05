import { Link } from "react-router-dom";
import "./Header.scss";

export default function Header() {
  return (
    <header className="header">
      <h1>SituacaoDeAprendizagem</h1>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/servicos">Serviços</Link>
        <Link to="/portfolio">Portfólio</Link>
        <Link to="/contato">Contato</Link>
      </nav>
    </header>
  );
}