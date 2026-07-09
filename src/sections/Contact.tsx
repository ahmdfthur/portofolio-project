import Container from "../components/common/Container";

import ContactHeading from "../components/contact/ContactHeading";
import ContactInfo from "../components/contact/ContactInfo";
import ContactSocials from "../components/contact/ContactSocials";
import ContactActions from "../components/contact/ContactActions";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-32"
    >
      <Container>
        <ContactHeading />

        <div
          className="
            mt-20
            grid
            gap-10
            lg:grid-cols-2
          "
        >
          <div className="space-y-8">
            <ContactInfo />

            <ContactActions />
          </div>

          <ContactSocials />
        </div>
      </Container>
    </section>
  );
}