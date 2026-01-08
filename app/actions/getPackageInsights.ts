"use server";

export async function getInsights(
  ecosystem: string,
  name: string,
  version: string
) {

  const res = await fetch(
    `https://api.safedep.io/insights/v1/${ecosystem}/package/${name}/${version}`,
    {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${process.env.SAFEDEP_API_KEY}`,
        "X-Tenant-ID": process.env.SAFEDEP_TENANT_ID!,
      },
      cache: "no-store",
    }
  );


  if (!res.ok) {
    throw new Error(`SafeDep Insights error: ${res.status}`);
  }

  return res.json();
}
