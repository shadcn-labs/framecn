import Image from "next/image";

import footer from "@/assets/footer.webp";
import { Logo } from "@/components/logo";
import { SnapcnRedirect } from "@/components/snapcn-redirect";
import { SocialList } from "@/components/social-list";

const Divider = () => (
  <div className="container divider" aria-hidden="true">
    <span>~ ~ ~</span>
  </div>
);

const Page = () => (
  <>
    <header className="container">
      <a className="logo" href="https://www.shadcn-labs.com">
        <Logo role="img" aria-label="Shadcn Labs" />
      </a>
      <p className="tagline">Pushing the limits of the shadcn/ui ecosystem.</p>
      <p className="copyright">
        © Shadcn Labs <span>{new Date().getFullYear()}</span>
      </p>
      <SocialList />
    </header>

    <main>
      <Divider />

      <section className="container">
        <h1>framecn is shutting down</h1>

        <p>Hi, I&rsquo;m Aniket, founder of Shadcn Labs.</p>
        <p>
          I launched framecn in May 2026 as a set of video components for React, built on Editframe.
          I&rsquo;m now sunsetting it, for two reasons. Far more of you use snapcn, our other video
          library. And today&rsquo;s AI models can already write basic video components on their
          own, so I don&rsquo;t want to keep shipping those as a library.
        </p>
        <p>
          <a href="https://snapcn.dev">snapcn</a> is now the official video creation library from
          Shadcn Labs. It&rsquo;s built on Remotion, and it&rsquo;s where our video work continues.
          If you need a video player instead, that&rsquo;s{" "}
          <a href="https://vidcn.vercel.app">vidcn</a>.
        </p>
      </section>

      <Divider />

      <section className="container">
        <h2>What this means for you</h2>
        <ul>
          <li>
            Components you&rsquo;ve already installed are source files in your project. They stay
            yours.
          </li>
          <li>
            framecn won&rsquo;t get any more updates, and <code>shadcn add @framecn/&hellip;</code>{" "}
            no longer works.
          </li>
          <li>
            The free components are still in the{" "}
            <a href="https://github.com/shadcn-labs/framecn/tree/final">final version on GitHub</a>.
          </li>
          <li>
            framecn Pro is no longer sold. If you bought it, email{" "}
            <a href="mailto:hello@shadcn-labs.com">hello@shadcn-labs.com</a>.
          </li>
        </ul>
      </section>

      <Divider />

      <section className="container">
        <p>Thank you to everyone who starred, contributed to, or built something with framecn.</p>
        <p>
          <a href="https://aniketpawar.com">Aniket Pawar</a>
          <br />
          <span className="muted">Founder, Shadcn Labs</span>
        </p>
      </section>
    </main>

    <footer>
      <Image src={footer} alt="" sizes="calc(100vw + 22rem)" />
    </footer>

    <SnapcnRedirect />
  </>
);

export default Page;
