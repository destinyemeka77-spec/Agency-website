import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" }
  })
};

function Services() {
  return (
    <section className="page">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        Our Services
      </motion.h1>

      <motion.p
        className="services-intro"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.7 }}
      >
        We design and build premium, high-converting websites for ambitious business owners
        who want to stand out online and turn visitors into paying clients.
      </motion.p>

      <div className="services-grid">
        {[
          { title: "Custom Landing Pages", text: "Every page we build is crafted from scratch — no templates, no shortcuts. We design with your brand, your audience, and your goals in mind, ensuring every pixel earns its place." },
          { title: "Conversion-Focused Design", text: "A beautiful website means nothing if it doesn't convert. We strategically place calls-to-action, craft compelling copy layouts, and guide your visitors naturally toward booking a call or making a purchase." },
          { title: "Mobile-First Development", text: "Over 70% of web traffic comes from mobile devices. Every site we build is fully optimized for all screen sizes — fast, responsive, and flawless on any device." },
          { title: "Speed & Performance", text: "Slow websites lose customers. We build lightweight, blazing-fast sites that load in under 2 seconds — keeping visitors engaged and improving your search engine rankings." },
          { title: "Brand Identity Integration", text: "Your website should feel like you. We carefully integrate your brand colors, fonts, tone, and personality into every section so your site feels cohesive, premium, and trustworthy." },
          { title: "Ongoing Support", text: "We don't just build and disappear. After launch, we're available to make updates, fix issues, and ensure your site continues to perform at its best as your business grows." },
        ].map((card, i) => (
          <motion.div
            className="service-card"
            key={i}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            whileHover={{ scale: 1.03 }}
          >
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Services;