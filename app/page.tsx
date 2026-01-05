import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      {/* <div style={{ width: "20px", height: "20px", backgroundColor: "blue" }} /> */}
      <video
        controls
        autoPlay
        loop
        muted
        src="/data/video.mp4"
        playsInline
        width={3840}
        height={2160}
        className={styles.videoPlayer}
      />
    </div>
  );
}
