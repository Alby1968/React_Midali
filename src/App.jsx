import './App.css';
import Card from './components/CardItem';
import CardForm from './components/CardForm';
import Example from './components/Example';
import {useSelector}  from 'react-redux'; 
import Navbar from './components/Navbar';


function App() {

  const cities = useSelector((state) => state.cities.value)


  return (
    <>
      <Navbar />
      <Example  />
      <CardForm />

    </>
  );
}
export default App;
