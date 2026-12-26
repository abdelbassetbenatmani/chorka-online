import type { Portfolio } from "@chorka/contracts";
import { MINIMUM_INVESTMENT } from "@chorka/core";
import { Controller, Get } from "@nestjs/common";

@Controller("portfolio")
export class PortfolioController {
  // shortcut: demo store count, read it from the database once the stores table exists
  @Get()
  getPortfolio(): Portfolio {
    return { storeCount: 24, minimumInvestment: MINIMUM_INVESTMENT };
  }
}
