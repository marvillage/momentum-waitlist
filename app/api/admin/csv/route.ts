import { getAllSignups } from "@/lib/waitlist";

export const dynamic = "force-dynamic";

function csvCell(v: string | null): string {
  const s = (v ?? "").replace(/"/g, '""');
  return `"${s}"`;
}

export async function GET() {
  const rows = await getAllSignups();
  const header = ["name", "email", "occupation", "challenge", "created_at"];
  const lines = [
    header.join(","),
    ...rows.map((r) =>
      [r.name, r.email, r.occupation, r.challenge, r.created_at].map(csvCell).join(","),
    ),
  ];
  // BOM so Excel reads UTF-8 correctly
  const body = "﻿" + lines.join("\r\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="momentum-waitlist.csv"`,
    },
  });
}
