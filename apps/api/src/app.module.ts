import { Module } from "@nestjs/common";
import { AuthModule } from "@thallesp/nestjs-better-auth";
import { auth } from "./modules/auth/auth.js";
import { PortfolioModule } from "./modules/portfolio/portfolio.module.js";

// AuthModule protects every route. Use @AllowAnonymous() to make one public.
@Module({ imports: [AuthModule.forRoot({ auth }), PortfolioModule] })
export class AppModule {}
