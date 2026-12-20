import { jwtVerify, SignJWT } from 'jose';

const secret = new TextEncoder().encode(process.env.JWT_SECRET);
const secret_refresh = new TextEncoder().encode(process.env.JWT_REFRESH_SECRET);

export async function generateAccessToken(id: string) {
  return await new SignJWT({
    type: 'access',
  })
    .setProtectedHeader({
      alg: 'HS256',
    })
    .setSubject(id)
    .setIssuedAt()
    .setExpirationTime('15m')
    .sign(secret);
}

export async function generateRefreshToken(id: string) {
  return await new SignJWT({
    type: 'refresh',
  })
    .setProtectedHeader({
      alg: 'HS256',
    })
    .setSubject(id)
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(secret_refresh);
}

export async function verifyAccessToken(token: string) {
  const { payload } = await jwtVerify(token, secret);

  if (payload.type !== 'access') {
    return {
      accessToken: null,
      message: 'Invalid refresh token',
      status: 401,
    };
  }

  return payload;
}

export async function verifyRefreshToken(token: string) {
  const { payload } = await jwtVerify(token, secret_refresh);

  if (payload.type !== 'refresh') {
    return {
      accessToken: null,
      message: 'Invalid refresh token',
      status: 401,
    };
  }

  return payload;
}
