import AuthScene from "./_components/AuthScene";
import BrandMark from "./_components/BrandMark";
import ThemeControl from "./_components/ThemeControl";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <AuthScene />
      <div className={styles.shell}>
        <header className={styles.topbar}>
          <div className={styles.brand}>
            <BrandMark />
            <div className={styles.brandText}>
              <p className={styles.eyebrow}>Producto AMON</p>
              <strong className={styles.brandTitle}>AMON ERP</strong>
            </div>
          </div>
          <ThemeControl />
        </header>

        <main className={styles.main}>
          <h1 className={styles.message}>
            La capa operativa y financiera
            <br />
            de tu empresa, <span className={styles.messageAccent}>en un solo sistema</span>.
          </h1>

          <div className={styles.actions}>
            <button type="button" className={styles.cta}>
              Iniciar sesión
              <span className={styles.ctaArrow} aria-hidden="true">
                →
              </span>
            </button>
            <p className={styles.note}>
              El acceso está restringido a cuentas con autorización de una organización.
            </p>
          </div>
        </main>

        <footer className={styles.footer}>
          <span>
            AMON ERP <span className={styles.footerDot}>·</span> Web v2
          </span>
          <span>Acceso</span>
        </footer>
      </div>
    </>
  );
}
