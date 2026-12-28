"use client";

import { Calendar } from "@chorka/ui/components/calendar";
import { Checkbox } from "@chorka/ui/components/checkbox";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@chorka/ui/components/combobox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@chorka/ui/components/field";
import { Input } from "@chorka/ui/components/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@chorka/ui/components/input-group";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@chorka/ui/components/input-otp";
import { Label } from "@chorka/ui/components/label";
import {
  NativeSelect,
  NativeSelectOption,
} from "@chorka/ui/components/native-select";
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@chorka/ui/components/questionnaire";
import { RadioGroup, RadioGroupItem } from "@chorka/ui/components/radio-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@chorka/ui/components/select";
import { Slider } from "@chorka/ui/components/slider";
import { Switch } from "@chorka/ui/components/switch";
import { Textarea } from "@chorka/ui/components/textarea";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { Demo } from "./demo";

const LEVELS = { basic: "Basic", active: "Active", premium: "Premium" };
const SECTORS = ["Beauté", "Maison", "Mode", "Sport", "Électronique"];
const QUESTIONS = [
  {
    name: "amount",
    required: true,
    choices: [{ value: "small" }, { value: "medium" }],
  },
  {
    name: "goal",
    required: true,
    choices: [{ value: "learn" }, { value: "save" }],
  },
];

export function FormDemos() {
  // A fixed month, so the server and the browser draw the same calendar.
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 0, 15));

  return (
    <>
      <Demo name="field, label, input, textarea">
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="demo-name">Nom complet</FieldLabel>
            <Input id="demo-name" placeholder="Amine Benali" />
            <FieldDescription>
              Comme sur votre pièce d’identité
            </FieldDescription>
          </Field>
          <Field data-invalid>
            <FieldLabel htmlFor="demo-email">E-mail</FieldLabel>
            <Input id="demo-email" defaultValue="amine@" aria-invalid />
            <FieldError>Cette adresse n’est pas complète</FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor="demo-message">Message</FieldLabel>
            <Textarea id="demo-message" placeholder="Votre question" />
          </Field>
          <Field data-disabled>
            <FieldLabel htmlFor="demo-disabled">Désactivé</FieldLabel>
            <Input id="demo-disabled" defaultValue="Non modifiable" disabled />
          </Field>
        </FieldGroup>
      </Demo>
      <Demo name="input-group, select, native-select, combobox">
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="demo-amount">Montant</FieldLabel>
            <InputGroup>
              <InputGroupInput id="demo-amount" defaultValue="50 000" />
              <InputGroupAddon align="inline-end">
                <InputGroupText>DZD</InputGroupText>
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="demo-search">Recherche</FieldLabel>
            <InputGroup>
              <InputGroupAddon>
                <MagnifyingGlassIcon />
              </InputGroupAddon>
              <InputGroupInput id="demo-search" placeholder="Une boutique" />
            </InputGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="demo-level">Niveau (select)</FieldLabel>
            <Select items={LEVELS} defaultValue="active">
              <SelectTrigger id="demo-level">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {Object.entries(LEVELS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <FieldLabel htmlFor="demo-city">Wilaya (native-select)</FieldLabel>
            <NativeSelect id="demo-city" defaultValue="16">
              <NativeSelectOption value="16">Alger</NativeSelectOption>
              <NativeSelectOption value="25">Constantine</NativeSelectOption>
              <NativeSelectOption value="31">Oran</NativeSelectOption>
            </NativeSelect>
          </Field>
          <Field>
            <FieldLabel htmlFor="demo-sector">Secteur (combobox)</FieldLabel>
            <Combobox items={SECTORS}>
              <ComboboxInput id="demo-sector" placeholder="Choisir" />
              <ComboboxContent>
                <ComboboxEmpty>Aucun secteur</ComboboxEmpty>
                <ComboboxList>
                  {(sector: string) => (
                    <ComboboxItem key={sector} value={sector}>
                      {sector}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </Field>
        </FieldGroup>
      </Demo>
      <Demo name="checkbox, radio-group, switch">
        <FieldGroup>
          <Field orientation="horizontal">
            <Checkbox id="demo-risk" defaultChecked />
            <Label htmlFor="demo-risk">J’accepte de partager la perte</Label>
          </Field>
          <RadioGroup defaultValue="add" aria-label="Profit du mois">
            <Field orientation="horizontal">
              <RadioGroupItem id="demo-add" value="add" />
              <Label htmlFor="demo-add">Ajouter le profit au solde</Label>
            </Field>
            <Field orientation="horizontal">
              <RadioGroupItem id="demo-pay" value="pay" />
              <Label htmlFor="demo-pay">Recevoir le profit</Label>
            </Field>
          </RadioGroup>
          <Field orientation="horizontal">
            <Switch id="demo-alerts" defaultChecked />
            <Label htmlFor="demo-alerts">Notifications</Label>
          </Field>
        </FieldGroup>
      </Demo>
      <Demo name="slider, input-otp">
        <Slider
          defaultValue={[50]}
          aria-label="Montant en milliers de dinars"
          className="mb-4"
        />
        <InputOTP maxLength={6} aria-label="Code reçu">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      </Demo>
      <Demo name="calendar">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          defaultMonth={date}
          className="mx-auto rounded-lg border"
        />
      </Demo>
      <Demo name="questionnaire">
        <Questionnaire
          items={QUESTIONS}
          onSubmit={(event) => event.preventDefault()}
        >
          <QuestionnaireProgress />
          <QuestionnaireItem name="amount" required>
            <QuestionnaireTitle>
              Combien voulez-vous investir ?
            </QuestionnaireTitle>
            <QuestionnaireDescription>
              Vous pourrez ajouter plus tard.
            </QuestionnaireDescription>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="small">
                <span className="font-medium">Moins de 50 000 DZD</span>
                <QuestionnaireChoiceDescription>
                  Niveau Basic
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
              <QuestionnaireChoice value="medium">
                <span className="font-medium">50 000 DZD ou plus</span>
                <QuestionnaireChoiceDescription>
                  Niveau Active
                </QuestionnaireChoiceDescription>
              </QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>
          <QuestionnaireItem name="goal" required>
            <QuestionnaireTitle>Quel est votre objectif ?</QuestionnaireTitle>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="learn">Découvrir</QuestionnaireChoice>
              <QuestionnaireChoice value="save">Épargner</QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>
          <QuestionnaireActions>
            <QuestionnairePrevious>Retour</QuestionnairePrevious>
            <QuestionnaireNext>Suivant</QuestionnaireNext>
            <QuestionnaireSubmit>Terminer</QuestionnaireSubmit>
          </QuestionnaireActions>
        </Questionnaire>
      </Demo>
    </>
  );
}
