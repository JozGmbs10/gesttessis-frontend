/*import UserHeader from '../../components/Atoms/userHeader/userHeader';
import UserMenu from '../../components/Atoms/userMenu/userMenu';
import Footer from '../../components/Atoms/footer/footer'

import {useState, useEffect} from 'react';

function App() {
  //const [menuExpanded, setMenuExpanded] = useState(true);
  const [menuExpanded, setMenuExpanded] = useState(window.innerWidth >= 1024);
  
  useEffect(() => {
    const handleResize = () => {
      setMenuExpanded(window.innerWidth >= 1024);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  const handleMenuToggle = () => {
    setMenuExpanded(!menuExpanded);
  };

  return (
    <div className="app-container min-h-screen bg-white">
        <UserHeader user="https://daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg" 
                    userName="usuario"
                    onMenuToggle={handleMenuToggle} />
        {menuExpanded && <UserMenu userType="profesor" onMenuClick={() => {}} />}
      <Footer />
    </div>
  )
}


export default App;*/
