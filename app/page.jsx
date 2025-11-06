"use client";

export default function HomePage() {
  const openUrl = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="container">
      <h1 className="title">Quick Open</h1>
      <p className="subtitle">Open Google or ChatGPT instantly in a new tab.</p>

      <div className="buttons">
        <button className="btn google" onClick={() => openUrl('https://www.google.com/')}>Open Google</button>
        <button className="btn chatgpt" onClick={() => openUrl('https://chat.openai.com/')}>Open ChatGPT</button>
      </div>

      <p className="hint">
        Tip: You can bookmark this page for faster access.
      </p>
    </main>
  );
}
