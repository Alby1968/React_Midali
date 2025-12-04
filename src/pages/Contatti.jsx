import Navbar from '../components/Navbar';
import UserCountProva from '../hooks/userCountProva';

function Contatti() {
    UserCountProva();
    return (
        <>
            <Navbar />
            <h1 className='text-3xl font-bold'>Pagina Contatti</h1>
        </>
    );
}

export default Contatti;