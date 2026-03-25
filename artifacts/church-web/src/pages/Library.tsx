import React, { useState } from "react";
import { BookOpen, Presentation, Download, FileText } from "lucide-react";
import { useListLibraryItems } from "@workspace/api-client-react";

export default function Library() {
  const [type, setType] = useState<"all" | "book" | "presentation">("all");
  const { data: items, isLoading } = useListLibraryItems({ type: type === "all" ? undefined : type });

  return (
    <div className="min-h-screen pt-28 pb-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-serif font-bold mb-4 text-secondary dark:text-primary">Digital Library</h1>
            <p className="text-muted-foreground text-lg mb-6">Spiritual books and educational presentations.</p>
            
            <div className="flex p-1 bg-muted rounded-xl inline-flex">
              <button 
                onClick={() => setType("all")}
                className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${type === 'all' ? 'bg-card text-foreground shadow' : 'text-muted-foreground hover:text-foreground'}`}
              >
                All Resources
              </button>
              <button 
                onClick={() => setType("book")}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${type === 'book' ? 'bg-card text-foreground shadow' : 'text-muted-foreground hover:text-foreground'}`}
              >
                <BookOpen className="w-4 h-4" /> Books
              </button>
              <button 
                onClick={() => setType("presentation")}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${type === 'presentation' ? 'bg-card text-foreground shadow' : 'text-muted-foreground hover:text-foreground'}`}
              >
                <Presentation className="w-4 h-4" /> Presentations
              </button>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1,2,3,4].map(i => (
              <div key={i} className="animate-pulse bg-card rounded-2xl h-80 border border-border"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {items?.map(item => (
              <div key={item.id} className="group bg-card rounded-2xl p-5 border border-border shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                <div className="aspect-[3/4] bg-muted rounded-xl mb-5 relative overflow-hidden flex items-center justify-center">
                  {item.coverImageUrl ? (
                    <img src={item.coverImageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <FileText className="w-16 h-16 text-muted-foreground opacity-30" />
                  )}
                  <div className="absolute top-3 left-3 bg-black/60 text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider backdrop-blur-sm">
                    {item.type}
                  </div>
                </div>
                
                <div className="flex-1 flex flex-col">
                  <h3 className="font-bold text-lg leading-tight mb-1">{item.title}</h3>
                  {item.author && <p className="text-primary text-sm font-medium mb-3">{item.author}</p>}
                  {item.description && <p className="text-muted-foreground text-sm line-clamp-3 mb-6">{item.description}</p>}
                  
                  <div className="mt-auto pt-4 border-t border-border flex justify-between items-center">
                    <div className="text-xs text-muted-foreground">
                      {item.category && <span className="mr-2 px-2 py-1 bg-muted rounded">{item.category}</span>}
                    </div>
                    <a 
                      href={item.fileUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      className="h-10 w-10 bg-primary/10 text-primary rounded-full flex items-center justify-center hover:bg-primary hover:text-secondary transition-colors"
                    >
                      <Download className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
