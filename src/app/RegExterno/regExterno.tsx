import Reg_externo from '../../components/Organism/registroExterno/regExterno';
import Header from '../../components/Atoms/Header';
import Footer from '../../components/Atoms/Footer';
import './regExterno.css';

function App() {

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <Header />
      <Reg_externo />
      <Footer />
    </div>
  );
}

export default App;
