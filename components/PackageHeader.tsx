import { Badge } from "@/components/ui/badge";

interface Props {
  ecosystem: string;
  name: string;
  version: string;
}

export function PackageHeader({ ecosystem, name, version }: Props) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-semibold">
          {name}
        </h1>
        <p className="text-muted-foreground">
          {ecosystem} • v{version}
        </p>
      </div>

      <Badge variant="outline">
        Public Package
      </Badge>
    </div>
  );
}
