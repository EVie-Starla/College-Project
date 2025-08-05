import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header style={styles.header}>
      <h1 style={styles.title}>Satellite Image Classifier</h1>
      <nav style={styles.nav}>
        <Link style={styles.link} to="/">Home</Link>
        <Link style={styles.link} to="/login">Login</Link>
        <Link style={styles.link} to="/signup">Signup</Link>
      </nav>
    </header>
  );
}

const styles = {
  header: {
    backgroundColor: '#282c34',
    padding: '1rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    color: '#fff'
  },
  title: {
    margin: 0,
    fontSize: '1.8rem',
    color: '#fff',
  },
  nav: {
    display: 'flex',
    gap: '1.5rem',
  },
  link: {
    color: '#61dafb',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '1rem',
  }
};
