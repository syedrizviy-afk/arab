import { useState } from 'react'
export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All')
  const projects = [
    { id: 1, image: 'https://picsum.photos/id/1080/300/200', category: 'Buildings' },
    { id: 2, image: 'https://picsum.photos/id/1081/300/200', category: 'Aviation' },
    { id: 3, image: 'https://picsum.photos/id/1082/300/200', category: 'Buildings' },
    { id: 4, image: 'https://picsum.photos/id/1083/300/200', category: 'Transportation' },
    { id: 5, image: 'https://picsum.photos/id/1084/300/200', category: 'Buildings' },
    { id: 6, image: 'https://picsum.photos/id/1085/300/200', category: 'Aviation' },
    { id: 7, image: 'https://picsum.photos/id/1086/300/200', category: 'Transportation' },
    { id: 8, image: 'https://picsum.photos/id/1087/300/200', category: 'Buildings' }
  ]
  const filters = ['All', 'Buildings', 'Aviation', 'Transportation']
  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter)
  return (
    <section id="our-projects-section" className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Projects</h2>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Filter Projects</span>
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 text-sm font-medium rounded ${
                  activeFilter === filter
                    ? 'bg-green-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <img 
                src={project.image} 
                alt={`Project ${project.id}`}
                className="w-full h-48 object-cover"
              />
            </div>
          ))}
        </div>
        {/* Pagination */}
        <div className="flex justify-center space-x-2">
          {[1, 2, 3, 4, 5].map((page) => (
            <button
              key={page}
              className={`w-8 h-8 rounded ${
                page === 1
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}