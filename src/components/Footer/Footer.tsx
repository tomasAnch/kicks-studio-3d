import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>
          Kicks Studio es una marca ficticia. Proyecto de portfolio construido con
          React, Three.js y React Three Fiber.
        </p>
        <p className={styles.credit}>
          Modelo 3D basado en el ejemplo oficial de React Three Fiber (pmndrs).
        </p>
      </div>
    </footer>
  );
}
