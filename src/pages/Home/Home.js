import Banner from '../../components/Banner/Banner';
import PropertyCard from '../../components/PropertyCard/PropertyCard';

import bannerImage from '../../assets/banner_home.png';

import properties from '../../data/properties';

import './Home.scss';

function Home() {
  return (
    <main className="home">

      <Banner
        image={bannerImage}
        title="At home, everywhere, and anywhere"
      />

      <div className="home__gallery">

        {properties.map((property) => (
          <PropertyCard
            key={property.id}      
            property={property}     
          />
        ))}

      </div>
    </main>
  );
}

export default Home;
