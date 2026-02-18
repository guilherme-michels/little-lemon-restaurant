import About from '../Home/About/About';
import styles from './aboutPage.module.css';

export default function AboutPage() {
  return (
    <section className={styles.aboutPageContainer}>
      <About />
    </section>
  );
}