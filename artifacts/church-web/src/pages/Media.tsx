import React, { useState } from "react";
import { Image as ImageIcon, Video, Plus, Play } from "lucide-react";
import { useListMedia, useCreateMedia, useDeleteMedia } from "@workspace/api-client-react";
import { useAdmin } from "@/contexts/AdminContext";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { formatDate } from "@/lib/utils";

type MediaType = "all" | "video" | "photo";

export default function Media() {
  const [activeTab, setActiveTab] = useState<MediaType>("all");
  const { data: mediaItems, isLoading, refetch } = useListMedia({ type: activeTab });
  
  const { isAdmin } = useAdmin();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  const createMutation = useCreateMedia();
  const deleteMutation = useDeleteMedia();

  const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    await createMutation.mutateAsync({
      data: {
        title: formData.get("title") as string,
        type: formData.get("type") as "video" | "photo",
        url: formData.get("url") as string,
        thumbnailUrl: formData.get("thumbnailUrl") as string,
        category: formData.get("category") as string,
        description: formData.get("description") as string,
      }
    });
    setIsAddModalOpen(false);
    refetch();
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this item?")) {
      await deleteMutation.mutateAsync({ id });
      refetch();
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-serif font-bold mb-4 text-secondary dark:text-primary">Media Gallery</h1>
            <div className="flex p-1 bg-muted rounded-xl inline-flex">
              <button 
                onClick={() => setActiveTab("all")}
                className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'all' ? 'bg-card text-foreground shadow' : 'text-muted-foreground hover:text-foreground'}`}
              >
                All Media
              </button>
              <button 
                onClick={() => setActiveTab("video")}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'video' ? 'bg-card text-foreground shadow' : 'text-muted-foreground hover:text-foreground'}`}
              >
                <Video className="w-4 h-4" /> Videos
              </button>
              <button 
                onClick={() => setActiveTab("photo")}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'photo' ? 'bg-card text-foreground shadow' : 'text-muted-foreground hover:text-foreground'}`}
              >
                <ImageIcon className="w-4 h-4" /> Photos
              </button>
            </div>
          </div>

          {isAdmin && (
            <Button onClick={() => setIsAddModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" /> Add Media
            </Button>
          )}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="animate-pulse bg-muted rounded-2xl aspect-video w-full"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mediaItems?.map(item => (
              <div key={item.id} className="group relative bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="aspect-video w-full bg-muted relative overflow-hidden">
                  <img 
                    src={item.thumbnailUrl || "https://images.unsplash.com/photo-1548625361-18c7c2598dd6?w=800&h=600&fit=crop"} 
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {item.type === 'video' && (
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                      <div className="w-14 h-14 rounded-full bg-primary/90 text-secondary flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 ml-1" />
                      </div>
                    </div>
                  )}
                  {item.category && (
                    <span className="absolute top-4 right-4 bg-black/60 text-white text-xs px-3 py-1 rounded-full backdrop-blur-md">
                      {item.category}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg mb-2 line-clamp-1">{item.title}</h3>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                    <span>{formatDate(item.createdAt)}</span>
                    {item.duration && <span>{item.duration}</span>}
                  </div>
                  {item.description && <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>}
                  
                  {isAdmin && (
                    <div className="mt-4 pt-4 border-t flex justify-end">
                      <Button variant="danger" size="sm" onClick={() => handleDelete(item.id)}>Delete</Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {!isLoading && mediaItems?.length === 0 && (
          <div className="text-center py-20 bg-card rounded-2xl border border-border border-dashed">
            <ImageIcon className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-bold mb-2">No media found</h3>
            <p className="text-muted-foreground">Check back later for new photos and videos.</p>
          </div>
        )}

        <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add Media">
          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <input name="title" required className="w-full p-2 rounded-md border bg-background" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Type</label>
                <select name="type" className="w-full p-2 rounded-md border bg-background">
                  <option value="video">Video</option>
                  <option value="photo">Photo</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <input name="category" placeholder="e.g. Sermons" className="w-full p-2 rounded-md border bg-background" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Media URL</label>
              <input name="url" required type="url" className="w-full p-2 rounded-md border bg-background" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Thumbnail URL</label>
              <input name="thumbnailUrl" type="url" className="w-full p-2 rounded-md border bg-background" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea name="description" rows={3} className="w-full p-2 rounded-md border bg-background" />
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <Button type="button" variant="ghost" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={createMutation.isPending}>Add Item</Button>
            </div>
          </form>
        </Modal>

      </div>
    </div>
  );
}
