import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-white text-gray-900">
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Turn meeting recordings into
            <span className="text-blue-600"> clean minutes</span> in 60 seconds
          </h1>
          <p className="mt-6 text-lg text-gray-600">
            QuickMinutes automatically transcribes your meetings and generates
            clear summaries, decisions, and action items — no prompts, no setup.
          </p>

          <div className="mt-8 flex gap-4">
            <Link
               href="/app"
              className="px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700"
            >
              Try it free
            </Link>
            <Link
              href="#pricing"
              className="px-6 py-3 rounded-lg border border-gray-300 font-medium hover:bg-gray-50"
            >
              See pricing
            </Link>
          </div>

          <p className="mt-4 text-sm text-gray-500">
            No credit card required
          </p>
        </div>

        {/* Visual Placeholder */}
        <div className="bg-gray-100 rounded-xl p-6 shadow-inner">
          <div className="text-sm text-gray-500 mb-2">Example output</div>
          <div className="bg-white rounded-lg p-4 text-sm space-y-3">
            <p><strong>Summary</strong></p>
            <p>Discussed Q2 roadmap and delivery timelines.</p>
            <p><strong>Decisions</strong></p>
            <ul className="list-disc ml-5">
              <li>Proceed with Phase 2 in March</li>
            </ul>
            <p><strong>Action Items</strong></p>
            <ul className="list-disc ml-5">
              <li>Amit to share revised plan by Friday</li>
            </ul>
          </div>
        </div>
      </section>

      {/* TRUST / WHO IT'S FOR */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-semibold">
            Built for people who run meetings
          </h2>
          <p className="mt-4 text-gray-600">
            Used by founders, managers, consultants, and remote teams who want
            clarity without manual note-taking.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-10">
        <Feature
          title="Automatic transcription"
          desc="Upload your audio or video and get an accurate transcript in minutes."
        />
        <Feature
          title="Structured meeting minutes"
          desc="Clear summaries, decisions, and action items — consistently formatted."
        />
        <Feature
          title="Zero effort workflow"
          desc="No prompts, no editing. Upload and copy the output."
        />
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center">
            How QuickMinutes works
          </h2>

          <div className="mt-12 grid md:grid-cols-3 gap-8 text-center">
            <Step number="1" title="Upload recording">
              Audio or video from meetings, calls, or discussions.
            </Step>
            <Step number="2" title="We process it">
              Transcription and summarisation happen automatically.
            </Step>
            <Step number="3" title="Get clean minutes">
              Copy, download, or share the results instantly.
            </Step>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center">Simple pricing</h2>

        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <PricingCard
            title="Free"
            price="₹0"
            features={[
              "3 uploads per month",
              "Meeting summaries & action items",
              "Basic processing speed",
            ]}
            cta="Try for free"
            href="/app"
          />

          <PricingCard
            title="Pro"
            price="₹249 / month"
            highlight
            features={[
              "Unlimited uploads",
              "Priority processing",
              "Best for regular meetings",
            ]}
            cta="Upgrade to Pro"
            href="/app"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold">
            Stop writing meeting notes manually
          </h2>
          <p className="mt-4 text-lg text-blue-100">
            Upload your next meeting recording and let QuickMinutes handle the rest.
          </p>

          <Link
            href="/app"
            className="inline-block mt-8 px-8 py-4 rounded-lg bg-white text-blue-600 font-semibold hover:bg-gray-100"
          >
            Get started for free
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} QuickMinutes. All rights reserved.
      </footer>
    </main>
  );
}

/* ---------- Components ---------- */

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-gray-600">{desc}</p>
    </div>
  );
}

function Step({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="w-10 h-10 mx-auto rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
        {number}
      </div>
      <h3 className="mt-4 font-semibold">{title}</h3>
      <p className="mt-2 text-gray-600">{children}</p>
    </div>
  );
}

function PricingCard({
  title,
  price,
  features,
  cta,
  href,
  highlight = false,
}: {
  title: string;
  price: string;
  features: string[];
  cta: string;
  href: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-8 ${
        highlight ? "border-blue-600 shadow-lg" : ""
      }`}
    >
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-4 text-3xl font-bold">{price}</p>

      <ul className="mt-6 space-y-2 text-gray-600">
        {features.map((f) => (
          <li key={f}>• {f}</li>
        ))}
      </ul>

      <Link
        href={href}
        className={`block text-center mt-8 px-6 py-3 rounded-lg font-medium ${
          highlight
            ? "bg-blue-600 text-white hover:bg-blue-700"
            : "border border-gray-300 hover:bg-gray-50"
        }`}
      >
        {cta}
      </Link>
    </div>
  );
}