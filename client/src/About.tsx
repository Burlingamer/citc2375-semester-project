export default function About() {
  return (
    <main className="about-content">
      <h1>About</h1>
      <p>
        This is the InfraClicker about page. It is my CITC 2375 Semester Project. It
        is a clicker game that will eventually have many upgrade options, progression
        mechanics, and a store. Overall, for the reasons of this project, it is a
        game that focuses on a collection of generators, upgrades, and other
        progression items.
      </p>

      <section className="data-summary">
        <h2>Initial Infrastructure Specifications</h2>
        <table className="stats-table">
          <caption>Base stats for starter items</caption>
          <thead>
            <tr>
              <th scope="col">Item Name</th>
              <th scope="col">Category</th>
              <th scope="col">Base Cost</th>
              <th scope="col">Base Yield</th>
              <th scope="col">Cycle Time</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Starter Clicker</th>
              <td>Generator</td>
              <td>10 Units</td>
              <td>1 Unit</td>
              <td>1.0s</td>
            </tr>
            <tr>
              <th scope="row">AutoClicker</th>
              <td>Generator</td>
              <td>20 Units</td>
              <td>1 Unit</td>
              <td>5.0s</td>
            </tr>
            <tr>
              <th scope="row">Overclock</th>
              <td>Consumable</td>
              <td>50 Units</td>
              <td>2x Multiplier</td>
              <td>10.0s</td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
  );
}
