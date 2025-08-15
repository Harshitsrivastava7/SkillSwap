import { prisma } from '../config/prisma.js';

export async function listSkills(req, res) {
  const { q } = req.query;
  const skills = await prisma.skill.findMany({
    where: q ? { name: { contains: q, mode: 'insensitive' } } : {},
    orderBy: { name: 'asc' }
  });
  res.json(skills);
}


