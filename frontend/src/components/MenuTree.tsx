import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronRight, Plus, Trash2 } from 'lucide-react';
import { menuService } from '../services/menu.service';
import type { Menu } from '../services/menu.service';

interface MenuTreeProps {
  menus: Menu[];
  expandedAll: boolean;
  onSelect: (menu: Menu) => void;
  selectedMenuId?: string;
  onAddChild: (parentId: string, depth: number) => void;
  onDelete: () => void;
  searchQuery?: string;
}

const MenuTree: React.FC<MenuTreeProps> = ({ 
  menus, 
  expandedAll, 
  onSelect, 
  selectedMenuId, 
  onAddChild, 
  onDelete,
  searchQuery = ''
}) => {
  return (
    <div className="mt-2">
      {menus.map((menu) => (
        <MenuNode 
          key={menu.id} 
          menu={menu} 
          isRoot 
          expandedAll={expandedAll} 
          onSelect={onSelect}
          selectedMenuId={selectedMenuId}
          onAddChild={onAddChild}
          onDelete={onDelete}
          searchQuery={searchQuery}
          depth={0}
          parentId={null}
        />
      ))}
    </div>
  );
};

interface MenuNodeProps {
  menu: Menu;
  isRoot?: boolean;
  expandedAll: boolean;
  onSelect: (menu: Menu) => void;
  selectedMenuId?: string;
  onAddChild: (parentId: string, depth: number) => void;
  onDelete: () => void;
  searchQuery: string;
  depth: number;
  parentId: string | null;
}

const MenuNode: React.FC<MenuNodeProps> = ({ 
  menu, 
  isRoot, 
  expandedAll, 
  onSelect, 
  selectedMenuId, 
  onAddChild,
  onDelete,
  searchQuery,
  depth,
  parentId
}) => {
  const [expanded, setExpanded] = useState(expandedAll);
  const [isHovered, setIsHovered] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const hasChildren = menu.children && menu.children.length > 0;
  const isSelected = selectedMenuId === menu.id;

  // Check if any child (deep) matches the search query
  const checkMatch = (node: Menu, query: string): boolean => {
    if (!query) return false;
    if (node.name.toLowerCase().includes(query.toLowerCase())) return true;
    if (node.children) {
      return node.children.some(child => checkMatch(child, query));
    }
    return false;
  };

  const matchesSearch = searchQuery && menu.name.toLowerCase().includes(searchQuery.toLowerCase());
  const hasMatchingDescendant = searchQuery ? (menu.children?.some(c => checkMatch(c, searchQuery)) || false) : false;

  useEffect(() => {
    if (searchQuery) {
       if (hasMatchingDescendant) {
         setExpanded(true);
       }
    } else {
       setExpanded(expandedAll);
    }
  }, [expandedAll, searchQuery, hasMatchingDescendant]);

  const handleSelect = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect({ ...menu, depth, parent_id: parentId });
  };

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddChild(menu.id, depth + 1);
    setExpanded(true);
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`Apakah yakin ingin menghapus menu "${menu.name}" beserta seluruh child?`)) {
      setIsDeleting(true);
      try {
        await menuService.deleteMenu(menu.id);
        onDelete();
      } catch (error) {
        console.error('Failed to delete', error);
        alert('Gagal menghapus menu');
      } finally {
        setIsDeleting(false);
      }
    }
  };

  if (searchQuery && !matchesSearch && !hasMatchingDescendant) {
     return null; // hide if it doesn't match and has no matching children
  }

  return (
    <div className="flex flex-col ml-4 relative">
      {!isRoot && (
        <div className="absolute left-[-16px] top-4 w-4 h-px bg-gray-300" />
      )}
      <div
        className={`flex items-center group cursor-pointer py-1.5 ${isDeleting ? 'opacity-50' : ''}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleSelect}
      >
        <div 
          className="mr-1 w-4 h-4 flex items-center justify-center text-gray-500"
          onClick={(e) => {
            e.stopPropagation();
            setExpanded(!expanded);
          }}
        >
          {hasChildren ? (
            expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />
          ) : (
            <span className="w-1 h-1 bg-gray-400 rounded-full" />
          )}
        </div>
        
        <div className={`text-sm ${isSelected ? 'text-stk-blue font-semibold' : 'text-gray-700 hover:text-stk-blue'} ${matchesSearch ? 'bg-yellow-100 px-1 rounded' : ''}`}>
          {menu.name}
        </div>

        {/* Action Buttons */}
        <div className={`ml-3 flex items-center space-x-1 transition-opacity ${isHovered || isSelected ? 'opacity-100' : 'opacity-0'}`}>
          <button
            onClick={handleAdd}
            className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700"
            title="Tambah child menu"
          >
            <Plus size={12} />
          </button>
          <button
            onClick={handleDelete}
            className="w-5 h-5 rounded-full text-red-500 hover:bg-red-50 flex items-center justify-center"
            title="Hapus menu"
            disabled={isDeleting}
          >
            <Trash2 size={12} />
          </button>
        </div>
      </div>

      {/* Children */}
      {hasChildren && expanded && (
        <div className="relative border-l border-gray-300 ml-2">
          {menu.children!.map((child) => (
            <MenuNode 
              key={child.id} 
              menu={child} 
              expandedAll={expandedAll} 
              onSelect={onSelect}
              selectedMenuId={selectedMenuId}
              onAddChild={onAddChild}
              onDelete={onDelete}
              searchQuery={searchQuery}
              depth={depth + 1}
              parentId={menu.id}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MenuTree;
