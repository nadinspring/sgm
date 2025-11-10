import './Leadership.css';

const leaders = [
  {
    name: 'Mr. Gunasekaran M',
    role: 'Founder & Managing Director',
    description:
      'Visionary leader who established Sri Ganesshmurugan Bluemetal with a focus on uncompromised quality and community-focused growth.',
  },
  {
    name: 'Mr. Aravinth G',
    role: 'Director',
    description:
      'Heads operations, technology integration, and logistics, ensuring seamless delivery experiences for clients across Tamil Nadu.',
  },
];

const Leadership = () => {
  return (
    <section className="leadership" id="leadership">
      <div className="container">
        <div className="section-header">
          <h3>Leadership Team</h3>
          <p>
            Experienced leadership that steers our 300+ member workforce with a unified mission—deliver
            bluemetal materials that empower safer, stronger infrastructure.
          </p>
        </div>
        <div className="grid leadership__grid">
          {leaders.map((leader) => (
            <article className="leader-card" key={leader.name}>
              <h4>{leader.name}</h4>
              <span className="leader-role">{leader.role}</span>
              <p>{leader.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Leadership;
