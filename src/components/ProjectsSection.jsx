import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "90 ERP Desktop",
    description: "ERP system for construction and engineering companies, I helped developing new features and maintaining the system.",
    image: "/images/projects/project1.jpg",
    tags: ["C#", "SQL Server"],
  },
  {
    id: 2,
    title: "Sextou!",
    description:
      "Platform for ticket sales, resale, and event management with secure transactions and attendee tracking.",
    image: "/images/projects/project2.jpg",
    tags: ["HTML", "Node.js", "PostgreSQL"],
  },
  {
    id: 3,
    title: "90 ERP Web",
    description:
      "ERP system for construction and engineering companies, currently under development.",
    image: "/images/projects/project3.jpg",
    tags: ["C#", "SQL Server", "React"],
  },
  {
    id: 4,
    title: "Santo Restauro",
    description:
      "System for managing restoration projects of artworks and historical buildings.",
    image: "/images/projects/project4.jpg",
    tags: ["Python", "React", "PostgreSQL"],
  },
  {
    id: 5,
    title: "Beautyzz",
    description:
      "System for managing beauty salon operations, including scheduling and customer services.",
    image: "/images/projects/project5.jpg",
    tags: ["Node.js", "PostgreSQL"],
  },
  {
    id: 6,
    title: "SOS Women",
    description:
      "Informative system for women's safety with quick emergency contact features.",
    image: "/images/projects/project6.png",
    tags: ["HTML/Css", "JavaScript"],
  },
  {
    id: 7,
    title: "38a0",
    description:
      "Personal football game project. Check it out at 38a0.com.br.",
    image: "/images/projects/project7.png",
    tags: ["React", "Next.Js"],
    link: "https://38a0.com.br",
  },
   {
    id: 8,
    title: "FPStats",
    description:
      "Website that generates data and statistics on football players, teams, and championships for analysis.",
    image: "/images/projects/project8.png",
    tags: ["Angular", "Flutter", "Python"],
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
                      >
                        Visit site <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/marcusvv12"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
