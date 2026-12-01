import { useState } from "react";
import Select from "react-select";
import Avatar from "./Avatar";

interface Member {
  value: string;
  label: string;
}

export default function MemberSelect({ members }: { members: Member[] }) {
  const [member, setMember] = useState<Member | null>(null);

  const handleChange = (member: Member | null) => {
    setMember(member);
  };
  return (
    <Select
      options={members}
      formatOptionLabel={(member) => (
        <div className="flex items-center gap-2">
          <Avatar type="solid" name={member.label} />
          <span>{member.label}</span>
        </div>
      )}
      onChange={(member) => handleChange(member)}
      value={member}
      placeholder="Members"
      isClearable
    />
  );
}
