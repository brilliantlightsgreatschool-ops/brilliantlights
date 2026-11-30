import { Link } from "react-router-dom";
import { Container } from "../components/Container";
import { Seo } from "../components/Seo";
import { buttonClass } from "../lib/ui";

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page not found | Brilliant Lights Great School"
        description="This page could not be found."
        path="/404"
        noIndex
      />
      <section className="py-24 md:py-32">
        <Container className="flex flex-col items-start gap-5">
          <h1 className="font-display text-[40px] font-extrabold leading-[1.05] md:text-[52px]">We could not find that page</h1>
          <p className="max-w-[520px] text-lg text-brand-muted">
            The link may be old or mistyped. Head back home, or get in touch and we will help.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <Link to="/" className={buttonClass("primary")}>
              Back to home
            </Link>
            <Link to="/contact" className={buttonClass("outline")}>
              Contact us
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
