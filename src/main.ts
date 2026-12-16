// Must be imported first
import './instrument';

import { NestFactory } from '@nestjs/core';
import * as Sentry from '@sentry/nestjs';
import { AppModule } from './app.module';

async function main() {
  const app = await NestFactory.create(AppModule, { logger: ['error', 'warn'] });
  await app.listen(3000);

  // Print every span the SDK creates
  Sentry.getClient()?.on('spanEnd', span => console.log('  ', Sentry.spanToJSON(span).name));

  for (const route of ['standalone', 'base', 'child']) {
    console.log(`\nGET /${route}`);
    await fetch(`http://localhost:3000/${route}`);
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  await Sentry.flush();
  process.exit();
}

main();
