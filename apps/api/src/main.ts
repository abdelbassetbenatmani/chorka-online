import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.js";

const app = await NestFactory.create(AppModule, {
  // Better Auth reads the raw request. AuthModule adds the parser back for other routes.
  bodyParser: false,
});
await app.listen(4000);
