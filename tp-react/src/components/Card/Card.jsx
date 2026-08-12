import styles from './Card.module.css';

function Card({ nombre, precio }) {
return (
    <div className={styles.card}>
    <h3 className={styles.nombre}>{nombre}</h3>
    <p className={styles.precio}>{precio}</p>
    </div>
);
}

export default Card;