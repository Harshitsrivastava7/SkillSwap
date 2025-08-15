/* eslint-disable no-console */
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure env is loaded for Prisma
dotenv.config({ path: path.join(__dirname, '..', '.env') });
if (!process.env.DATABASE_URL) process.env.DATABASE_URL = 'file:./dev.db';

const { prisma } = await import('../config/prisma.js');

const allSkills = [
  'Guitar', 'Singing', 'Video Editing', 'Audio Mixing', 'Python', 'Data Viz',
  'Public Speaking', 'Italian Cooking', 'English Conversation', 'UI Design',
  'React', '3D Modeling', 'Football Coaching', 'Web Design', 'Mandarin',
  'Spanish', 'Songwriting', 'Copywriting', 'Photography', 'Piano', 'Yoga',
  'Illustration', 'Coffee Brewing', 'Moroccan Cooking', 'French Conversation',
  // New demo skills
  'Baking', 'Machine Learning', 'Graphic Design', 'SEO', 'Content Writing', 'Node.js',
  'Kotlin', 'Swift', 'Flutter', 'AWS', 'Azure', 'DevOps', 'Go', 'Rust', 'TypeScript',
  'Watercolor', 'Oil Painting', 'Calligraphy', 'Sushi Making', 'French Baking',
  'Nutrition', 'CrossFit', 'Pilates', 'Gardening', 'Woodworking', 'Excel', 'Power BI', 'Tableau',
  'Video Production', 'Music Production', 'Chess Coaching', 'SAT Tutoring', 'Math Tutoring', 'Biology Tutoring',
  'Digital Marketing', 'Copy Editing', 'Public Relations'
];

