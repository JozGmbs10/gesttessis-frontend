import { Footer } from 'react-daisyui';
import Preregistro from '../../components/Organism/preregistro/preregistro';
import Header from '../../components/Atoms/Header';
import './preregistro.css';

function App() {
  return (
    <div className="h-screen w-screen flex flex-col bg-gray-100 ">
      <Header />
      <Preregistro />
      <Footer />
    </div>
  );
}

export default App;
