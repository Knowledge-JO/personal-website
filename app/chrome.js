import { CursorLabel, Footer, Navbar } from "@/components";
import { MotionProvider } from "@/components/motion";

/** Site shell: skip link, motion layer, navigation and footer. */
export function Chrome({ children }) {
  return (
    <MotionProvider>
      <a href="#main" className="skipLink">
        Skip to content
      </a>
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
      <CursorLabel />
    </MotionProvider>
  );
}
