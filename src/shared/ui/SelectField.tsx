"use client";

import { useId } from "react";
import { Field, FieldLabel } from "./field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";

/** 화면에는 선택지 이름을 표시하고 폼에는 해당 식별자를 제출한다. */
export function SelectField({
  label,
  options,
  placeholder,
  ...props
}: {
  label: string;
  options: { value: string; label: string }[];
  placeholder: string;
  name?: string;
  required?: boolean;
  defaultValue?: string;
  value?: string | null;
  onValueChange?: (value: string | null) => void;
}) {
  const id = useId();
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Select<string> items={options} {...props}>
        <SelectTrigger id={id} className="w-full">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}
