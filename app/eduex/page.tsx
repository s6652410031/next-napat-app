import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCog } from '@fortawesome/free-solid-svg-icons';
import ProfileCard from '../components/ProfileCard';
import NavSidebar from '../components/NavSidebar';

export default function EduEx() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 md:p-8">
      <div className="bg-gray-900 rounded-3xl shadow-2xl p-6 md:p-8 max-w-6xl w-full min-h-[600px] flex flex-col lg:flex-row gap-6 lg:gap-8 text-white border border-gray-800/50 relative">
        <ProfileCard />
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-4 lg:mb-6 pb-2">
            <h2 className="text-lg lg:text-xl font-semibold text-orange-400">Education & Experience</h2>
            <FontAwesomeIcon icon={faCog} className="w-5 h-5 lg:w-6 lg:h-6 text-gray-400" />
          </div>
          <div className="space-y-1 lg:space-y-2 mb-6 lg:mb-8">
            <h1 className="text-3xl lg:text-5xl font-bold text-white"><span className="text-orange-400">N</span>apat</h1>
          </div>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="text-white font-semibold">UX Designer</h3>
                <p className="text-gray-400 text-sm">2022 - Present</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="text-white font-semibold">Fullstack Web Developer</h3>
                <p className="text-gray-400 text-sm">Freelance</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="text-white font-semibold">Bachelor of Science in Technology and Digital Innovation</h3>
                <p className="text-gray-400 text-sm">South East Asia University</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="text-white font-semibold">High School</h3>
                <p className="text-gray-400 text-sm">2016 - 2020</p>
              </div>
            </div>
          </div>
        </div>
        <NavSidebar />
      </div>
    </div>
  );
}
