import { CheckCircle2, CloudCog, FlaskConical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ProjectStatus } from "@/types/portfolio";

export function StatusBadge({ status }: { status: ProjectStatus }) {
  if (status === "Production") {
    return (
      <Badge variant="production">
        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
        <span>Production</span>
      </Badge>
    );
  }

  if (status === "Infrastructure proof") {
    return (
      <Badge variant="infra">
        <CloudCog className="h-3 w-3" aria-hidden="true" />
        <span>Infrastructure proof</span>
      </Badge>
    );
  }

  return (
    <Badge variant="outline">
      <FlaskConical className="h-3 w-3" aria-hidden="true" />
      <span>{status}</span>
    </Badge>
  );
}
