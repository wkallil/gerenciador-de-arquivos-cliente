import type { Request, Response } from 'express';
import { userClientFilesService } from '../service/UserClientFilesService';

class UserClientFilesController {
  public async create(req: Request<{ clientId: string }>, res: Response) {
    const userId = req.user!.id;
    const { clientId } = req.params;

    if (!req.file) {
      return res.status(400).json({
        message: 'File is required',
      });
    }

    const clientFile = await userClientFilesService.create(
      userId,
      clientId,
      req.body,
      req.file,
    );

    return res.status(clientFile.status).json({
      ...clientFile,
      message: clientFile.message,
    });
  }

  public async getAll(req: Request<{ clientId: string }>, res: Response) {
    const userId = req.user!.id;
    const { clientId } = req.params;
    const year =
      req.query.year !== undefined ? Number(req.query.year) : undefined;

    const clientsFiles = await userClientFilesService.getAll(
      userId,
      clientId,
      year,
    );

    return res.status(clientsFiles.status).json({
      ...clientsFiles.data,
      message: clientsFiles.message,
    });
  }

  public async update(
    req: Request<{ clientId: string; fileId: string }>,
    res: Response,
  ) {
    const userId = req.user!.id;
    const { clientId, fileId } = req.params;

    const clientFiles = await userClientFilesService.update(
      userId,
      clientId,
      fileId,
      req.body,
      req.file,
    );

    return res.status(clientFiles.status).json({
      ...clientFiles.file,
      message: clientFiles.message,
    });
  }

  public async getById(
    req: Request<{ clientId: string; fileId: string }>,
    res: Response,
  ) {
    const userId = req.user!.id;
    const { clientId, fileId } = req.params;

    const clientFiles = await userClientFilesService.getById(
      userId,
      clientId,
      fileId,
    );

    return res.status(clientFiles.status).json({
      ...clientFiles.data,
      message: clientFiles.message,
    });
  }

  public async delete(
    req: Request<{ clientId: string; fileId: string }>,
    res: Response,
  ) {
    const userId = req.user!.id;
    const { clientId, fileId } = req.params;

    const clientFiles = await userClientFilesService.delete(
      userId,
      clientId,
      fileId,
    );

    return res.status(clientFiles.status).json({
      ...clientFiles,
      message: clientFiles.message,
    });
  }
}

export const userClientFilesController = new UserClientFilesController();
