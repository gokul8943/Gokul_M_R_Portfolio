import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // === Seed Admin ===
  const adminEmail = 'admin@portfolio.com';
  const adminPassword = 'Admin@12345'; // Change this in production!

  const existingAdmin = await prisma.admin.findUnique({
    where: { email: adminEmail },
  });

  if (existingAdmin) {
    console.log('⚠️  Admin already exists, skipping admin creation.');
  } else {
    const passwordHash = await bcrypt.hash(adminPassword, 12);

    await prisma.admin.create({
      data: {
        email: adminEmail,
        passwordHash,
      },
    });
    console.log(`✅ Admin created: ${adminEmail} / ${adminPassword}`);
  }

  // === Seed Technologies ===
  const technologies = [
    { name: 'React', category: 'Frontend' as const, icon: 'FaReact', displayOrder: 1, isVisible: true },
    { name: 'Next.js', category: 'Frontend' as const, icon: 'SiNextdotjs', displayOrder: 2, isVisible: true },
    { name: 'TypeScript', category: 'Frontend' as const, icon: 'SiTypescript', displayOrder: 3, isVisible: true },
    { name: 'Node.js', category: 'Backend' as const, icon: 'FaNodeJs', displayOrder: 4, isVisible: true },
    { name: 'Express.js', category: 'Backend' as const, icon: null, displayOrder: 5, isVisible: true },
    { name: 'MongoDB', category: 'Database' as const, icon: 'SiMongodb', displayOrder: 6, isVisible: true },
    { name: 'PostgreSQL', category: 'Database' as const, icon: null, displayOrder: 7, isVisible: true },
    { name: 'Prisma', category: 'Database' as const, icon: null, displayOrder: 8, isVisible: true },
    { name: 'Tailwind CSS', category: 'UI System' as const, icon: 'SiTailwindcss', displayOrder: 9, isVisible: true },
    { name: 'Docker', category: 'DevOps' as const, icon: 'FaDocker', displayOrder: 10, isVisible: true },
    { name: 'Git', category: 'Tools' as const, icon: 'FaGitAlt', displayOrder: 11, isVisible: true },
    { name: 'Postman', category: 'Tools' as const, icon: 'SiPostman', displayOrder: 12, isVisible: true },
    { name: 'AWS', category: 'Cloud' as const, icon: 'SiAmazon', displayOrder: 13, isVisible: true },
    { name: 'Socket.io', category: 'Backend' as const, icon: null, displayOrder: 14, isVisible: true },
    { name: 'Redux', category: 'Frontend' as const, icon: null, displayOrder: 15, isVisible: true },
    { name: 'AI & Integration', category: 'AI & Integration' as const, icon: null, displayOrder: 16, isVisible: true },
  ];

  for (const tech of technologies) {
    await prisma.technology.upsert({
      where: { name: tech.name },
      update: {},
      create: tech,
    });
  }
  console.log(`✅ Seeded ${technologies.length} technologies.`);

  // Helper: get technology IDs by name
  const getTechId = async (name: string) => {
    const tech = await prisma.technology.findUnique({ where: { name } });
    return tech!.id;
  };

  // === Seed Projects ===
  const reactId = await getTechId('React');
  const nodeId = await getTechId('Node.js');
  const expressId = await getTechId('Express.js');
  const typescriptId = await getTechId('TypeScript');
  const tailwindId = await getTechId('Tailwind CSS');
  const mongodbId = await getTechId('MongoDB');
  const redisId = await getTechId('PostgreSQL');
  const socketId = await getTechId('Socket.io');
  const reduxId = await getTechId('Redux');
  const dockerId = await getTechId('Docker');

  const projects = [
    {
      title: 'AI Interview Platform',
      slug: 'ai-interview-platform',
      shortDescription: 'AI-powered dashboard for automated technical interviews.',
      fullDescription:
        'AI-powered dashboard for automated technical interviews. Includes real-time candidate scoring, behavioral analysis, and performance metrics to streamline hiring.',
      thumbnail: '/assets/interview.png',
      githubUrl: 'https://github.com/gokul8943/Ai-interview-prep.git',
      liveDemoUrl: 'https://intelliprep-kw3t.onrender.com',
      category: 'AI & Integration',
      featured: true,
      published: true,
      displayOrder: 1,
      technologyIds: [reactId, nodeId, expressId, typescriptId, tailwindId],
    },
    {
      title: 'AI Image Generation',
      slug: 'ai-image-generation',
      shortDescription:
        'Creative studio application using stable diffusion models for text-to-image generation.',
      fullDescription:
        'Creative studio application using stable diffusion models for text-to-image generation, with a community gallery and real-time parameter controls.',
      thumbnail: '/assets/ai-image-gen.png',
      githubUrl: 'https://github.com/gokul8943/Imagify.git',
      liveDemoUrl: null,
      category: 'AI & Integration',
      featured: true,
      published: true,
      displayOrder: 2,
      technologyIds: [reactId, nodeId, expressId, mongodbId, reduxId],
    },
    {
      title: 'Real Estate Platform',
      slug: 'real-estate-platform',
      shortDescription: 'Property listing marketplace connecting buyers and sellers.',
      fullDescription:
        'Property listing marketplace connecting buyers and sellers, with interactive map search, virtual tours, mortgage calculator, and appointment scheduling.',
      thumbnail: '/assets/real-estate.png',
      githubUrl: 'https://github.com/gokul8943/RealEstate.git',
      liveDemoUrl: null,
      category: 'Full-Stack',
      featured: false,
      published: true,
      displayOrder: 3,
      technologyIds: [reactId, nodeId, socketId, mongodbId],
    },
  ];

  for (const project of projects) {
    const { technologyIds, ...projectData } = project;
    const existing = await prisma.project.findUnique({
      where: { slug: project.slug },
    });

    if (existing) {
      // Delete existing project technology links
      await prisma.projectTechnology.deleteMany({
        where: { projectId: existing.id },
      });
      await prisma.project.update({
        where: { id: existing.id },
        data: projectData,
      });
      // Re-create technology links
      for (const techId of technologyIds) {
        await prisma.projectTechnology.create({
          data: { projectId: existing.id, technologyId: techId },
        });
      }
    } else {
      await prisma.project.create({
        data: {
          ...projectData,
          technologies: {
            create: technologyIds.map((technologyId) => ({ technologyId })),
          },
        },
      });
    }
  }
  console.log(`✅ Seeded ${projects.length} projects.`);

  // === Seed Experience ===
  const experiences = [
    {
      company: 'CoreTech Voyage',
      role: 'Junior MERN Stack Developer',
      employmentType: 'Full-time' as const,
      location: null,
      startDate: new Date('2025-01-01'),
      endDate: null,
      isCurrent: true,
      description:
        'Designed and built a full-stack MERN application for a production client, covering API architecture, database schema design, authentication, and frontend implementation.',
      responsibilities: [
        'API architecture and backend development',
        'Database schema design with Prisma',
        'Authentication implementation',
        'Frontend implementation with React',
      ],
      achievements: [
        'Delivered production-ready full-stack application',
        'Implemented real-time features with Socket.io',
      ],
      displayOrder: 1,
      isVisible: true,
      technologyIds: [nodeId, mongodbId, expressId, reactId, reduxId, socketId, typescriptId, redisId],
    },
    {
      company: 'Trendgully',
      role: 'Full Stack Software Engineer',
      employmentType: 'Full-time' as const,
      location: null,
      startDate: new Date('2024-01-01'),
      endDate: new Date('2025-01-01'),
      isCurrent: false,
      description:
        'Developed interactive, responsive web applications with a focus on performant frontend code and maintainable backend services.',
      responsibilities: [
        'Frontend development with React and Redux',
        'Backend API development with Node.js and Express',
        'Database integration with MongoDB',
      ],
      achievements: [
        'Built responsive web applications',
        'Improved code maintainability',
      ],
      displayOrder: 2,
      isVisible: true,
      technologyIds: [reactId, nodeId, expressId, mongodbId, reduxId],
    },
  ];

  for (const exp of experiences) {
    const expId = `exp-${exp.company.toLowerCase().replace(/\s+/g, '-')}`;
    const existing = await prisma.experience.findUnique({
      where: { id: expId },
    });

    if (existing) {
      await prisma.experienceTechnology.deleteMany({
        where: { experienceId: expId },
      });
      await prisma.experience.update({
        where: { id: expId },
        data: {
          company: exp.company,
          role: exp.role,
          employmentType: exp.employmentType,
          location: exp.location,
          startDate: exp.startDate,
          endDate: exp.endDate,
          isCurrent: exp.isCurrent,
          description: exp.description,
          responsibilities: exp.responsibilities,
          achievements: exp.achievements,
          displayOrder: exp.displayOrder,
          isVisible: exp.isVisible,
        },
      });
      for (const techId of exp.technologyIds) {
        await prisma.experienceTechnology.create({
          data: { experienceId: expId, technologyId: techId },
        });
      }
    } else {
      await prisma.experience.create({
        data: {
          id: expId,
          company: exp.company,
          role: exp.role,
          employmentType: exp.employmentType,
          location: exp.location,
          startDate: exp.startDate,
          endDate: exp.endDate,
          isCurrent: exp.isCurrent,
          description: exp.description,
          responsibilities: exp.responsibilities,
          achievements: exp.achievements,
          displayOrder: exp.displayOrder,
          isVisible: exp.isVisible,
          technologies: {
            create: exp.technologyIds.map((technologyId) => ({ technologyId })),
          },
        },
      });
    }
  }
  console.log(`✅ Seeded ${experiences.length} experience records.`);

  console.log('✅ Database seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
