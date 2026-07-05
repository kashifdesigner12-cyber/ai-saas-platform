import './globals.css';

export const metadata = {
  title: 'AI SaaS Platform - Next Generation AI Solutions',
  description: 'Transform your business with AI-powered solutions',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}