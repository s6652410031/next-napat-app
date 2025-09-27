import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCog } from '@fortawesome/free-solid-svg-icons';
import { faReact, faHtml5, faCss3, faJs, faGithub } from '@fortawesome/free-brands-svg-icons';
import ProfileCard from '../components/ProfileCard';
import NavSidebar from '../components/NavSidebar';

export default function Skills() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 md:p-8">
      <div className="bg-gray-900 rounded-3xl shadow-2xl p-6 md:p-8 max-w-6xl w-full min-h-[600px] flex flex-col lg:flex-row gap-6 lg:gap-8 text-white border border-gray-800/50 relative">
        <ProfileCard />
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-4 lg:mb-6 pb-2">
            <h2 className="text-lg lg:text-xl font-semibold text-orange-400">My Skills</h2>
            <FontAwesomeIcon icon={faCog} className="w-5 h-5 lg:w-6 lg:h-6 text-gray-400" />
          </div>
          <div className="space-y-1 lg:space-y-2 mb-6 lg:mb-8">
            <h1 className="text-3xl lg:text-5xl font-bold text-white"><span className="text-orange-400">N</span>apat</h1>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gray-800 rounded-xl p-4 flex flex-col items-center">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mb-2">
                <FontAwesomeIcon icon={faReact} className="w-6 h-6 text-white" />
              </div>
              <p className="text-orange-400 font-bold text-sm mb-1">60%</p>
              <span className="text-white text-xs text-center">React</span>
            </div>
            <div className="bg-gray-800 rounded-xl p-4 flex flex-col items-center">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mb-2">
                <span className="text-xl text-white">F</span>
              </div>
              <p className="text-orange-400 font-bold text-sm mb-1">85%</p>
              <span className="text-white text-xs text-center">Figma</span>
            </div>
            <div className="bg-gray-800 rounded-xl p-4 flex flex-col items-center">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mb-2">
                <FontAwesomeIcon icon={faHtml5} className="w-6 h-6 text-white" />
              </div>
              <p className="text-orange-400 font-bold text-sm mb-1">80%</p>
              <span className="text-white text-xs text-center">HTML/CSS</span>
            </div>
            <div className="bg-gray-800 rounded-xl p-4 flex flex-col items-center">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mb-2">
                <FontAwesomeIcon icon={faJs} className="w-6 h-6 text-white" />
              </div>
              <p className="text-orange-400 font-bold text-sm mb-1">90%</p>
              <span className="text-white text-xs text-center">JavaScript</span>
            </div>
            <div className="bg-gray-800 rounded-xl p-4 flex flex-col items-center">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mb-2">
                <FontAwesomeIcon icon={faGithub} className="w-6 h-6 text-white" />
              </div>
              <p className="text-orange-400 font-bold text-sm mb-1">85%</p>
              <span className="text-white text-xs text-center">GitHub</span>
            </div>
            <div className="bg-gray-800 rounded-xl p-4 flex flex-col items-center">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mb-2">
                <span className="text-xl text-white">N</span>
              </div>
              <p className="text-orange-400 font-bold text-sm mb-1">80%</p>
              <span className="text-white text-xs text-center">Next.js</span>
            </div>
          </div>
        </div>
        <NavSidebar />
      </div>
    </div>
  );
}
