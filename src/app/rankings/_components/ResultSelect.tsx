import { SelectField } from "@/shared/ui/SelectField";
import { results } from "@/domains/club/model/match";

/** 백 기준의 승패를 전적과 승급전에서 일관되게 제출한다. */
export function ResultSelect({ value }: { value?: keyof typeof results }) {
  return (
    <SelectField
      label="결과"
      name="result"
      placeholder="결과 선택"
      defaultValue={value}
      required
      options={Object.entries(results).map(([value, label]) => ({
        value,
        label,
      }))}
    />
  );
}
