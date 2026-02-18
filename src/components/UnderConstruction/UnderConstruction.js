import clsx from 'clsx';
import styles from './underConstruction.module.css';

/**
 * @typedef {Object} UnderConstructionProps
 * @property {string} [containerClassName]
 */

/**
 * @param {UnderConstructionProps} props
 */
export default function UnderConstruction(props) {
  const { containerClassName } = props;

  return (
    <main className={clsx('container', containerClassName)}>
      <h1 className={styles.underConstruction}>Under Construction</h1>
    </main>
  );
}