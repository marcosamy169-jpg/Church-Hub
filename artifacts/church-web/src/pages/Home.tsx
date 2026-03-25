import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { BookOpen, Calendar, Image as ImageIcon, Video, BookHeart, LibraryBig } from "lucide-react";
import { useListEvents, useGetLivestream } from "@workspace/api-client-react";
import { formatDate } from "@/lib/utils";

const features = [
  { icon: Video, title: "Live Services", desc: "Join our divine liturgy from anywhere.", link: "/livestream" },
  { icon: BookHeart, title: "Daily Readings", desc: "Follow the daily Katamaros.", link: "/readings" },
  { icon: BookOpen, title: "Synaxarium", desc: "Lives of the saints for today.", link: "/synaxarium" },
  { icon: LibraryBig, title: "Digital Library", desc: "Books and spiritual resources.", link: "/library" },
  { icon: ImageIcon, title: "Media Gallery", desc: "Photos and recorded sermons.", link: "/media" },
  { icon: Calendar, title: "Events", desc: "Upcoming church gatherings.", link: "/events" },
];

export default function Home() {
  const { data: events } = useListEvents({ upcoming: true });
  const { data: livestream } = useGetLivestream();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Church interior" 
            className="w-full h-full object-cover object-center scale-105 animate-in slide-in-from-bottom-8 duration-[2000ms]"
          />
          <div className="absolute inset-0 bg-secondary/70 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/20 border border-primary/30 text-primary font-medium tracking-widest uppercase text-sm mb-6 backdrop-blur-sm">
              Welcome to our parish
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight text-shadow-xl">
              Enter into the <span className="text-primary italic">Presence</span> of God
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-10 font-light max-w-2xl mx-auto">
              A community rooted in the ancient Christian faith, sharing the love of Christ.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {livestream?.isLive ? (
                <Link 
                  href="/livestream" 
                  className="px-8 py-4 rounded-xl font-medium text-lg bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/30 transition-all flex items-center gap-2 animate-pulse"
                >
                  <Video className="h-5 w-5" />
                  Watch Live Now
                </Link>
              ) : (
                <Link 
                  href="/readings" 
                  className="px-8 py-4 rounded-xl font-medium text-lg bg-primary hover:bg-yellow-500 text-secondary shadow-lg shadow-primary/30 transition-all hover:-translate-y-1"
                >
                  Today's Readings
                </Link>
              )}
              <Link 
                href="/events" 
                className="px-8 py-4 rounded-xl font-medium text-lg border border-white/30 text-white hover:bg-white/10 backdrop-blur-sm transition-all"
              >
                Service Schedule
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-background relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary dark:text-primary mb-4">
              Spiritual Resources
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {features.map((f, i) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                key={f.title}
              >
                <Link 
                  href={f.link}
                  className="group block h-full bg-card rounded-2xl p-8 border border-border shadow-md hover:shadow-xl hover:border-primary/50 transition-all duration-300"
                >
                  <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-secondary transition-all">
                    <f.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{f.title}</h3>
                  <p className="text-muted-foreground">{f.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events Preview */}
      {events && events.length > 0 && (
        <section className="py-24 bg-secondary text-white relative">
          <div className="absolute inset-0 opacity-10 bg-[url('/images/pattern-bg.png')] bg-repeat mix-blend-overlay" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-2">Upcoming Events</h2>
                <p className="text-white/70">Join us in fellowship and worship.</p>
              </div>
              <Link href="/events" className="hidden sm:flex text-primary hover:text-white transition-colors items-center gap-2 font-medium">
                View All <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {events.slice(0, 3).map(event => (
                <div key={event.id} className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/10 transition-colors">
                  <div className="text-primary font-bold text-sm mb-2">{formatDate(event.startDate)}</div>
                  <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                  {event.location && <p className="text-sm text-white/60 mb-4">{event.location}</p>}
                  <p className="text-white/80 line-clamp-2">{event.description}</p>
                </div>
              ))}
            </div>
            
            <Link href="/events" className="sm:hidden mt-8 block w-full text-center py-3 border border-primary text-primary rounded-lg font-medium">
              View All Events
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
