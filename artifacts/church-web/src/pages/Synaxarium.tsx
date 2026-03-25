import React, { useState } from "react";
import { Book, Plus } from "lucide-react";
import { useListSynaxarium } from "@workspace/api-client-react";

export default function Synaxarium() {
  const [month, setMonth] = useState<number>(1); // Thout
  const [day, setDay] = useState<number>(1);
  
  const { data: entries, isLoading } = useListSynaxarium({ month, day });

  const copticMonths = [
    "Thout", "Paopi", "Hathor", "Koiak", "Tobi", "Meshir", 
    "Paramhat", "Paremhotep", "Pashons", "Paoni", "Epip", "Mesori", "Nasie"
  ];

  return (
    <div className="min-h-screen pt-28 pb-20 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        <div className="text-center mb-12">
          <Book className="h-12 w-12 mx-auto text-primary mb-6 opacity-80" />
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-secondary dark:text-primary mb-4">
            The Synaxarium
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            The Coptic Orthodox Calendar of Saints
          </p>

          <div className="bg-card p-4 rounded-2xl border border-border shadow-md max-w-md mx-auto flex items-center gap-4">
            <select 
              value={month} 
              onChange={(e) => setMonth(Number(e.target.value))}
              className="flex-1 bg-background border border-border rounded-xl px-4 py-3 text-lg font-medium focus:ring-2 focus:ring-primary outline-none"
            >
              {copticMonths.map((m, i) => (
                <option key={i} value={i + 1}>{m}</option>
              ))}
            </select>
            <select 
              value={day} 
              onChange={(e) => setDay(Number(e.target.value))}
              className="w-24 bg-background border border-border rounded-xl px-4 py-3 text-lg font-medium focus:ring-2 focus:ring-primary outline-none text-center"
            >
              {Array.from({ length: 30 }, (_, i) => i + 1).map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className="animate-pulse bg-card rounded-3xl h-96"></div>
        ) : entries && entries.length > 0 ? (
          <div className="space-y-8">
            {entries.map((entry) => (
              <div key={entry.id} className="bg-card rounded-3xl overflow-hidden shadow-xl border border-border flex flex-col md:flex-row">
                {entry.imageUrl && (
                  <div className="w-full md:w-1/3 aspect-square md:aspect-auto bg-muted">
                    <img src={entry.imageUrl} alt={entry.saint} className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="p-8 md:p-12 flex-1">
                  <div className="text-primary font-bold tracking-widest uppercase text-sm mb-3">
                    {copticMonths[entry.copticMonth - 1]} {entry.copticDay}
                  </div>
                  <h2 className="text-3xl font-serif font-bold mb-2">{entry.title}</h2>
                  <h3 className="text-xl text-muted-foreground font-serif italic mb-8 border-b border-border pb-4">{entry.saint}</h3>
                  
                  <div className="prose dark:prose-invert prose-lg max-w-none font-serif leading-relaxed">
                    {entry.content.split('\n').map((p, i) => (
                      <p key={i} className="mb-4">{p}</p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground">No entries found for {copticMonths[month-1]} {day}.</p>
          </div>
        )}
      </div>
    </div>
  );
}
