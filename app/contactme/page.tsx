'use client';

import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCog } from '@fortawesome/free-solid-svg-icons';
import ProfileCard from '../components/ProfileCard';
import NavSidebar from '../components/NavSidebar';

export default function ContactMe() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    message: '',
    newsletter: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const target = e.target;
    const value = target.type === 'checkbox' ? (target as HTMLInputElement).checked : target.value;
    setFormData({
      ...formData,
      [target.name]: value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 md:p-8">
      <div className="bg-gray-900 rounded-3xl shadow-2xl p-6 md:p-8 max-w-7xl w-full min-h-[600px] flex flex-col lg:flex-row gap-6 lg:gap-12 text-white border border-gray-800/50 relative">
        <ProfileCard />
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-4 lg:mb-6 pb-2">
            <h2 className="text-lg lg:text-xl font-semibold text-orange-400">Contact Me</h2>
            <FontAwesomeIcon icon={faCog} className="w-5 h-5 lg:w-6 lg:h-6 text-gray-400" />
          </div>
          <div className="space-y-1 lg:space-y-2 mb-6 lg:mb-8">
            <h1 className="text-3xl lg:text-5xl font-bold text-orange-400">Contact Me</h1>
            <p className="text-lg lg:text-xl text-gray-300">Let&apos;s get in touch!</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-orange-400 text-sm font-semibold mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
                  required
                />
              </div>
              <div>
                <label className="block text-orange-400 text-sm font-semibold mb-1">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
                />
              </div>
              <div>
                <label className="block text-orange-400 text-sm font-semibold mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
                  required
                />
              </div>
              <div>
                <label className="block text-orange-400 text-sm font-semibold mb-1">Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-orange-400 text-sm font-semibold mb-1">Content</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-orange-500 resize-none"
                required
              />
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                name="newsletter"
                checked={formData.newsletter}
                onChange={handleChange}
                className="w-4 h-4 text-orange-500 bg-gray-800 border-gray-700 rounded focus:ring-orange-500"
              />
              <label className="text-sm text-gray-300">I would like to receive newsletter.</label>
            </div>
            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-8 py-3 font-bold transition-colors w-full"
            >
              Submit
            </button>
          </form>
        </div>
        <NavSidebar />
      </div>
    </div>
  );
}
