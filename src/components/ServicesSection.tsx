export default function ServicesSection() {
  const services = [
    {
      title: 'BUILDINGS',
      image: 'https://www.arrab.com/assets/images/buildings_image.jpg',
      icon: 'https://www.arrab.com/assets/images/buildings_icon.png',
      description: 'We are specialized in buildings in the Kingdom of Saudi Arabia with experience in turnkey construction of buildings for various uses.'
    },
    {
      title: 'AVIATION',
      image: 'https://www.arrab.com/assets/images/aviation_image.jpg',
      icon: 'https://www.arrab.com/assets/images/aviation_icon.png',
      description: 'We are specialized and experienced with the industry leader Tar Construction to design landmark airport projects in the Kingdom of Saudi Arabia, namely Prince Mohammed bin Abdulaziz International Airport.'
    },
    {
      title: 'TRANSPORTATION',
      image: 'https://picsum.photos/id/1043/400/300',
      icon: 'https://www.arrab.com/assets/images/buildings_icon.png',
      description: 'Comprehensive transportation infrastructure solutions including roads, bridges, and transit systems.'
    }
  ]
  return (
    <section id="what-we-do-section" className="py-16 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-sm text-gray-400 mb-2">What We Do</h2>
          <h3 className="text-3xl font-bold text-white">OUR SERVICES</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-700 rounded-lg overflow-hidden">
              <div className="relative">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute bottom-4 left-4 flex items-center space-x-3">
                  <img src={service.icon} alt={service.title} className="w-8 h-8" />
                  <h4 className="text-white font-bold text-lg">{service.title}</h4>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-300 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        {/* Additional services row */}
        <div className="grid md:grid-cols-2 gap-8 mt-8">
          <div className="bg-gray-700 rounded-lg overflow-hidden">
            <div className="relative">
              <img 
                src="https://picsum.photos/id/1015/400/200" 
                alt="Power & Energy"
                className="w-full h-32 object-cover"
              />
              <div className="absolute bottom-4 left-4 flex items-center space-x-3">
                <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">⚡</span>
                </div>
                <h4 className="text-white font-bold">POWER & ENERGY</h4>
              </div>
            </div>
          </div>
          <div className="bg-gray-700 rounded-lg overflow-hidden">
            <div className="relative">
              <img 
                src="https://picsum.photos/id/1018/400/200" 
                alt="Water & Wastewater"
                className="w-full h-32 object-cover"
              />
              <div className="absolute bottom-4 left-4 flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">💧</span>
                </div>
                <h4 className="text-white font-bold">WATER & WASTEWATER</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}