import clsx from 'clsx';
import Highlights from '../Home/Highlights/Highlights';
import styles from './menu.module.css';

export default function Menu() {
  return (
    <main className={clsx('container', styles.menuContainer)}>
      <Highlights />
    </main>
  );
}
