import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import logoIcon from "../assets/svg/prof-correa-icon.svg";
import sunIcon from "../assets/svg/sun-icon.svg";
import moonIcon from "../assets/svg/moon-icon.svg";

const flags = {
  br: "https://flagcdn.com/w40/br.png",
  en: "https://flagcdn.com/w40/gb.png",
  es: "https://flagcdn.com/w40/es.png"
};

import "./Header.scss";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("br");

  // DARK MODE
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      setDark(true);
      document.body.classList.add("dark");
    }
  }, []);

  function toggleTheme() {
    const newTheme = !dark;
    setDark(newTheme);

    if (newTheme) {
      document.body.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }

  function changeLang(newLang) {
    setLang(newLang);
    setOpen(false);
  }

  return (
    <header className="header">

      <div className="logo">
        <img className="logo-icon" src={logoIcon} />
        <span>SuporteDeDomingo</span>
      </div>

      <div className="right">

        <nav>
          <Link to="/">Home</Link>
          <Link to="/servicos">Serviços</Link>
          <Link to="/portfolio">Portfólio</Link>
          <Link to="/contato">Contato</Link>
        </nav>

        <div className="controls">

          <div className="lang">
            <img
              src={flags[lang]}
              onClick={() => setOpen(!open)}
            />

            {open && (
              <div className="dropdown">
                <img src={flags.br} onClick={() => changeLang("br")} />
                <img src={flags.en} onClick={() => changeLang("en")} />
                <img src={flags.es} onClick={() => changeLang("es")} />
              </div>
            )}
          </div>

          <div className="divider" />

          <img
            src={sunIcon}
            width={20}
            onClick={toggleTheme}
            style={{ cursor: "pointer" }}
          />
        </div>

      </div>
    </header>
  );
}