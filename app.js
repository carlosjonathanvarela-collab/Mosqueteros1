class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Algo salió mal</h1>
            <p className="text-gray-600 mb-4">Lo sentimos, ocurrió un error inesperado.</p>
            <button onClick={() => window.location.reload()} className="btn-primary">
              Recargar Página
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  try {
    return (
      <div className="min-h-screen" data-name="app" data-file="app.js">
        <Navbar />
        <Hero />
        <MenuSection />
        <section className="py-20 bg-gradient-to-r from-red-50 to-purple-50">
          <div className="container mx-auto px-4">
            <h2 className="section-title">Ofertas Especiales</h2>
            <p className="section-subtitle">Aprovecha nuestras promociones del día</p>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <OfferCard 
                title="Combo Familiar"
                description="4 platos principales + 4 bebidas + postre"
                price="$599"
                discount="20% OFF"
              />
              <OfferCard 
                title="Menú del Día"
                description="Plato principal + bebida + postre"
                price="$149"
                discount="Especial"
              />
            </div>
          </div>
        </section>
        <Footer />
        <WhatsAppButton />
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);