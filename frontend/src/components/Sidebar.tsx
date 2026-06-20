import React from 'react';
import { Folder, LayoutGrid, Menu as MenuIcon } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="w-[280px] h-screen bg-[#103b9b] text-white flex flex-col pt-8 rounded-r-3xl flex-shrink-0 transition-all duration-300">
      <div className="flex items-center justify-between px-8 mb-10">
        <div className="flex items-center space-x-2">
          <div className="grid grid-cols-2 gap-1">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
          <div>
            <div className="font-bold text-lg leading-tight">Solusi</div>
            <div className="text-xs leading-tight opacity-80">Teknologi Kreatif</div>
          </div>
        </div>
        <MenuIcon className="w-6 h-6 text-white cursor-pointer" />
      </div>

      <nav className="flex flex-col space-y-2 px-4">
        <NavItem icon={<Folder className="w-5 h-5" />} label="Systems" />
        <NavItem icon={<LayoutGrid className="w-5 h-5" />} label="System Code" />
        <NavItem icon={<LayoutGrid className="w-5 h-5" />} label="Properties" />
        <NavItem icon={<LayoutGrid className="w-5 h-5" />} label="Menus" active />
        <NavItem icon={<LayoutGrid className="w-5 h-5" />} label="API List" />
        <div className="my-4"></div>
        <NavItem icon={<Folder className="w-5 h-5" />} label="Users & Group" />
        <NavItem icon={<Folder className="w-5 h-5" />} label="Competition" />
      </nav>
    </div>
  );
};

const NavItem = ({ icon, label, active }: { icon: React.ReactNode, label: string, active?: boolean }) => {
  return (
    <div
      className={`flex items-center space-x-4 px-4 py-3 rounded-2xl cursor-pointer transition-colors duration-200 ${
        active
          ? 'bg-stk-bg text-gray-900 font-semibold'
          : 'text-white hover:bg-white/10'
      }`}
    >
      <div className={`${active ? 'text-stk-blue' : 'text-gray-300'}`}>{icon}</div>
      <span>{label}</span>
    </div>
  );
};

export default Sidebar;
