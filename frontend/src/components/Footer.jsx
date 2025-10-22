import React from 'react';
import { FaDiscord, FaVk } from 'react-icons/fa';
import { mockData } from '../data/mock';

const Footer = () => {
  const { header } = mockData;

  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-12 border-t border-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center space-y-6">
          {/* Logo */}
          <div className="text-3xl font-bold">
            <span className="text-red-600">Arizona RP</span>
            <span className="text-blue-600 ml-2">Crysland</span>
          </div>

          {/* Social Icons */}
          <div className="flex items-center space-x-6">
            <a
              href={header.discordLink}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-800 hover:bg-blue-600 rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-lg hover:shadow-blue-500/50"
              title="Discord"
            >
              <FaDiscord size={28} />
            </a>
            <a
              href={header.vkLink}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-800 hover:bg-blue-600 rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-lg hover:shadow-blue-500/50"
              title="VK"
            >
              <FaVk size={28} />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center text-gray-400 text-sm">
            <p>© 2025 Arizona RP Crysland. Все права защищены.</p>
            <p className="mt-2">Лучший ролевой сервер в СНГ</p>
          </div>

          {/* Decorative Line */}
          <div className="w-64 h-1 bg-gradient-to-r from-red-600 via-purple-600 to-blue-600 rounded-full"></div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;