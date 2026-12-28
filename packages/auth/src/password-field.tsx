"use client";

import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@chorka/ui/components/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@chorka/ui/components/input-group";
import { EyeIcon, EyeSlashIcon } from "@phosphor-icons/react";
import { useState } from "react";

interface Props {
  label: string;
  /** A new password shows the length rule and lets the browser suggest one. */
  isNew?: boolean;
}

export function PasswordField({ label, isNew = false }: Props) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeSlashIcon : EyeIcon;

  return (
    <Field>
      <FieldLabel htmlFor="password">{label}</FieldLabel>
      <InputGroup>
        <InputGroupInput
          id="password"
          name="password"
          type={visible ? "text" : "password"}
          autoComplete={isNew ? "new-password" : "current-password"}
          minLength={isNew ? 8 : undefined}
          aria-describedby={isNew ? "password-rule" : undefined}
          required
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-sm"
            aria-label={
              visible ? "Masquer le mot de passe" : "Afficher le mot de passe"
            }
            onClick={() => setVisible(!visible)}
          >
            <Icon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      {isNew && (
        <FieldDescription id="password-rule">
          Au moins 8 caractères
        </FieldDescription>
      )}
    </Field>
  );
}
