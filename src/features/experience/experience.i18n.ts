// Textos de la sección Experiencia. `es` es la fuente; `en` debe tener la misma forma (si falta una clave, el build falla).
// No usar  @  |  {  }  dentro de los textos: vue-i18n los interpreta.
export const es = {
  title: 'Experiencia',
  subtitle: 'Más de 6 años construyendo producto en 3 países',
  present: 'Actualidad',
  jobs: [
    {
      product: 'Plataforma de gestión de RR. HH.',
      role: 'Senior Software Engineer, Frontend',
      bullets: [
        'Diseñé y evolucioné la arquitectura frontend: estructura de componentes, modularidad y estándares de mantenibilidad y escalabilidad para aplicaciones web.',
        'Migré 3 módulos de una aplicación legacy a una arquitectura de microfrontends y desarrollé funcionalidades con Vue.js y templates de Django dentro del ecosistema, habilitando módulos independientes y reutilizables.',
        'Completé la migración de Vue 2 a Vue 3 de un proyecto completo: adaptación de componentes, compatibilidad, refactorización y actualizaciones progresivas.',
        'Mantuve los workflows de CI/CD con GitHub Actions para automatizar la validación y entrega del frontend, incluyendo code review con IA en los pull requests.',
        'Implementé y mantuve tests automatizados y prácticas de code review para mejorar la confiabilidad y prevenir regresiones.',
        'Contribuí al design system corporativo construido con Storybook y Tailwind CSS, mejorando la consistencia, documentación y reutilización de la UI.',
        'Adopté un flujo de desarrollo basado en agentes (Claude + skills de la empresa + MCP para Jira y Figma) en análisis, implementación, debugging y refactorización, colaborando con producto, diseño e ingeniería.',
      ],
    },
    {
      product: 'Productos de software educativo',
      role: 'Web Developer',
      bullets: [
        'Construí funcionalidades end-to-end con React, TypeScript, Node.js y MongoDB, integrando interfaces con servicios backend en una arquitectura de microservicios.',
        'Creé componentes reutilizables documentados en Storybook para una evolución mantenible de la UI.',
        'Escribí tests unitarios y de UI con Jest y React Testing Library para componentes clave y comportamiento del producto.',
      ],
    },
    {
      product: 'Software de Sistema de Gestión de Seguridad de la Información (SGSI)',
      role: 'Frontend Developer',
      bullets: [
        'Implementé módulos e interfaces con Vue 2 y Vue 3 para procesos y controles de seguridad de la información.',
        'Desarrollé integraciones con productos y servicios cloud usando OAuth 2.0, coordinando requerimientos con el equipo de ingeniería.',
      ],
    },
    {
      product: 'Plataforma de e-commerce',
      role: 'Frontend Developer',
      bullets: [
        'Desarrollé la experiencia de cliente con React, Redux y RxJS, usando Sass y Material UI.',
        'Trabajé en ciclos ágiles de entrega con Bitbucket y Trello.',
      ],
    },
  ],
}

export const en: typeof es = {
  title: 'Experience',
  subtitle: '6+ years building products across 3 countries',
  present: 'Present',
  jobs: [
    {
      product: 'HR management platform',
      role: 'Senior Software Engineer, Frontend',
      bullets: [
        'Designed and evolved the frontend architecture: component structure, modularity, maintainability and scalability standards for web applications.',
        'Migrated 3 modules from a legacy application to a microfrontend architecture, and developed features with Vue.js and Django templates within the microfrontend ecosystem, enabling independent, reusable modules.',
        'Completed the Vue 2 to Vue 3 migration of a full project: component adaptation, compatibility, refactoring and progressive upgrades.',
        'Maintained CI/CD workflows with GitHub Actions to automate frontend validation and delivery, including AI-powered code review on pull requests.',
        'Implemented and maintained automated tests and code review practices to improve reliability and prevent regressions.',
        'Contributed to the corporate design system built with Storybook and Tailwind CSS, improving UI consistency, documentation and reuse.',
        'Adopted an agent-based development workflow (Claude + company skills + MCP for Jira and Figma) across analysis, implementation, debugging and refactoring, collaborating with product, design and engineering teams.',
      ],
    },
    {
      product: 'Educational software products',
      role: 'Web Developer',
      bullets: [
        'Built end-to-end features with React, TypeScript, Node.js and MongoDB, integrating frontend interfaces with backend services in a microservices architecture.',
        'Created reusable components documented in Storybook to support maintainable UI evolution.',
        'Wrote unit and UI tests with Jest and React Testing Library for key components and product behavior.',
      ],
    },
    {
      product: 'Information Security Management System (ISMS) software',
      role: 'Frontend Developer',
      bullets: [
        'Implemented modules and interfaces with Vue 2 and Vue 3 for information security processes and controls.',
        'Developed integrations with cloud products and services using OAuth 2.0, coordinating requirements with the engineering team.',
      ],
    },
    {
      product: 'E-commerce platform',
      role: 'Frontend Developer',
      bullets: [
        'Developed the customer experience with React, Redux and RxJS, using Sass and Material UI.',
        'Worked in agile delivery cycles with Bitbucket and Trello.',
      ],
    },
  ],
}
