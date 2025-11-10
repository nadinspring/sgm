import './Promise.css';

const promises = [
  {
    title: 'World-Class Quality',
    description:
      'Our aggregates meet stringent industry benchmarks, ensuring durability, strength, and performance for every project.',
  },
  {
    title: 'Customer Satisfaction & Consistency',
    description:
      'A dedicated client success team, digital order tracking, and transparent communication at every stage.',
  },
  {
    title: 'Timely Delivery',
    description:
      'A robust fleet and strategic quarry operations guarantee dependable, on-schedule deliveries across Tamil Nadu.',
  },
];

const Promise = () => {
  return (
    <section className="promise" id="promise">
      <div className="container">
        <div className="section-header">
          <h3>Our Promise</h3>
          <p>Delivering aggregates that uphold stronger foundations and safer communities.</p>
        </div>
        <div className="grid promise__grid">
          {promises.map((item) => (
            <article className="promise-card" key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Promise;
