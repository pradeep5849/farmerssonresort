import video from "@/lib/video.json";
export default function ResortVideo({ lazy = false }: { lazy?: boolean }) {
  return (
    <div className="media-video">
      <video
        {...(lazy ? { loading: "lazy" } : {})}
        controls
        playsInline
        preload="none"
        poster={video.poster}
        width={video.width}
        height={video.height}
        aria-label="Farmers Son Resort welcome video"
        aria-describedby="resort-video-description"
      >
        <source src={video.src} type="video/mp4" />
        <track kind="captions" src="/videos/resort-welcome.en.vtt" srcLang="en" label="English" />
        Your browser does not support embedded video playback.
      </video>
      <p id="resort-video-description">
        Take a short walk around the gardens, play areas and swimming pools.
        Playback and sound start only when you choose.
      </p>
      <a className="underlined-link" href={video.src}>
        Watch our resort video ↗
      </a>
    </div>
  );
}
