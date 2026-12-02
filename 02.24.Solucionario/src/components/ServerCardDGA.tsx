import "./ServerCard.css";
export default function ServerCard() {


const serverMetrics = {
  so: String,
  cpuUsage: String + "%",
  ramUsage: String + " GB",
};
  return (
    <header className="card-container">
      <article className="card-wrapper">
        <div className="card-header-box title-container">
            <h3 >{serverMetrics.so}</h3>
          </div>
          <div className="status-container">
            <div className="status-text">Operativo</div>
          </div>
        
      <section className="card-body-box">
        <div className="metrics-row">
          <div className="metric-col">
              <section className="metric-label">CPU</section>
              <section className="metric-value">{serverMetrics.cpuUsage}</section>
          </div>
            <div className="metric-col">
              <section className="metric-label">RAM</section>
              <section className="metric-value">{serverMetrics.ramUsage}</section>
            </div>
        </div>
        </section>
      </article>
    </header>
  );
}


