import AboutImage from "../../assets/about.jpg";
import CVProgramador from "../../assets/cv-programador.pdf";
import CVLogistica from "../../assets/cv-logistica.pdf";
import CVReparto from "../../assets/cv-reparto.pdf";
import { HiDownload } from "react-icons/hi";
import data from "./data";
import Card from "../../components/Card";
import "./about.css";

const About = () => {
  return (
    <section id="about" data-aos="fade-in">
      <div className="container about__container">
        <div className="about__left">
          <div className="about__portrait">
            <img src={AboutImage} alt="Foto del perfil" />
          </div>
        </div>
        <div className="about__right">
          <h2>Acerca de mí</h2>
          <div className="about__cards">
            {data.map((item) => (
              <Card key={item.id} className="about__card">
                <span className="about__card-icon">{item.icon}</span>
                <h5>{item.title}</h5>
                <small>{item.desc}</small>
              </Card>
            ))}
          </div>
          <p>
            Hola, soy Cristian Urrea. Tengo un perfil híbrido de logística y programación. Cuento con carnet de carretillero y de
            manipulador de alimentos, permiso B con más de 8 años de antigüedad y formación en Organización del transporte y la
            distribución (COML0209, nivel 3), con prácticas en planificación de rutas y costes de reparto. Además, tengo más de 5
            años de experiencia como Desarrollador Full Stack (PHP/Laravel, JavaScript/TypeScript, Angular, SQL Server) y formación
            en Python y Machine Learning. Actualmente desarrollo y doy soporte en GDR Gestión de Residencias.
          </p>
          <div className="about__cv-buttons">
            <a href={CVProgramador} download="CV_Cristian_Urrea_Programador.pdf" className="btn primary">
              CV Programador <HiDownload />
            </a>
            <a href={CVLogistica} download="CV_Cristian_Urrea_Logistica.pdf" className="btn primary">
              CV Logística <HiDownload />
            </a>
            <a href={CVReparto} download="CV_Cristian_Urrea_Reparto.pdf" className="btn primary">
              CV Reparto <HiDownload />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
