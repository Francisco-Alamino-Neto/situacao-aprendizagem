import "./Footer.scss";
import logoIcon from "../assets/svg/prof-correa-icon.svg";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* LOGO + DESCRIÇÃO */}
        <div className="footer-brand">
          <div className="logo">
            <img src={logoIcon} alt="logo" />
            <span>SuporteDeDomingo</span>
          </div>

          <p>
            Soluções em tecnologia, design e estratégia para empresas que querem crescer.
          </p>
        </div>

        {/* LINKS */}
        <div className="footer-links">
          <h4>Navegação</h4>
          <a href="/">Home</a>
          <a href="/portfolio">Portfólio</a>
        </div>

        {/* CONTATO */}
        <div className="footer-contact">
          <h4>Contato</h4>
          <p>Email: contato@suporte.com</p>
          <p>São Paulo - SP</p>
        </div>

        {/* REDES */}
        <div className="footer-social">
          <h4>Redes</h4>
          <a href="https://linkedin.com" target="_blank">LinkedIn</a>
          <a href="https://github.com" target="_blank">GitHub</a>
          <a href="https://instagram.com" target="_blank">Instagram</a>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        <p>© 2026 SuporteDeDomingo. Todos os direitos reservados.</p>
      </div>

    </footer>
  );
}