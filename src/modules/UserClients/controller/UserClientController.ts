import type { Request, Response } from 'express';
import { userClientService } from '../service/UserClientService';

class UserClientController {
  public async create(req: Request, res: Response) {
    const userId = req.user!.id;

    const client = await userClientService.create(userId, req.body);

    return res.status(client.status).json({
      client: client.client,
      message: client.message,
    });
  }

  public async update(req: Request, res: Response) {
    const userId = req.user!.id;

    const { id } = req.params;
    const client = await userClientService.update(userId, { id, ...req.body });

    return res.status(client.status).json({
      client,
      message: client.message,
    });
  }

  public async getAll(req: Request, res: Response) {
    const userId = req.user!.id;

    const page = Number(req.query.page) || 1;

    const clients = await userClientService.getAll(userId, page);

    return res.status(clients.status).json({
      clients: clients.clients,
      message: clients.message,
    });
  }

  public async getById(req: Request<{ id: string }>, res: Response) {
    const userId = req.user!.id;

    const { id } = req.params;
    const client = await userClientService.getById(userId, id);

    return res.status(client.status).json({
      client,
      message: client.message,
    });
  }

  public async delete(req: Request<{ id: string }>, res: Response) {
    const userId = req.user!.id;

    const { id } = req.params;

    const client = await userClientService.delete(userId, id);

    return res.status(client.status).json({
      message: client.message,
    });
  }
}

export const userClientController = new UserClientController();
