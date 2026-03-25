import React, { useState } from "react";
import { Video, Users, Settings, PlayCircle } from "lucide-react";
import { useGetLivestream, useUpdateLivestream } from "@workspace/api-client-react";
import { useAdmin } from "@/contexts/AdminContext";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { extractYouTubeId, formatDate } from "@/lib/utils";

export default function Livestream() {
  const { data, isLoading, refetch } = useGetLivestream();
  const { isAdmin } = useAdmin();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const updateMutation = useUpdateLivestream();

  if (isLoading) {
    return <div className="min-h-screen pt-32 pb-20 flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
    </div>;
  }

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const updates = {
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      youtubeUrl: formData.get("youtubeUrl") as string,
      isLive: formData.get("isLive") === "true",
    };
    
    await updateMutation.mutateAsync({ data: updates });
    setIsEditModalOpen(false);
    refetch();
  };

  const videoId = data?.youtubeUrl ? extractYouTubeId(data.youtubeUrl) : null;

  return (
    <div className="min-h-screen pt-28 pb-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex justify-between items-end mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-4xl font-serif font-bold">Live Service</h1>
              {data?.isLive ? (
                <span className="flex items-center gap-1.5 px-3 py-1 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 rounded-full text-sm font-bold tracking-wide uppercase animate-pulse">
                  <div className="w-2 h-2 rounded-full bg-red-600 dark:bg-red-500"></div>
                  LIVE
                </span>
              ) : (
                <span className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm font-medium tracking-wide uppercase">
                  Offline
                </span>
              )}
            </div>
            {data?.isLive && data.title && (
              <p className="text-xl text-muted-foreground">{data.title}</p>
            )}
          </div>

          {isAdmin && (
            <Button onClick={() => setIsEditModalOpen(true)} variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Manage Stream
            </Button>
          )}
        </div>

        {/* Video Player Area */}
        <div className="bg-card rounded-2xl shadow-xl border border-border overflow-hidden mb-12">
          {data?.isLive && videoId ? (
            <div className="aspect-video w-full bg-black">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          ) : (
            <div className="aspect-video w-full bg-secondary flex flex-col items-center justify-center text-white p-6 text-center relative overflow-hidden">
               <div className="absolute inset-0 opacity-20 bg-[url('/images/pattern-bg.png')] bg-repeat mix-blend-overlay" />
               <div className="relative z-10 flex flex-col items-center">
                  <Video className="h-20 w-20 text-primary mb-6 opacity-80" />
                  <h2 className="text-3xl font-serif font-bold mb-4">We are currently offline</h2>
                  <p className="text-lg text-white/70 max-w-lg mb-8">
                    Our live broadcasts typically occur during Sunday Divine Liturgy and special feast days. Please check our event schedule.
                  </p>
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary/20">
                    View Schedule
                  </Button>
               </div>
            </div>
          )}
          
          <div className="p-6 md:p-8">
            <div className="flex items-center justify-between flex-wrap gap-4">
               <div>
                 <h3 className="text-2xl font-bold mb-2">{data?.isLive ? data.title : "Recent Broadcasts"}</h3>
                 {data?.description && <p className="text-muted-foreground max-w-3xl">{data.description}</p>}
               </div>
               {data?.isLive && data.viewerCount !== undefined && (
                 <div className="flex items-center gap-2 text-muted-foreground bg-muted px-4 py-2 rounded-lg">
                   <Users className="h-5 w-5" />
                   <span className="font-medium">{data.viewerCount} watching</span>
                 </div>
               )}
            </div>
          </div>
        </div>

        {/* Edit Modal */}
        <Modal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          title="Manage Livestream"
        >
          <form onSubmit={handleUpdate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <select name="isLive" defaultValue={String(data?.isLive)} className="w-full p-2 rounded-md border bg-background">
                <option value="true">Live</option>
                <option value="false">Offline</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <input name="title" defaultValue={data?.title} required className="w-full p-2 rounded-md border bg-background" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">YouTube URL</label>
              <input name="youtubeUrl" defaultValue={data?.youtubeUrl} type="url" placeholder="https://youtube.com/watch?v=..." className="w-full p-2 rounded-md border bg-background" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea name="description" defaultValue={data?.description} rows={3} className="w-full p-2 rounded-md border bg-background" />
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <Button type="button" variant="ghost" onClick={() => setIsEditModalOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={updateMutation.isPending}>
                {updateMutation.isPending ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </form>
        </Modal>

      </div>
    </div>
  );
}
