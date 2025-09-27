import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCog } from '@fortawesome/free-solid-svg-icons';
import ProfileCard from './components/ProfileCard';
import NavSidebar from './components/NavSidebar';

export default function Home() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 md:p-8">
      <div className="bg-gray-900 rounded-3xl shadow-2xl p-6 md:p-8 max-w-6xl w-full min-h-[600px] flex flex-col lg:flex-row gap-6 lg:gap-8 text-white border border-gray-800/50 relative">
        <ProfileCard />
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-4 lg:mb-6 pb-2">
            <h2 className="text-lg lg:text-xl font-semibold text-orange-400">Lets work together</h2>
            <FontAwesomeIcon icon={faCog} className="w-5 h-5 lg:w-6 lg:h-6 text-gray-400" />
          </div>
            <div className="space-y-1 lg:space-y-2 mb-6 lg:mb-8">
              <h1 className="text-3xl lg:text-5xl font-bold text-white"><span className="text-orange-400">N</span>apat</h1>
              <p className="text-lg lg:text-xl text-gray-300 italic">Hi from Yourname ,</p>
              <p className="text-lg lg:text-xl text-white">Fullstack Web Developer & Interactive Designer</p>
              <p className="text-sm lg:text-base text-gray-400 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              </p>
              <p className="text-sm lg:text-base text-gray-400">3+ Years of Experience | 10+ Projects</p>
            </div>
        </div>
        <NavSidebar />
      </div>
    </div>
  );
}
