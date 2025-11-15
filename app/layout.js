import "./globals.css";

export const metadata = {
  title: "AutoBit - Forex Trading",
  description: "Real-time forex trading platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
