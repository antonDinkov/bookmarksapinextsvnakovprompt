import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const BOOKMARKS_FILE = path.join(DATA_DIR, 'bookmarks.json');

interface User {
  id: string;
  email: string;
  password: string;
}

interface Bookmark {
  id: string;
  userId: string;
  url: string;
  description?: string;
  dateCreated: string;
}

interface UsersData {
  users: User[];
}

interface BookmarksData {
  bookmarks: Bookmark[];
}

// Initialize data directory and files
function initializeDataFiles() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, JSON.stringify({ users: [] }, null, 2));
  }

  if (!fs.existsSync(BOOKMARKS_FILE)) {
    fs.writeFileSync(BOOKMARKS_FILE, JSON.stringify({ bookmarks: [] }, null, 2));
  }
}

export function getUsers(): User[] {
  initializeDataFiles();
  const data = fs.readFileSync(USERS_FILE, 'utf-8');
  const parsed: UsersData = JSON.parse(data);
  return parsed.users;
}

export function saveUsers(users: User[]): void {
  initializeDataFiles();
  fs.writeFileSync(USERS_FILE, JSON.stringify({ users }, null, 2));
}

export function getBookmarks(): Bookmark[] {
  initializeDataFiles();
  const data = fs.readFileSync(BOOKMARKS_FILE, 'utf-8');
  const parsed: BookmarksData = JSON.parse(data);
  return parsed.bookmarks;
}

export function saveBookmarks(bookmarks: Bookmark[]): void {
  initializeDataFiles();
  fs.writeFileSync(BOOKMARKS_FILE, JSON.stringify({ bookmarks }, null, 2));
}

export function getUserById(id: string): User | undefined {
  return getUsers().find((u) => u.id === id);
}

export function getUserByEmail(email: string): User | undefined {
  return getUsers().find((u) => u.email === email);
}

export function getBookmarksByUserId(
  userId: string,
  page: number = 1,
  pageSize: number = 10
): { bookmarks: Bookmark[]; total: number } {
  const allBookmarks = getBookmarks().filter((b) => b.userId === userId);
  const total = allBookmarks.length;
  const startIdx = (page - 1) * pageSize;
  const endIdx = startIdx + pageSize;
  const bookmarks = allBookmarks.slice(startIdx, endIdx);
  return { bookmarks, total };
}

export function getBookmarkById(
  id: string,
  userId: string
): Bookmark | undefined {
  return getBookmarks().find((b) => b.id === id && b.userId === userId);
}

export function addBookmark(bookmark: Bookmark): void {
  const bookmarks = getBookmarks();
  bookmarks.push(bookmark);
  saveBookmarks(bookmarks);
}

export function updateBookmark(updatedBookmark: Bookmark): void {
  const bookmarks = getBookmarks().map((b) =>
    b.id === updatedBookmark.id ? updatedBookmark : b
  );
  saveBookmarks(bookmarks);
}

export function deleteBookmark(id: string, userId: string): boolean {
  const bookmarks = getBookmarks().filter(
    (b) => !(b.id === id && b.userId === userId)
  );
  const deleted = bookmarks.length < getBookmarks().length;
  if (deleted) {
    saveBookmarks(bookmarks);
  }
  return deleted;
}
