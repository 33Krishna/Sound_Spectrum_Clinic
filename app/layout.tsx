import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-700.css";
import "@fontsource/dm-sans/latin-800.css";
import "./style.css";
import "./details.css";
import "./components/social-faq.css";
import { FloatingContact } from "./components/FloatingContact";
export { metadata } from "./siteMetadata";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      {/* Extensions can inject body attributes such as cz-shortcut-listen before hydration. */}
      <body id="top" suppressHydrationWarning>
        {children}
        <FloatingContact />
      </body>
    </html>
  );
}
