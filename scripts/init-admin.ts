import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const email = process.argv[2] || process.env.INITIAL_ADMIN_EMAIL || 'admin@rajatpotdar.dev';
  const password = process.argv[3] || process.env.INITIAL_ADMIN_PASSWORD || 'Admin@Rajat2025!';
  const name = process.argv[4] || process.env.INITIAL_ADMIN_NAME || 'Rajat Purnanand Potdar';

  if (!email || !password) {
    console.error('Usage: npx tsx scripts/init-admin.ts <email> <password> [name]');
    process.exit(1);
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const admin = await prisma.adminUser.upsert({
    where: { email: email.trim().toLowerCase() },
    update: {
      passwordHash,
      name,
    },
    create: {
      email: email.trim().toLowerCase(),
      passwordHash,
      name,
    },
  });

  console.log(`✅ Admin account configured successfully for: ${admin.email}`);
}

main()
  .catch((err) => {
    console.error('Failed to configure admin:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
