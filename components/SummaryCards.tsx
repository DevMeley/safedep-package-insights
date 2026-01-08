import { Card, CardContent } from "@/components/ui/card";

export function SummaryCards({ insights }: { insights: any }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card>
        <CardContent className="p-4">
          <p className="text-sm text-muted-foreground">Risk Level</p>
          <p className="text-xl font-semibold">
            {insights?.riskLevel ?? "Unknown"}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <p className="text-sm text-muted-foreground">License</p>
          <p className="text-xl font-semibold">
            {insights?.license ?? "N/A"}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <p className="text-sm text-muted-foreground">Maintained</p>
          <p className="text-xl font-semibold">
            {insights?.maintained ? "Yes" : "Unknown"}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
