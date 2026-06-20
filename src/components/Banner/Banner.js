import './Banner.scss';

function Banner({ image, title }) {
  return (
    <div
      className={`banner ${title ? 'banner--with-title' : ''}`}
      style={{ backgroundImage: `url(${image})` }}
    >
      {title && <p className="banner__title">{title}</p>}
    </div>
  );
}

export default Banner;
