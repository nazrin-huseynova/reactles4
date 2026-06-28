import "./App.css";
import LeftSide from "./LeftSide";
import Form from "./Form";
import {useState} from 'react';
import Cars from './CarList';
function App() {
  const [car, setCar] = useState({});
  const [isSubmit, setSubmit] = useState(false);
  

  const handleButton = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const currentCar = Object.fromEntries(formData);
    setCar(currentCar);
    setSubmit(true);
    alert("your form added... ")
  }

  const [cars, setCars] = useState([]);

  const handleCars = (e) => {
    Cars.sort((a, b) => (b.model === car.model) - (a.model === car.model));
    const sorted = [...Cars].sort((a, b) => {
    return a.vendor.localeCompare(b.vendor); 
  });

    

setCars([...Cars])
     
  };



  return (
    <div className="main-container">
      {isSubmit && <LeftSide sortedCars={cars} />}
      <Form button={handleButton} click={handleCars} />
    </div>
  );
}

export default App;
