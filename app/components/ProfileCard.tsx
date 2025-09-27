import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faInstagram, faLinkedin, faGoogle } from '@fortawesome/free-brands-svg-icons';

interface ProfileCardProps {
  onHireClick?: () => void;
}

export default function ProfileCard({ onHireClick }: ProfileCardProps) {
  return (
    <div className="bg-gray-900 rounded-2xl p-6 flex flex-col items-center lg:items-start gap-4 lg:gap-6">
      <h3 className="text-2xl font-bold text-white mb-4">Napat</h3>
      <div className="w-40 h-40 border-4 border-gray-600 rounded-2xl overflow-hidden">
        <Image
          src="/assets/Portrait_Placeholder.png"
          alt="Profile"
          width={160}
          height={160}
          className="rounded-xl object-cover w-full h-full"
          priority
        />
      </div>
      <div className="flex gap-2 lg:gap-3 pt-2">
        <div className="bg-gray-800 rounded-lg p-2 hover:bg-gray-700 transition-colors">
          <FontAwesomeIcon icon={faFacebook} className="w-6 h-6 lg:w-8 lg:h-8 text-gray-400 hover:text-orange-500 transition-colors cursor-pointer" />
        </div>
        <div className="bg-gray-800 rounded-lg p-2 hover:bg-gray-700 transition-colors">
          <FontAwesomeIcon icon={faTwitter} className="w-6 h-6 lg:w-8 lg:h-8 text-gray-400 hover:text-orange-500 transition-colors cursor-pointer" />
        </div>
        <div className="bg-gray-800 rounded-lg p-2 hover:bg-gray-700 transition-colors">
          <FontAwesomeIcon icon={faInstagram} className="w-6 h-6 lg:w-8 lg:h-8 text-gray-400 hover:text-orange-500 transition-colors cursor-pointer" />
        </div>
        <div className="bg-gray-800 rounded-lg p-2 hover:bg-gray-700 transition-colors">
          <FontAwesomeIcon icon={faLinkedin} className="w-6 h-6 lg:w-8 lg:h-8 text-gray-400 hover:text-orange-500 transition-colors cursor-pointer" />
        </div>
        <div className="bg-gray-800 rounded-lg p-2 hover:bg-gray-700 transition-colors">
          <FontAwesomeIcon icon={faGoogle} className="w-6 h-6 lg:w-8 lg:h-8 text-gray-400 hover:text-orange-500 transition-colors cursor-pointer" />
        </div>
      </div>
      <div className="bg-gray-800 rounded-lg p-2 mt-2">
        <p className="text-sm text-gray-500">STU ID: 6652410031</p>
      </div>
      <button 
        onClick={onHireClick}
        className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-6 lg:px-8 py-3 lg:py-4 font-bold text-base lg:text-lg transition-all shadow-lg hover:shadow-orange-500/25 border border-orange-500/50"
      >
        HIRE ME!
      </button>
    </div>
  );
}
