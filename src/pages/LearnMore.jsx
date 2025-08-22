import { motion } from "framer-motion";

const LearnMore = () => {
  return (
    <div className="px-6 md:px-20 py-16 space-y-24">

      {/* HERO futuriste */}
      <section className="text-center relative">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-blue-500 to-cyan-400 text-transparent bg-clip-text"
        >
          The Future of Car Rental 🚗⚡
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto"
        >
          AI-powered, eco-friendly and borderless mobility designed for 2030 and beyond.
        </motion.p>
      </section>

      {/* Services dynamiques */}
      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { title: "🚗 Connected Fleet", desc: "Electric & hybrid cars with IoT tracking." },
          { title: "📱 App 2030", desc: "Book, unlock & start your car with biometrics." },
          { title: "🌍 Global Access", desc: "120+ countries with instant pick-up." },
          { title: "🔒 Smart Insurance", desc: "AI-driven contracts in 30 seconds." },
          { title: "🤖 AI Assistance", desc: "24/7 chatbot + live experts." },
          { title: "⚡ Ultra Fast Booking", desc: "Reserve in < 1 minute." }
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="p-6 rounded-2xl bg-white shadow-xl hover:shadow-2xl border border-gray-100"
          >
            <h3 className="text-xl font-bold mb-2 text-color-50">{item.title}</h3>
            <p className="text-gray-600">{item.desc}</p>
          </motion.div>
        ))}
      </section>
    </div>
  );
};

export default LearnMore;
