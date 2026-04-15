import { useEffect, useState } from 'react';
import { getCars, addCar } from './services/carService';
import CarList from './components/CarList';
import SearchBar from './components/SearchBar';
import CarForm from './components/CarForm';

function App() {
  const [cars, setCars] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('');

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const response = await getCars();
      console.log('GET /cars:', response.data);
      setCars(response.data);
    } catch (error) {
      console.error('Virhe autojen haussa:', error);
    }
  };

  const handleAddCar = async (newCar) => {
    console.log('LÄHETETÄÄN:', newCar);

    try {
      const response = await addCar(newCar);
      console.log('POST /cars vastaus:', response.data);
      await fetchCars();
    } catch (error) {
      console.error('Virhe auton lisäyksessä:', error);
    }
  };

  const filteredCars = [...cars]
    .filter((car) => {
      const text = `${car.brand} ${car.model}`.toLowerCase();
      return text.includes(searchTerm.toLowerCase());
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'year-asc') return a.year - b.year;
      if (sortBy === 'year-desc') return b.year - a.year;
      return 0;
    });

  return (
    <div style={{ padding: '20px' }}>
      <h1>Autokaupan hallinta</h1>

      <CarForm onAddCar={handleAddCar} />

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      <CarList cars={filteredCars} />
    </div>
  );
}

export default App;