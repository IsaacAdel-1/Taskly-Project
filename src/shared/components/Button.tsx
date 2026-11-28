
import { type LucideIcon} from "lucide-react";

export default function Button({label , icon: Icon, style } :{label : string ;icon? : LucideIcon; style : string }) {
  return (
    <button className={`bg-linear-to-r from-brand to-brand-500 rounded-xs text-label-medium ${style}`}>{ Icon && <Icon className="me-.8"/> } {label}</button>
  )
}
