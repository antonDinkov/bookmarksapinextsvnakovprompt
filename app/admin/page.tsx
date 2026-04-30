'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface User {
  id: string;
  email: string;
  isAdmin: boolean;
}

interface Bookmark {
  id: string;
  userId: string;
  url: string;
  description?: string;
  dateCreated: string;
  userEmail?: string;
}

interface AuthState {
  token: string | null;
  email: string | null;
  isAdmin?: boolean;
}

const styles = {
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'sans-serif',
    backgroundColor: '#f5f1e8',
    minHeight: '100vh',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
    paddingBottom: '20px',
    borderBottom: '2px solid #8b7355',
  },
  title: {
    margin: '0',
    fontSize: '20px',
    color: '#2c2416',
  },
  nav: {
    display: 'flex',
    gap: '15px',
    alignItems: 'center',
  },
  link: {
    color: '#2c2416',
    textDecoration: 'underline',
    cursor: 'pointer',
    fontSize: '14px',
    background: 'none',
    border: 'none',
    padding: '0',
  },
  tabs: {
    display: 'flex',
    borderBottom: '2px solid #ddd',
    marginBottom: '20px',
  },
  tab: {
    padding: '12px 20px',
    border: 'none',
    backgroundColor: 'transparent',
    cursor: 'pointer',
    fontSize: '14px',
    color: '#666',
    borderBottom: '3px solid transparent',
  },
  tabActive: {
    color: '#2c2416',
    borderBottom: '3px solid #2c2416',
  },
  button: {
    backgroundColor: '#2c2416',
    color: '#f5f1e8',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    marginRight: '10px',
    marginBottom: '10px',
  },
  buttonOutline: {
    backgroundColor: '#e8dcd0',
    color: '#2c2416',
    border: '1px solid #2c2416',
    padding: '8px 16px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    marginRight: '10px',
    marginBottom: '10px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse' as const,
    backgroundColor: '#fff',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  th: {
    backgroundColor: '#f0ebe3',
    padding: '12px',
    textAlign: 'left' as const,
    borderBottom: '2px solid #ddd',
    color: '#2c2416',
    fontWeight: '500',
  },
  td: {
    padding: '12px',
    borderBottom: '1px solid #eee',
    color: '#555',
  },
  formContainer: {
    backgroundColor: '#fff',
    padding: '20px',
    borderRadius: '8px',
    marginBottom: '20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  formGroup: {
    marginBottom: '15px',
  },
  label: {
    display: 'block',
    marginBottom: '5px',
    color: '#2c2416',
    fontSize: '14px',
    fontWeight: '500',
  },
  input: {
    width: '100%',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '14px',
    boxSizing: 'border-box' as const,
    color: '#2c2416',
  },
  select: {
    width: '100%',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '14px',
    boxSizing: 'border-box' as const,
    color: '#2c2416',
  },
  modal: {
    position: 'fixed' as const,
    top: '0',
    left: '0',
    right: '0',
    bottom: '0',
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: '25px',
    borderRadius: '8px',
    maxWidth: '500px',
    width: '90%',
  },
  error: {
    color: '#d32f2f',
    fontSize: '14px',
    marginBottom: '10px',
  },
  success: {
    color: '#2e7d32',
    fontSize: '14px',
    marginBottom: '10px',
  },
};

