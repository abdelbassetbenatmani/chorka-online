import { Module } from "@nestjs/common";
import { PortfolioModule } from "./modules/portfolio/portfolio.module.js";

@Module({ imports: [PortfolioModule] })
export class AppModule {}
