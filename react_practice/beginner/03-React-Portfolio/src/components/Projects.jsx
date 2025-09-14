import React from 'react';

const Projects = () => {
  // In a real app, this data would likely come from an API
  const projects = [
    { name: 'Project One', description: 'A brief description of my first project.' },
    { name: 'Project Two', description: 'A brief description of my second project.' },
    { name: 'Project Three', description: 'A brief description of my third project.' },
    { name: 'Project Four', description: 'A brief description of my fourth project.' },
  ];

  return (
    <div name='projects' className='w-full md:h-screen text-gray-300 bg-[#0a192f]'>
      <div className='max-w-[1000px] mx-auto p-4 flex flex-col justify-center w-full h-full'>
        <div className='pb-8'>
          <p className='text-4xl font-bold inline border-b-4 text-gray-300 border-[#64ffda]'>
            Projects
          </p>
          <p className='py-6'>// Check out some of my recent work</p>
        </div>

        {/* Projects Grid */}
        <div className='grid sm:grid-cols-2 md:grid-cols-3 gap-4'>
          {/* Map over the projects array to render a card for each project */}
          {projects.map((project, index) => (
            <div
              key={index}
              className='shadow-lg shadow-[#040c16] group container rounded-md flex justify-center items-center mx-auto content-div'
              style={{ 
                backgroundColor: '#112240', 
                padding: '2rem',
                minHeight: '200px' 
              }}
            >
              <div className='text-center'>
                <span className='text-2xl font-bold text-white tracking-wider'>
                  {project.name}
                </span>
                <p className='pt-2 text-center'>{project.description}</p>
                <div className='pt-8 text-center'>
                  <a href='/'>
                    <button className='text-center rounded-lg px-4 py-3 m-2 bg-white text-gray-700 font-bold text-lg'>
                      Demo
                    </button>
                  </a>
                  <a href='/'>
                    <button className='text-center rounded-lg px-4 py-3 m-2 bg-white text-gray-700 font-bold text-lg'>
                      Code
                    </button>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
