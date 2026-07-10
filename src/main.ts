import { NestFactory } from "@nestjs/core";
import morgan from "morgan";
import { AppModule } from "./app.module";
import { ValidationPipe } from "@nestjs/common";
import { TransformInterceptor } from "./utils/transform.interceptor";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  //* Global Pipes must be before Global Interceptors
  app.useGlobalPipes(new ValidationPipe());

  app.use(morgan("dev"));

  //* Global Interceptors
  app.useGlobalInterceptors(new TransformInterceptor());

  await app.listen(process.env.PORT ?? 1111);
}
void bootstrap();
