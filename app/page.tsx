"use client"

import { createClient } from "@/lib/supabase/server";
import { useEffect, useState } from "react";

function PoulettesData({table}: {table: string}) {
  const supabase = createClient();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData(table: string) {
      const { data: result } = await supabase
        .from(table)
        .select('*')
      
      if (result) setData(result)
      setLoading(false)
    }
    
    fetchData(table)
  }, [])


  return loading ?  <div>Chargement des données...</div> : (
    <div>
      <h2>Data from {table} table:</h2>
      <pre> {JSON.stringify(data, null, 2)}</pre>);
    </div>
  )
}

export default function Home() {
  return (
    <>
      <p>Saisir de nouvelles données :</p>
      <a href="/saisie">Nouvelles données</a>
      <PoulettesData table="chicks" />
      <PoulettesData table="cocks" />
      <PoulettesData table="food" />
      <PoulettesData table="eggs" />
      <PoulettesData table="households" />
    </>
  );
}