import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brandBlock}>
          <h1 className={styles.brand}>
            Kicks<span className={styles.brandAccent}>Studio</span>
          </h1>
          <p className={styles.tagline}>Diseñá tu par perfecto, en 3D y en vivo</p>
        </div>
        <span className={styles.badge}>Nuevo drop</span>
      </div>
    </header>
  );
}
