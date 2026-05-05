
import "./Home.scss";
import githubIcon from "../assets/svg/github-icon.svg";
import linkedinIcon from "../assets/svg/linkedin-icon.svg";
import InstagramCarousel from "../components/InstagramCarousel";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="home">

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Estratégia que <span>impacta</span><br />
            Design que <span>transforma</span>
          </h1>

          <p>
            Branding e tecnologia para empresas que querem crescer.
          </p>

          <button>Ver projetos →</button>
        </div>

        <div className="hero-visual" />
      </section>

      {/* SOCIAL */}
      <section className="social">
        <div className="social-card linkedin"><img src={linkedinIcon} alt="" /></div>
        <div className="social-card github"><img src={githubIcon} alt="" /></div>
      </section>

      {/* SERVIÇOS */}
      <section className="services">
        <div className="card">
          <h3>Estratégia</h3>
          <p>Posicionamento e crescimento de marca.</p>
        </div>

        <div className="card">
          <h3>Identidade</h3>
          <p>Design visual consistente.</p>
        </div>

        <div className="card">
          <h3>Digital</h3>
          <p>Experiências modernas.</p>
        </div>

        <div className="card">
          <h3>Conteúdo</h3>
          <p>Comunicação estratégica.</p>
        </div>
      </section>

      {/* CARROSSEL */}
      <InstagramCarousel />

      <Footer />
    </div>
  );
}