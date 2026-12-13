import { MessageCircleMore } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Carousel } from "./components/carousel";
import { appPreviews, brands } from "./components/preview-content";

const whatsapp = "https://wa.me/94712424025";
const phone = "071 2424 025";

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link href="/" aria-label="TimePieces.lk home">
            <Image
              className="site-logo"
              src="/images/logo-timepieces.png"
              alt="TimePieces.lk"
              width={268}
              height={96}
              loading="eager"
            />
          </Link>
          <nav aria-label="Main navigation">
            <a href="#app-preview">App preview</a>
            <a href="#brands">Brands</a>
            <a className="contact-link" href={whatsapp}>Contact us</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="dial" aria-hidden="true">
            {Array.from({ length: 81 }, (_, index) => (
              <span
                key={index}
                className={index % 5 === 0 ? "dial-tick dial-tick-major" : "dial-tick"}
                style={{ transform: `rotate(${(index - 40) * 2}deg)` }}
              />
            ))}
          </div>

          <div className="hero-copy">
            <p className="launch-label">
              <span>Coming soon</span>
              <span aria-hidden="true">•</span>
              <span>iOS &amp; Android</span>
            </p>
            <h1 id="hero-title">
              Your next watch,
              <span>one tap away.</span>
            </h1>
            <p className="hero-description">
              While we get ready to launch, ask us about watches, prices and delivery.
            </p>
            <a className="whatsapp-cta" href={whatsapp}>
              <MessageCircleMore aria-hidden="true" />
              <span>Chat on WhatsApp</span>
              <span className="whatsapp-number">{phone}</span>
            </a>
          </div>

          <Carousel id="app-preview" label="App preview" variant="phones" items={appPreviews} />
        </section>

        <section className="brands-section" id="brands" aria-labelledby="brands-title">
          <h2 id="brands-title">Featured brands</h2>
          <Carousel label="Featured brands" variant="brands" items={brands} />
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <Link href="/">TimePieces.lk</Link>
          <a className="footer-contact" href={whatsapp} aria-label={`Chat on WhatsApp at ${phone}`}>
            <MessageCircleMore aria-hidden="true" />
            {phone}
          </a>
        </div>
      </footer>
    </>
  );
}