const users = [
  {
    name: 'Alex Johnson', email: 'alex@example.com', location: 'Austin, US',
    dob: '1994-03-12', avatarUrl: '',
    bio: 'Gigging guitarist offering beginner to intermediate lessons with practical song-based approach.',
    offers: ['Guitar', 'Singing'], wants: ['Video Editing', 'Audio Mixing']
  },
  {
    name: 'Priya Singh', email: 'priya@example.com', location: 'Bengaluru, IN',
    dob: '1992-07-30', avatarUrl: '',
    bio: 'Data visualization with Python and Plotly · dashboards that tell a story.',
    offers: ['Python', 'Data Viz'], wants: ['Public Speaking']
  },
  {
    name: 'Marco Rossi', email: 'marco@example.com', location: 'Rome, IT',
    dob: '1988-11-10', avatarUrl: '',
    bio: 'Home-cooked Italian classics from Lazio. Pasta, sauces, timing, and plating.',
    offers: ['Italian Cooking'], wants: ['English Conversation']
  },
  {
    name: 'Sara Lee', email: 'sara@example.com', location: 'Seoul, KR',
    dob: '1996-02-22', avatarUrl: '',
    bio: 'Design systems and React UI patterns. From wireframes to production components.',
    offers: ['UI Design', 'React'], wants: ['3D Modeling']
  },
  {
    name: 'Diego Alvarez', email: 'diego@example.com', location: 'Buenos Aires, AR',
    dob: '1990-09-05', avatarUrl: '',
    bio: 'Youth football coaching, footwork drills, game sense and teamwork.',
    offers: ['Football Coaching'], wants: ['Web Design']
  },
  {
    name: 'Mia Chen', email: 'mia@example.com', location: 'Taipei, TW',
    dob: '1997-05-18', avatarUrl: '',
    bio: 'Mandarin language exchange with culture tips for travelers and expats.',
    offers: ['Mandarin'], wants: ['Spanish']
  },
  {
    name: 'Liam O’Connor', email: 'liam@example.com', location: 'Dublin, IE',
    dob: '1993-12-01', avatarUrl: '',
    bio: 'Acoustic/folk songwriting and arrangement for solo performers.',
    offers: ['Songwriting', 'Guitar'], wants: ['Copywriting']
  },
  {
    name: 'Aisha Omar', email: 'aisha@example.com', location: 'Nairobi, KE',
    dob: '1995-08-14', avatarUrl: '',
    bio: 'Mobile photography composition and editing on the go.',
    offers: ['Photography'], wants: ['Video Editing']
  },
  {
    name: 'Noah Williams', email: 'noah@example.com', location: 'Toronto, CA',
    dob: '1998-04-07', avatarUrl: '',
    bio: 'Beginner-friendly coding help. Modern JavaScript and React fundamentals.',
    offers: ['JavaScript', 'React'], wants: ['Piano']
  },
  {
    name: 'Elena Petrova', email: 'elena@example.com', location: 'Sofia, BG',
    dob: '1991-01-19', avatarUrl: '',
    bio: 'Yoga and stretching routines to improve posture and mobility.',
    offers: ['Yoga'], wants: ['Illustration']
  },
  {
    name: 'Kenji Tanaka', email: 'kenji@example.com', location: 'Osaka, JP',
    dob: '1989-06-25', avatarUrl: '',
    bio: 'Home barista, dialing espresso and latte art basics.',
    offers: ['Coffee Brewing'], wants: ['English Conversation']
  },
  {
    name: 'Fatima Zahra', email: 'fatima@example.com', location: 'Casablanca, MA',
    dob: '1994-10-03', avatarUrl: '',
    bio: 'Traditional Moroccan cuisine with seasonal ingredients.',
    offers: ['Moroccan Cooking'], wants: ['French Conversation']
  }
  ,
  // Additional demo users
  {
    name: 'John Park', email: 'john.park@example.com', location: 'Vancouver, CA',
    dob: '1990-01-20', avatarUrl: '',
    bio: 'Weekend baker sharing artisan bread and pastry basics.',
    offers: ['Baking'], wants: ['Photography']
  },
  {
    name: 'Amara Ndlovu', email: 'amara.ndlovu@example.com', location: 'Cape Town, ZA',
    dob: '1995-06-03', avatarUrl: '',
    bio: 'Confident public speaking coach for students and professionals.',
    offers: ['Public Speaking'], wants: ['Python']
  },
  {
    name: 'Sophia Martins', email: 'sophia.martins@example.com', location: 'Lisbon, PT',
    dob: '1992-09-17', avatarUrl: '',
    bio: 'Visual designer focused on brand systems and web UI.',
    offers: ['UI Design', 'Graphic Design'], wants: ['Copywriting']
  },
  {
    name: 'Arjun Mehta', email: 'arjun.mehta@example.com', location: 'Mumbai, IN',
    dob: '1994-12-11', avatarUrl: '',
    bio: 'ML practitioner teaching fundamentals and model intuition.',
    offers: ['Machine Learning'], wants: ['Public Speaking']
  },
  {
    name: 'Emily Carter', email: 'emily.carter@example.com', location: 'London, UK',
    dob: '1993-04-28', avatarUrl: '',
    bio: 'SEO and content strategy for small businesses and creators.',
    offers: ['SEO', 'Content Writing'], wants: ['Web Design']
  },
  {
    name: 'David Kim', email: 'david.kim@example.com', location: 'San Francisco, US',
    dob: '1991-08-08', avatarUrl: '',
    bio: 'Full‑stack JS with a love for clean APIs.',
    offers: ['JavaScript', 'Node.js'], wants: ['UI Design']
  },
  {
    name: 'Isabella García', email: 'isabella.garcia@example.com', location: 'Madrid, ES',
    dob: '1996-03-05', avatarUrl: '',
    bio: 'Music and language exchange enthusiast.',
    offers: ['Spanish', 'Guitar'], wants: ['English Conversation']
  },
  {
    name: 'Peter Novak', email: 'peter.novak@example.com', location: 'Prague, CZ',
    dob: '1989-10-29', avatarUrl: '',
    bio: 'Urban photographer into street and architecture shots.',
    offers: ['Photography'], wants: ['React']
  },
  {
    name: 'Yuki Sato', email: 'yuki.sato@example.com', location: 'Tokyo, JP',
    dob: '1997-01-14', avatarUrl: '',
    bio: 'Cafe culture fan, coffee brewing and latte art basics.',
    offers: ['Coffee Brewing', 'Photography'], wants: ['English Conversation']
  },
  {
    name: 'Chloe Nguyen', email: 'chloe.nguyen@example.com', location: 'Hanoi, VN',
    dob: '1998-02-02', avatarUrl: '',
    bio: 'Frontend dev focusing on modern React patterns.',
    offers: ['React'], wants: ['UI Design']
  },
  {
    name: 'Lucas Moreau', email: 'lucas.moreau@example.com', location: 'Paris, FR',
    dob: '1995-07-23', avatarUrl: '',
    bio: 'Language exchange buddy, friendly and patient.',
    offers: ['French Conversation'], wants: ['Spanish']
  },
  {
    name: 'Nora Schultz', email: 'nora.schultz@example.com', location: 'Berlin, DE',
    dob: '1991-11-09', avatarUrl: '',
    bio: 'Watercolor artist teaching color theory and techniques.',
    offers: ['Watercolor'], wants: ['Graphic Design']
  },
  {
    name: 'Hassan Ali', email: 'hassan.ali@example.com', location: 'Cairo, EG',
    dob: '1987-05-27', avatarUrl: '',
    bio: 'DevOps basics: CI/CD pipelines and cloud infra.',
    offers: ['DevOps', 'AWS'], wants: ['Public Speaking']
  },
  {
    name: 'Olivia Brown', email: 'olivia.brown@example.com', location: 'New York, US',
    dob: '1996-10-01', avatarUrl: '',
    bio: 'Excel wizard: from formulas to dashboards.',
    offers: ['Excel', 'Power BI'], wants: ['SEO']
  },
  {
    name: 'Mateo Silva', email: 'mateo.silva@example.com', location: 'Santiago, CL',
    dob: '1993-02-16', avatarUrl: '',
    bio: 'Video production for short-form content.',
    offers: ['Video Production'], wants: ['Music Production']
  },
  {
    name: 'Ananya Rao', email: 'ananya.rao@example.com', location: 'Hyderabad, IN',
    dob: '1997-09-12', avatarUrl: '',
    bio: 'Kotlin/Swift mobile dev mentor.',
    offers: ['Kotlin', 'Swift'], wants: ['Public Relations']
  },
  {
    name: 'Tomáš Kovář', email: 'tomas.kovar@example.com', location: 'Brno, CZ',
    dob: '1990-04-30', avatarUrl: '',
    bio: 'Rust and Go backend developer.',
    offers: ['Rust', 'Go'], wants: ['TypeScript']
  },
  {
    name: 'Ava Rossi', email: 'ava.rossi@example.com', location: 'Milan, IT',
    dob: '1994-12-19', avatarUrl: '',
    bio: 'French baking at home: pastry fundamentals.',
    offers: ['French Baking'], wants: ['Photography']
  },
  {
    name: 'Zane Walker', email: 'zane.walker@example.com', location: 'Denver, US',
    dob: '1992-03-22', avatarUrl: '',
    bio: 'Outdoor gardening and soil care.',
    offers: ['Gardening'], wants: ['Woodworking']
  },
  {
    name: 'Maya Haddad', email: 'maya.haddad@example.com', location: 'Amman, JO',
    dob: '1995-08-08', avatarUrl: '',
    bio: 'Calligraphy (Arabic/Latin scripts) for beginners.',
    offers: ['Calligraphy'], wants: ['Digital Marketing']
  },
  {
    name: 'Ethan Clark', email: 'ethan.clark@example.com', location: 'Sydney, AU',
    dob: '1991-06-06', avatarUrl: '',
    bio: 'CrossFit and nutrition guidance for busy pros.',
    offers: ['CrossFit', 'Nutrition'], wants: ['SEO']
  },
  {
    name: 'Yara Mansour', email: 'yara.mansour@example.com', location: 'Doha, QA',
    dob: '1998-01-03', avatarUrl: '',
    bio: 'Flutter app dev crash-course.',
    offers: ['Flutter'], wants: ['UI Design']
  },
  {
    name: 'Jonas Berg', email: 'jonas.berg@example.com', location: 'Stockholm, SE',
    dob: '1990-07-14', avatarUrl: '',
    bio: 'Chess strategy and endgames.',
    offers: ['Chess Coaching'], wants: ['Public Speaking']
  },
  {
    name: 'Helena Costa', email: 'helena.costa@example.com', location: 'Rio de Janeiro, BR',
    dob: '1993-11-11', avatarUrl: '',
    bio: 'Oil painting techniques for landscapes.',
    offers: ['Oil Painting'], wants: ['Photography']
  },
  {
    name: 'Wei Zhang', email: 'wei.zhang@example.com', location: 'Shanghai, CN',
    dob: '1992-05-02', avatarUrl: '',
    bio: 'Data viz in Tableau and Power BI.',
    offers: ['Tableau', 'Power BI'], wants: ['English Conversation']
  },
  {
    name: 'Noor Farah', email: 'noor.farah@example.com', location: 'Dubai, AE',
    dob: '1994-04-18', avatarUrl: '',
    bio: 'Copy editing for blogs and newsletters.',
    offers: ['Copy Editing'], wants: ['Graphic Design']
  },
  {
    name: 'Samuel Osei', email: 'samuel.osei@example.com', location: 'Accra, GH',
    dob: '1991-02-26', avatarUrl: '',
    bio: 'SAT and math tutoring with real practice plans.',
    offers: ['SAT Tutoring', 'Math Tutoring'], wants: ['Public Speaking']
  },
  {
    name: 'Giulia Bianchi', email: 'giulia.bianchi@example.com', location: 'Florence, IT',
    dob: '1996-09-09', avatarUrl: '',
    bio: 'Sushi making and plating at home.',
    offers: ['Sushi Making'], wants: ['Photography']
  },
  {
    name: 'Ken Adams', email: 'ken.adams@example.com', location: 'Chicago, US',
    dob: '1988-08-28', avatarUrl: '',
    bio: 'TypeScript for large React codebases.',
    offers: ['TypeScript', 'React'], wants: ['UI Design']
  },
  {
    name: 'Amelia Turner', email: 'amelia.turner@example.com', location: 'Auckland, NZ',
    dob: '1995-12-24', avatarUrl: '',
    bio: 'Music production with Ableton intro.',
    offers: ['Music Production'], wants: ['Video Production']
  },
  {
    name: 'Omar Idris', email: 'omar.idris@example.com', location: 'Khartoum, SD',
    dob: '1993-03-13', avatarUrl: '',
    bio: 'Azure fundamentals for developers.',
    offers: ['Azure'], wants: ['DevOps']
  },
  {
    name: 'Sofia Popov', email: 'sofia.popov@example.com', location: 'Sofia, BG',
    dob: '1997-07-07', avatarUrl: '',
    bio: 'Biology tutoring for high school students.',
    offers: ['Biology Tutoring'], wants: ['Public Speaking']
  }
];

