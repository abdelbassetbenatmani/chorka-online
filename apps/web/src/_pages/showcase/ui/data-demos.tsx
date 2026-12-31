"use client";

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@chorka/ui/components/avatar";
import { Badge } from "@chorka/ui/components/badge";
import { Button } from "@chorka/ui/components/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@chorka/ui/components/card";
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@chorka/ui/components/chart";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@chorka/ui/components/item";
import { Kbd, KbdGroup } from "@chorka/ui/components/kbd";
import { Stat, StatList } from "@chorka/ui/components/stat";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@chorka/ui/components/table";
import { ReceiptIcon, StorefrontIcon } from "@phosphor-icons/react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { Demo } from "./demo";

const MONTHS = [
  { month: "Août", sales: 186, costs: 120 },
  { month: "Sept.", sales: 205, costs: 140 },
  { month: "Oct.", sales: 157, costs: 168 },
  { month: "Nov.", sales: 273, costs: 170 },
  { month: "Déc.", sales: 249, costs: 161 },
];
const CHART: ChartConfig = {
  sales: { label: "Ventes", color: "var(--chart-1)" },
  costs: { label: "Coûts", color: "var(--chart-2)" },
};
const STORES = [
  { name: "Dar Maison", sector: "Maison", result: "+ 84 000 DZD" },
  { name: "Zina", sector: "Beauté", result: "+ 41 500 DZD" },
  { name: "Tell Sport", sector: "Sport", result: "− 12 000 DZD" },
];

export function DataDemos() {
  return (
    <>
      <Demo name="stat" wide>
        <div className="w-full">
          <StatList>
            <Stat label="Investi" value="50 000 DA" />
            <Stat
              label="Résultat du mois"
              value={<span className="text-profit">+1 200 DA</span>}
              hint="Novembre"
            />
          </StatList>
        </div>
      </Demo>
      <Demo name="card">
        <Card className="w-full">
          <CardHeader>
            <CardTitle>Total investi</CardTitle>
            <CardDescription>Depuis janvier 2026</CardDescription>
            <CardAction>
              <Badge variant="secondary">Active</Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="font-heading text-2xl font-semibold tabular-nums">
            80 000 DZD
          </CardContent>
          <CardFooter>
            <Button className="w-full">Ajouter un dépôt</Button>
          </CardFooter>
        </Card>
      </Demo>
      <Demo name="chart">
        <ChartContainer config={CHART} className="h-56 w-full">
          <BarChart data={MONTHS} accessibilityLayer>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="sales" fill="var(--color-sales)" radius={4} />
            <Bar dataKey="costs" fill="var(--color-costs)" radius={4} />
          </BarChart>
        </ChartContainer>
      </Demo>
      <Demo name="table" wide>
        <Table>
          <TableCaption>Exemple de résultats, décembre 2026</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Boutique</TableHead>
              <TableHead>Secteur</TableHead>
              <TableHead className="text-end">Résultat</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {STORES.map((store) => (
              <TableRow key={store.name}>
                <TableCell className="font-medium">{store.name}</TableCell>
                <TableCell>{store.sector}</TableCell>
                <TableCell
                  className={`text-end tabular-nums ${store.result.startsWith("+") ? "text-profit" : "text-loss"}`}
                >
                  {store.result}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={2}>Total</TableCell>
              <TableCell className="text-end text-profit tabular-nums">
                + 113 500 DZD
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </Demo>
      <Demo name="item">
        <ItemGroup className="w-full">
          <Item variant="outline">
            <ItemMedia variant="icon">
              <ReceiptIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Dépôt de 50 000 DZD</ItemTitle>
              <ItemDescription>Reçu envoyé le 12 janvier</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button size="sm" variant="outline">
                Voir
              </Button>
            </ItemActions>
          </Item>
          <Item variant="muted">
            <ItemMedia variant="icon">
              <StorefrontIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Dar Maison</ItemTitle>
              <ItemDescription>Nouvelle boutique</ItemDescription>
            </ItemContent>
          </Item>
        </ItemGroup>
      </Demo>
      <Demo name="badge, avatar, kbd">
        <Badge>Nouveau</Badge>
        <Badge className="bg-profit/10 text-profit">Accepté</Badge>
        <Badge variant="secondary">En attente</Badge>
        <Badge variant="outline">Brouillon</Badge>
        <Badge variant="destructive">Refusé</Badge>
        <div className="flex w-full items-center gap-4">
          <Avatar size="lg">
            <AvatarFallback>AB</AvatarFallback>
            <AvatarBadge />
          </Avatar>
          <AvatarGroup>
            <Avatar>
              <AvatarFallback>SK</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>YM</AvatarFallback>
            </Avatar>
            <AvatarGroupCount>+3</AvatarGroupCount>
          </AvatarGroup>
        </div>
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </Demo>
    </>
  );
}
