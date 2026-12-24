import type { Config } from '@netlify/server';
import { onShutdown } from '@netlify/server';
import app from '../../src/app';
import prisma from '../../src/lib/prisma';

const port = Number(process.env.PORT) || 8088;

app.listen(port, () => {
  console.log(`ExpenseTrackerBackendJS listening on port ${port}`);
});

onShutdown(async ({ drained }) => {
  await drained;
  await prisma.$disconnect();
});

export const config: Config = {
  path: '/*',
  includedFiles: ['../../node_modules/.prisma/**', '../../node_modules/@prisma/**'],
};
