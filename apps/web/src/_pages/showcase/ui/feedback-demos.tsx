"use client";

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@chorka/ui/components/alert";
import { Button } from "@chorka/ui/components/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@chorka/ui/components/empty";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@chorka/ui/components/progress";
import { Skeleton } from "@chorka/ui/components/skeleton";
import { Spinner } from "@chorka/ui/components/spinner";
import { toast } from "@chorka/ui/components/toast";
import {
  CheckCircleIcon,
  CoinsIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import { Demo } from "./demo";

export function FeedbackDemos() {
  return (
    <>
      <Demo name="alert">
        <Alert role="status">
          <CheckCircleIcon />
          <AlertTitle>Reçu accepté</AlertTitle>
          <AlertDescription>
            Votre argent travaille à partir du 1er février.
          </AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <WarningCircleIcon />
          <AlertTitle>Reçu refusé</AlertTitle>
          <AlertDescription>Le montant n’est pas lisible.</AlertDescription>
        </Alert>
      </Demo>
      <Demo name="toast">
        <Button
          variant="outline"
          onClick={() =>
            toast.add({
              type: "success",
              title: "Demande envoyée",
              description: "Réponse sous deux jours.",
            })
          }
        >
          Success
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.add({ type: "error", title: "Le service ne répond pas" })
          }
        >
          Error
        </Button>
      </Demo>
      <Demo name="progress, spinner, skeleton">
        <Progress value={53} className="w-full">
          <ProgressLabel>Avant le niveau Premium</ProgressLabel>
          <ProgressValue />
        </Progress>
        <Button disabled>
          <Spinner data-icon="inline-start" />
          Envoi
        </Button>
        <div className="flex flex-1 items-center gap-3">
          <Skeleton className="size-9 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-2/3" />
          </div>
        </div>
      </Demo>
      <Demo name="empty">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <CoinsIcon />
            </EmptyMedia>
            <EmptyTitle>Aucun dépôt</EmptyTitle>
            <EmptyDescription>
              Vous pouvez commencer avec 10 000 DZD.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button>Investir</Button>
          </EmptyContent>
        </Empty>
      </Demo>
    </>
  );
}
