'use client';

import { useState, useEffect } from 'react';

interface Bookmark {
  id: string;
  url: string;
  description?: string;
  dateCreated: string;
}

interface AuthState {
  token: string | null;
  email: string | null;
  isAdmin?: boolean;
}

const styles = {
  container: {
    maxWidth: '600px',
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
  email: {
    fontSize: '14px',
    color: '#555',
  },
  button: {
    backgroundColor: '#2c2416',
    color: '#f5f1e8',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  buttonOutline: {
    backgroundColor: '#e8dcd0',
    color: '#2c2416',
    border: '1px solid #2c2416',
    padding: '8px 16px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  formContainer: {
    backgroundColor: '#fff',
    padding: '25px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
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
    boxSizing: 'border-box',
    color: '#2c2416',
  },
  bookmarksList: {
    marginTop: '20px',
  },
  bookmarkItem: {
    backgroundColor: '#fff',
    padding: '15px',
    marginBottom: '15px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  bookmarkUrl: {
    fontSize: '16px',
    marginBottom: '5px',
    color: '#0066cc',
    textDecoration: 'underline',
    wordBreak: 'break-all' as const,
  },
  bookmarkDescription: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '10px',
  },
  bookmarkDate: {
    fontSize: '12px',
    color: '#999',
    marginBottom: '10px',
  },
  bookmarkActions: {
    display: 'flex',
    gap: '8px',
  },
  buttonSmall: {
    padding: '6px 12px',
    fontSize: '12px',
  },
  buttonAdd: {
    display: 'inline-block',
    marginBottom: '20px',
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
  modalActions: {
    display: 'flex',
    gap: '10px',
    marginTop: '20px',
  },
  error: {
    color: '#d32f2f',
    fontSize: '14px',
    marginBottom: '10px',
  },
};

export default function Home() {
  const [auth, setAuth] = useState<AuthState>({ token: null, email: null });
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [bookmarkForm, setBookmarkForm] = useState({ url: '', description: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('auth');
    if (stored) {
      setAuth(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    if (auth.token) {
      fetchBookmarks();
    }
  }, [auth.token]);

  const fetchBookmarks = async () => {
    try {
      const res = await fetch('/api/bookmarks', {
        headers: { Authorization: `Bearer ${auth.token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setBookmarks(data.bookmarks || []);
      }
    } catch (err) {
      console.error('Failed to fetch bookmarks', err);
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Authentication failed');
        return;
      }

      // Decode JWT to get isAdmin (JWT format: header.payload.signature)
      const payload = JSON.parse(
        Buffer.from(data.token.split('.')[1], 'base64').toString()
      );

      const newAuth = { 
        token: data.token, 
        email: formData.email,
        isAdmin: payload.isAdmin || false
      };
      setAuth(newAuth);
      localStorage.setItem('auth', JSON.stringify(newAuth));
      setFormData({ email: '', password: '' });
    } catch (err) {
      setError('An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setAuth({ token: null, email: null });
    localStorage.removeItem('auth');
    setBookmarks([]);
  };

  const handleSaveBookmark = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!bookmarkForm.url) {
      setError('URL is required');
      return;
    }

    try {
      const method = editingId ? 'PUT' : 'POST';
      const endpoint = editingId ? `/api/bookmarks/${editingId}` : '/api/bookmarks';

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

      setBookmarkForm({ url: '', description: '' });
      setEditingId(null);
      setShowAddModal(false);
      await fetchBookmarks();
    } catch (err) {
      setError('An error occurred');
    }
  };

  const handleEditBookmark = (bookmark: Bookmark) => {
    setEditingId(bookmark.id);
    setBookmarkForm({ url: bookmark.url, description: bookmark.description || '' });
    setShowAddModal(true);
    setError('');
  };

  const handleDeleteBookmark = async (id: string) => {
    if (!confirm('Are you sure you want to delete this bookmark?')) return;

    try {
      const res = await fetch(`/api/bookmarks/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${auth.token}` },
      });

      if (res.ok) {
        await fetchBookmarks();
      }
    } catch (err) {
      console.error('Failed to delete bookmark', err);
    }
  };

  const handleCloseModal = () => {
    setShowAddModal(false);
    setEditingId(null);
    setBookmarkForm({ url: '', description: '' });
    setError('');
  };

  if (!auth.token) {
    return (
      <main style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>MINIMALISTIC BOOKMARKS</h1>
          <a href="/api-docs" style={styles.link}>
            API Docs
          </a>
        </div>
        <div style={styles.formContainer}>
          <div style={styles.tabs}>
            <button
              type="button"
              style={{
                ...styles.tab,
                ...(isRegister ? {} : (styles.tabActive as any)),
              }}
              onClick={() => setIsRegister(false)}
            >
              Sign In
            </button>
            <button
              type="button"
              style={{
                ...styles.tab,
                ...(isRegister ? (styles.tabActive as any) : {}),
              }}
              onClick={() => setIsRegister(true)}
            >
              Register
            </button>
          </div>
          <form onSubmit={handleAuth}>
            {error && <div style={styles.error}>{error}</div>}
            <div style={styles.formGroup}>
              <label style={styles.label}>Email</label>
              <input
                type="email"
                style={styles.input}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="user@example.com"
                required
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Password</label>
              <input
                type="password"
                style={styles.input}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
                required
              />
            </div>
            <button type="submit" style={styles.button} disabled={loading}>
              {loading ? 'Please wait...' : isRegister ? 'Register' : 'Sign In'}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>MINIMALISTIC BOOKMARKS</h1>
        <div style={styles.nav}>
          <a href="/api-docs" style={styles.link}>
            API Docs
          </a>
          {auth.isAdmin && (
            <a href="/admin" style={styles.link}>
              Admin Panel
            </a>
          )}
          <span style={styles.email}>{auth.email}</span>
          <button style={styles.link} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <button
        style={{ ...styles.button, ...styles.buttonAdd }}
        onClick={() => {
          setEditingId(null);
          setBookmarkForm({ url: '', description: '' });
          setShowAddModal(true);
          setError('');
        }}
      >
        + Add
      </button>

      <div style={styles.bookmarksList}>
        <h2 style={{ color: '#2c2416', marginBottom: '20px' }}>My Bookmarks</h2>
        {bookmarks.length === 0 ? (
          <p style={{ color: '#999' }}>No bookmarks yet. Add one to get started!</p>
        ) : (
          bookmarks.map((bookmark) => (
            <div key={bookmark.id} style={styles.bookmarkItem}>
              <a
                href={bookmark.url}
                target="_blank"
                rel="noopener noreferrer"
                style={styles.bookmarkUrl}
              >
                {bookmark.url}
              </a>
              {bookmark.description && (
                <div style={styles.bookmarkDescription}>{bookmark.description}</div>
              )}
              <div style={styles.bookmarkDate}>
                {new Date(bookmark.dateCreated).toLocaleDateString()}
              </div>
              <div style={styles.bookmarkActions}>
                <button
                  style={{ ...styles.button, ...styles.buttonSmall }}
                  onClick={() => handleEditBookmark(bookmark)}
                >
                  Edit
                </button>
                <button
                  style={{ ...styles.buttonOutline, ...styles.buttonSmall }}
                  onClick={() => handleDeleteBookmark(bookmark.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {showAddModal && (
        <div style={styles.modal} onClick={handleCloseModal}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ color: '#2c2416', marginBottom: '20px' }}>
              {editingId ? 'Edit Bookmark' : 'New Bookmark'}
            </h2>
            {error && <div style={styles.error}>{error}</div>}
            <form onSubmit={handleSaveBookmark}>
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
              <div style={styles.modalActions}>
                <button type="submit" style={styles.button}>
                  Save
                </button>
                <button
                  type="button"
                  style={styles.buttonOutline}
                  onClick={handleCloseModal}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
