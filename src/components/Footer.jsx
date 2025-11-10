import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer__content">
        <div>
          <h4>Sri Ganesshmurugan Bluemetal</h4>
          <p>Karur, Tamil Nadu · PWD – Government of Tamil Nadu Approved</p>
        </div>
        <div className="footer__cta">
          <a className="btn" href="tel:+919087737162">
            Call +91 90877 37162
          </a>
          <span>© {new Date().getFullYear()} All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
