let { PORT, PROVIDER_URL }: any = process.env;

// REQUIRED ENV VARIABLES

const requriredEnvVars = ["PROVIDER_URL"];

for (const varName of requriredEnvVars) {
  if (!process.env[varName]) {
    throw new Error(`Environment variable ${varName} is required but not set.`);
  }
}

PORT = Number(PORT) || 3000;
PROVIDER_URL = PROVIDER_URL as string;

export { PORT, PROVIDER_URL };
