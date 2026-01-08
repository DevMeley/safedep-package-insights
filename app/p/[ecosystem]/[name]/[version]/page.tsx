import { getInsights } from "@/app/actions/getPackageInsights";
import { getMalysis } from "@/app/actions/getPackageMalysis";
import { PackageHeader } from "@/components/PackageHeader";
import { PackageTabs } from "@/components/PackageTab";
import { SummaryCards } from "@/components/SummaryCards";

interface PageProps {
  params: {
    ecosystem: string;
    name: string;
    version: string;
  };
}

export default async function PackagePage({ params }: PageProps) {
  const { ecosystem, name, version } = await params;

  const insights = await getInsights(ecosystem, name, version).catch(
    () => null
  );
  const malysis = await getMalysis(ecosystem, name, version).catch(() => null);

  return (
    <div className="p-8 space-y-6">
      <PackageHeader ecosystem={ecosystem} name={name} version={version} />
      {insights ? (
        <>
          <SummaryCards insights={insights} />
          <PackageTabs insights={insights} malysis={malysis} />
        </>
      ) : (
        <p className="text-muted-foreground">
          No security data available for this package version. This may occur if
          the package has not been analyzed yet.
        </p>
      )}
    </div>
  );
}
