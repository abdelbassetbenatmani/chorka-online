import { Button } from "@chorka/ui/components/button";
import { FieldGroup } from "@chorka/ui/components/field";
import type { FormEventHandler, ReactNode } from "react";
import { Notice } from "./notice";

interface Props {
  submit: string;
  error: string | null;
  pending: boolean;
  onSubmit: FormEventHandler<HTMLFormElement>;
  children: ReactNode;
}

export function AuthForm({
  submit,
  error,
  pending,
  onSubmit,
  children,
}: Props) {
  return (
    // "post" keeps the password out of the address if JavaScript is not ready yet.
    <form method="post" onSubmit={onSubmit}>
      {error && <Notice variant="destructive">{error}</Notice>}
      <FieldGroup>
        {children}
        <Button type="submit" disabled={pending}>
          {pending ? "Un instant…" : submit}
        </Button>
      </FieldGroup>
    </form>
  );
}
