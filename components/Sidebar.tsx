import React from 'react';
import { BRANDS_LIST } from '../constants';
import { Brand } from '../types';

interface SidebarProps {
  selectedBrand: Brand;
  onSelectBrand: (brand: Brand) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ selectedBrand, onSelectBrand }) => {
  return (
    <div className="w-20 bg-[#1e293b] flex flex-col items-center py-4 border-r border-slate-700 gap-4 shrink-0 overflow-y-auto">
      <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4 shadow-lg shadow-blue-900/50">
        <span className="font-bold text-white text-xl">OT</span>
      </div>
      
      {BRANDS_LIST.map((brand) => {
        const Icon = brand.icon;
        const isSelected = selectedBrand === brand.id;
        
        return (
          <button
            key={brand.id}
            onClick={() => onSelectBrand(brand.id)}
            title={brand.name}
            className={`
              w-12 h-12 rounded-lg flex flex-col items-center justify-center transition-all duration-200 group relative
              ${isSelected ? 'bg-slate-700 text-blue-400 ring-1 ring-blue-500' : 'text-slate-500 hover:bg-slate-800 hover:text-slate-200'}
            `}
          >
            <Icon size={20} />
            <span className="text-[9px] mt-1 truncate max-w-full px-1">{brand.name.split(' ')[0]}</span>
            
            {isSelected && (
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 rounded-l-lg" />
            )}
          </button>
        );
      })}
    </div>
  );
};

export default Sidebar;