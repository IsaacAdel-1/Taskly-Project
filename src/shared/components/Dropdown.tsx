import { useState } from "react";
import Select from "react-select";
type Option = { value: string; label: string };

export default function Dropdown({
  statusOptions,
}: {
  statusOptions: Option[];
}) {
  const [status, setStatus] = useState<Option | null>(null);
  return (
    <Select
      options={statusOptions}
      value={status}
      onChange={(option) => setStatus(option)}
      placeholder="All Statuses"
      isClearable
    />
  );
}
