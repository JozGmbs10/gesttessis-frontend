
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--footer-color)] w-full text-white py-1 text-center">
      <p>{currentYear} - SOLRASAN - Todos los derechos reservados</p>
    </footer>
  );
};

export default Footer;