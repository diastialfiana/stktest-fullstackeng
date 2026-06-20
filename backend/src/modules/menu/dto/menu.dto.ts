import { IsString, IsNotEmpty, MinLength, IsOptional, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateMenuDto {
  @ApiProperty({ example: 'System Management', description: 'Name of the menu' })
  @IsString()
  @IsNotEmpty()
  @MinLength(2, { message: 'name minimal 2 karakter' })
  name: string;

  @ApiPropertyOptional({ example: '123e4567-e89b-12d3-a456-426614174000', description: 'Parent ID UUID' })
  @IsOptional()
  @IsUUID(4, { message: 'parent_id harus berupa UUID valid' })
  parent_id?: string;
}

export class UpdateMenuDto {
  @ApiProperty({ example: 'Updated Name' })
  @IsString()
  @IsNotEmpty()
  @MinLength(2, { message: 'name minimal 2 karakter' })
  name: string;
}
