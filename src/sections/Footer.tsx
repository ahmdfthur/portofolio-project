import Container from "../components/common/Container";

import FooterBrand from "../components/footer/FooterBrand";
import FooterLinks from "../components/footer/FooterLinks";
import FooterSocials from "../components/footer/FooterSocials";
import BackToTop from "../components/footer/BackToTop";

export default function Footer() {
  return (
    <footer
      className="
        border-t
        border-white/10
        py-20
      "
    >
      <Container>
        <div
          className="
            grid
            gap-16
            lg:grid-cols-3
          "
        >
          <FooterBrand />

          <FooterLinks />

          <FooterSocials />
        </div>

        <BackToTop />

        <div
          className="
            mt-16
            border-t
            border-white/10
            pt-8
            text-center
            text-white/40
        "
        >
          © {new Date().getFullYear()} Ahmad Fathur
          Rohman. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}