import { Footer, Navbar, SmoothScroll } from "@/components";

/** Site shell: skip link, smooth scrolling, navigation and footer. */
export function Chrome({ children }) {
  return (
    <SmoothScroll>
      <a href="#main" className="skipLink">
        Skip to content
      </a>
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
      {/* Without JavaScript no entrance or reveal runs, so show everything. */}
      <noscript>
        <style>{`[data-enter],[data-reveal]{opacity:1!important;transform:none!important}`}</style>
      </noscript>
    </SmoothScroll>
  );
}
