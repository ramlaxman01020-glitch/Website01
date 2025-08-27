import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Sparkles, CalendarDays, Music, Share2, Sun, Moon, Heart, Gift, Landmark } from "lucide-react";

// Helper to format remaining time
const useCountdown = (targetDate) => {
  const [timeLeft, setTimeLeft] = useState(() => Math.max(0, targetDate - new Date()));

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(Math.max(0, targetDate - new Date())), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const parts = useMemo(() => {
    const total = Math.floor(timeLeft / 1000);
    const days = Math.floor(total / (3600 * 24));
    const hours = Math.floor((total % (3600 * 24)) / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;
    return { days, hours, minutes, seconds };
  }, [timeLeft]);

  return parts;
};

export default function GaneshChaturthiSite() {
  // Default target = 10 days from now (you can set your actual festival date below)
  const [dateStr, setDateStr] = useState(() => {
    const d = new Date(Date.now() + 10 * 24 * 3600 * 1000);
    const iso = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    return iso; // yyyy-MM-ddTHH:mm
  });
  const targetDate = useMemo(() => new Date(dateStr), [dateStr]);
  const { days, hours, minutes, seconds } = useCountdown(targetDate);

  const [dark, setDark] = useState(true);
  useEffect(() => {
    if (dark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [dark]);

  const wishRef = useRef(null);
  const [wishes, setWishes] = useState([
    { name: "Monya", message: "Ganapati Bappa Morya! May wisdom and joy fill every home." },
  ]);

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const addWish = () => {
    if (!name.trim() || !message.trim()) return;
    setWishes([{ name, message }, ...wishes]);
    setName("");
    setMessage("");
    wishRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const shareSite = async () => {
    const text = "✨ Happy Ganesh Chaturthi! Join me in celebrating. Ganapati Bappa Morya!";
    try {
      if (navigator.share) {
        await navigator.share({ title: "Happy Ganesh Chaturthi", text, url: window.location.href });
      } else {
        await navigator.clipboard.writeText(text + " " + window.location.href);
        alert("Link copied to clipboard! Share it with friends.");
      }
    } catch {}
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-pink-50 to-yellow-50 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-950 text-zinc-800 dark:text-zinc-100">
      {/* Nav */}
      <header className="sticky top-0 z-30 backdrop-blur bg-white/60 dark:bg-zinc-900/60 border-b border-black/5 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
          <Landmark className="h-6 w-6" />
          <span className="font-semibold tracking-wide">Happy Ganesh Chaturthi</span>
          <div className="ml-auto flex items-center gap-3">
            <Button variant="secondary" onClick={shareSite} className="gap-2"><Share2 className="h-4 w-4"/>Share</Button>
            <div className="flex items-center gap-2 text-sm">
              <Sun className="h-4 w-4"/>
              <Switch checked={dark} onCheckedChange={setDark} />
              <Moon className="h-4 w-4"/>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:1.2}}
            className="mx-auto mt-14 max-w-4xl rounded-[2rem] bg-gradient-to-r from-amber-200/40 to-rose-200/40 dark:from-amber-500/10 dark:to-rose-500/10 p-6 sm:p-10 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.2)]"/>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 pt-16 pb-10">
          <motion.h1 initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{duration:0.6}}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-center">
            🙏 Ganapati Bappa Morya!
          </motion.h1>
          <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.3, duration:0.6}}
            className="mt-4 text-center text-lg md:text-xl max-w-3xl mx-auto">
            May Lord Ganesha bless you with <span className="font-semibold">buddhi</span>, <span className="font-semibold">sampatti</span>, and <span className="font-semibold">ananda</span>.
          </motion.p>

          {/* Countdown + Date setter */}
          <div className="mt-8 grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2"><CalendarDays className="h-5 w-5"/>Festival Countdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-2 text-center">
                  {[{label:'Days', value:days},{label:'Hours', value:hours},{label:'Minutes', value:minutes},{label:'Seconds', value:seconds}].map((t, i) => (
                    <div key={i} className="rounded-2xl p-3 sm:p-4 bg-white/70 dark:bg-white/5 shadow">
                      <div className="text-2xl sm:text-3xl font-bold tabular-nums">{String(t.value).padStart(2,'0')}</div>
                      <div className="text-xs opacity-70">{t.label}</div>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs opacity-70">Tip: Set the exact festival date/time below.</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2"><Sparkles className="h-5 w-5"/>Set Your Festival Date</CardTitle>
              </CardHeader>
              <CardContent>
                <label className="text-sm opacity-80">Date & Time</label>
                <Input type="datetime-local" value={dateStr} onChange={(e) => setDateStr(e.target.value)} className="mt-2"/>
                <p className="mt-2 text-xs opacity-70">This controls the live countdown above.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Mantra & Aarti */}
      <section className="max-w-6xl mx-auto px-4 py-10 grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Music className="h-5 w-5"/>Ganesh Mantra</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg leading-relaxed">
              ॐ गं गणपतये नमः ।
            </p>
            <audio controls className="mt-4 w-full">
              <source src="https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav" type="audio/wav" />
              Your browser does not support the audio element.
            </audio>
            <p className="text-xs opacity-70 mt-2">Replace audio URL with your preferred aarti/mantra MP3.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>About Ganesh Chaturthi</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="leading-7">
              Ganesh Chaturthi celebrates the birth of Lord Ganesha, the remover of obstacles and lord of beginnings.
              Families install idols, perform aarti, share prasad, and spread joy in the community.
            </p>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              {["Wisdom","Prosperity","Good Fortune"].map((t, i) => (
                <div key={i} className="rounded-2xl border border-black/5 dark:border-white/10 p-3">
                  <Heart className="mx-auto mb-2 h-5 w-5"/>
                  <div className="text-sm font-medium">{t}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Gallery (placeholders) */}
      <section className="max-w-6xl mx-auto px-4 pb-10">
        <h2 className="text-2xl font-bold mb-4">Festive Gallery</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {[1,2,3,4,5,6,7,8].map((i)=> (
            <motion.div key={i} initial={{opacity:0, scale:0.95}} whileInView={{opacity:1, scale:1}} viewport={{once:true}}
              className="aspect-[4/3] rounded-2xl bg-[radial-gradient(ellipse_at_top_left,rgba(255,183,77,0.5),rgba(244,143,177,0.35),transparent_70%)] dark:bg-[radial-gradient(ellipse_at_top_left,rgba(255,183,77,0.08),rgba(244,143,177,0.06),transparent_70%)] border border-black/5 dark:border-white/10 flex items-center justify-center text-sm">
              📸 Add Photo
            </motion.div>
          ))}
        </div>
        <p className="text-xs opacity-70 mt-2">Replace placeholders with your own images (idol, decorations, moments).</p>
      </section>

      {/* Wishes / Guestbook */}
      <section ref={wishRef} className="max-w-6xl mx-auto px-4 pb-16">
        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Gift className="h-5 w-5"/>Send Your Wishes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-sm opacity-80">Name</label>
                  <Input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Your name"/>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm opacity-80">Message</label>
                  <Textarea value={message} onChange={(e)=>setMessage(e.target.value)} placeholder="Your festive message" rows={3}/>
                </div>
              </div>
              <div className="flex gap-3">
                <Button onClick={addWish} className="gap-2"><Sparkles className="h-4 w-4"/> Add Wish</Button>
                <Button variant="secondary" onClick={shareSite} className="gap-2"><Share2 className="h-4 w-4"/> Share Page</Button>
              </div>
              <p className="text-xs opacity-70">Your wish appears instantly below.</p>
            </CardContent>
          </Card>

          <div className="space-y-3">
            {wishes.map((w, idx) => (
              <Card key={idx}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">{w.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="leading-7">{w.message}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/5 dark:border-white/10 py-6 text-center text-sm">
        <div className="max-w-6xl mx-auto px-4">
          Made with love for Ganapati 💛 • Customize text, photos, and audio to make it yours.
        </div>
      </footer>
    </div>
  );
}
