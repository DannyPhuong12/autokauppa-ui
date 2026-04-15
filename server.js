import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());

let cars = [
  { id: 1, brand: 'Toyota', model: 'Corolla', year: 2020, price: 19500 },
  { id: 2, brand: 'BMW', model: '320', year: 2018, price: 22000 }
];

app.get('/cars', (req, res) => {
  res.json(cars);
});

app.post('/cars', (req, res) => {
  console.log('POST body:', req.body);

  const newCar = {
    id: Date.now(),
    brand: req.body.brand,
    model: req.body.model,
    year: Number(req.body.year),
    price: Number(req.body.price),
  };

  cars.push(newCar);
  res.status(201).json(newCar);
});

app.put('/cars/:id', (req, res) => {
  const id = Number(req.params.id);

  cars = cars.map((car) =>
    car.id === id
      ? {
          ...car,
          brand: req.body.brand,
          model: req.body.model,
          year: Number(req.body.year),
          price: Number(req.body.price),
        }
      : car
  );

  res.json({ message: 'updated' });
});

app.delete('/cars/:id', (req, res) => {
  const id = Number(req.params.id);
  cars = cars.filter((car) => car.id !== id);
  res.json({ message: 'deleted' });
});

app.listen(3000, () => {
  console.log('Backend running on http://localhost:3000');
});