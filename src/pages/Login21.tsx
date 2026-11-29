import SpotifySignInButton from "../components/SpotifySignInButton";
import styles from "./sass/Login21.module.scss";

export default function Login21() {
  return (
    <section className={styles.page} aria-labelledby="login21-title">
      <div className={styles.copy}>
        <h1 id="login21-title">Press play.</h1>
        <SpotifySignInButton className={styles.spotify} />
        <p>
          Musical Jeopardy is in closed beta.{" "}
          <a href="https://github.com/asa-dillahunty/musical-jeopardy">
            Request access or a demo on GitHub.
          </a>
        </p>
      </div>
      <div className={styles.art} aria-hidden="true">
        <div className={styles.cassette}>
          <div className={styles.reels} />
        </div>
      </div>
    </section>
  );
}
