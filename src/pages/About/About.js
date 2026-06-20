import Banner from '../../components/Banner/Banner';
import Collapse from '../../components/Collapse/Collapse';

import bannerImage from '../../assets/banner_about.png';

import './About.scss';

const collapseData = [
  {
    id: 1,
    title: "Reliability",
    content: "Les annonces postées sur Kasa garantissent une fiabilité totale. Les photos sont conformes aux logements, et toutes les informations sont régulièrement vérifiées par nos équipes."
  },
  {
    id: 2,
    title: "Respect",
    content: "La bienveillance fait partie des valeurs fondatrices de Kasa. Tout comportement discriminatoire ou de perturbation du voisinage entraînera une exclusion de notre plateforme."
  },
  {
    id: 3,
    title: "Service",
    content: "La bienveillance fait partie des valeurs fondatrices de Kasa. Tout comportement discriminatoire ou de perturbation du voisinage entraînera une exclusion de notre plateforme."
  },
  {
    id: 4,
    title: "Security",
    content: "La sécurité est la priorité de Kasa. Aussi bien pour nos hôtes que pour les voyageurs, chaque logement correspond aux critères de sécurité établis par nos services. En laissant une note aussi bien à l'hôte qu'au locataire, cela permet à nos équipes de vérifier que les standards sont bien respectés. Nous organisons également des ateliers sur la sécurité domestique pour nos hôtes."
  }
];

function About() {
  return (
    <main className="about">

      <Banner image={bannerImage} />

      <div className="about__collapses">
        {collapseData.map((item) => (
          <Collapse
            key={item.id}
            title={item.title}
            content={item.content}
          />
        ))}

      </div>
    </main>
  );
}

export default About;
