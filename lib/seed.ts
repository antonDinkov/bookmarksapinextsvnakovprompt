import { getUsers, saveUsers, getBookmarks, saveBookmarks } from './db';
import { hashPassword } from './auth';
import { randomUUID } from 'crypto';

export async function initializeSampleData() {
  const users = getUsers();
  const bookmarks = getBookmarks();

  // Only initialize if empty
  if (users.length === 0) {
    const testPassword = await hashPassword('password123');
    const sampleUsers = [
      {
        id: randomUUID(),
        email: 'user1@example.com',
        password: testPassword,
      },
      {
        id: randomUUID(),
        email: 'user2@example.com',
        password: testPassword,
      },
    ];
    saveUsers(sampleUsers);

    // Create sample bookmarks for first user
    const sampleBookmarks = [
      {
        id: randomUUID(),
        userId: sampleUsers[0].id,
        url: 'https://nextjs.org',
        description: 'Next.js documentation',
        dateCreated: new Date().toISOString(),
      },
      {
        id: randomUUID(),
        userId: sampleUsers[0].id,
        url: 'https://react.dev',
        description: 'React official website',
        dateCreated: new Date().toISOString(),
      },
      {
        id: randomUUID(),
        userId: sampleUsers[0].id,
        url: 'https://vercel.com',
        description: 'Vercel platform',
        dateCreated: new Date().toISOString(),
      },
      {
        id: randomUUID(),
        userId: sampleUsers[0].id,
        url: 'https://github.com',
        description: 'GitHub',
        dateCreated: new Date().toISOString(),
      },
      {
        id: randomUUID(),
        userId: sampleUsers[0].id,
        url: 'https://typescript.org',
        description: 'TypeScript',
        dateCreated: new Date().toISOString(),
      },
      {
        id: randomUUID(),
        userId: sampleUsers[0].id,
        url: 'https://tailwindcss.com',
        description: 'Tailwind CSS',
        dateCreated: new Date().toISOString(),
      },
      {
        id: randomUUID(),
        userId: sampleUsers[0].id,
        url: 'https://nodejs.org',
        description: 'Node.js',
        dateCreated: new Date().toISOString(),
      },
      {
        id: randomUUID(),
        userId: sampleUsers[0].id,
        url: 'https://www.postgresql.org',
        description: 'PostgreSQL',
        dateCreated: new Date().toISOString(),
      },
      {
        id: randomUUID(),
        userId: sampleUsers[0].id,
        url: 'https://developer.mozilla.org',
        description: 'MDN Web Docs',
        dateCreated: new Date().toISOString(),
      },
      {
        id: randomUUID(),
        userId: sampleUsers[0].id,
        url: 'https://www.w3schools.com',
        description: 'W3Schools',
        dateCreated: new Date().toISOString(),
      },
      {
        id: randomUUID(),
        userId: sampleUsers[0].id,
        url: 'https://npm.js.org',
        description: 'NPM Registry',
        dateCreated: new Date().toISOString(),
      },
      {
        id: randomUUID(),
        userId: sampleUsers[0].id,
        url: 'https://api.github.com',
        description: 'GitHub API',
        dateCreated: new Date().toISOString(),
      },
      // Add more for pagination testing
      {
        id: randomUUID(),
        userId: sampleUsers[0].id,
        url: 'https://stripe.com',
        description: 'Stripe Payment Platform',
        dateCreated: new Date().toISOString(),
      },
      {
        id: randomUUID(),
        userId: sampleUsers[0].id,
        url: 'https://firebase.google.com',
        description: 'Google Firebase',
        dateCreated: new Date().toISOString(),
      },
      {
        id: randomUUID(),
        userId: sampleUsers[0].id,
        url: 'https://aws.amazon.com',
        description: 'Amazon Web Services',
        dateCreated: new Date().toISOString(),
      },
    ];
    saveBookmarks(sampleBookmarks);
  }
}
