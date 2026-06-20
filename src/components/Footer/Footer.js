import logoFooter from '../../assets/logo_footer.png';

import './Footer.scss';

function Footer() {
  return (
    <footer className="footer">
      <img src={logoFooter} alt="Kasa" className="footer__logo" />

      <p className="footer__copyright">© 2020 Kasa. All rights reserved</p>

    </footer>
  );
}

export default Footer;
