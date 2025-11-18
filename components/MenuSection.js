function MenuSection() {
  try {
    const categories = [
      { id: 'comida', title: 'Comida', items: menuData.comida },
      { id: 'bebidas', title: 'Bebidas', items: menuData.bebidas },
      { id: 'postres', title: 'Postres', items: menuData.postres }
    ];

    return (
      <div data-name="menu-section" data-file="components/MenuSection.js">
        {categories.map((category, index) => (
          <section 
            key={category.id}
            id={category.id}
            className={`py-20 ${index % 2 === 0 ? 'bg-white' : 'bg-[var(--bg-light)]'}`}
          >
            <div className="container mx-auto px-4">
              <h2 className="section-title">{category.title}</h2>
              <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {category.items.map((item, idx) => (
                  <MenuCard key={idx} {...item} />
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>
    );
  } catch (error) {
    console.error('MenuSection component error:', error);
    return null;
  }
}