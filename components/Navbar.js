function Navbar() {
  try {
    const [isScrolled, setIsScrolled] = React.useState(false);

    React.useEffect(() => {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 50);
      };
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    };

    return (
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-lg py-4' : 'bg-transparent py-6'
        }`}
        data-name="navbar"
        data-file="components/Navbar.js"
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          <h1 className={`text-2xl font-bold transition-colors ${
            isScrolled ? 'text-[var(--primary-color)]' : 'text-white text-shadow'
          }`}>
            Sabor Mexicano
          </h1>
          <div className="flex gap-8">
            {['Comida', 'Bebidas', 'Postres'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`font-medium transition-all hover:scale-110 ${
                  isScrolled ? 'text-[var(--text-dark)]' : 'text-white text-shadow'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>
    );
  } catch (error) {
    console.error('Navbar component error:', error);
    return null;
  }
}