async function ensureSkills(names) {
  const existing = await prisma.skill.findMany({ where: { name: { in: names } } });
  const existingSet = new Set(existing.map((s) => s.name.toLowerCase()));
  const toCreate = names.filter((n) => !existingSet.has(n.toLowerCase()));
  await Promise.all(toCreate.map((name) => prisma.skill.create({ data: { name } })));
}

async function findSkillIdByName(name) {
  const skill = await prisma.skill.findFirst({ where: { name: { equals: name } } });
  return skill?.id;
}

async function main() {
  console.log('Seeding skills…');
  await ensureSkills(allSkills);

  console.log('Seeding users…');
  for (const u of users) {
    const passwordHash = null; // OAuth-like demo accounts
    const created = await prisma.user.upsert({
      where: { email: u.email },
      update: {
        name: u.name, bio: u.bio, location: u.location,
        avatarUrl: u.avatarUrl,
        dob: u.dob ? new Date(u.dob) : null
      },
      create: {
        email: u.email, name: u.name, password: passwordHash,
        bio: u.bio, location: u.location, avatarUrl: u.avatarUrl,
        dob: u.dob ? new Date(u.dob) : null
      }
    });

    // Reset skills for idempotency
    await prisma.userSkill.deleteMany({ where: { userId: created.id } });

    // Attach offered and wanted skills
    const offerIds = await Promise.all((u.offers || []).map(findSkillIdByName));
    const wantIds = await Promise.all((u.wants || []).map(findSkillIdByName));
    const createData = [
      ...offerIds.filter(Boolean).map((id) => ({ skillId: id, type: 'OFFER' })),
      ...wantIds.filter(Boolean).map((id) => ({ skillId: id, type: 'WANT' }))
    ];
    if (createData.length) {
      await prisma.user.update({
        where: { id: created.id },
        data: { userSkills: { create: createData } }
      });
    }
  }

  console.log('Done.');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });


