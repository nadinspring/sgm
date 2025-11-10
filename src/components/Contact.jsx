import './Contact.css';

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="container contact__layout">
        <div className="contact__info">
          <h3>Connect with Us</h3>
          <p>
            Partner with Sri Ganesshmurugan Bluemetal for consistent, high-grade aggregates and end-to-end delivery support across Tamil Nadu.
          </p>
          <div className="contact__grid">
            <div>
              <span className="label">Phone</span>
              <a href="tel:+919087737162">+91 90877 37162</a>
            </div>
            <div>
              <span className="label">Email</span>
              <a href="mailto:ganeshmurugankarur@gmail.com">ganeshmurugankarur@gmail.com</a>
            </div>
            <div>
              <span className="label">Address</span>
              <p className="address">
                Sri Ganesshmurugan Bluemetal<br />
                Karur, Tamil Nadu, India
              </p>
            </div>
            <div>
              <span className="label">Operating Hours</span>
              <p className="address">Monday – Saturday, 8 AM to 8 PM</p>
            </div>
          </div>
        </div>
        <div className="contact__map">
          <iframe
            title="Sri Ganesshmurugan Bluemetal Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3914.142410668151!2d78.06074837607484!3d10.939045789208007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baa2f3f6a6b8e13%3A0x152bdd02e5340eb6!2sSri%20Ganesshmurugan%20Blue%20Metals!5e0!3m2!1sen!2sin!4v1730764800000!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;
