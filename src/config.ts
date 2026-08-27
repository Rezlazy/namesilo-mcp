export const LIVE_API_URL = "https://www.namesilo.com/api";
export const LIVE_BATCH_URL = "https://www.namesilo.com/apibatch";
export const SANDBOX_API_URL = "https://sandbox.namesilo.com/api";
export const SANDBOX_BATCH_URL = "https://sandbox.namesilo.com/apibatch";

export interface NameSiloConfig {
  apiKey: string;
  apiUrl: string;
  batchUrl: string;
}

function truthy(value: string | undefined): boolean {
  if (!value) return false;
  return ["1", "true", "yes", "on"].includes(value.trim().toLowerCase());
}

export function loadConfig(
  env: NodeJS.ProcessEnv = process.env,
): NameSiloConfig {
  const apiKey = env.NAMESILO_API_KEY?.trim();
  if (!apiKey) {
    throw new Error(
      "NAMESILO_API_KEY is required (API Manager in your NameSilo account)",
    );
  }

  const sandbox = truthy(env.NAMESILO_SANDBOX);
  const batch = truthy(env.NAMESILO_BATCH);

  const apiUrl = (
    env.NAMESILO_API_URL ?? (sandbox ? SANDBOX_API_URL : LIVE_API_URL)
  ).replace(/\/$/, "");
  const batchUrl = (
    env.NAMESILO_BATCH_URL ?? (sandbox ? SANDBOX_BATCH_URL : LIVE_BATCH_URL)
  ).replace(/\/$/, "");

  return {
    apiKey,
    apiUrl: batch ? batchUrl : apiUrl,
    batchUrl,
  };
}
