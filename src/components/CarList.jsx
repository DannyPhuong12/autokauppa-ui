function CarList({ cars }) {
  return (
    <div>
      <h2>Autot</h2>

      {cars.length === 0 ? (
        <p>Ei autoja näytettäväksi.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Merkki</th>
              <th>Malli</th>
              <th>Vuosi</th>
              <th>Hinta</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((car) => (
              <tr key={car.id}>
                <td>{car.brand}</td>
                <td>{car.model}</td>
                <td>{car.year}</td>
                <td>{car.price} €</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default CarList;