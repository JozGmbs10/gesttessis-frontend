import img_institucional from '../../../img/img-institucional.jpg';
import img_externo from '../../../img/img-externo.jpeg';
import './preregistro.css'
import { Link } from 'react-router-dom';

const Preregistro = () => {

    return (
        <div className="bg-gray-100 flex-1 flex flex-col w-full h-full flex-grow">
            <div className="w-full max-w-md mx-auto">
                <h1 className="text-2xl md:text-3xl font-bold text-center text-black pb-8">REGISTRO</h1>
            </div>
            <div className="grid justify-center justify-items-center
            md:flex md:justify-evenly md:flex-row">
                <Link to="/preregistro/institucional">
                    <div className="card w-72 mod-height-36 bg-base-100 shadow-md shadow-neutral-300 image-full cursor-pointer ease-in-out duration-200 mb-10
                    md:w-80 md-custom-height md:m-5
                    hover:shadow-xl hover:shadow-neutral-300 hover:scale-105">
                        <figure><img src={img_institucional} alt="img1" className='w-full h-full object-cover' /></figure>
                        <div className="card-body justify-center items-center">
                            <h2 className="card-title text-xl md:text-2xl">Institucional</h2>
                        </div>
                    </div>
                </Link>
                <Link to="/preregistro/externo">
                    <div className="card w-72 mod-height-36 bg-base-100 shadow-md shadow-neutral-300 image-full cursor-pointer ease-in-out duration-200 mb-10
                    md:w-80 md-custom-height md:m-5
                    hover:shadow-xl hover:shadow-neutral-300 hover:scale-105" >
                        <figure><img src={img_externo} alt="img2" className='w-full h-full object-cover' /></figure>
                        <div className="card-body justify-center items-center">
                            <h2 className="card-title text-xl md:text-2xl">Externo</h2>
                        </div>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default Preregistro;