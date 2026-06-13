import './Layout.css';

export default function Layout({ children }) {
  return (
    <main className="layout">
      <header className="layout-header">
        <h1 className="title">🐱 댄싱 캣</h1>
        <p className="subtitle">고양이와 함께 춤을 춰요!</p>
      </header>
      <section className="layout-content">
        {children}
      </section>
      <footer className="layout-footer">
        <p>Made with 💖 &amp; React</p>
      </footer>
    </main>
  );
}
