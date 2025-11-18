function MenuCard({ name, price, image }) {
  try {
    return (
      <div className="card" data-name="menu-card" data-file="components/MenuCard.js">
        <div className="h-48 overflow-hidden">
          <img 
            src={image} 
            alt={name}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
          />
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold mb-2 text-[var(--text-dark)]">{name}</h3>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-[var(--primary-color)]">${price}</span>
            <button className="btn-secondary text-sm">
              Ordenar Ahora
            </button>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('MenuCard component error:', error);
    return null;
  }
}