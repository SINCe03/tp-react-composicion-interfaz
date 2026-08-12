import styles from './Footer.module.css';

function Footer({ texto, anio }) {
return (
    <footer className={styles.footer}>
    <p>© {anio} — {texto}</p>
    </footer>
);
}

export default Footer;