import './Capabilities.css';

const capabilities = [
  {
    title: 'Modern Crushing Infrastructure',
    description:
      'High-capacity crushers, automated screening, and advanced quality monitoring to deliver consistent gradation.',
  },
  {
    title: 'Integrated Logistics Network',
    description:
      'Dedicated fleet with GPS tracking and experienced drivers to service large-scale projects across Tamil Nadu.',
  },
  {
    title: 'Sustainable Quarry Operations',
    description:
      'Responsible mining practices, dust suppression systems, and energy-efficient processes reduce environmental impact.',
  },
  {
    title: 'Comprehensive Product Range',
    description:
      'From 6mm to 60mm aggregates, M-sand, and dust—engineered to meet highway, rail, industrial, and housing needs.',
  },
];

const Capabilities = () => {
  return (
    <section className="capabilities" id="capabilities">
      <div className="container">
        <div className="section-header">
          <h3>Capabilities that Scale with Your Project</h3>
          <p>
            Equipped with state-of-the-art machinery and seasoned professionals, we deliver repeatable quality at any volume.
          </p>
        </div>
        <div className="grid capabilities__grid">
          {capabilities.map((item) => (
            <article className="capability-card" key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
