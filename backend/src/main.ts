import { createApp } from "./app";
import { buildContainer } from "./config/container";
import { env } from "./config/env";
import { MongoConnection } from "./shared/infrastructure/mongo/MongoConnection";

async function bootstrap() {
  await new MongoConnection(env.MONGODB_URI).connect();
  createApp(buildContainer()).listen(env.PORT, () => {
    console.log(`Servidor en http://localhost:${env.PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error(err);
  process.exit(1);
});
