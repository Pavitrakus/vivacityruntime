import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarProvider,
} from '@/components/ui/sidebar';

export const metadata: Metadata = {
  title: 'Product guide',
  description: 'How teams use the Vivacity workspace to configure, run, and compare robotics experiments.',
};

const items = [
  ['overview', 'Overview'],
  ['world-models', 'World models'],
  ['environments', 'Environments'],
  ['actions', 'Actions'],
  ['observations', 'Observations'],
  ['execution', 'Execution'],
  ['limits', 'In the workspace'],
];

export default function DocsPage() {
  return (
    <main id="content">
      <SiteHeader />
      <div className="docs-heading">
        <p className="section-index">Product guide</p>
        <h1>Make the experiment explicit.</h1>
        <p>
          Configure a robotics task, change the conditions, run a trial, and
          inspect the measurements in the Vivacity workspace.
        </p>
      </div>
      <SidebarProvider
        className="docs-provider"
        style={{ '--sidebar-width': '18rem' } as React.CSSProperties}
      >
        <Sidebar collapsible="none" className="docs-sidebar">
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="docs-nav-label">
                On this page
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map(([id, label]) => (
                    <SidebarMenuItem key={id}>
                      <a className="docs-nav-link" href={'#' + id}>
                        {label}
                      </a>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <div className="docs-side-note">
              <p>
                Start with a robotics task. Keep the conditions and the result
                in view as you compare trials.
              </p>
            </div>
          </SidebarContent>
        </Sidebar>
        <div className="docs-content">
          <section id="overview">
            <p className="doc-kicker">Overview</p>
            <h2>Virtual labs for investigating physical decisions.</h2>
            <p>
              Vivacity brings a robotics scenario, controlled changes, trial
              execution, and measurements into one workspace. Teams can use it
              to investigate what changes a result and plan the next test.
            </p>
            <div className="doc-callout">
              <strong>Explore the workspace</strong>
              <p>
                Configure a robot task and physical settings, run trials, and
                inspect measurements alongside the execution log.
              </p>
            </div>
          </section>
          <section id="world-models">
            <p className="doc-kicker">World models</p>
            <h2>
              A world model predicts. An agent still needs a system for acting
              on that prediction.
            </h2>
            <p>
              A learned world model estimates how a system might evolve. A
              physics simulator executes specified dynamics. In either case,
              an experiment needs a record of which assumptions changed, what
              ran, what was measured, and which result should inform the next
              decision.
            </p>
            <div className="doc-equation">
              <span>
                W<sub>t</sub>
              </span>
              <i>+</i>
              <span>
                A<sub>t</sub>
              </span>
              <i>→</i>
              <span>E</span>
              <i>→</i>
              <span>
                W<sub>t+1</sub>
              </span>
            </div>
            <p className="doc-fine">
              World state plus action is routed through an execution process to
              produce a candidate next state. This notation is conceptual.
            </p>
          </section>
          <section id="environments">
            <p className="doc-kicker">Environments</p>
            <h2>Start with a precisely defined scenario.</h2>
            <p>
              For manipulation, a scenario includes robot geometry, joint
              limits, object placement, contact parameters, and a controller. A
              reproducible baseline also needs simulator configuration, seeds,
              controller memory, and any internal state that affects the result.
              Saving a picture or joint pose alone is insufficient.
            </p>
            <ul>
              <li>
                <strong>Continuity</strong>
                <span>State survives beyond one inference turn.</span>
              </li>
              <li>
                <strong>Constraint surface</strong>
                <span>
                  The environment defines the boundary of admissible change.
                </span>
              </li>
              <li>
                <strong>Lineage</strong>
                <span>Every candidate state retains its causal origin.</span>
              </li>
            </ul>
          </section>
          <section id="actions">
            <p className="doc-kicker">Actions</p>
            <h2>An action is a proposed state transition.</h2>
            <p>
              An experiment specifies the starting conditions, the intervention,
              and the criteria used to interpret the result. For example: keep
              the approach trajectory fixed, vary object mass, and measure
              placement error. A useful action interface must retain units,
              coordinate frames, joint constraints, and controller-specific
              limits. Those details determine whether two trials can be
              meaningfully compared.
            </p>
          </section>
          <section id="observations">
            <p className="doc-kicker">Observations</p>
            <h2>Keep a measurement connected to its source.</h2>
            <p>
              A rendered frame, a simulated contact force, and a hardware sensor
              reading provide different kinds of evidence. Their source, time,
              units, and uncertainty should remain visible. Comparing predicted
              and measured behavior only makes sense when the conditions and
              observation processes are aligned.
            </p>
            <div className="doc-pair">
              <div>
                <span>Scenario state</span>
                <p>
                  The persistent variables, constraints, relations, and time
                  index.
                </p>
              </div>
              <div>
                <span>Observation</span>
                <p>A task-conditioned projection for the next decision.</p>
              </div>
            </div>
          </section>
          <section id="execution">
            <p className="doc-kicker">Execution</p>
            <h2>Route each transition to the physics it requires.</h2>
            <p>
              A robotics trial begins with a configured scenario and an
              intervention. The workspace runs the task and shows the resulting
              measurements and execution events, so the team can inspect what
              happened before changing the next condition.
            </p>
            <div className="execution-spectrum">
              <span>SCENARIO</span>
              <span>CHANGE</span>
              <span>TRIAL</span>
              <span>MEASUREMENT</span>
            </div>
          </section>
          <section id="limits">
            <p className="doc-kicker">In the workspace</p>
            <h2>What you can explore today.</h2>
            <ul>
              <li>
                <strong>Configure a task</strong>
                <span>
                  Set up a robotics scenario and change the physical conditions
                  you want to examine.
                </span>
              </li>
              <li>
                <strong>Run and inspect</strong>
                <span>
                  Run trials, inspect measurements, and follow the execution
                  events behind each result.
                </span>
              </li>
              <li>
                <strong>Compare conditions</strong>
                <span>
                  Use controlled changes to learn which assumptions affect the
                  behavior you care about.
                </span>
              </li>
              <li>
                <strong>Interpret the result</strong>
                <span>
                  Treat a simulated result as evidence about the configured
                  simulation. Validate decisions against hardware measurements
                  when moving to a physical robot.
                </span>
              </li>
            </ul>
            <div className="docs-next">
              <h3>Have a robotics task to investigate?</h3>
              <Link
                prefetch={false}
                href="/schedule"
                className="button button-dark"
              >
                Talk to us <ArrowUpRight />
              </Link>
              <Link prefetch={false} href="/research" className="text-link">
                Explore the research ↗
              </Link>
            </div>
          </section>
        </div>
      </SidebarProvider>
      <SiteFooter />
    </main>
  );
}
