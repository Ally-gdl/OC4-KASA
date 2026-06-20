import { useParams, Navigate } from 'react-router-dom';

import Slideshow from '../../components/Slideshow/Slideshow';
import Collapse from '../../components/Collapse/Collapse';

import properties from '../../data/properties';

import './PropertyPage.scss';

function PropertyPage() {

  const { id } = useParams();
  const property = properties.find((p) => p.id === id);

  if (!property) {
    return <Navigate to="/404" replace />;
  }

  const rating = parseInt(property.rating); 

  const stars = Array(5).fill(null);

  return (
    <main className="property-page">

      <Slideshow pictures={property.pictures} />

      <div className="property-page__info">

        <div className="property-page__left">

          <h1 className="property-page__title">{property.title}</h1>

          <p className="property-page__location">{property.location}</p>

          <div className="property-page__tags">
            {property.tags.map((tag) => (
              <span key={tag} className="property-page__tag">
                {tag}
              </span>
            ))}
          </div>
          <div className="property-page__collapses">

            <Collapse
              title="Description"
              content={property.description}
            />

            <Collapse
              title="Amenities"
              content={property.equipments.join('\n')}
            />

          </div>
        </div>

        <div className="property-page__right">
          <div className="property-page__host">
            <p className="property-page__host-name">{property.host.name}</p>
            <img
              src={property.host.picture}
              alt={property.host.name}
              className="property-page__host-avatar"
            />
          </div>
          <div className="property-page__stars">
            {stars.map((_, index) => (
              <span
                key={index}
                className={`property-page__star ${
                  index < rating
                    ? 'property-page__star--filled' 
                    : 'property-page__star--empty'   
                }`}
              >
                {index < rating ? '★' : '☆'}
              </span>
            ))}
          </div>

        </div>
      </div>

    </main>
  );
}

export default PropertyPage;
