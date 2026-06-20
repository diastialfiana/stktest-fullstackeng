import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Menu } from './entities/menu.entity';
import { CreateMenuDto, UpdateMenuDto } from './dto/menu.dto';

@Injectable()
export class MenuService {
  constructor(
    @InjectRepository(Menu)
    private readonly menuRepository: Repository<Menu>,
  ) {}

  async buildMenuTree(menus: Menu[], parentId: string | null = null): Promise<any[]> {
    const tree: any[] = [];
    for (const menu of menus) {
      if (menu.parent_id === parentId) {
        const children = await this.buildMenuTree(menus, menu.id);
        tree.push({
          id: menu.id,
          name: menu.name,
          children: children,
        });
      }
    }
    return tree;
  }

  async getMenusTree() {
    const allMenus = await this.menuRepository.find({
      order: { created_at: 'ASC' }
    });
    return this.buildMenuTree(allMenus, null);
  }

  async getMenuById(id: string) {
    const menu = await this.menuRepository.findOne({ where: { id } });
    if (!menu) {
      throw new NotFoundException('Menu not found');
    }
    return menu;
  }

  async createMenu(createMenuDto: CreateMenuDto) {
    if (createMenuDto.parent_id) {
      const parent = await this.menuRepository.findOne({ where: { id: createMenuDto.parent_id } });
      if (!parent) {
        throw new NotFoundException('Parent menu not found');
      }
    }

    const menu = this.menuRepository.create(createMenuDto);
    return this.menuRepository.save(menu);
  }

  async updateMenu(id: string, updateMenuDto: UpdateMenuDto) {
    const menu = await this.getMenuById(id);
    menu.name = updateMenuDto.name;
    return this.menuRepository.save(menu);
  }

  async deleteMenu(id: string) {
    const menu = await this.getMenuById(id);
    // Because of { onDelete: 'CASCADE' } in TypeORM, deleting parent will delete children automatically in DB
    await this.menuRepository.delete(menu.id);
    return { message: 'Menu deleted successfully' };
  }
}
