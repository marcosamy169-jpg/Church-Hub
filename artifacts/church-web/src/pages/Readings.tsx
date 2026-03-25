import React, { useState } from "react";
import { format } from "date-fns";
import { BookOpen, Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { useListReadings } from "@workspace/api-client-react";
import { Button } from "@/components/ui/Button";

export default function Readings() {
  const [date, setDate] = useState<Date>(new Date());
  const dateStr = format(date, 'yyyy-MM-dd');
  
  const { data: readings, isLoading } = useListReadings({ date: dateStr });

  const changeDate = (days: number) => {
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() + days);
    setDate(newDate);
  };

  const readingOrder = ["prophecy", "epistle", "psalm", "gospel", "other"];
  
  const sortedReadings = readings?.sort((a, b) => {
    const indexA = readingOrder.indexOf(a.type);
    const indexB = readingOrder.indexOf(b.type);
    return (indexA === -1 ? 99 : indexA) - (indexB === -1 ? 99 : indexB);
  });

  return (
    <div className="min-h-screen pt-28 pb-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        <div className="text-center mb-12">
          <BookOpen className="h-12 w-12 mx-auto text-primary mb-6 opacity-80" />
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-secondary dark:text-primary mb-6">
            Daily Readings
          </h1>
          
          <div className="inline-flex items-center justify-center p-2 bg-card rounded-full border border-border shadow-sm">
            <Button variant="ghost" size="icon" className="rounded-full" onClick={() => changeDate(-1)}>
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2 px-6 text-lg font-medium min-w-[200px] justify-center">
              <CalendarIcon className="h-5 w-5 text-primary" />
              {format(date, 'MMMM d, yyyy')}
            </div>
            <Button variant="ghost" size="icon" className="rounded-full" onClick={() => changeDate(1)}>
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="animate-pulse bg-card rounded-2xl p-8 border border-border h-48"></div>
            ))}
          </div>
        ) : readings && readings.length > 0 ? (
          <div className="space-y-10">
            {sortedReadings?.map((reading) => (
              <div key={reading.id} className="bg-card rounded-3xl p-8 md:p-12 shadow-lg border border-border/50 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-primary" />
                <div className="mb-6 border-b border-border pb-4 flex justify-between items-end flex-wrap gap-4">
                  <div>
                    <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">
                      {reading.type}
                    </span>
                    <h2 className="text-2xl font-serif font-bold">{reading.title}</h2>
                  </div>
                  <div className="text-muted-foreground font-serif text-lg bg-muted px-4 py-1.5 rounded-lg">
                    {reading.reference}
                  </div>
                </div>
                <div className="prose dark:prose-invert prose-lg max-w-none font-serif leading-relaxed text-foreground/90">
                  {reading.text.split('\n').map((paragraph, i) => (
                    <p key={i} className="mb-4">{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-card rounded-3xl border border-dashed border-border">
            <h3 className="text-2xl font-serif mb-2">No readings available</h3>
            <p className="text-muted-foreground">The readings for this date have not been uploaded yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
