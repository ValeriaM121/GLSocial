import 'dotenv/config';
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
//import type { Contract } from './contract';
import contractJson from './contract.json' with { type: 'json' };
import { createQueryLogger } from '../config/database.js';
import { lints, budgets } from '@prisma/orm-postgres/family-runtime';

export const contract = contractFromJson(contractJson);

export const db = postgres({
  contract,
  url: process.env.DATABASE_URL,
  middleware: [
    ...(process.env.NODE_ENV === 'development' ? [createQueryLogger()] :[]),
    lints(),
    budgets({maxRows: 10_000, maxLatencyMs: 1_000})
  ],
});
