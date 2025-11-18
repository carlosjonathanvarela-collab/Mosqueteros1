function WhatsAppButton() {
  try {
    const handleClick = () => {
      window.open('https://wa.me/5215512345678?text=Hola, me gustaría hacer un pedido', '_blank');
    };

    return (
      <button
        onClick={handleClick}
        className="fixed bottom-8 right-8 w-16 h-16 bg-green-500 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center z-50"
        data-name="whatsapp-button"
        data-file="components/WhatsAppButton.js"
      >
        <div className="icon-message-circle text-3xl text-white"></div>
      </button>
    );
  } catch (error) {
    console.error('WhatsAppButton component error:', error);
    return null;
  }
}