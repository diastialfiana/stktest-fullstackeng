import React, { useState, useEffect } from 'react';
import { menuService } from '../services/menu.service';
import type { Menu } from '../services/menu.service';

interface MenuDetailsProps {
  selectedMenu: Menu | null;
  isCreating: boolean;
  menus: Menu[];
  onSave: () => void;
}

const MenuDetails: React.FC<MenuDetailsProps> = ({ selectedMenu, isCreating, menus, onSave }) => {
  const [name, setName] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (selectedMenu) {
      // When creating a new menu, always clear the name field
      setName(isCreating ? '' : (selectedMenu.name || ''));
      setError('');
    }
  }, [selectedMenu, isCreating]);

  if (!selectedMenu) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400 h-full">
        Pilih menu dari struktur tree di sebelah kiri.
      </div>
    );
  }

  const findParentName = (items: Menu[], targetId: string): string => {
    for (const item of items) {
      if (item.id === targetId) return item.name;
      if (item.children) {
        const found = findParentName(item.children, targetId);
        if (found !== 'Root') return found;
      }
    }
    return 'Root';
  };

  const parentName = selectedMenu.parent_id 
    ? findParentName(menus, selectedMenu.parent_id) 
    : 'Root (No Parent)';

  const handleSave = async () => {
    if (!name.trim() || name.length < 2) {
      setError('Name wajib diisi dan minimal 2 karakter.');
      return;
    }

    setIsSaving(true);
    setError('');
    try {
      if (isCreating) {
        await menuService.createMenu({
          name: name.trim(),
          parent_id: selectedMenu.parent_id,
        });
      } else {
        await menuService.updateMenu(selectedMenu.id, name.trim());
      }
      onSave(); // Refresh data
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || 'Terjadi kesalahan saat menyimpan data.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Menu ID
          </label>
          <input
            type="text"
            readOnly
            className="w-full px-4 py-3 bg-gray-100 border border-transparent rounded-2xl text-gray-500 text-sm focus:outline-none"
            value={isCreating ? '(Auto-generated UUID)' : selectedMenu.id}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Depth
          </label>
          <input
            type="text"
            readOnly
            className="w-full px-4 py-3 bg-gray-100 border border-transparent rounded-2xl text-gray-600 text-sm focus:outline-none"
            value={selectedMenu.depth !== undefined ? selectedMenu.depth : 0}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Parent Data
          </label>
          <input
            type="text"
            readOnly
            className="w-full px-4 py-3 bg-gray-100 border border-transparent rounded-2xl text-gray-600 text-sm focus:outline-none"
            value={parentName}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Name
          </label>
          <input
            type="text"
            className={`w-full px-4 py-3 bg-gray-100 border rounded-2xl text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow ${error ? 'border-red-500' : 'border-transparent'}`}
            value={name}
            onChange={(e) => {
               setName(e.target.value);
               if (error) setError('');
            }}
            placeholder="Masukkan nama menu"
          />
          {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
        </div>

        <button
          onClick={handleSave}
          disabled={isSaving}
          className="w-full sm:w-auto px-12 py-3 bg-[#103b9b] hover:bg-blue-800 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium rounded-full transition-colors focus:outline-none focus:ring-4 focus:ring-blue-300 flex justify-center items-center"
        >
          {isSaving ? (
             <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
             'Save'
          )}
        </button>
      </div>
    </div>
  );
};

export default MenuDetails;
