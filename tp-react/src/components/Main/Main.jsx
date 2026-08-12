import styles from './Main.module.css';
import Card from '../Card/Card';

function Main({ titulo, descripcion, items }) {
return (
    <main className={styles.main}>
    <h2 className={styles.titulo}>{titulo}</h2>
    <p className={styles.descripcion}>{descripcion}</p>
    <div className={styles.contenedor}>
        {items.map((item) => (
        <Card
            key={item.nombre}
            nombre={item.nombre}
            precio={item.precio}/>
        ))}
    </div>
    </main>
);
}

export default Main;