import logoImage from '../../img/logounmsm.png';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header className='bg-gray-100 flex flex-col md:flex-row justify-between items-center m-5'>
            <div>
                <Link to="/">
                    <img src={logoImage} className="w-32 md:w-56" alt="Logo UNMSM"/>
                </Link>
            </div>
            <div className='px-0 md:px-6'>
                <h1 className='text-2xl mt-4 md:mt-0 md:text-4xl font-bold text-center text-black '>PORTAL DE GESTIÓN DE TESIS</h1>
            </div>
            <div className='w-60'>
            </div>
        </header>
    );
};

export default Header;