export default function AdminPage() {
  const router = useRouter();
  const [auth, setAuth] = useState<AuthState>({ token: null, email: null });
  const [activeTab, setActiveTab] = useState<'bookmarks' | 'users'>('bookmarks');
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // Form states
  const [editingBookmark, setEditingBookmark] = useState<Bookmark | null>(null);
  const [bookmarkForm, setBookmarkForm] = useState({ userId: '', url: '', description: '' });
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [userForm, setUserForm] = useState({ email: '', password: '', isAdmin: false });
  const [showBookmarkForm, setShowBookmarkForm] = useState(false);
  const [showUserForm, setShowUserForm] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('auth');
    if (stored) {
      const parsedAuth = JSON.parse(stored);
      if (!parsedAuth.isAdmin) {
        router.push('/');
        return;
      }
      setAuth(parsedAuth);
    } else {
      router.push('/');
    }
  }, [router]);

  useEffect(() => {
    if (auth.token && activeTab === 'bookmarks') {
      fetchBookmarks();
    }
  }, [auth.token, activeTab]);

  useEffect(() => {
    if (auth.token && activeTab === 'users') {
      fetchUsers();
    }
  }, [auth.token, activeTab]);

  const fetchBookmarks = async () => {
    try {
      const res = await fetch('/api/admin/bookmarks?page=1&pageSize=100', {
        headers: { Authorization: `Bearer ${auth.token}` },
      });
      if (res.ok) {
        const data = await res.json();
        const booksWithUser = data.bookmarks.map((b: Bookmark) => ({
          ...b,
          userEmail: users.find((u) => u.id === b.userId)?.email || 'Unknown',
        }));
        setBookmarks(booksWithUser);
      }
    } catch (err) {
      setError('Failed to fetch bookmarks');
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch('/api/admin/users', {
        headers: { Authorization: `Bearer ${auth.token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setUsers(data.users);
      }
    } catch (err) {
      setError('Failed to fetch users');
    }
  };

  const handleSaveBookmark = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const method = editingBookmark ? 'PUT' : 'POST';
      const endpoint = editingBookmark ? `/api/admin/bookmarks/${editingBookmark.id}` : '/api/admin/bookmarks';

      const res = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${auth.token}`,
        },
        body: JSON.stringify(bookmarkForm),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || 'Failed to save bookmark');
        return;
      }

      setSuccess(editingBookmark ? 'Bookmark updated' : 'Bookmark created');
      setBookmarkForm({ userId: '', url: '', description: '' });
      setEditingBookmark(null);
      setShowBookmarkForm(false);
      await fetchBookmarks();
    } catch (err) {
      setError('Failed to save bookmark');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBookmark = async (id: string) => {
    if (!confirm('Are you sure you want to delete this bookmark?')) return;

    try {
      const res = await fetch(`/api/admin/bookmarks/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${auth.token}` },
      });

      if (res.ok) {
        setSuccess('Bookmark deleted');
        await fetchBookmarks();
      }
    } catch (err) {
      setError('Failed to delete bookmark');
    }
  };

  const handleEditBookmark = (bookmark: Bookmark) => {
    setEditingBookmark(bookmark);
    setBookmarkForm({
      userId: bookmark.userId,
      url: bookmark.url,
      description: bookmark.description || '',
    });
    setShowBookmarkForm(true);
  };

  const handleSaveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const method = editingUser ? 'PUT' : 'POST';
      const endpoint = editingUser ? `/api/admin/users/${editingUser.id}` : '/api/admin/users';

      const res = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${auth.token}`,
        },
        body: JSON.stringify(userForm),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || 'Failed to save user');
        return;
      }

      setSuccess(editingUser ? 'User updated' : 'User created');
      setUserForm({ email: '', password: '', isAdmin: false });
      setEditingUser(null);
      setShowUserForm(false);
      await fetchUsers();
    } catch (err) {
      setError('Failed to save user');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!confirm('Are you sure you want to delete this user? Their bookmarks will also be deleted.')) return;

    try {
      const res = await fetch(`/api/admin/users/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${auth.token}` },
      });

      if (res.ok) {
        setSuccess('User deleted');
        await fetchUsers();
      }
    } catch (err) {
      setError('Failed to delete user');
    }
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setUserForm({ email: user.email, password: '', isAdmin: user.isAdmin });
    setShowUserForm(true);
  };

  if (!auth.token) {
    return null;
  }

  return (
    <main style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>ADMIN PANEL</h1>
        <div style={styles.nav}>
          <a href="/" style={styles.link}>
            Back to Bookmarks
          </a>
        </div>
      </div>

      <div style={styles.tabs}>
        <button
          type="button"
          style={{
            ...styles.tab,
            ...(activeTab === 'bookmarks' ? (styles.tabActive as any) : {}),
          }}
          onClick={() => setActiveTab('bookmarks')}
        >
          Manage Bookmarks
        </button>
        <button
          type="button"
          style={{
            ...styles.tab,
            ...(activeTab === 'users' ? (styles.tabActive as any) : {}),
          }}
          onClick={() => setActiveTab('users')}
        >
          Manage Users
        </button>
      </div>

      {error && <div style={styles.error}>{error}</div>}
      {success && <div style={styles.success}>{success}</div>}

      {activeTab === 'bookmarks' && (
        <div>
          <button
            style={styles.button}
            onClick={() => {
              setEditingBookmark(null);
              setBookmarkForm({ userId: '', url: '', description: '' });
              setShowBookmarkForm(true);
            }}
          >
            + Add Bookmark
          </button>

          {showBookmarkForm && (
            <div style={styles.formContainer}>
              <h2 style={{ color: '#2c2416', marginBottom: '20px' }}>
                {editingBookmark ? 'Edit Bookmark' : 'New Bookmark'}
              </h2>
              <form onSubmit={handleSaveBookmark}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>User *</label>
                  <select
                    style={styles.select}
                    value={bookmarkForm.userId}
                    onChange={(e) =>
                      setBookmarkForm({ ...bookmarkForm, userId: e.target.value })
                    }
                    required
                  >
                    <option value="">Select a user</option>
                    {users.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.email}
                      </option>
                    ))}
                  </select>
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>URL *</label>
                  <input
                    type="url"
                    style={styles.input}
                    value={bookmarkForm.url}
                    onChange={(e) =>
                      setBookmarkForm({ ...bookmarkForm, url: e.target.value })
                    }
                    placeholder="https://example.com"
                    required
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Description</label>
                  <input
                    type="text"
                    style={styles.input}
                    value={bookmarkForm.description}
                    onChange={(e) =>
                      setBookmarkForm({ ...bookmarkForm, description: e.target.value })
                    }
                    placeholder="Optional"
                  />
                </div>
                <button type="submit" style={styles.button} disabled={loading}>
                  {loading ? 'Please wait...' : 'Save'}
                </button>
                <button
                  type="button"
                  style={styles.buttonOutline}
                  onClick={() => {
                    setShowBookmarkForm(false);
                    setEditingBookmark(null);
                  }}
                >
                  Cancel
                </button>
              </form>
            </div>
          )}

          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>User</th>
                <th style={styles.th}>URL</th>
                <th style={styles.th}>Description</th>
                <th style={styles.th}>Date</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookmarks.map((b) => (
                <tr key={b.id}>
                  <td style={styles.td}>{b.userEmail}</td>
                  <td style={styles.td}>
                    <a href={b.url} target="_blank" rel="noopener noreferrer">
                      {b.url}
                    </a>
                  </td>
                  <td style={styles.td}>{b.description}</td>
                  <td style={styles.td}>
                    {new Date(b.dateCreated).toLocaleDateString()}
                  </td>
                  <td style={styles.td}>
                    <button
                      style={{ ...styles.button, padding: '4px 8px', fontSize: '12px' }}
                      onClick={() => handleEditBookmark(b)}
                    >
                      Edit
                    </button>
                    <button
                      style={{ ...styles.buttonOutline, padding: '4px 8px', fontSize: '12px' }}
                      onClick={() => handleDeleteBookmark(b.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'users' && (
        <div>
          <button
            style={styles.button}
            onClick={() => {
              setEditingUser(null);
              setUserForm({ email: '', password: '', isAdmin: false });
              setShowUserForm(true);
            }}
          >
            + Add User
          </button>

          {showUserForm && (
            <div style={styles.formContainer}>
              <h2 style={{ color: '#2c2416', marginBottom: '20px' }}>
                {editingUser ? 'Edit User' : 'New User'}
              </h2>
              <form onSubmit={handleSaveUser}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Email *</label>
                  <input
                    type="email"
                    style={styles.input}
                    value={userForm.email}
                    onChange={(e) =>
                      setUserForm({ ...userForm, email: e.target.value })
                    }
                    placeholder="user@example.com"
                    required
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Password {editingUser ? '(leave empty to keep current)' : '*'}</label>
                  <input
                    type="password"
                    style={styles.input}
                    value={userForm.password}
                    onChange={(e) =>
                      setUserForm({ ...userForm, password: e.target.value })
                    }
                    placeholder="••••••••"
                    required={!editingUser}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>
                    <input
                      type="checkbox"
                      checked={userForm.isAdmin}
                      onChange={(e) =>
                        setUserForm({ ...userForm, isAdmin: e.target.checked })
                      }
                    />{' '}
                    Admin
                  </label>
                </div>
                <button type="submit" style={styles.button} disabled={loading}>
                  {loading ? 'Please wait...' : 'Save'}
                </button>
                <button
                  type="button"
                  style={styles.buttonOutline}
                  onClick={() => {
                    setShowUserForm(false);
                    setEditingUser(null);
                  }}
                >
                  Cancel
                </button>
              </form>
            </div>
          )}

          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Admin</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td style={styles.td}>{u.email}</td>
                  <td style={styles.td}>{u.isAdmin ? 'Yes' : 'No'}</td>
                  <td style={styles.td}>
                    <button
                      style={{ ...styles.button, padding: '4px 8px', fontSize: '12px' }}
                      onClick={() => handleEditUser(u)}
                    >
                      Edit
                    </button>
                    <button
                      style={{ ...styles.buttonOutline, padding: '4px 8px', fontSize: '12px' }}
                      onClick={() => handleDeleteUser(u.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
