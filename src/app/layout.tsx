import "../styles/globals.css";
import Header from "./components/Header";

export const metadata = {
  title: 'Next Framework',
  description: 'A minimal Next.js app scaffold',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
