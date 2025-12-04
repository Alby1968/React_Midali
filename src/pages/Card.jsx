import Navbar from '../components/Navbar';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';


function Card() {
    const { cardID } = useParams();
    console.log(cardID);

    const cities = useSelector((state) =>     /* ritorna un array con un solo elemento che ha l'id uguale a cardID */
        state.cities.value.filter((city) => city.id == cardID.toString()));

    console.log(cities);
    return (
        <>
            <Navbar />  
            <h1 className='text-3xl font-bold '>{cities[0].name}</h1>
            <div className='flex flex-col p-4'>
                {cities[0].isVisited && (<span className="text-green-500">Visited</span>
                )}
                {!cities[0].isVisited && (<span className="text-red-500">Not Visited</span>
                )}
            </div>
            <img src={cities[0].imgUrl} alt="" className= "rounded-t-md" width="400"/>
            
        </>
    );
}
    export default Card;
