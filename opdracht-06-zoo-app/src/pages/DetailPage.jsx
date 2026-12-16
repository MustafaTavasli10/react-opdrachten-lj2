import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import  data  from '../animals.js';

const DetailPage = () => {
  const { animalId } = useParams();
  const navigate = useNavigate();
  const [animals] = useState(data);
  
  const animal = animals.find(a => a.id === Number(animalId));

  if (!animal) {
    return <p>Product niet gevonden!</p>;
  }

  return (
    <main className="detail-page">
      <section className="detail-card">
      <img src={animal.imageUrl} alt="" />
      <h1>{animal.name}</h1>
      <p className="detail-meta">Leefomgeving: {animal.habitat}</p>
      <p className="detail-meta">Dieet: {animal.diet}</p>
      <p className="detail-description">{animal.description}</p>
      <button onClick={() => navigate('/')}>Terug</button>
      </section>
    </main>
  );
};

export default DetailPage;