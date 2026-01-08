import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export function InsightsTable({ findings = [] }: { findings: any[] }) {
  if (!findings.length) {
    return <p className="text-muted-foreground">No insights available.</p>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Issue</TableHead>
          <TableHead>Severity</TableHead>
          <TableHead>Description</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {findings.map((f, idx) => (
          <TableRow key={idx}>
            <TableCell>{f.title}</TableCell>
            <TableCell>
              <Badge variant="destructive">{f.severity}</Badge>
            </TableCell>
            <TableCell>{f.description}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
