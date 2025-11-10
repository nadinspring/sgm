import './About.css';

const milestones = [
  {
    year: '2014',
    detail: 'Commissioned the first crushing unit in Karur and began supplying to regional contractors.',
  },
  {
    year: '2016',
    detail: 'Earned PWD – Government of Tamil Nadu approval for bluemetal supplies.',
  },
  {
    year: '2019',
    detail: 'Expanded fleet and logistics network to cover the length and breadth of Tamil Nadu.',
  },
  {
    year: '2023',
    detail: 'Partnered with marquee government and private infrastructure projects across highways, rail, and industrial sectors.',
  },
];

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about__intro">
          <h3>Decade-Long Commitment to Quality Aggregates</h3>
          <p>
            Sri Ganesshmurugan Bluemetal has been the trusted name for premium-grade bluemetals in Tamil Nadu. Our mission is clear:
            <strong> quality in materials that build stronger foundations and safer communities.</strong>
          </p>
        </div>
        <div className="timeline">
          {milestones.map((item) => (
            <div className="timeline__item" key={item.year}>
              <span className="timeline__year">{item.year}</span>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
