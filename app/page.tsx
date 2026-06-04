"use client";

import Navbar from "./components/Navbar";
import Section from "./components/Section";

export default function Home() {
  return (
    <main>
      <Navbar />

      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-b from-[#0f172a] to-[#111c36]">

        <img
          src="/profile.jpg"
          alt="Mohamed"
          className="w-36 h-36 rounded-full mb-6 border-4 border-blue-500 object-cover shadow-lg"
        />

        <h1 className="text-6xl font-bold">
          Mohamed Chliyah
        </h1>

        <p className="text-gray-300 mt-4 text-lg max-w-xl">
          Étudiant en Systèmes d'Information & Marketing à l'EPF,
          passionné par le développement, l'entrepreneuriat et la création digitale.
        </p>

        <div className="mt-6 flex gap-4">
          <a
            href="#projects"
            className="bg-blue-500 px-5 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Voir mes projets
          </a>

          <a
            href="#contact"
            className="border border-gray-500 px-5 py-2 rounded-lg hover:bg-white hover:text-black transition"
          >
            Me contacter
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <Section>
        <section className="px-10 py-20 bg-[#111c36]">
        <h2 className="text-3xl font-bold mb-4">À propos</h2>
        <p className="text-gray-300 max-w-3xl">
          Passionné par le développement, le marketing digital et l’entrepreneuriat.
          Je construis des projets qui combinent technologie et créativité.
        </p>
        </section>
      </Section>

      {/* PROJECTS */}
      <Section>
        <section className="px-10 py-20">
        <h2 className="text-3xl font-bold mb-8">Projets</h2>

        <div className="grid md:grid-cols-2 gap-6">

          {[
            {
              title: "Robot aspirateur autonome",
              desc: "Robot capable de fonctionner en mode autonome et manuel.",
              tags: ["Arduino", "Capteurs", "Robotique"]
            },
            {
              title: "Banc d’essai capteur",
              desc: "Analyse et test de capteurs piézoélectriques.",
              tags: ["Mécanique", "Analyse", "Capteurs"]
            },
            {
              title: "L’THY",
              desc: "Startup de repas sains pour étudiants.",
              tags: ["Entrepreneuriat", "Marketing"]
            },
            {
              title: "TikTok (25K abonnés)",
              desc: "Création de contenu viral basé sur des conversations fictives.",
              tags: ["Marketing", "Création de contenu"]
            }
          ].map((project, i) => (
            <div
              key={i}
              className="bg-[#111c36] p-6 rounded-xl hover:scale-105 transition duration-300 border border-gray-700"
            >
              <h3 className="font-bold text-lg">{project.title}</h3>

              <p className="text-gray-400 mt-2">
                {project.desc}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        </section>
      </Section>

      {/* SKILLS */}
      <Section>
        <section className="px-10 py-20 bg-[#111c36]">
        <h2 className="text-3xl font-bold mb-4">Compétences</h2>
        <p className="text-gray-300">
          Python • SQL • HTML • CSS • Git • Next.js • Marketing digital
        </p>
        </section>
      </Section>

      {/* CONTACT */}
      <Section>
        <section id="contact" className="px-10 py-20 text-center bg-[#111c36]">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>

        <form
          className="max-w-xl mx-auto flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Message envoyé avec succès !");
          }}
        >
          <input
            type="text"
            placeholder="Votre nom"
            className="p-3 rounded bg-[#0f172a] border border-gray-600"
            required
          />

          <input
            type="email"
            placeholder="Votre email"
            className="p-3 rounded bg-[#0f172a] border border-gray-600"
            required
          />

          <textarea
            placeholder="Votre message"
            rows={5}
            className="p-3 rounded bg-[#0f172a] border border-gray-600"
            required
          />

          <button
            type="submit"
            className="bg-blue-500 py-3 rounded hover:bg-blue-600 transition font-bold"
          >
            Envoyer
          </button>
        </form>
        </section>
      </Section>

    </main>
  );
}