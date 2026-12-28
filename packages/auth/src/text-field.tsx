import { Field, FieldLabel } from "@chorka/ui/components/field";
import { Input } from "@chorka/ui/components/input";
import type { ComponentProps } from "react";

interface Props extends ComponentProps<"input"> {
  name: string;
  label: string;
}

export function TextField({ label, name, ...props }: Props) {
  return (
    <Field>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <Input id={name} name={name} required {...props} />
    </Field>
  );
}
