export default function HeroSection() {
  return (
    <section 
      id="home-section"
      className="relative h-96 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: 'url(https://www.arrab.com/assets/images/body_background.jpg)'
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="relative max-w-7xl mx-auto px-4 h-full flex items-end pb-8">
        <div className="bg-green-600 text-white px-6 py-3 rounded">
          <div className="flex items-center space-x-2">
            <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
              <span className="text-green-600 text-xs font-bold">✓</span>
            </div>
            <span className="font-semibold">We are ISO 9001:2015 certified company</span>
          </div>
          <p className="mt-2 text-lg font-bold">Providing World Class Quality</p>
        </div>
      </div>
    </section>
  )
}