import React, { useState } from "react";
import { Calendar as CalendarIcon, MapPin, Clock, Plus } from "lucide-react";
import { useListEvents, useCreateEvent, useDeleteEvent } from "@workspace/api-client-react";
import { useAdmin } from "@/contexts/AdminContext";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { formatDate } from "@/lib/utils";

export default function Events() {
  const { data: events, isLoading, refetch } = useListEvents();
  const { isAdmin } = useAdmin();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const createMutation = useCreateEvent();
  const deleteMutation = useDeleteEvent();

  const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    await createMutation.mutateAsync({
      data: {
        title: formData.get("title") as string,
        description: formData.get("description") as string,
        startDate: formData.get("startDate") as string + "T00:00:00Z", // Basic iso mock
        location: formData.get("location") as string,
        category: formData.get("category") as string,
      }
    });
    setIsAddModalOpen(false);
    refetch();
  };

  const handleDelete = async (id: number) => {
    if (confirm("Delete this event?")) {
      await deleteMutation.mutateAsync({ id });
      refetch();
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-20 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        <div className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-4xl font-serif font-bold text-secondary dark:text-primary mb-2">Church Events</h1>
            <p className="text-muted-foreground text-lg">Join us in fellowship.</p>
          </div>
          {isAdmin && (
            <Button onClick={() => setIsAddModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" /> New Event
            </Button>
          )}
        </div>

        {isLoading ? (
          <div className="space-y-6">
            {[1,2,3].map(i => (
              <div key={i} className="animate-pulse bg-card rounded-2xl h-40 border border-border"></div>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {events?.map((event) => (
              <div key={event.id} className="bg-card rounded-2xl p-6 md:p-8 border border-border shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row gap-6 md:gap-10 items-start">
                
                {/* Date Block */}
                <div className="shrink-0 text-center bg-muted px-6 py-4 rounded-xl min-w-[120px]">
                  <div className="text-primary font-bold uppercase text-sm mb-1">
                    {new Date(event.startDate).toLocaleString('en-US', { month: 'short' })}
                  </div>
                  <div className="text-4xl font-bold text-foreground">
                    {new Date(event.startDate).getDate()}
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      {event.category && <span className="text-xs font-bold uppercase tracking-wider text-primary mb-2 block">{event.category}</span>}
                      <h2 className="text-2xl font-serif font-bold mb-3">{event.title}</h2>
                    </div>
                    {isAdmin && (
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(event.id)} className="text-red-500 hover:text-red-600 hover:bg-red-50">
                        Delete
                      </Button>
                    )}
                  </div>
                  
                  <p className="text-muted-foreground mb-6 line-clamp-3">{event.description}</p>
                  
                  <div className="flex flex-wrap gap-4 text-sm font-medium text-foreground/80">
                    <div className="flex items-center gap-2 bg-muted/50 px-3 py-1.5 rounded-lg">
                      <Clock className="w-4 h-4 text-primary" />
                      {new Date(event.startDate).toLocaleString('en-US', { weekday: 'long', hour: 'numeric', minute: '2-digit' })}
                    </div>
                    {event.location && (
                      <div className="flex items-center gap-2 bg-muted/50 px-3 py-1.5 rounded-lg">
                        <MapPin className="w-4 h-4 text-primary" />
                        {event.location}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {events?.length === 0 && (
              <div className="text-center py-20 bg-card rounded-2xl border border-dashed border-border">
                <CalendarIcon className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-bold">No upcoming events</h3>
              </div>
            )}
          </div>
        )}

        <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Create Event">
          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <input name="title" required className="w-full p-2 rounded-md border bg-background" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Date</label>
                <input name="startDate" type="date" required className="w-full p-2 rounded-md border bg-background" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <input name="category" placeholder="e.g. Feast, Fast" className="w-full p-2 rounded-md border bg-background" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Location</label>
              <input name="location" className="w-full p-2 rounded-md border bg-background" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea name="description" rows={4} className="w-full p-2 rounded-md border bg-background" />
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <Button type="button" variant="ghost" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={createMutation.isPending}>Create Event</Button>
            </div>
          </form>
        </Modal>

      </div>
    </div>
  );
}
