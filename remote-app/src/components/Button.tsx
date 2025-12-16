'use client';

export default function Button() {
  return (
    <button
      onClick={() => alert('Button from Remote App!')}
      style={{
        padding: '10px 20px',
        backgroundColor: '#0070f3',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '16px',
      }}
    >
      Remote Button (Next.js 16)
    </button>
  );
}