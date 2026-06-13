import Navbar from '../components/Navbar/Navbar';
import BookingSystem from '../components/BookingSystem/BookingSystem';
import Footer from '../components/Footer/Footer';
import styles from './BookingPage.module.css';

export default function BookingPage() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <BookingSystem />
      </main>
      <Footer />
    </>
  );
}
