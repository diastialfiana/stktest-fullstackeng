import { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import MenuTree from './components/MenuTree';
import MenuDetails from './components/MenuDetails';
import { menuService } from './services/menu.service';
import type { Menu } from './services/menu.service';
import { Folder, LayoutGrid } from 'lucide-react';

function App() {
  const [menus, setMenus] = useState<Menu[]>([]);
  const [selectedMenu, setSelectedMenu] = useState<Menu | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [expandedAll, setExpandedAll] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchMenus = async () => {
    setIsLoading(true);
    try {
      const data = await menuService.getMenus();
      setMenus(data);
    } catch (error) {
      console.error('Error fetching menus:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveSuccess = () => {
    fetchMenus();
    // After creating a new menu, reset the panel back to empty
    if (isCreating) {
      setSelectedMenu(null);
      setIsCreating(false);
    }
  };

  useEffect(() => {
    fetchMenus();
  }, []);

  const handleSelectMenu = (menu: Menu) => {
    setSelectedMenu(menu);
    setIsCreating(false);
  };

  const handleAddMenu = (parentId: string | null = null, depth: number = 0) => {
    setSelectedMenu({ id: '', name: '', parent_id: parentId, depth });
    setIsCreating(true);
  };

  return (
    <div className="flex h-screen bg-stk-bg overflow-hidden font-sans">
      {/* Sidebar for Desktop */}
      <div className="hidden md:block">
        <Sidebar />
      </div>
      
      <main className="flex-1 flex flex-col overflow-y-auto">
        <div className="px-8 pt-8 pb-4">
          <div className="flex items-center text-sm text-gray-500 mb-6">
            <Folder className="w-4 h-4 mr-2" />
            <span className="mx-2">/</span>
            <span className="font-medium text-gray-900">Menus</span>
          </div>

          <div className="flex items-center space-x-3 mb-8">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white">
              <LayoutGrid className="w-5 h-5" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Menus</h1>
          </div>
          
          <div className="mb-6">
             <label className="block text-sm text-gray-500 mb-2">Menu</label>
             <select className="w-full max-w-sm px-4 py-2.5 bg-gray-100 border-none rounded-xl text-gray-700 focus:ring-0 cursor-pointer appearance-none">
                <option>system management</option>
             </select>
          </div>

          <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-3 mb-8">
            <button 
              onClick={() => setExpandedAll(true)}
              className="px-6 py-2 bg-gray-800 text-white rounded-full text-sm font-medium hover:bg-gray-900 transition-colors w-max"
            >
              Expand All
            </button>
            <button 
              onClick={() => setExpandedAll(false)}
              className="px-6 py-2 bg-white text-gray-700 border border-gray-300 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors w-max"
            >
              Collapse All
            </button>
            
            <input
              type="text"
              placeholder="Search menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 max-w-xs"
            />
          </div>
        </div>

        <div className="flex-1 flex flex-col lg:flex-row px-8 pb-8">
          <div className="w-full lg:w-1/2 overflow-y-auto pr-4 pb-12">
            <div className="mb-4">
               <button 
                  onClick={() => handleAddMenu(null, 0)}
                  className="text-sm font-medium text-blue-600 hover:text-blue-800 flex items-center"
               >
                  + Add Root Menu
               </button>
            </div>
            {isLoading && menus.length === 0 ? (
              <div className="flex items-center space-x-2 text-gray-500">
                <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <span>Loading menus...</span>
              </div>
            ) : (
              <MenuTree 
                menus={menus} 
                expandedAll={expandedAll} 
                onSelect={handleSelectMenu}
                selectedMenuId={selectedMenu?.id}
                onAddChild={handleAddMenu}
                onDelete={fetchMenus}
                searchQuery={searchQuery}
              />
            )}
          </div>

          <div className="w-full lg:w-1/2 flex justify-start items-start pt-8 lg:pt-0 pl-0 lg:pl-12 border-t lg:border-t-0 lg:border-l border-gray-200">
            <MenuDetails 
              selectedMenu={selectedMenu} 
              isCreating={isCreating}
              onSave={handleSaveSuccess}
              menus={menus}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
