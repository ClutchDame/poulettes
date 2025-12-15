import { createClient } from "@/lib/supabase/server";
import { Suspense } from "react";

async function PoulettesData({table}: {table: string}) {
  const supabase = await createClient();

  const { data: tableData, error } = await supabase.from(table).select("*");
  if (error) {
    console.error("Supabase error:", error);
  }

  return (
    <div>
      <h2>Data from {table} table:</h2>
      <pre> {JSON.stringify(tableData, null, 2)}</pre>);
    </div>
  )
}
export default function Chicks() {
  return (
    <Suspense fallback={<div>Loading chicks...</div>}>
      <PoulettesData table="chicks" />
      <PoulettesData table="cocks" />
      <PoulettesData table="food" />
      <PoulettesData table="eggs" />
      <PoulettesData table="households" />
      <p>Saisir de nouvelles données :</p>
      <a href="/saisie">Nouvelles données</a>
    </Suspense>
  );
}