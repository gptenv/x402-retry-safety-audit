import { z } from 'zod';
export const comparisonOutputs = { audit_x402_retry_safety: z.record(z.string(), z.json()) };
