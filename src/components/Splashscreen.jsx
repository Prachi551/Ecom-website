const SplashScreen = ({ onEnter }) => {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-primary via-slate-800 to-indigo-900 flex flex-col items-center justify-center z-50 text-white">

      {/* Logo */}
      <div className="text-center mb-8">
        <h1 className="text-7xl font-bold mb-2">
          ✨ <span className="text-accent">Zenvia</span>
        </h1>
        <p className="text-gray-300 text-xl mt-4">
          Fashion • Electronics • Beauty & More
        </p>
        <p className="text-gray-400 text-sm mt-2">
          Sabse Saste Daam Pe Shopping Karo!
        </p>
      </div>

      {/* Animated Dots */}
      <div className="flex gap-2 mb-12">
        <div className="w-3 h-3 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
        <div className="w-3 h-3 bg-accent rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
        <div className="w-3 h-3 bg-accent rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>

      {/* Categories Preview */}
      <div className="flex gap-4 mb-12 flex-wrap justify-center px-4">
        {['📱 Phones', '💄 Beauty', '👗 Fashion', '💻 Laptops', '👟 Shoes', '🛋️ Furniture'].map(item => (
          <span key={item} className="bg-white bg-opacity-10 px-4 py-2 rounded-full text-sm">
            {item}
          </span>
        ))}
      </div>

      {/* Enter Button */}
      <button
        onClick={onEnter}
        className="bg-accent hover:bg-accentHover text-white px-12 py-4 rounded-full text-xl font-bold transition-all duration-300 hover:scale-105 shadow-lg"
      >
        Start Shopping →
      </button>

      <p className="text-gray-500 text-xs mt-6">
        © 2026 Zenvia. All rights reserved.
      </p>
    </div>
  )
}

export default SplashScreen