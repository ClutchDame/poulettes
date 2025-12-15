"use client";

import { createClient } from "@/lib/supabase/server";
import React, { Suspense, useState } from 'react';

const SaisieComponent: React.FC = () => {
  const [dateValue, setDateValue] = useState("12-05-2025");
  const [eggsValue, setEggsValue] = useState(0);
  
  async function createEntry(eggsNumber: number, date_harvest: string) {
    const supabase = await createClient();
    const dateFormatted = Date.parse(date_harvest)

    const { data, error } = await supabase
      .from('eggs')
      .insert([
        { number: eggsNumber, date_harvest: new Date(dateFormatted).toLocaleDateString('en-US'), created_at: new Date().toLocaleDateString('en-US') },// Date format? 
      ])
      .select() // Return the inserted data

    if (error) console.error('Error creating eggs entry:', error)
    else console.log('boom ~ Created Eggs Entry:', data)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('boom ~ Form submitted with value:', dateValue);
    
    createEntry(eggsValue, dateValue)
    
  };

  return (
    <>
      <h2>Comptage des poules</h2>
      <p>Date du comptage:</p>
      <Suspense fallback={<span>...</span>}>
        <form onSubmit={handleSubmit}>
          <input
            type="date"
            value={dateValue}
            onChange={e => setDateValue(e.target.value)}
            placeholder="Saisir une date de ramassage"
          />
          <input
            type="number"
            value={eggsValue}
            onChange={e => setEggsValue(parseInt(e.target.value) || 0)}
            placeholder="Nombre d'oeufs ramassés"
          />
          <button type="submit">Submit</button>
        </form>
      </Suspense>
    </>
  );
};

export default SaisieComponent