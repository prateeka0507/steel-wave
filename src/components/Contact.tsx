import { motion } from "framer-motion";

const fieldVariants = {
  hidden: { opacity: 0, y: 12 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function Contact() {
  const fields = [
    { l: "Full name", t: "text", n: "name" },
    { l: "Work email", t: "email", n: "email" },
    { l: "Company", t: "text", n: "company" },
    { l: "Project type", t: "text", n: "type" },
  ] as const;

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 md:py-28"
      style={{
        background: "linear-gradient(180deg, oklch(0.97 0.012 248) 0%, oklch(1 0 0) 100%)",
      }}
    >
      <div className="absolute inset-0 grid-bg opacity-35" />
      <motion.div
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[min(90vw,52rem)] -translate-x-1/2 rounded-full bg-primary/[0.1] blur-3xl"
        animate={{ scale: [1, 1.12, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 translate-x-1/4 translate-y-1/4 rounded-full bg-accent/15 blur-3xl"
        animate={{ x: [0, -20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto max-w-3xl px-6 lg:max-w-5xl">
        <motion.div
          className="mb-10 text-center"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="section-eyebrow mb-3">Contact</div>
          <h2 className="text-3xl font-bold tracking-tight text-navy md:text-5xl">
            Start a <span className="text-gradient">conversation</span>
          </h2>
          <p className="mt-3 text-navy/65">
            Call, email, or visit our Trichy office. We reply within one business day for training and project inquiries.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thanks — we'll be in touch.");
          }}
          className="neon-border rounded-xl bg-card p-6 shadow-sm md:grid md:grid-cols-2 md:gap-x-5 md:gap-y-4 md:p-8"
        >
          {fields.map((f, i) => (
            <motion.label
              key={f.n}
              className="mb-4 flex flex-col gap-1.5 md:mb-0"
              custom={i}
              variants={fieldVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <span className="text-sm font-medium text-navy">{f.l}</span>
              <motion.input
                type={f.t}
                name={f.n}
                required
                className="rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-navy outline-none ring-offset-background transition-shadow placeholder:text-navy/40 focus:border-primary focus:ring-2 focus:ring-primary/20"
                whileFocus={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
              />
            </motion.label>
          ))}
          <motion.label
            className="mb-6 flex flex-col gap-1.5 md:col-span-2 md:mb-0"
            custom={4}
            variants={fieldVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <span className="text-sm font-medium text-navy">Project details</span>
            <motion.textarea
              rows={5}
              required
              className="resize-none rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-navy outline-none ring-offset-background transition-shadow focus:border-primary focus:ring-2 focus:ring-primary/20"
              whileFocus={{ scale: 1.005 }}
            />
          </motion.label>
          <motion.div
            className="flex flex-col gap-4 border-border pt-2 md:col-span-2 md:flex-row md:items-center md:justify-between md:border-t md:pt-6"
            custom={5}
            variants={fieldVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <p className="text-sm text-navy/55">Encrypted in transit. NDAs available on request.</p>
            <motion.button
              type="submit"
              className="magnetic-btn rounded-lg px-8 py-3 text-sm font-semibold md:shrink-0"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Submit inquiry
            </motion.button>
          </motion.div>
        </motion.form>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              k: "Phone",
              v: "+91 86672 99312",
              href: "tel:+918667299312",
            },
            {
              k: "Email",
              v: "steelwavetrichy@gmail.com",
              href: "mailto:steelwavetrichy@gmail.com",
            },
            {
              k: "Training center",
              v: "Steel Wave — Tekla training & detailing",
              href: undefined,
            },
            {
              k: "Address",
              v: "No. 302, Gowri Krishna Residence, D-1, 7th Cross East, Thillai Nagar, Trichy 620018",
              href: undefined,
            },
          ].map(({ k, v, href }, i) => (
            <motion.div
              key={k}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.12 * i }}
              whileHover={{ y: -3 }}
              className={`rounded-lg border border-border bg-card px-4 py-4 shadow-sm ${k === "Address" ? "sm:col-span-2 lg:col-span-2" : ""}`}
            >
              <div className="text-xs font-semibold uppercase tracking-wide text-navy/45">{k}</div>
              {href ? (
                <a href={href} className="mt-1 block font-display text-sm font-semibold text-navy underline-offset-4 hover:text-primary hover:underline">
                  {v}
                </a>
              ) : (
                <div className="mt-1 font-display text-sm font-semibold leading-snug text-navy">{v}</div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
