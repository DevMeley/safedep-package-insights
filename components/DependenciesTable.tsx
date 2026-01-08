import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export function DependenciesTable({ deps = [] }: { deps: any[] }) {
  if (!deps.length) {
    return <p className="text-muted-foreground">No dependency data.</p>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Package</TableHead>
          <TableHead>Version</TableHead>
          <TableHead>Risk</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {deps.map((d, idx) => (
          <TableRow key={idx}>
            <TableCell>{d.name}</TableCell>
            <TableCell className="font-mono text-sm">
              {d.version}
            </TableCell>
            <TableCell>
              <Badge variant="outline">
                {d.risk ?? "unknown"}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
