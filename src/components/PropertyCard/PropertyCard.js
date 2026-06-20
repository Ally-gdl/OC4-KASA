import { Link } from 'react-router-dom';
import './PropertyCard.scss';

function PropertyCard({ property }) {
  return (
    <Link to={`/property/${property.id}`} className="property-card">

      <div
        className="property-card__image"
        style={{ backgroundImage: `url(${property.cover})` }}
      />

      <p className="property-card__title">{property.title}</p>

    </Link>
  );
}

export default PropertyCard;
