import { fieldStyle } from "@/shared/ui/styles";
import { results } from "@/domains/club/model/match";

/** 백 기준의 승패를 전적과 승급전에서 일관되게 제출한다. */
export function ResultSelect({ value }: { value?: keyof typeof results }) {
  return (
    <label className="grid gap-1 text-sm">
      결과
      <select
        className={fieldStyle}
        name="result"
        defaultValue={value ?? ""}
        required
      >
        <option value="" disabled>
          결과 선택
        </option>
        {Object.entries(results).map(([code, label]) => (
          <option key={code} value={code}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );
}
