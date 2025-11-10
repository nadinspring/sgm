import './Clients.css';
import { governmentClients, privateClients } from '../data/clients.js';

const Clients = () => {
  return (
    <section className="clients" id="clients">
      <div className="container">
        <div className="section-header">
          <h3>Trusted by Government & Private Leaders</h3>
          <p>
            Our aggregates shape highways, railways, power infrastructure, education campuses, and large-scale industrial developments across Tamil Nadu.
          </p>
        </div>
        <div className="clients__grid">
          <article className="clients__column">
            <h4>Government Clients</h4>
            <ul>
              {governmentClients.map((client) => (
                <li key={client}>{client}</li>
              ))}
            </ul>
          </article>
          <article className="clients__column">
            <h4>Private Clients</h4>
            <ul>
              {privateClients.map((client) => (
                <li key={client}>{client}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Clients;
