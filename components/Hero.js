function Hero() {
  try {
    return (
      <section 
        className="relative h-screen flex items-center justify-center text-white"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=1600&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
        data-name="hero"
        data-file="components/Hero.js"
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-shadow">
            Sabores Auténticos de México
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-shadow max-w-2xl mx-auto">
            Disfruta de la mejor comida tradicional mexicana preparada con amor y pasión
          </p>
          <button 
            onClick={() => document.getElementById('comida').scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary text-lg"
          >
            Ver Menú
          </button>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}