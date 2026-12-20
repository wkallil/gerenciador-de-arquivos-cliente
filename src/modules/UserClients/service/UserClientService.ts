import { db } from '../../../prisma/db';
import type {
  CreateUserClientDTO,
  UpdateUserClientDTO,
} from '../dto/zUserClientSchemas';
import { UtilsFileUser } from '../../utils/UtilsFiles';

class UserClientService {
  public async create(userId: string, data: CreateUserClientDTO) {
    try {
      const client = await db.orm.public.UserClient.create({
        name: data.name,
        email: data.email ?? null,
        phone: data.phone ?? null,
        userId,
      });

      UtilsFileUser.createFolderClient(client.userId, client.id);

      return {
        client: {
          name: client.name,
          email: client.email,
          phone: client.phone,
        },
        status: 201,
        message: 'Client created successfully',
      };
    } catch (error) {
      return {
        message: 'Internal Server Error',
        status: 500,
      };
    }
  }

  public async update(userId: string, data: UpdateUserClientDTO) {
    try {
      const client = await db.orm.public.UserClient.where({
        id: data.id,
        userId,
      }).update({
        ...(data.name !== undefined && { name: data.name }),
        ...(data.email !== undefined && { email: data.email }),
        ...(data.phone !== undefined && { phone: data.phone }),
      });

      if (!client) {
        return {
          message: 'Client not found',
          status: 404,
        };
      }

      return {
        cliente: {
          name: client?.name,
          email: client?.email,
          phone: client?.phone,
        },
        message: 'Client updated successfully',
        status: 200,
      };
    } catch (error) {
      return {
        message: 'Internal Server Error',
        status: 500,
      };
    }
  }

  public async getAll(userId: string, page: number = 1) {
    try {
      const limit = 10;
      const offset = (page - 1) * limit;

      const clients = await db.orm.public.UserClient.select(
        'id',
        'name',
        'email',
        'phone',
      )
        .where({ userId })
        .orderBy((client) => client.id.asc())
        .offset(offset)
        .limit(limit)
        .all();

      const result = await db.orm.public.UserClient.where({ userId }).aggregate(
        (a) => ({
          total: a.count(),
        }),
      );

      const total = result.total;

      const totalPages = Math.ceil(total / limit);

      return {
        clients,
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasNextPage: page < totalPages,
          hasPrevious: page > 1,
        },
        message: 'Clients found',
        status: 200,
      };
    } catch (error) {
      return {
        message: 'Internal Server Error',
        status: 500,
      };
    }
  }

  public async getById(userId: string, clientId: string) {
    try {
      const client = await db.orm.public.UserClient.select(
        'id',
        'name',
        'email',
        'phone',
      )
        .where({
          id: clientId,
          userId,
        })
        .first();

      if (!client) {
        return {
          message: 'Client not found',
          status: 404,
        };
      }

      return {
        client,
        message: 'Client found',
        status: 200,
      };
    } catch (error) {
      return {
        message: 'Internal Server Error',
        status: 500,
      };
    }
  }

  public async delete(userId: string, id: string) {
    try {
      const client = await db.orm.public.UserClient.where({
        id,
        userId,
      }).first();

      if (!client) {
        return {
          message: 'Client not found',
          status: 404,
        };
      }
      UtilsFileUser.deleteFolderClient(client.userId, client.id);
      await db.orm.public.UserClient.where({
        id,
        userId,
      }).delete();

      return {
        message: 'Client deleted successfully',
        status: 200,
      };
    } catch (error) {
      return {
        message: 'Internal Server Error',
        status: 500,
      };
    }
  }
}

export const userClientService = new UserClientService();
