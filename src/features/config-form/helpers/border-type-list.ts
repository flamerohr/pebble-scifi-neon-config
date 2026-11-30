import type { SelectOption } from "#components/form/select/select";

export const borderTypeList: SelectOption[] = [
  {
    value: 1,
    label: "Default",
  },
  { value: 0, label: "No border" },
  {
    value: 2,
    label: "Tightly boxed",
  },
];
