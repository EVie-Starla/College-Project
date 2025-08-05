import { useEffect, useState } from 'react';

export default function Home() {
  const [message, setMessage] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    fetch('http://localhost:8000/api/home/')
      .then(res => res.json())
      .then(data => {
        setMessage(data.message);
        setDescription(data.description);
      })
      .catch(() => {
        setMessage('Welcome to Satellite Image Classifier!');
        setDescription(
          `This application allows you to upload satellite images and classify them 
          based on land cover types using advanced machine learning models. 
          Simply go to the Upload page, drag or select an image, and let the AI do the rest!
          Ideal for students, researchers, and geospatial analysts.`
        );
      });
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>{message}</h1>
      <p style={styles.description}>{description}</p>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '3rem auto',
    textAlign: 'center',
    padding: '2rem',
    backgroundColor: '#f5f5f5',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    fontFamily: 'Arial, sans-serif',
  },
  heading: {
    fontSize: '2.5rem',
    marginBottom: '1rem',
    color: '#333',
  },
  description: {
    fontSize: '1.1rem',
    lineHeight: '1.6',
    color: '#555',
  }
};
