import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCog } from '@fortawesome/free-solid-svg-icons';
import ProfileCard from '../components/ProfileCard';
import NavSidebar from '../components/NavSidebar';

export default function Projects() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 md:p-8">
      <div className="bg-gray-900 rounded-3xl shadow-2xl p-6 md:p-8 max-w-6xl w-full min-h-[600px] flex flex-col lg:flex-row gap-6 lg:gap-8 text-white border border-gray-800/50 relative">
        <ProfileCard />
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-4 lg:mb-6 pb-2">
            <h2 className="text-lg lg:text-xl font-semibold text-orange-400">Featured Projects</h2>
            <FontAwesomeIcon icon={faCog} className="w-5 h-5 lg:w-6 lg:h-6 text-gray-400" />
          </div>
          <div className="space-y-1 lg:space-y-2 mb-6 lg:mb-8">
            <h1 className="text-3xl lg:text-5xl font-bold text-white"><span className="text-orange-400">N</span>apat</h1>
            <p className="text-lg lg:text-xl text-gray-300">Manage Task app with Next.js and TailwindCSS</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-800 rounded-xl p-4">
              <Image
                src="https://picsum.photos/300/200?random=1"
                alt="Manage Task App"
                width={300}
                height={200}
                className="rounded-lg object-cover w-full mb-2"
              />
              <h3 className="text-white font-semibold mb-1">Manage Task App</h3>
              <p className="text-gray-400 text-sm">Fullstack web application built with Next.js, featuring task management, user authentication, and responsive design using TailwindCSS.</p>
            </div>
            <div className="bg-gray-800 rounded-xl p-4">
              <Image
                src="https://picsum.photos/300/200?random=2"
                alt="Fullstack Web App"
                width={300}
                height={200}
                className="rounded-lg object-cover w-full mb-2"
              />
              <h3 className="text-white font-semibold mb-1">Fullstack Web App</h3>
              <p className="text-gray-400 text-sm">Comprehensive fullstack application developed with modern technologies, integrating frontend and backend for seamless user experience.</p>
            </div>
          </div>
        </div>
        <NavSidebar />
      </div>
    </div>
  );
}
