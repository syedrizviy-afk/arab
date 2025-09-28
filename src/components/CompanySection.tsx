export default function CompanySection() {
  return (
    <section id="who-we-are-section" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Company info */}
          <div>
            <div className="mb-8">
              <h2 className="text-sm text-gray-600 mb-2">Who We Are</h2>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Company</h3>
              <h4 className="text-xl text-green-600 font-semibold mb-6">Al Arrab Contracting Co</h4>
              <p className="text-gray-700 leading-relaxed mb-6">
                Al Arrab Contracting Company's (ACC) story started about 36 years ago, in 1986, in a small office in Riyadh, Saudi Arabia as a local contracting company. Throughout the years and during this journey, ACC has taken huge steps to become a top tier Grade A general contracting company offering the full spectrum of integrated and turnkey engineering, procurement and construction services and successfully delivering increasingly large and more complex projects for many public sector, private and Public-Private Partnership clients not only in Saudi Arabia but also in the UAE and other GCC countries.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <img src="https://www.arrab.com/assets/images/worker_icon.png" alt="Workers" className="w-8 h-8 mr-2" />
                    <span className="text-2xl font-bold text-green-600">2600+</span>
                  </div>
                  <p className="text-sm text-gray-600">Professionals & Workers</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <img src="https://www.arrab.com/assets/images/project_icon.png" alt="Projects" className="w-8 h-8 mr-2" />
                    <span className="text-2xl font-bold text-green-600">32+</span>
                  </div>
                  <p className="text-sm text-gray-600">Projects</p>
                </div>
              </div>
            </div>
          </div>
          {/* Right side - Values cards */}
          <div className="space-y-4">
            <div className="bg-white rounded-lg shadow-sm border-l-4 border-green-600 p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Our Company</h4>
            </div>
            <div className="bg-white rounded-lg shadow-sm border-l-4 border-green-600 p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Vision & Mission</h4>
            </div>
            <div className="bg-white rounded-lg shadow-sm border-l-4 border-green-600 p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Our Core Values</h4>
            </div>
            <div className="bg-white rounded-lg shadow-sm border-l-4 border-green-600 p-4">
              <h4 className="font-semibold text-gray-900 mb-2">HSE Policy</h4>
            </div>
            <div className="bg-white rounded-lg shadow-sm border-l-4 border-green-600 p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Quality Policy</h4>
            </div>
            <div className="bg-white rounded-lg shadow-sm border-l-4 border-green-600 p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Leadership</h4>
            </div>
          </div>
        </div>
        {/* Vision, Mission, Values section */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          <div className="relative">
            <img 
              src="https://www.arrab.com/assets/images/vision_image.jpg" 
              alt="Our Vision" 
              className="w-full h-48 object-cover rounded-lg"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-green-600 text-white p-4 rounded-b-lg">
              <h3 className="font-bold">Our VISION</h3>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://www.arrab.com/assets/images/mission_image.jpg" 
              alt="Our Mission" 
              className="w-full h-48 object-cover rounded-lg"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-green-600 text-white p-4 rounded-b-lg">
              <h3 className="font-bold">Our MISSION</h3>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://www.arrab.com/assets/images/values_image.jpg" 
              alt="Our Core Values" 
              className="w-full h-48 object-cover rounded-lg"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-green-600 text-white p-4 rounded-b-lg">
              <h3 className="font-bold">Our Core VALUES</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}