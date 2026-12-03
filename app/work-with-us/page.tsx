import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Work with us',
  description:
    'Bring your robotics task to Vivacity and explore what controlled experiments reveal.',
};

export default function WorkWithUsPage() {
  return (
    <main id="content">
      <SiteHeader />
      <section className="page-hero access-hero">
        <p className="section-index">Work with us</p>
        <h1>
          Bring a question your robot can <em>test.</em>
        </h1>
        <p>
          Vivacity is open to robotics teams with repeatable tasks and physical
          behaviors they need to understand. Explore the workspace, then talk
          with us about an experiment that matters to your team.
        </p>
      </section>
      <section className="access-grid">
        <article>
          <h2>A specific failure</h2>
          <p>
            You have a robot task with explicit constraints and a failure mode
            to investigate: contact, payload, placement, or trajectory
            execution.
          </p>
        </article>
        <article>
          <h2>A reproducible baseline</h2>
          <p>
            Bring a task configuration, a controller, and the conditions needed
            to reproduce the behavior. We can identify which variables are
            worth changing.
          </p>
        </article>
        <article>
          <h2>A measurable decision</h2>
          <p>
            Specify which engineering decision the experiment should inform and
            which measurement would support it. Compare the result with your
            current workflow.
          </p>
        </article>
      </section>
      <figure className="contact-image-band">
        <Image
          src="/plate-fluid.webp"
          alt="Illustrative flow field around an obstacle"
          fill
          sizes="100vw"
        />
        <figcaption>A visual study of flow around a boundary.</figcaption>
      </figure>
      <section className="access-cta">
        <p className="section-index">Work with Vivacity</p>
        <h2>
          Tell us what fails, what you can measure, and what you need to learn.
        </h2>
        <Link prefetch={false} href="/schedule" className="button button-light">
          Talk to us <ArrowUpRight />
        </Link>
        <a href={'mailto:' + siteConfig.email}>{siteConfig.email}</a>
      </section>
      <SiteFooter />
    </main>
  );
}
