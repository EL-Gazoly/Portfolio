import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, ArrowLeft } from "lucide-react";
import { Footer } from "@/components/layout";
import { OG_IMAGE } from "@/lib/seo";

const TITLE = "Openrole case study: ten phases of scaling, measured";
const DESCRIPTION =
  "A job board built in ten phases to measure what each step of scaling costs: replication, partitioning, failover, sharding, Kafka, Kubernetes, Terraform, chaos tests and local AI search.";

export const metadata: Metadata = {
  title: "Openrole case study",
  description: DESCRIPTION,
  alternates: { canonical: "/openrole" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/openrole",
    type: "article",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

const stats = [
  {
    value: "0",
    label: "acknowledged writes lost across 7 primary kills under load",
  },
  {
    value: "100",
    label: "applications from a 1,000-request retry storm, no duplicates",
  },
  {
    value: "0",
    label: "failed requests out of 8,443 during a rolling update under load",
  },
  {
    value: "0.855",
    label:
      "precision at 10 with embeddings, against 0.312 for the old stand-in",
  },
];

const requestPath = [
  { title: "Visitor", note: "Browser or search bot" },
  { title: "Caddy", note: "Automatic HTTPS, redirects, gzip" },
  { title: "Next.js", note: "Pages, JSON-LD, real 404 and 410 codes" },
  { title: "NestJS API", note: "Listings, employers, sitemaps" },
  { title: "Postgres 17", note: "One instance live, replica in the lab" },
];

const dataTier = [
  {
    title: "Read replica",
    note: "Lag p50 0.6 ms idle, 2.2 ms under about 9,700 writes a second",
  },
  {
    title: "Partitioning",
    note: "One aggregate 86 to 15 ms; full-text search 9 to 33 ms",
  },
  {
    title: "Failover",
    note: "Patroni: 7 kills, outage 17.8 to 21.1 s, 0 acknowledged writes lost",
  },
  {
    title: "Sharding",
    note: "Bucket directory moved 24.8% of keys; hash mod N moved 74.6%",
  },
  {
    title: "Services",
    note: "Search leaves the shards; a saga replaces cross-database transactions",
  },
];

const applyFlow = [
  {
    title: "Accept",
    note: "Idempotency key, application and outbox row in one transaction",
  },
  { title: "Parse", note: "Ingestion reads the resume" },
  { title: "Embed and score", note: "Matching writes a score" },
  { title: "Notify", note: "Notifications records the employer email" },
  {
    title: "Submitted",
    note: "Or compensated within 15 s if a step fails for good",
  },
];

const patterns = [
  {
    title: "Outbox",
    note: "The event is written in the same transaction as the state change, so one never happens without the other.",
  },
  {
    title: "Inbox",
    note: "A consumer records the event id with its effect. A redelivered event hits the key and is skipped.",
  },
  {
    title: "Retry and dead-letter",
    note: "Failures retry after 1, 2 and 4 s, then go to a dead-letter topic and trigger compensation.",
  },
];

const delivery = [
  { title: "Build", note: "Eight images from one commit" },
  { title: "Staging", note: "Throwaway kind cluster on the runner" },
  { title: "Canary", note: "One extra pod, 20 requests a second for 20 s" },
  {
    title: "Promote or abort",
    note: "Error rate under 1% promotes; a bad build aborted in 32.8 s",
  },
  { title: "Production", note: "Approval gate, written but never exercised" },
];

const charts = [
  {
    src: "/openrole/chart-failover.svg",
    width: 760,
    height: 404,
    alt: "Bar chart of write outage seconds for six failover runs, all under the 30 second target",
    caption:
      "Primary killed under an 8-writer load, async and sync replication. Every run recovered inside the 30 s target with no acknowledged write lost.",
  },
  {
    src: "/openrole/chart-saga-latency.svg",
    width: 760,
    height: 412,
    alt: "Grouped bars of created-to-submitted latency at 1x, 2x, 5x and 20x load",
    caption:
      "Time from an application being created to submitted, through six Kafka hops, from 5 to 100 applications a second.",
  },
  {
    src: "/openrole/chart-edge.svg",
    width: 760,
    height: 396,
    alt: "Bars comparing requests per second and latency for the origin and the edge cache",
    caption:
      "Edge cache against origin over 1,000 job pages with a Zipf-shaped mix. A local nginx on loopback, so it shows the cache's effect and not network latency.",
  },
  {
    src: "/openrole/chart-retrieval.svg",
    width: 760,
    height: 412,
    alt: "Precision at 10 for four retrieval systems on three test sets",
    caption:
      "Search quality on a synthetic labelled set. Keyword search ties embeddings on resumes; embeddings win on short queries and paraphrases.",
  },
];

const tradeoffs = [
  {
    title: "Partitioning",
    chose: "Monthly range partitions with an archive schema",
    cost: "Uniqueness moved into registry tables and foreign keys were dropped. Six of eight queries got slower.",
    result:
      "Detaching 586,926 rows took about 25 ms. For 2M rows a single indexed table would also work; I did it to measure it.",
  },
  {
    title: "Sharding",
    chose: "Shard by employer into 64 buckets with a directory",
    cost: "Every query needs a shard key or fans out to all shards.",
    result:
      "Reads were no faster at 200,000 rows. I would not shard at this size, and I took public search out of the shards.",
  },
  {
    title: "Synchronous replication",
    chose: "Patroni with etcd and HAProxy; recommend sync mode",
    cost: "Commit waits for a standby. Non-strict mode quietly falls back to async when a replica is down.",
    result:
      "No loss in async mode here only because both nodes shared a machine, so the loss window was microseconds.",
  },
  {
    title: "Outbox, inbox and saga",
    chose: "Events and compensation instead of distributed transactions",
    cost: "59 topics, no ordering across consumer groups, an inbox that is never pruned.",
    result:
      "A broker stopped for 12 s under acks=all lost 0 of 41,545 acknowledged messages.",
  },
  {
    title: "Kubernetes",
    chose: "Helm on kind, datastores kept outside the cluster",
    cost: "About 0.75 GB of RAM before the first pod. For one developer, Compose would also work.",
    result:
      "Rollbacks and zero-failure rollouts became one command each; rollback took 11.5 s.",
  },
  {
    title: "Local models",
    chose:
      "Embeddings and a small language model through Ollama, with pgvector",
    cost: "A slower tail and weaker generation. A hosted API would cost about $0.0000016 a match.",
    result:
      "Chosen for privacy and a zero-account setup, not cost. Keyword stuffing beat the match score in 4 of 4 pairs.",
  },
];

const incidents = [
  {
    title: "The restore test caught a stuck archiver",
    body: "A point-in-time restore failed. The archive command refused to overwrite a file a previous primary had archived, so nothing after it was archived. Nobody would have noticed without trying to restore.",
  },
  {
    title: "Zero failed requests, 83 compensated applications",
    body: "A bad release stayed out of the load balancer but its pods still joined Kafka consumer groups and failed every message. A startup preflight now exits before consuming.",
  },
  {
    title: "Chaos testing found orphan scores",
    body: "Killing the matching service left 323 of 325 compensated applications with a stale score, because nothing orders events across consumer groups. A tombstone table and an advisory lock fixed it.",
  },
  {
    title: "Idle CPU was a library timer",
    body: "A CPU profile showed kafkajs re-arming a 1 ms timer on every idle connection. Guarding it cut one service from 76.9 to 16.7 millicores.",
  },
];

const unexplained = [
  "Three request timeouts out of 8,435 in one load run.",
  "Two Terraform changes after a clean apply in one run.",
  "Why two broker-kill runs compensated 26% and 81% of applications.",
];

const limits = [
  "Almost every result is a single run on one laptop with a 4 GB Docker VM.",
  "Terraform ran against a fake AWS, and the Cloudflare config was only validated.",
  "The GitHub Actions workflows have never run on GitHub.",
  "The search evaluation set is synthetic, and one of its test sets was added after the first results.",
  "The live site is one small VPS with no failover.",
];

function Flow({ steps }: { steps: { title: string; note: string }[] }) {
  return (
    <ol className="flex flex-col gap-2 lg:flex-row lg:items-stretch">
      {steps.map((step, i) => (
        <li
          key={step.title}
          className="flex flex-1 flex-col gap-2 lg:flex-row lg:items-stretch"
        >
          <div className="surface-card flex-1 p-4">
            <p className="font-mono text-xs text-emerald-400">
              {String(i + 1).padStart(2, "0")}
            </p>
            <p className="mt-1 font-heading font-semibold text-foreground">
              {step.title}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {step.note}
            </p>
          </div>
          {i < steps.length - 1 && (
            <>
              <ArrowDown
                className="size-4 shrink-0 self-center text-emerald-400 lg:hidden"
                aria-hidden="true"
              />
              <ArrowRight
                className="hidden size-4 shrink-0 self-center text-emerald-400 lg:block"
                aria-hidden="true"
              />
            </>
          )}
        </li>
      ))}
    </ol>
  );
}

function Block({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-12 md:py-16">
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2
        id={`${id}-title`}
        className="mb-8 max-w-3xl font-heading text-3xl font-semibold leading-tight tracking-[-0.03em] text-foreground md:text-4xl"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

function FullDiagram({
  src,
  width,
  height,
  alt,
  caption,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}) {
  return (
    <figure className="mt-6">
      <div className="overflow-x-auto rounded-xl border border-white/10 bg-white p-3">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          unoptimized
          className="h-auto w-[900px] max-w-none lg:w-full lg:max-w-full"
        />
      </div>
      <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <span>{caption}</span>
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-emerald-300 hover:underline"
        >
          Open full size{" "}
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </figcaption>
    </figure>
  );
}

export default function OpenroleCaseStudy() {
  return (
    <>
      <main
        id="main"
        className="container mx-auto max-w-6xl px-5 pb-8 pt-10 md:px-8 md:pt-14"
      >
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-emerald-300"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> All projects
        </Link>

        <header className="mt-8 max-w-3xl">
          <p className="eyebrow mb-4">Case study</p>
          <h1 className="font-heading text-[clamp(2.2rem,5.5vw,4rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-foreground text-balance">
            Openrole: what ten phases of scaling cost,{" "}
            <em className="font-serif font-normal italic text-emerald-300">
              measured
            </em>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            A public job board I built to find out what each step of scaling
            really costs. Every phase started from a contract, ended with a
            measured result, a decision log and an honest list of what was not
            tested. Some steps made things slower, and the numbers below say
            which.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://openrole-jobs.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-accent/50 bg-accent/10 px-4 py-1.5 text-sm font-medium text-emerald-300 transition-colors hover:border-accent hover:bg-accent/20"
            >
              <ArrowUpRight className="size-4" aria-hidden="true" />{" "}
              openrole-jobs.xyz
              <span className="sr-only"> (live site, opens in a new tab)</span>
            </a>
          </div>
        </header>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <li key={s.label} className="surface-card p-5">
              <p className="font-heading text-3xl font-semibold tracking-tight text-gradient-hero">
                {s.value}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.label}
              </p>
            </li>
          ))}
        </ul>

        <Block
          id="live"
          eyebrow="What is live"
          title="One small VPS runs the whole public site"
        >
          <Flow steps={requestPath} />
          <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">
            The web app, API and Postgres run behind Caddy on a 4 vCPU, 8 GB
            machine, next to a single-broker Kafka and the six event-driven
            services, which are bound to localhost. High availability, sharding,
            Kubernetes, Terraform and the chaos tests were built and measured in
            a local lab, because each needs more than one machine or a cloud
            account. The monolith does not call the services yet.
          </p>
        </Block>

        <Block
          id="data"
          eyebrow="Data tier"
          title="Each step was added after measuring the one before"
        >
          <Flow steps={dataTier} />
        </Block>

        <Block
          id="apply"
          eyebrow="Messaging"
          title="Applying is one saga across six services"
        >
          <Flow steps={applyFlow} />
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {patterns.map((p) => (
              <li key={p.title} className="surface-card p-5">
                <p className="font-heading font-semibold text-foreground">
                  {p.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {p.note}
                </p>
              </li>
            ))}
          </ul>
          <FullDiagram
            src="/openrole/apply-flow.svg"
            width={1624}
            height={1021}
            alt="Sequence diagram of an application moving through applications, listings, ingestion, Kafka, matching and notifications"
            caption="The apply flow as a sequence."
          />
        </Block>

        <Block
          id="architecture"
          eyebrow="Architecture"
          title="The full system on one page"
        >
          <FullDiagram
            src="/openrole/logical-architecture.svg"
            width={1971}
            height={1207}
            alt="Architecture diagram: clients, edge cache, monolith, Phase 5 services with Kafka, AI service and observability"
            caption="Blue boxes were built and measured in a lab; green boxes are live."
          />
        </Block>

        <Block
          id="delivery"
          eyebrow="Delivery"
          title="A canary stage that aborts bad builds"
        >
          <Flow steps={delivery} />
          <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">
            A build that passed readiness but returned errors failed 390 of 390
            canary requests and was cut off, with a third of search traffic
            affected for 20 seconds. The workflows have only been run command by
            command locally, and the whole pipeline has never run on GitHub.
          </p>
        </Block>

        <Block
          id="measured"
          eyebrow="Measured"
          title="Numbers from the benchmark files"
        >
          <div className="grid gap-6 lg:grid-cols-2">
            {charts.map((c) => (
              <figure key={c.src}>
                <div className="overflow-hidden rounded-xl border border-white/10">
                  <Image
                    src={c.src}
                    alt={c.alt}
                    width={c.width}
                    height={c.height}
                    unoptimized
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {c.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </Block>

        <Block
          id="tradeoffs"
          eyebrow="Trade-offs"
          title="What each decision cost"
        >
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {tradeoffs.map((t) => (
              <li key={t.title} className="surface-card flex flex-col p-5">
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {t.title}
                </h3>
                <p className="mt-2 text-sm text-foreground/90">{t.chose}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="font-medium text-foreground/80">Cost: </span>
                  {t.cost}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  <span className="font-medium text-foreground/80">
                    Result:{" "}
                  </span>
                  {t.result}
                </p>
              </li>
            ))}
          </ul>
        </Block>

        <Block
          id="incidents"
          eyebrow="What went wrong"
          title="Four incidents, and three I could not explain"
        >
          <ul className="grid gap-5 md:grid-cols-2">
            {incidents.map((i) => (
              <li key={i.title} className="surface-card p-5">
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {i.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {i.body}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-heading text-lg font-semibold text-foreground">
                Still unexplained
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                {unexplained.map((u) => (
                  <li key={u} className="flex gap-2.5">
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{u}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-heading text-lg font-semibold text-foreground">
                Limits of these results
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                {limits.map((l) => (
                  <li key={l} className="flex gap-2.5">
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Block>
      </main>
      <Footer />
    </>
  );
}
