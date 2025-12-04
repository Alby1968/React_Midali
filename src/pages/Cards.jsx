import Navbar from '../components/Navbar';
import CardItem from '../components/CardItem';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

function Cards() {
    const cities = useSelector((state) => state.cities.value);
    return (
        <>
            <Navbar />
            <h1 className='text-3xl font-bold mb-10'>
                Pagina con tutte le cards con Link a sottopagina 
            </h1>
            <div className='grid grid-cols-4 gap-5'>
                {cities.map((city) => ( 
                    <Link key={city.id} to={`/cards/${city.id}`}>
                        <CardItem
                            isVisited={city.isVisited}
                            title={city.name}
                            description={city.description}
                            imgUrl={city.imgUrl}
                            >
                        </CardItem>
                    </Link>
                ))}     
            </div>
        </>
    );
}
export default Cards;