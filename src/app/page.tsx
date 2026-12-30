import TechdataBrowser from "./techdata-browser";

export default function Home() {
  return (
    <main className="shell">
      <header>
        <div className="brand"><span className="mark">WT</span><div><p className="eyebrow">WARSZTATECH / KNOWLEDGE SYSTEM</p><h1>TECHDATA</h1></div></div>
        <span className="environment">NOTION CONNECTOR</span>
      </header>
      <section className="intro">
        <p className="eyebrow">CENTRUM DANYCH TECHNICZNYCH</p>
        <h2>Wiedza serwisowa.<br/><em>Pod kontrolą.</em></h2>
        <p className="lead">Procedury, pojazdy i źródła techniczne w jednym, uporządkowanym środowisku warsztatowym. Dane pobierane bezpośrednio z dedykowanych baz Notion.</p>
      </section>
      <TechdataBrowser />
      <footer><span>TECHDATA / WARSZTATECH</span><span>Treści OEM tylko z potwierdzonym prawem dostępu i użycia.</span></footer>
    </main>
  );
}
