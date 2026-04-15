import { useState } from 'react';

function CarForm({ onAddCar }) {
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    year: '',
    price: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.brand || !formData.model || !formData.year || !formData.price) {
      alert('Täytä kaikki kentät');
      return;
    }

    onAddCar({
      ...formData,
      year: Number(formData.year),
      price: Number(formData.price),
    });

    setFormData({
      brand: '',
      model: '',
      year: '',
      price: '',
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px', background: 'white', padding: '20px' }}>
      <h2>Lisää uusi auto</h2>

      <div style={{ display: 'grid', gap: '10px', maxWidth: '400px' }}>
        <input
          type="text"
          name="brand"
          placeholder="Merkki"
          value={formData.brand}
          onChange={handleChange}
        />

        <input
          type="text"
          name="model"
          placeholder="Malli"
          value={formData.model}
          onChange={handleChange}
        />

        <input
          type="number"
          name="year"
          placeholder="Vuosi"
          value={formData.year}
          onChange={handleChange}
        />

        <input
          type="number"
          name="price"
          placeholder="Hinta"
          value={formData.price}
          onChange={handleChange}
        />

        <button type="submit">Tallenna auto</button>
      </div>
    </form>
  );
}

export default CarForm;