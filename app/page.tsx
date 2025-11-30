import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <video
        controls
        autoPlay
        loop
        muted
        src="/data/video.mp4"
        playsInline
        className={styles.videoPlayer}
      />
    </div>
  );
}
