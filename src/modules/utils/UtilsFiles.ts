import fs from 'node:fs';
import path from 'node:path';

export class UtilsFileUser {
  private static _userPath = ['assets', 'files'];

  private static _getUserPath(userId: string) {
    return path.resolve(...this._userPath, userId);
  }

  private static _getClientPath(userId: string, clientId: string) {
    return path.resolve(...this._userPath, userId, clientId);
  }

  private static _getFilePath(
    userId: string,
    clientId: string,
    fileName: string,
  ) {
    return path.resolve(...this._userPath, userId, clientId, fileName);
  }

  public static createFolderUser(userId: string) {
    const userPath = this._getUserPath(userId);
    fs.mkdirSync(userPath, {
      recursive: true,
    });
  }

  public static deleteFolderUser(userId: string) {
    const userPath = this._getUserPath(userId);

    if (fs.existsSync(userPath)) {
      fs.rmSync(userPath, {
        recursive: true,
      });
    }
  }

  public static createFolderClient(userId: string, clientId: string) {
    const clientPath = this._getClientPath(userId, clientId);

    fs.mkdirSync(clientPath, {
      recursive: true,
    });
  }

  public static deleteFolderClient(userId: string, clientId: string) {
    const clientPath = this._getClientPath(userId, clientId);

    if (fs.existsSync(clientPath)) {
      fs.rmSync(clientPath, {
        recursive: true,
      });
    }
  }

  public static saveFile(
    userId: string,
    clientId: string,
    fileName: string,
    buffer: Buffer,
  ) {
    this.createFolderClient(userId, clientId);

    const filePath = this._getFilePath(userId, clientId, fileName);

    fs.writeFileSync(filePath, buffer);

    return filePath;
  }

  public static deleteFile(userId: string, clientId: string, fileName: string) {
    const filePath = this._getFilePath(userId, clientId, fileName);

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
}
