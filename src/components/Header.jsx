import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container header__content">
        <div className="branding">
          <span className="badge">PWD Approved</span>
          <h1>Sri Ganesshmurugan Bluemetal</h1>
          <p>Trusted aggregates partner for infrastructure across Tamil Nadu</p>
        </div>
        <div className="contact-block">
          <a className="contact-link" href="tel:+919087737162">📞 90877 37162</a>
          <a className="contact-link" href="mailto:ganeshmurugankarur@gmail.com">
            ✉️ ganeshmurugankarur@gmail.com
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
