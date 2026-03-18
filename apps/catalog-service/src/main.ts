import { NestFactory } from '@nestjs/core'
import { AppModule } from '@repo/catalog-core'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  await app.listen(process.env.PORT ?? 3000)
}
void bootstrap()
