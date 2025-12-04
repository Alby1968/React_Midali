import Navbar from '../components/Navbar';
import CardItem from '../components/CardItem';
import { useSelector } from 'react-redux';
import { Outlet, Link } from 'react-router-dom';
function CardsChildren() {
    const cities = useSelector((state) => state.cities.value);
    return (
        <>
            <Navbar />
            <h1 className='text-3xl font-bold mb-10'>
                Pagina CardsChildren
            </h1>
            <div className='grid grid-cols-4 gap-5'>
                {cities.map((city) => ( 
                    <Link key={city.id} to={`/cards-children/${city.id}`}>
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
            <Outlet />    {/* in outlet vengono caricate le sottopagine in questo caso Card */}
        </>
    );
}
export default CardsChildren