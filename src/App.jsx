import { motion } from "framer-motion";
function App() {
  return (
    <div className="bg-black text-white min-h-screen flex">

      {/* Sidebar */}
      <aside className="w-64 bg-[#032d14] fixed h-screen p-8">

        <h1 className="text-5xl font-bold text-green-400">
          PRANAY
        </h1>

        <div className="w-20 h-1 bg-green-500 mt-5 mb-16"></div>

        <nav className="space-y-8 text-2xl">

          <a href="#home" className="block hover:text-green-400">
            Home
          </a>

          <a href="#about" className="block hover:text-green-400">
            About
          </a>

          <a href="#skills" className="block hover:text-green-400">
            Skills
          </a>

          <a href="#projects" className="block hover:text-green-400">
            Projects
          </a>

          <a href="#contact" className="block hover:text-green-400">
            Contact
          </a>

        </nav>
      </aside>

      {/* Main Content */}
      <main className="ml-64 flex-1">

        {/* Hero */}
        <section
          id="home"
          className="min-h-screen flex items-center px-20"
        >
          <div>
            <motion.p
  initial={{ opacity: 0, x: -100 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 1 }}
  className="text-green-400 text-4xl mb-4"
>
  Hello, I'm 👋
</motion.p>

<motion.h1
  initial={{ opacity: 0, y: 100 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  className="text-[120px] font-bold"
>
  Pranay
</motion.h1>

<motion.h2
  initial={{ opacity: 0, x: 100 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 1.2 }}
  className="text-6xl text-green-300 font-bold"
>
  Information Technology
  <br />
  Student.
</motion.h2>

            <p className="text-zinc-400 text-xl mt-8 max-w-3xl">
              Passionate about Software Development,
              Data Analytics, Machine Learning and
              building modern web applications.
            </p>
          </div>
        </section>

        {/* About */}
<section
  id="about"
  className="min-h-screen px-20 py-20 flex items-center"
>
  <div className="max-w-6xl">

    <motion.p
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="text-green-400 text-2xl mb-4 tracking-widest"
    >
      ABOUT ME
    </motion.p>

    <motion.h2
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="text-7xl font-bold mb-10"
    >
      Who is Pranay?
    </motion.h2>

    <motion.div
      initial={{ opacity: 0, x: -100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="space-y-6 text-zinc-300 text-xl leading-relaxed max-w-4xl"
    >
      <p>
        I am Pranay, a B.Tech Information Technology
        student at TKR College of Engineering and
        Technology, Hyderabad.
      </p>

      <p>
        Passionate about Software Development,
        Data Analytics, Machine Learning and
        modern web technologies.
      </p>

      <p>
        I have experience working on Machine Learning,
        Data Analytics and Web Development projects
        using Python, Power BI, Excel and React.
      </p>

      <p>
        My goal is to become a Software Engineer and
        build innovative solutions that create real-world
        impact.
      </p>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16"
    >

      <motion.div
        whileHover={{ scale: 1.05 }}
        className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8"
      >
        <h3 className="text-5xl font-bold text-green-400">
          7.5
        </h3>

        <p className="text-zinc-400 mt-3">
          Current CGPA
        </p>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.05 }}
        className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8"
      >
        <h3 className="text-5xl font-bold text-green-400">
          2+
        </h3>

        <p className="text-zinc-400 mt-3">
          Major Projects
        </p>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.05 }}
        className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8"
      >
        <h3 className="text-5xl font-bold text-green-400">
          2026
        </h3>

        <p className="text-zinc-400 mt-3">
          Graduation Year
        </p>
      </motion.div>

    </motion.div>

  </div>
</section>

        {/* Skills */}
<section
  id="skills"
  className="min-h-screen px-20 py-20"
>
  <motion.p
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true }}
    className="text-green-400 text-2xl mb-4 tracking-widest"
  >
    SKILLS
  </motion.p>

  <motion.h2
    initial={{ opacity: 0, y: 80 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
    className="text-7xl font-bold mb-12"
  >
    What I Know
  </motion.h2>

  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ duration: 1 }}
    viewport={{ once: true }}
    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
  >

    {/* Data Analytics */}
    <motion.div
      whileHover={{
        scale: 1.05,
        y: -10,
      }}
      className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 cursor-pointer"
    >
      <h3 className="text-3xl font-bold text-green-400 mb-4">
        Data Analytics
      </h3>

      <p className="text-zinc-300">
        Analyzing, cleaning and visualizing data
        to generate business insights.
      </p>

      <div className="mt-4 text-green-400">
        Excel • Power BI • Python
      </div>
    </motion.div>

    {/* Machine Learning */}
    <motion.div
      whileHover={{
        scale: 1.05,
        y: -10,
      }}
      className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 cursor-pointer"
    >
      <h3 className="text-3xl font-bold text-green-400 mb-4">
        Machine Learning
      </h3>

      <p className="text-zinc-300">
        Building prediction and classification
        models using data.
      </p>

      <div className="mt-4 text-green-400">
        Python • Scikit-Learn
      </div>
    </motion.div>

    {/* Web Development */}
    <motion.div
      whileHover={{
        scale: 1.05,
        y: -10,
      }}
      className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 cursor-pointer"
    >
      <h3 className="text-3xl font-bold text-green-400 mb-4">
        Web Development
      </h3>

      <p className="text-zinc-300">
        Creating responsive websites and
        modern web applications.
      </p>

      <div className="mt-4 text-green-400">
        HTML • CSS • React
      </div>
    </motion.div>

    {/* Python */}
    <motion.div
      whileHover={{
        scale: 1.05,
        y: -10,
      }}
      className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 cursor-pointer"
    >
      <h3 className="text-3xl font-bold text-green-400 mb-4">
        Python
      </h3>

      <p className="text-zinc-300">
        Programming, automation, data analysis
        and machine learning applications.
      </p>
    </motion.div>

    {/* Power BI */}
    <motion.div
      whileHover={{
        scale: 1.05,
        y: -10,
      }}
      className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 cursor-pointer"
    >
      <h3 className="text-3xl font-bold text-green-400 mb-4">
        Power BI
      </h3>

      <p className="text-zinc-300">
        Dashboard creation and business
        intelligence reporting.
      </p>
    </motion.div>

    {/* Excel */}
    <motion.div
      whileHover={{
        scale: 1.05,
        y: -10,
      }}
      className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 cursor-pointer"
    >
      <h3 className="text-3xl font-bold text-green-400 mb-4">
        MS Excel
      </h3>

      <p className="text-zinc-300">
        Data cleaning, analysis, formulas
        and reporting.
      </p>
    </motion.div>

  </motion.div>
</section>

        {/* Contact */}
        <section
          id="contact"
          className="min-h-screen px-20 py-20"
        >
          <h2 className="text-6xl font-bold text-green-400 mb-10">
            Contact
          </h2>

          <p className="text-xl">
            📧 kavvampallipranay13@gmail.com
          </p>

          <p className="text-xl mt-4">
            📱 +91 9391103526
          </p>

          <p className="text-xl mt-4">
            📍 Telangana, India
          </p>
        </section>

      </main>

    </div>
  );
}

export default App;