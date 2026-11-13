import video from "@/lib/video.json";
export default function ResortVideo() {
  return (
    <div className="media-video">
      <video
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
        Your browser does not support embedded video playback.
      </video>
      <p id="resort-video-description">
        Take a short walk around the gardens, play areas and swimming pools.
        Playback and sound start only when you choose.
      </p>
      <a className="underlined-link" href={video.src}>
        Open the original resort video ↗
      </a>
    </div>
  );
}
