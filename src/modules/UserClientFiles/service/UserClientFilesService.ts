import path from 'node:path';
import { db } from '../../../prisma/db';

import { UtilsFileUser } from '../../utils/UtilsFiles';
import type {
  CreateUserClientFilesSchemaDto,
  UpdateUserClientFilesSchemaDto,
} from '../dto/zUserClientFilesSchemas';

import { endOfYear, parse, startOfYear } from 'date-fns';

class UserClientFilesService {
  public async create(
    userId: string,
    clientId: string,
    data: CreateUserClientFilesSchemaDto,
    file: Express.Multer.File,
  ) {
    try {
      const parsedDate = parse(data.date, 'yyyy-MM-dd', new Date());
      const client = await db.orm.public.UserClient.where({
        id: clientId,
        userId,
      }).first();

      if (!client) {
        return {
          message: 'Client not found',
          status: 404,
        };
      }

      const extension = path.extname(file.originalname);

      const fileName = `${crypto.randomUUID()}${extension}`;

      UtilsFileUser.saveFile(userId, clientId, fileName, file.buffer);

      const userClientFile = await db.orm.public.UserClientFiles.create({
        name: data.name,
        date: parsedDate,
        file: fileName,
        description: data.description ?? null,
        userId,
        userClientId: clientId,
      });

      return {
        file: {
          id: userClientFile.id,
          name: userClientFile.name,
          date: userClientFile.date,
          file: userClientFile.file,
          description: userClientFile.description,
          userClientId: userClientFile.userClientId,
        },
        message: 'File created successfully',
        status: 201,
      };
    } catch (error) {
      return {
        message: 'Internal Server Error',
        status: 500,
      };
    }
  }

  public async update(
    userId: string,
    clientId: string,
    fileId: string,
    data: UpdateUserClientFilesSchemaDto,
    file?: Express.Multer.File,
  ) {
    try {
      const parsedDate =
        data.date !== undefined
          ? parse(data.date, 'yyyy-MM-dd', new Date())
          : undefined;
      const currentFile = await db.orm.public.UserClientFiles.where({
        id: fileId,
        userId,
        userClientId: clientId,
      }).first();

      if (!currentFile) {
        return {
          message: 'File not found',
          status: 404,
        };
      }

      let newFileName = currentFile.file;

      if (file) {
        const extension = path.extname(file.originalname);

        newFileName = `${crypto.randomUUID()}${extension}`;

        UtilsFileUser.saveFile(userId, clientId, newFileName, file.buffer);

        UtilsFileUser.deleteFile(userId, clientId, currentFile.file);
      }

      const updatedFile = await db.orm.public.UserClientFiles.where({
        id: fileId,
        userId,
        userClientId: clientId,
      }).update({
        ...(data.name !== undefined && {
          name: data.name,
        }),
        ...(parsedDate !== undefined && {
          date: parsedDate,
        }),
        ...(data.description !== undefined && {
          description: data.description,
        }),
        ...(file && {
          file: newFileName,
        }),
      });

      return {
        file: {
          id: updatedFile?.id,
          name: updatedFile?.name,
          date: updatedFile?.date,
          file: updatedFile?.file,
          description: updatedFile?.description,
          userClientId: updatedFile?.userClientId,
        },
        message: 'File updated successfully',
        status: 200,
      };
    } catch (error) {
      return {
        message: 'Internal Server Error',
        status: 500,
      };
    }
  }

  public async getAll(userId: string, clientId: string, year?: number) {
    try {
      const client = await db.orm.public.UserClient.where({
        id: clientId,
        userId,
      }).first();

      if (!client) {
        return {
          message: 'Client not found',
          status: 404,
        };
      }

      let filesQuery = db.orm.public.UserClientFiles.select(
        'id',
        'name',
        'date',
        'file',
        'description',
        'userClientId',
      ).where({
        userId,
        userClientId: clientId,
      });

      if (year !== undefined) {
        const startDate = startOfYear(new Date(year, 0, 1));

        const endDate = endOfYear(new Date(year, 0, 1));

        filesQuery = filesQuery
          .where((file) => file.date.gte(startDate))
          .where((file) => file.date.lte(endDate));
      }

      const files = await filesQuery.orderBy((file) => file.date.desc()).all();

      const filesByYear = files.reduce<Record<number, number>>((acc, file) => {
        const fileYear = file.date.getFullYear();

        acc[fileYear] = (acc[fileYear] ?? 0) + 1;

        return acc;
      }, {});

      const filesCountByYear = Object.entries(filesByYear)
        .map(([fileYear, count]) => ({
          year: Number(fileYear),
          count,
        }))
        .sort((a, b) => b.year - a.year);

      return {
        data: {
          files,
          filesCountByYear,
        },
        message: 'Files found',
        status: 200,
      };
    } catch (error) {
      return {
        message: 'Internal Server Error',
        status: 500,
      };
    }
  }

  public async getById(userId: string, clientId: string, fileId: string) {
    try {
      const file = await db.orm.public.UserClientFiles.select(
        'id',
        'name',
        'date',
        'file',
        'description',
        'userClientId',
      )
        .where({
          id: fileId,
          userId,
          userClientId: clientId,
        })
        .first();

      if (!file) {
        return {
          message: 'File not found',
          status: 404,
        };
      }

      return { data: { file }, message: 'File found', status: 200 };
    } catch (error) {
      return {
        message: 'Internal Server Error',
        status: 500,
      };
    }
  }

  public async delete(userId: string, clientId: string, fileId: string) {
    try {
      const file = await db.orm.public.UserClientFiles.where({
        id: fileId,
        userId,
        userClientId: clientId,
      }).first();

      if (!file) {
        return {
          message: 'File not found',
          status: 404,
        };
      }

      UtilsFileUser.deleteFile(userId, clientId, file.file);

      await db.orm.public.UserClientFiles.where({
        id: fileId,
        userId,
        userClientId: clientId,
      }).delete();

      return {
        message: 'File deleted successfully',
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

export const userClientFilesService = new UserClientFilesService();
