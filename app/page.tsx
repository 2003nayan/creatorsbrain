import YoutubeVideoForm from "@/components/YoutubeVideoForm";
import {
  AudioLines,
  Clapperboard,
  FileText,
  ImageIcon,
  ListVideo,
  MessageCircle,
  Sparkles,
  Type,
} from "lucide-react";

const sample = [
  {
    label: "Analysis",
    icon: Sparkles,
    content: "The video opens with a before-and-after shot to show what one light can change.",
  },
  {
    label: "Transcript",
    icon: AudioLines,
    time: "00:12",
    content: "“Start by turning off your overhead light.”",
  },
  {
    label: "Title idea",
    icon: Type,
    content: "Better Video Lighting With Just One Lamp",
  },
];

const tools = [
  { title: "Video analysis", description: "Break down the hook, structure, and key takeaways.", icon: ListVideo },
  { title: "Transcripts", description: "Turn spoken content into text you can reuse.", icon: FileText },
  { title: "Title ideas", description: "Explore different angles for your next upload.", icon: Type },
  { title: "Thumbnails", description: "Generate a thumbnail from a creative brief.", icon: ImageIcon },
  { title: "Shot scripts", description: "Plan the shots and pacing for your next video.", icon: Clapperboard },
  { title: "AI chat", description: "Ask follow-up questions and brainstorm ideas.", icon: MessageCircle },
];

export default function Home() {
  return (
    <div className="bg-[#f7f6f2] text-[#191b20]">
      <section className="bg-[#ffc387] px-6 py-14 sm:px-10 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold">AI workspace for YouTube creators</p>
          <h1 className="mx-auto mt-4 max-w-3xl text-balance text-[clamp(2.75rem,7.3vw,6.5rem)] leading-[0.98] font-bold tracking-[-0.065em]">
            Turn a video into your next idea.
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-pretty text-lg leading-relaxed text-[#533829]">
            Paste a YouTube link to break down the video, pull its transcript, and get ideas for your next upload.
          </p>
          <YoutubeVideoForm />
        </div>
      </section>

      <section aria-labelledby="sample-title" className="bg-[#10121a] px-6 py-12 text-white sm:px-10 sm:py-16">
        <figure className="mx-auto max-w-5xl">
          <figcaption className="border-b border-white/20 pb-6">
            <p className="text-sm font-semibold text-[#ffc387]">Sample analysis</p>
            <h2 id="sample-title" className="mt-2 text-2xl font-semibold tracking-tight sm:text-4xl">
              How to film better videos at home
            </h2>
          </figcaption>
          <dl className="grid md:grid-cols-3 md:divide-x md:divide-white/15">
            {sample.map(({ label, icon: Icon, time, content }) => (
              <div key={label} className="border-b border-white/15 py-5 last:border-b-0 md:border-b-0 md:px-6 md:pt-7 md:first:pl-0 md:last:pr-0">
                <dt className="flex items-center gap-2 text-sm font-semibold">
                  <Icon aria-hidden="true" className="size-4 text-[#ffc387]" />
                  {label}
                </dt>
                <dd className="mt-2 leading-relaxed text-[#c0c1cd]">
                  {time && <span className="mr-2 font-mono text-xs text-[#ffc387]">{time}</span>}
                  {content}
                </dd>
              </div>
            ))}
          </dl>
        </figure>
      </section>

      <section id="tools" className="mx-auto grid max-w-5xl scroll-mt-24 gap-7 px-6 py-14 sm:px-10 sm:py-20 md:grid-cols-[1fr_1.4fr] md:gap-12">
        <h2 className="max-w-xs text-3xl font-semibold tracking-tight sm:text-5xl">Tools for your next upload</h2>
        <ul className="divide-y divide-[#ddd8d0] border-y border-[#ddd8d0]">
          {tools.map(({ title, description, icon: Icon }) => (
            <li key={title} className="flex items-start gap-4 py-4">
              <Icon className="mt-0.5 size-5 shrink-0 text-[#823c17]" aria-hidden="true" />
              <div className="grid min-w-0 flex-1 gap-1 sm:grid-cols-[8.5rem_1fr]">
                <h3 className="font-semibold">{title}</h3>
                <p className="text-[#51535e]">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <footer className="border-t border-[#ddd8d0]">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-6 text-sm text-[#51535e] sm:px-10">
          <span className="font-semibold text-[#191b20]">CreatorsBrain</span>
          <span>Created by Nayan Katiyara</span>
        </div>
      </footer>
    </div>
  );
}
