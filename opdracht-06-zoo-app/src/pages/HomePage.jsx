import { useNavigate } from 'react-router';
import data from '../animals.js'
import Animal from "../components/Animal";
import { useState } from "react";

const HomePage = () => {
    const [animals] = useState(data)
  
    const navigate = useNavigate();

    const goToDetail = (animalId) => {
        navigate(`/animals/${animalId}`);
    }

    return ( 

        <main className="home-page">
            <h1>Zoo App</h1>
            <div className="animal-grid">
                {animals.map(animal => (
                    <Animal
                        key={animal.id}
                        animal={animal}
                        onShowDetail={goToDetail}
                    />
                ))}
            </div>
        </main>
     );
}
 
export default HomePage;