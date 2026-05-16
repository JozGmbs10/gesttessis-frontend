//import { useState } from 'react'
import Registro from '../../components/Organism/register/register';
import Header from '../../components/Atoms/Header';
import Footer from '../../components/Atoms/Footer';
const App = () => {
  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <Header />
      <Registro />
      <Footer />
    </div>
  );

};

export default App;
