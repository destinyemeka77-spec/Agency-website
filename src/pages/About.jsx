import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" }
  })
};

function About() {
  return (
    <section className="page">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        About Us
      </motion.h1>

      <motion.p
        className="about-intro"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.7 }}
      >
        We help ambitious brands grow online — and we take that mission seriously.
      </motion.p>

      <div className="about-grid">
        {[
          { title: "Who We Are", text: "We are a team of passionate designers and developers obsessed with one thing — building websites that don't just look good, but actually work. We combine sharp design instincts with a deep understanding of what makes people click, trust, and buy." },
          { title: "Our Mission", text: "Our mission is simple: to give ambitious business owners a powerful online presence that works for them around the clock. We believe every great business deserves a website that matches the quality of what they offer — and we're here to make that happen." },
          { title: "Why We Do It", text: "Too many great businesses are being overlooked online because their websites fail to communicate their true value. We started Wrld to change that — to bridge the gap between brilliant businesses and the clients who need them most." },
          { title: "Our Approach", text: "We don't do cookie-cutter. Every project starts with understanding your business, your audience, and your goals. From there, we craft a custom strategy and design that's built to convert — not just impress." },
          { title: "Our Values", text: "Quality over quantity. Honesty over hype. Results over excuses. We hold ourselves to a high standard on every project we take on, because your success is our reputation." },
          { title: "Let's Build Together", text: "Whether you're just starting out or ready to scale, we're here to help you show up online the way your business deserves. Let's create something remarkable together." },
        ].map((card, i) => (
          <motion.div
            className="about-card"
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

export default About;