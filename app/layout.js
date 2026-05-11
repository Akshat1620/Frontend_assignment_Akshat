import './globals.css';

export const metadata = {
  title: 'SoftDef Product Listing',
  description: 'Responsive plant product listing page built with Next.js and Tailwind CSS',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
