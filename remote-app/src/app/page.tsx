import Button from '../components/Button';
import Counter from '../components/Counter';

export default function Home() {
  return (
    <main style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Remote App - Next.js 16</h1>
      <p>Testing Raw Webpack Module Federation</p>
      
      <div style={{ marginTop: '30px' }}>
        <h2>Exposed Components:</h2>
        <div style={{ marginTop: '20px' }}>
          <Button />
        </div>
        <div style={{ marginTop: '20px' }}>
          <Counter />
        </div>
      </div>
    </main>
  );
}