"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { InsightsTable } from "./InsightsTable";
import { MalysisTable } from "./MalysisTable";
import { DependenciesTable } from "./DependenciesTable";

export function PackageTabs({
  insights,
  malysis,
}: {
  insights: any;
  malysis: any;
}) {
  return (
    <Tabs defaultValue="overview" className="w-full">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="insights">Insights</TabsTrigger>
        <TabsTrigger value="malysis">Malysis</TabsTrigger>
        <TabsTrigger value="dependencies">Dependencies</TabsTrigger>
      </TabsList>

      <TabsContent value="overview">
        <p className="text-muted-foreground mt-4">
          This report summarizes security insights for the selected package
          version.
        </p>
      </TabsContent>

      <TabsContent value="insights">
        <InsightsTable findings={insights?.findings ?? []} />
      </TabsContent>

      <TabsContent value="malysis">
        <MalysisTable results={malysis?.results ?? []} />
      </TabsContent>

      <TabsContent value="dependencies">
        <DependenciesTable deps={insights?.dependencies ?? []} />
      </TabsContent>
    </Tabs>
  );
}
