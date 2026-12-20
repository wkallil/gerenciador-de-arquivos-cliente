import argon2 from 'argon2';
import { db } from '../../../prisma/db';
import type {
  CreateUserDTO,
  GetUserByIdDTO,
  UpdateUserDTO,
} from '../dto/zUserSchemas';
import { UtilsFileUser } from '../../utils/UtilsFiles';

class UserService {
  public async create(data: CreateUserDTO) {
    try {
      const passwordHash = await argon2.hash(data.password);
      const user = await db.orm.public.User.create({
        email: data.email,
        name: data.name ?? null,
        password: passwordHash,
      });

      UtilsFileUser.createFolderUser(user.id);

      let userCreated = {
        id: user?.id,
        name: user?.name,
        email: user?.email,
      };

      return { userCreated, message: 'User created successfully', status: 201 };
    } catch (error) {
      return {
        userCreated: null,
        message: 'Internal Server Error',
        status: 500,
      };
    }
  }

  public async update(data: UpdateUserDTO) {
    try {
      const user = await db.orm.public.User.where({ id: data.id }).update({
        name: data.name,
      });

      if (!user) {
        return { userUpdated: null, message: 'User not found', status: 404 };
      }

      const userUpdated = {
        id: user?.id,
        name: user?.name,
      };

      return { userUpdated, message: 'User updated successfully', status: 200 };
    } catch (error) {
      return {
        userUpdated: null,
        message: 'Internal Server Error',
        status: 500,
      };
    }
  }

  public async getById(data: GetUserByIdDTO) {
    try {
      const user = await db.orm.public.User.select('id', 'name', 'email')
        .where({ id: data.id })
        .first();
      if (!user) {
        return { user: null, message: 'User not found', status: 404 };
      }
      return { user, message: 'User found', status: 200 };
    } catch (error) {
      return { user: null, message: 'Internal Server Error', status: 500 };
    }
  }

  public async delete(data: GetUserByIdDTO) {
    try {
      const user = await db.orm.public.User.where({ id: data.id }).first();
      if (!user) {
        return { message: 'User not found', status: 404 };
      }
      UtilsFileUser.deleteFolderUser(user.id);
      await db.orm.public.User.where({ id: data.id }).delete();
      return { message: 'User deleted successfully', status: 200 };
    } catch (error) {
      return { message: 'Internal server error', status: 500 };
    }
  }
}

export const userService = new UserService();
