
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Play, X, Maximize2 } from 'lucide-react';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [isVideoFullscreen, setIsVideoFullscreen] = useState(false);

  const projects = [
    {
      id: 1,
      title: "Archi Pointe",
      category: "Application Web Multi Tenant", 
      description: "Site Web pour une entreprise",
      longDescription: "EuroCamer est une plateforme web innovante dédiée à la mise en relation entre entreprises, partenaires et clients à l’échelle internationale, avec un focus particulier sur le marché africain et européen. La solution facilite la communication, le partage d’informations et la collaboration commerciale, tout en offrant un environnement sécurisé et professionnel pour tous les utilisateurs.Développée avec React pour le frontend, l’interface utilisateur propose une expérience moderne, fluide et entièrement responsive, adaptée aux ordinateurs, tablettes et smartphones. Le backend, basé sur Node.js et une base de données PostgreSQL, assure la gestion des comptes utilisateurs, la sécurisation des échanges et l’optimisation des performances.",
      tech: ["PHP", "Laravel", "React", "TypeScript", "MySQL"],
      image: "chat-training.png",
      status: "Production"
    },
    {
      id: 2,
      title: "Archi Pointe",
      category: "Site Web E-commerce",
      description: "Système de gestion de commande",
      longDescription: "Fombeauty est une plateforme moderne et élégante dédiée à la vente de produits de beauté, de soins de la peau et de cosmétiques haut de gamme. Notre mission est d’offrir à chaque client une expérience d’achat simple, sécurisée et personnalisée, tout en garantissant l’accès à des produits authentiques, efficaces et adaptés à tous types de besoins beauté.Grâce à une sélection rigoureuse de marques reconnues et de produits tendance, Fombeauty accompagne ses clients dans leur routine beauté quotidienne, qu’il s’agisse de soins du visage, du corps, des cheveux ou de maquillage professionnel. Chaque produit proposé est choisi pour sa qualité, son efficacité et sa conformité aux standards internationaux.Développée avec une interface intuitive et entièrement responsive, la plateforme offre une navigation fluide sur tous les appareils — smartphone, tablette ou ordinateur. Un système de recherche intelligent, des catégories bien structurées et une présentation visuelle soignée permettent de trouver facilement les produits recherchés.",
      tech: ["PHP", "Laravel", "React", "TypeScript", "MySQL"],
      image: "archi-pointe.png",
      status: "Production"
    },
    {
      id: 3,
      title: "Archi Drive",
      category: "Application Web Multi Tenant",
      description: "Plate-forme de formation en trading",
      longDescription: "TradinGoldAcademie est une plateforme de formation innovante dédiée à l’apprentissage du trading en ligne, de la crypto-monnaie, des indices synthétiques et du marché du forex. Conçue pour accompagner débutants et traders intermédiaires, elle offre un environnement d’apprentissage clair, progressif et entièrement guidé, permettant à chacun de développer des compétences pratiques et rentables dans le domaine des marchés financiers modernes.Grâce à une pédagogie structurée, des cours détaillés et un accompagnement personnalisé, TradinGoldAcademie aide ses apprenants à comprendre et maîtriser les stratégies essentielles pour réussir sur les marchés, qu’il s’agisse de :L’analyse technique et fondamentale La gestion des risques Les stratégies de trading pour les indices synthétiques Les bases du forex et les paires majeures L’investissement et le trading crypto L’utilisation professionnelle des plateformes de trading Chaque module est conçu pour être clair, enrichissant et applicable immédiatement, avec des cas pratiques, des exemples réels et des exercices guidés.L’interface de la plateforme, moderne et responsive, permet d’accéder facilement aux cours depuis un smartphone, une tablette ou un ordinateur. Des vidéos, fiches PDF, quiz, analyses de marché et sessions live viennent enrichir l’expérience d’apprentissage pour offrir une formation complète et immersive.",
      tech: ["PHP", "Laravel", "React", "TypeScript", "MySQL","Firebase","AWS CLOUD","postgresql","Docker"],
      image: "archi-drive.png",
      status: "Développement"
    },
    {
      id: 4,
      title: "Chat Training",
      category: " chat-bot",
      description: "Assitant client IA pour une entreprise",
      longDescription: "INTER PRONOSTIC est une entreprise innovante spécialisée dans l’assistance en ligne et l’accompagnement automatisé grâce à un chatbot intelligent développé sur mesure. Pensée pour offrir une expérience fluide, rapide et personnalisée, la plateforme permet aux utilisateurs d’obtenir des réponses précises, des conseils instantanés et une orientation efficace à travers les différents services de l’entreprise.Grâce à une intelligence conversationnelle avancée, le chatbot analyse les demandes, comprend le contexte, et propose des réponses adaptées couvrant l’ensemble des régions et services proposés par INTER PRONOSTIC. Qu’il s’agisse d’informations générales, d’assistance technique, de recommandations ou d’un suivi personnalisé, l’outil garantit une disponibilité 24/7 et une qualité de réponse constante.Conçu avec une interface moderne et accessible depuis tout type d’appareil, le chatbot assure une communication directe, efficace et sans attente. Il permet également d’optimiser l’expérience client en réduisant le temps de traitement, en améliorant la satisfaction et en renforçant la proximité entre l’entreprise et ses utilisateurs.",
      tech: ["React", "TypeScript", "API GEMININ"],
      image: "archi-docx.png",
      status: "Développement"
    },
  ];

  const handleFullscreenToggle = () => {
    setIsVideoFullscreen(!isVideoFullscreen);
  };

  return (
    <section id="projects" className="min-h-screen py-0 px-4 relative bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-black mb-6">
            MES CRÉATIONS
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Découvrez mes projets les plus innovants, alliant technologie de pointe et design futuriste
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group relative"
            >
              <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105">
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden cursor-pointer" onClick={() => setSelectedProject(project.id)} data-modal-content>
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    data-modal-content
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20"></div>
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      project.status === 'Production' ? 'bg-green-100 text-green-800 border border-green-300' :
                      project.status === 'Beta' ? 'bg-yellow-100 text-yellow-800 border border-yellow-300' :
                      'bg-blue-100 text-blue-800 border border-blue-300'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  
                  {/* Overlay with play button */}
                  <motion.div
                    className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    data-modal-content
                  >
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(project.id);
                      }}
                      className="bg-blue-600 text-white p-4 rounded-full hover:bg-blue-500 transition-colors"
                      data-modal-content
                    >
                      <Play size={24} />
                    </motion.button>
                  </motion.div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-blue-600 text-md font-semibold uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>
                  
                  <h3 className="text-md font-bold text-black mb-3 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-gray-100 text-blue-600 text-xs rounded-full border border-blue-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedProject(null)}
              data-modal-content
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="bg-white border border-gray-200 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
                data-modal-content
              >
                {(() => {
                  const project = projects.find(p => p.id === selectedProject);
                  if (!project) return null;
                  
                  return (
                    <>
                      <div className="flex justify-between items-center p-6 border-b border-gray-200" data-modal-content>
                        <h3 className="text-xl font-bold text-black">{project.title}</h3>
                        <button
                          onClick={() => setSelectedProject(null)}
                          className="text-gray-400 hover:text-black transition-colors"
                          data-modal-content
                        >
                          <X size={24} />
                        </button>
                      </div>
                      
                      <div className="p-6" data-modal-content>
                        <div className="grid md:grid-cols-2 gap-8">
                          <div className="space-y-6" data-modal-content>
                            <div>
                              <h4 className="text-md font-semibold text-black mb-3">Description complète</h4>
                              <p className="text-gray-700 text-sm leading-relaxed">{project.longDescription}</p>
                            </div>
                            
                            <div>
                              <h4 className="text-md font-semibold text-black mb-3">Technologies utilisées</h4>
                              <div className="flex flex-wrap gap-2 text-sm">
                                {project.tech.map((tech, index) => (
                                  <span
                                    key={index}
                                    className="px-3 py-1 bg-gray-100 text-blue-600 text-sm rounded-full border border-blue-200"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                          
                          <div className="space-y-4" data-modal-content>
                            <div className="relative">
                              <video
                                className="w-full h-64 rounded-lg object-cover"
                                controls
                                poster={project.image}
                                data-modal-content
                              >
                                <source src={project.image} type="video/mp4" />
                                Votre navigateur ne supporte pas la lecture vidéo.
                              </video>
                              <button
                                onClick={handleFullscreenToggle}
                                className="absolute top-2 right-2 bg-black/50 text-white p-2 rounded-lg hover:bg-black/70 transition-colors"
                                data-modal-content
                              >
                                <Maximize2 size={16} />
                              </button>
                            </div>
                            
                          </div>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Fullscreen Video Modal */}
        <AnimatePresence>
          {isVideoFullscreen && selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-[60] flex items-center justify-center"
              onClick={handleFullscreenToggle}
              data-modal-content
            >
              {(() => {
                const project = projects.find(p => p.id === selectedProject);
                if (!project) return null;
                
                return (
                  <>
                    <button
                      onClick={handleFullscreenToggle}
                      className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
                      data-modal-content
                    >
                      <X size={32} />
                    </button>
                    <video
                      className="w-full h-full object-contain"
                      controls
                      autoPlay
                      poster={project.image}
                      onClick={(e) => e.stopPropagation()}
                      data-modal-content
                    >
                      <source src={project.image} type="video/mp4" />
                      Votre navigateur ne supporte pas la lecture vidéo.
                    </video>
                  </>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
