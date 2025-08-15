import { body, validationResult } from 'express-validator';
import { prisma } from '../config/prisma.js';

export const validateUpdateProfile = [
  body('name').optional().isLength({ min: 1 }),
  body('bio').optional().isString(),
  body('location').optional().isString(),
  body('skillsOffered').optional().isArray(),
  body('skillsWanted').optional().isArray(),
  body('dob').optional().isISO8601()
];

export async function getMe(req, res) {
  const user = await prisma.user.findUnique({
    where: { id: req.user.id },
    include: {
      userSkills: { include: { skill: true } },
      reviewsReceived: true
    }
  });
  res.json(user);
}

export async function getUserById(req, res) {
  const { id } = req.params;
  const user = await prisma.user.findUnique({
    where: { id },
    include: {
      userSkills: { include: { skill: true } },
      reviewsReceived: true
    }
  });
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
}

export async function searchUsersBySkill(req, res) {
  const { q, strict } = req.query; // skill name
  const query = String(q || '');
  const users = await prisma.user.findMany({
    where: {
      userSkills: {
        some: {
          // SQLite case-insensitive fallback will be handled in JS filter below
          skill: { name: { contains: query } }
        }
      }
    },
    include: { userSkills: { include: { skill: true } } }
  });

  const qLower = query.toLowerCase();
  const result = users.filter((user) => {
    const names = (user.userSkills || []).map((us) => String(us.skill?.name || ''));
    if (strict === '1') {
      return names.some((n) => n.toLowerCase() === qLower);
    }
    return qLower === '' ? true : names.some((n) => n.toLowerCase().includes(qLower));
  });
  res.json(result);
}

export async function searchMutualMatches(req, res) {
  const { need, offer } = req.query; // strings
  if (!need || !offer) return res.status(400).json({ message: 'need and offer are required' });
  const needLower = String(need).toLowerCase();
  const offerLower = String(offer).toLowerCase();
  const users = await prisma.user.findMany({
    where: { userSkills: { some: {} } },
    include: { userSkills: { include: { skill: true } } }
  });
  const matches = users.filter((u) => {
    const hasOffer = u.userSkills.some((us) => us.type === 'OFFER' && (us.skill?.name || '').toLowerCase().includes(needLower));
    const hasWant  = u.userSkills.some((us) => us.type === 'WANT'  && (us.skill?.name || '').toLowerCase().includes(offerLower));
    return hasOffer && hasWant;
  });
  res.json(matches);
}

export async function updateProfile(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, bio, location, dob, skillsOffered = [], skillsWanted = [] } = req.body;
  const avatarUrl = req.file ? `/uploads/${req.file.filename}` : undefined;

  const offeredSkillNames = skillsOffered.map((s) => String(s));
  const wantedSkillNames = skillsWanted.map((s) => String(s));

  // upsert skills
  const allSkillNames = Array.from(new Set([...offeredSkillNames, ...wantedSkillNames]));
  const existingSkills = await prisma.skill.findMany({ where: { name: { in: allSkillNames } } });
  const existingMap = new Map(existingSkills.map((s) => [s.name.toLowerCase(), s]));
  const toCreate = allSkillNames.filter((n) => !existingMap.has(n.toLowerCase()));
  const created = await Promise.all(toCreate.map((name) => prisma.skill.create({ data: { name } })));
  const allSkills = [...existingSkills, ...created];
  const findSkillId = (name) => allSkills.find((s) => s.name.toLowerCase() === name.toLowerCase())?.id;

  const updated = await prisma.user.update({
    where: { id: req.user.id },
    data: {
      name,
      bio,
      location,
      dob: dob ? new Date(dob) : undefined,
      ...(avatarUrl ? { avatarUrl } : {}),
      userSkills: {
        deleteMany: { userId: req.user.id },
        create: [
          ...offeredSkillNames.map((n) => ({ skillId: findSkillId(n), type: 'OFFER' })),
          ...wantedSkillNames.map((n) => ({ skillId: findSkillId(n), type: 'WANT' }))
        ]
      }
    },
    include: { userSkills: { include: { skill: true } } }
  });
  res.json(updated);
}


