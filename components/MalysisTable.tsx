import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export function MalysisTable({ results = [] }: { results: any[] }) {
  if (!results.length) {
    return <p className="text-muted-foreground">No malware analysis data.</p>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>File</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Details</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {results.map((r, idx) => (
          <TableRow key={idx}>
            <TableCell className="font-mono text-sm">
              {r.filePath ?? "N/A"}
            </TableCell>
            <TableCell>
              <Badge
                variant={r.status === "clean" ? "secondary" : "destructive"}
              >
                {r.status ?? "unknown"}
              </Badge>
            </TableCell>
            <TableCell>
              {r.reason ?? "—"}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
