function OfferCard({ title, description, price, discount }) {
  try {
    return (
      <div 
        className="card gradient-primary p-8 text-white"
        data-name="offer-card"
        data-file="components/OfferCard.js"
      >
        <div className="absolute top-4 right-4 bg-yellow-400 text-[var(--text-dark)] px-4 py-2 rounded-full font-bold text-sm">
          {discount}
        </div>
        <h3 className="text-3xl font-bold mb-4">{title}</h3>
        <p className="text-lg mb-6 opacity-90">{description}</p>
        <div className="flex items-center justify-between">
          <span className="text-4xl font-bold">{price}</span>
          <button className="px-6 py-3 bg-white text-[var(--primary-color)] rounded-full font-bold hover:scale-105 transition-transform">
            ¡Lo Quiero!
          </button>
        </div>
      </div>
    );
  } catch (error) {
    console.error('OfferCard component error:', error);
    return null;
  }
}