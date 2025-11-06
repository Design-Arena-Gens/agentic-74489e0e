export const metadata = {
  title: 'Quick Open: Google & ChatGPT',
  description: 'One-click to open Google or ChatGPT in new tabs.'
};

import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
