const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-gray-800 border-t border-gray-700 py-4 ">
      <div className="container-app">
        <p className="text-sm text-gray-400 text-center">
          FinCode {currentYear} - Desenvolvido por <strong>Kaio Victor.</strong>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
