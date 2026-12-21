import ContactForm from "../ContactForm";
import { email, ext } from "../../constants/site";

export default function Contact() {
  return (
    <section id="contact" className="k-section">
      <h2 className="k-title">leave a note</h2>
      <p className="k-lede">got a weird idea? something broken? or just wanna chat? write to me, i reply.</p>
      <div>
      <p>
        mail: <a href={`mailto:${email}`}>{email}</a>
      </p>
      <p>
        or just hop on a call:{" "}
        <a href="https://cal.com/rishabhguptajs" {...ext}>
          book a call ↗
        </a>
      </p>
            <ContactForm />
      </div>
    </section>
  );
}
