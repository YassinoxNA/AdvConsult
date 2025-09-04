import { useState, useEffect } from 'react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [showContactForm, setShowContactForm] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fonction pour faire défiler jusqu'à la section Services
  const scrollToServices = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  // Fonction pour afficher le formulaire de contact
  const showDevisForm = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
    setShowContactForm(true);
    setIsMenuOpen(false);
  };

  const services = [
    {
      icon: <i className="fa-solid fa-file-lines w-8 h-8"></i>,
      title: "Mise en œuvre et maintenance GED",
      description: "Solutions complètes de gestion électronique de documents pour optimiser vos processus"
    },
    {
      icon: <i className="fa-solid fa-laptop-code w-8 h-8"></i>,
      title: "Développement & Maintenance",
      description: "Conception, développement et maintenance d'applications sur mesure"
    },
    {
      icon: <i className="fa-solid fa-diagram-project w-8 h-8"></i>,
      title: "Ingénierie projet NTIC",
      description: "Gestion de projets technologiques complexes avec une expertise pointue"
    },
    {
      icon: <i className="fa-solid fa-database w-8 h-8"></i>,
      title: "Expertise SGBD/R",
      description: "Optimisation et gestion de vos bases de données relationnelles"
    },
    {
      icon: <i className="fa-solid fa-sap w-8 h-8"></i>,
      title: "Savoir-faire outils SAP",
      description: "Implémentation et personnalisation de solutions SAP pour votre entreprise"
    },
    {
      icon: <i className="fa-solid fa-chart-line w-8 h-8"></i>,
      title: "Conseil & Gestion de projet",
      description: "Accompagnement stratégique et opérationnel pour tous vos projets IT"
    }
  ];

  const experts = [
    {
      name: "Abdelliah MOUKDIR",
      role: "Spécialiste Oracle | Lead Technique Java / Big Data | DBA Études",
      email: "abdelliahmoukdir@gmail.com",
      phone: "06 25 03 36 23",
      experience: [
        "Migration des Référentiels Argos & Systèmes Legacy vers SAP S/4HANA",
        "Automatisation des bases logistiques",
        "Développement d'interfaces et webservices",
        "Gestion de projet et coordination d'équipes"
      ],
      education: [
        "Ingénieur d'Etat en Informatique Spécialité Génie Logicielle - ENSIAS (2006)",
        "Classes préparatoires MPSI (2003)",
        "Baccalauréat série sciences mathématiques (2001)"
      ]
    },
    {
      name: "Zakaria AIT Omar",
      role: "Lead Développeur Java – Architecte Big Data",
      email: "Contact à demander",
      phone: "Contact à demander",
      experience: [
        "Lead Technique GED : Java / Spring – KIABI",
        "Ingénieur Études et Développements Java / J2EE et VUEJS – ADEO",
        "Ingénieur Études et Développements Java / J2EE et REACTIs – MATCH",
        "Ingénieur Études et Développements Java / J2EE – SOCIÉTÉ GÉNÉRALE"
      ],
      education: [
        "Ingénieur de l'École Nationale des Sciences Géographiques (ENSG) - Option TSI (2014-2017)",
        "Ingénieur de l'ÉCOLE HASSANIA DES TRAVAUX PUBLICS (EHTP) - Option SIG (2012-2016)"
      ]
    }
  ];

  const testimonials = [
    {
      name: "Direction STIME – LES MOUSQUETAIRES",
      company: "Groupe Mousquetaires",
      content: "AM ADVISORY CONSULTING a su répondre parfaitement à nos besoins en migration SAP avec un professionnalisme remarquable.",
      rating: 5
    },
    {
      name: "Responsable IT",
      company: "Client GED",
      content: "Une expertise technique de haut niveau et une capacité d'adaptation exceptionnelle à nos contraintes métier.",
      rating: 5
    },
    {
      name: "Directeur de projet",
      company: "Client SAP",
      content: "Leur savoir-faire en ingénierie logicielle et gestion de projet a été déterminant pour la réussite de notre transformation digitale.",
      rating: 5
    }
  ];

  const references = [
    {
      name: "BNP PARIBAS",
      logo: "BNP",
      description: "Prestations de conseil et développement pour des solutions bancaires innovantes"
    },
    {
      name: "AXA LM",
      logo: "AXA",
      description: "Expertise en gestion de données et solutions d'assurance"
    },
    {
      name: "Les Mousquetaires",
      logo: "ITM",
      description: "Migration SAP et automatisation des processus logistiques"
    },
    {
      name: "Banque Oney",
      logo: "ONEY",
      description: "Solutions de paiement et services financiers digitaux"
    },
    {
      name: "ACCOR",
      logo: "ACCOR",
      description: "Développement d'applications métier pour l'hôtellerie"
    },
    {
      name: "SOCIÉTÉ GÉNÉRALE",
      logo: "SG",
      description: "Expertise Java/J2EE pour des applications bancaires"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrollY > 50 ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8  rounded-lg flex items-center justify-center">
                <img src="./Advisory.png" alt="Logo" className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                AM ADVISORY CONSULTING
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#accueil" className="text-gray-700 hover:text-blue-600 transition-colors">Accueil</a>
              <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors">Services</a>
              <a href="#experts" className="text-gray-700 hover:text-blue-600 transition-colors">Nos Experts</a>
              <a href="#references" className="text-gray-700 hover:text-blue-600 transition-colors">Références</a>
              <a href="#temoignages" className="text-gray-700 hover:text-blue-600 transition-colors">Témoignages</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</a>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <i className="fa-solid fa-xmark w-6 h-6"></i> : <i className="fa-solid fa-bars w-6 h-6"></i>}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-t">
              <nav className="py-4 space-y-2">
                <a href="#accueil" className="block px-4 py-2 text-gray-700 hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>Accueil</a>
                <a href="#services" className="block px-4 py-2 text-gray-700 hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>Services</a>
                <a href="#experts" className="block px-4 py-2 text-gray-700 hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>Nos Experts</a>
                <a href="#references" className="block px-4 py-2 text-gray-700 hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>Références</a>
                <a href="#temoignages" className="block px-4 py-2 text-gray-700 hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>Témoignages</a>
                <a href="#contact" className="block px-4 py-2 text-gray-700 hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>Contact</a>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="accueil" className="relative pt-24 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-cyan-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
              Ingénierie
              <span className="block bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                Informatique
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
           Société de services spécialisée dans l'ingénierie informatique, 
  nous accompagnons les entreprises dans leur transformation digitale 
  en proposant des solutions fiables, innovantes et adaptées. 
  Notre expertise couvre aussi bien le conseil, le développement d’applications 
  sur mesure que l’intégration de nouvelles technologies </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={scrollToServices}
                className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-blue-700 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center group"
              >
                Découvrir nos services
                <i className="fa-solid fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
              </button>
              <button 
                onClick={showDevisForm}
                className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300"
              >
                Demander un devis
              </button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <i className="fa-solid fa-chevron-down w-6 h-6 text-gray-400"></i>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Nos Domaines d'Expertise
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Des équipes d'ingénieurs pluridisciplinaires dynamiques, créatifs, rigoureux et polyvalents
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 text-white text-2xl">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experts Section */}
      <section id="experts" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Nos Experts
            </h2>
            <p className="text-xl text-gray-600">
              Des profils d'exception au service de vos projets
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {experts.map((expert, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex items-start mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mr-6">
                    {expert.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    {/* <h3 className="text-2xl font-bold text-gray-900">{expert.name}</h3> */}
                    <p className="text-blue-600 font-medium">{expert.role}</p>
                    <div className="flex items-center mt-2 text-gray-600">
                      <i className="fa-solid fa-envelope w-4 h-4 mr-2"></i>
                      {/* <span className="text-sm">{expert.email}</span> */}
                    </div>
                    {/* <div className="flex items-center mt-1 text-gray-600">
                      <i className="fa-solid fa-phone w-4 h-4 mr-2"></i>
                      <span className="text-sm">{expert.phone}</span>
                    </div> */}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Expérience significative</h4>
                  <ul className="space-y-2">
                    {expert.experience.map((exp, i) => (
                      <li key={i} className="flex items-start">
                        <i className="fa-solid fa-circle-check text-green-500 mt-1 mr-2"></i>
                        <span className="text-gray-600">{exp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Formation</h4>
                  <ul className="space-y-2">
                    {expert.education.map((edu, i) => (
                      <li key={i} className="flex items-start">
                        <i className="fa-solid fa-graduation-cap text-blue-500 mt-1 mr-2"></i>
                        <span className="text-gray-600">{edu}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* References Section */}
      <section id="references" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Nos Références
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Des partenariats solides avec des leaders de leur secteur
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {references.map((reference, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 text-white text-2xl font-bold">
                  {reference.logo}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {reference.name}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {reference.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="apropos" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Notre Engagement
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                AM ADVISORY CONSULTING est reconnue pour sa qualité de prestations et le respect de ses engagements. 
                Nous mettons chaque jour en place les moyens techniques, humains et organisationnels pour répondre 
                au mieux aux attentes de nos clients.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <i className="fa-solid fa-check-circle w-6 h-6 text-green-500 flex-shrink-0"></i>
                  <span className="text-gray-700">Qualité de prestations et respect des engagements</span>
                </div>
                <div className="flex items-center space-x-4">
                  <i className="fa-solid fa-check-circle w-6 h-6 text-green-500 flex-shrink-0"></i>
                  <span className="text-gray-700">Équipes d'ingénieurs pluridisciplinaires et créatifs</span>
                </div>
                <div className="flex items-center space-x-4">
                  <i className="fa-solid fa-check-circle w-6 h-6 text-green-500 flex-shrink-0"></i>
                  <span className="text-gray-700">Interventions en prestation de services et expertise technique</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-3xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6 text-center">Notre Valueur Ajoutée</h3>
                <div className="grid grid-cols-1 gap-6">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4">
                      <i className="fa-solid fa-gears"></i>
                    </div>
                    <div>
                      <div className="font-semibold">Expertise Technique</div>
                      <div className="text-blue-100 text-sm">Compétences techniques et fonctionnelles</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4">
                      <i className="fa-solid fa-lightbulb"></i>
                    </div>
                    <div>
                      <div className="font-semibold">Innovation</div>
                      <div className="text-blue-100 text-sm">Solutions adaptées aux nouvelles technologies</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4">
                      <i className="fa-solid fa-handshake"></i>
                    </div>
                    <div>
                      <div className="font-semibold">Partenariat</div>
                      <div className="text-blue-100 text-sm">Relation client privilégiée sur le long terme</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="temoignages" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Témoignages Clients
            </h2>
            <p className="text-xl text-gray-600">
              La satisfaction de nos clients est notre plus belle récompense
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <i key={i} className="fa-solid fa-star w-5 h-5 text-yellow-400"></i>
                  ))}
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Contactez-nous
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Discutons de vos besoins et découvrez comment nous pouvons vous accompagner dans vos projets.
              </p>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <i className="fa-solid fa-envelope text-blue-600"></i>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Email</div>
                    <div className="text-gray-600">contact@amadvisory.fr</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <i className="fa-solid fa-phone text-blue-600"></i>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Téléphone</div>
                    <div className="text-gray-600">+33 6 25 03 36 23</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <i className="fa-solid fa-location-dot text-blue-600"></i>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Adresse</div>
                    <div className="text-gray-600">Paris, France</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prénom
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Votre prénom"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nom
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Votre nom"
                       required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="votre.email@exemple.com"
                     required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Entreprise
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Nom de votre entreprise"
                     required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                    placeholder="Décrivez votre projet..."
                     required
                  ></textarea>
                </div>
                <button

                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Envoyer le message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                {/* <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                  <i className="fa-solid fa-laptop-code text-white"></i>
                </div> */}
                <img src="./Advisory.png" alt="Logo" className="w-6 h-6" />
                <span className="text-xl font-bold">AM ADVISORY CONSULTING</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                Société de services spécialisée dans l'ingénierie informatique. 
                Qualité de prestations et respect des engagements.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">GED</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Développement</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Ingénierie NTIC</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Expertise SAP</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Expertise SGBD/R</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Conseil & Gestion de projet</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li>+33 6 25 03 36 23</li>
                <li>contact@amadvisory.fr</li>
                <li>Paris, France</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2025 AM ADVISORY CONSULTING. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;