'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouse, faUser, faGraduationCap, faList, faBriefcase, faCode, faEnvelope } from '@fortawesome/free-solid-svg-icons';

const navItems = [
  { href: '/', icon: faHouse, label: 'Home' },
  { href: '/aboutme', icon: faUser, label: 'About Me' },
  { href: '/eduex', icon: faGraduationCap, label: 'EduEx' },
  { href: '/spec', icon: faList, label: 'Spec' },
  { href: '/projects', icon: faBriefcase, label: 'Projects' },
  { href: '/skills', icon: faCode, label: 'Skills' },
  { href: '/contactme', icon: faEnvelope, label: 'Contact Me' },
];

export default function NavSidebar() {
  const pathname = usePathname();

  return (
    <div className="w-12 bg-gray-800 rounded-2xl p-3 flex flex-col items-center gap-3 border border-gray-700/50 lg:absolute lg:right-4 lg:top-1/2 lg:-translate-y-1/2 lg:z-10">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
              isActive
                ? 'bg-orange-500 text-white'
                : 'text-gray-400 hover:text-orange-500 hover:bg-gray-700/50'
            }`}
          >
            <FontAwesomeIcon icon={item.icon} className="w-4 h-4" />
          </Link>
        );
      })}
    </div>
  );
}
