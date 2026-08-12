import styles from './Navbar.module.css'; //Importa el CSS module como un objeto JS 

function Navbar({ titulo, links }) {
return (
    <nav className={styles.navbar}>
    <h1 className={styles.titulo}>{titulo}</h1>
    <ul className={styles.links}>
        {links.map((link) => (
        <li key={link}>{link}</li>
        ))}
    </ul>
    </nav>
);
}

export default Navbar;