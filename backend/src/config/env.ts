import 'dotenv/config';

export interface Env {
  nodeEnv: 'development' | 'production' | 'test';
  port: number;
  mongodbUri: string;
  mongodbDatabase: string;
  jwtSecret: string;
  jwtExpiresIn: string;
  catalogUrl: string;
  adminApiKey: string | null;
  langueEdu: {
    baseUrl: string;
    username: string;
    password: string;
    clientId: string;
  };
  maxUploadBytes: number;
}

function required(name: string, value: string | undefined): string {
  if (!value || !value.trim()) {
    throw new Error(`Eksik environment degiskeni: ${name}`);
  }
  return value.trim();
}

export function loadEnv(source: NodeJS.ProcessEnv = process.env): Env {
  const nodeEnv = (source.NODE_ENV ?? 'development') as Env['nodeEnv'];
  if (!['development', 'production', 'test'].includes(nodeEnv)) {
    throw new Error(`Gecersiz NODE_ENV: ${nodeEnv}`);
  }
  const port = Number(source.PORT ?? 4000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`Gecersiz PORT: ${source.PORT}`);
  }

  return {
    nodeEnv,
    port,
    mongodbUri: required('MONGODB_URI', source.MONGODB_URI),
    mongodbDatabase: required('MONGODB_DATABASE', source.MONGODB_DATABASE),
    jwtSecret: required('JWT_SECRET', source.JWT_SECRET),
    jwtExpiresIn: source.JWT_EXPIRES_IN?.trim() || '7d',
    catalogUrl: required('CATALOG_URL', source.CATALOG_URL),
    adminApiKey: source.ADMIN_API_KEY?.trim() || null,
    langueEdu: {
      baseUrl: (source.LANGUEEDU_API_BASE_URL?.trim() || 'https://api.langueedu.com').replace(/\/$/, ''),
      username: required('LANGUEEDU_USERNAME', source.LANGUEEDU_USERNAME),
      password: required('LANGUEEDU_PASSWORD', source.LANGUEEDU_PASSWORD),
      clientId: source.LANGUEEDU_CLIENT_ID?.trim() || 'langueedu-web',
    },
    // 1 GB (madde 4)
    maxUploadBytes: 1024 * 1024 * 1024,
  };
}
