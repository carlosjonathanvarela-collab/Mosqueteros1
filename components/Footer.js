function Footer() {
  try {
    return (
      <footer 
        className="bg-[var(--text-dark)] text-white py-12"
        data-name="footer"
        data-file="components/Footer.js"
      >
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-[var(--primary-color)]">Sabor Mexicano</h3>
              <p className="text-gray-300">Auténtica comida mexicana desde 2020</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Horarios</h4>
              <p className="text-gray-300">Lunes - Domingo</p>
              <p className="text-gray-300">9:00 AM - 10:00 PM</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contáctanos</h4>
              <p className="text-gray-300">📍 Av. Principal #123, CDMX</p>
              <p className="text-gray-300">📞 55-1234-5678</p>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Sabor Mexicano. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}