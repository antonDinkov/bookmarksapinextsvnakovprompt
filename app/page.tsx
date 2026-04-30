'use client';

export default function Home() {
    return (
        <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif', color: '#e6e6e6', backgroundColor: '#0b0b0b', minHeight: '100vh' }}>
            <h1 style={{ color: '#ffffff' }}>Bookmarks API Documentation</h1>
            <p style={{ color: '#dcdcdc' }}>A minimalistic bookmarks API with JWT authentication and JSON file storage.</p>

            <section style={{ marginTop: '30px' }}>
                <h2 style={{ color: '#ffffff' }}>Authentication Endpoints</h2>

                <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#1e1e1e', borderRadius: '5px' }}>
                    <h3 style={{ color: '#ffffff' }}>POST /api/auth/register</h3>
                    <p style={{ color: '#dcdcdc' }}><strong>Description:</strong> Register a new user</p>
                    <p style={{ color: '#dcdcdc' }}><strong>Request Body:</strong></p>
                    <pre style={{ backgroundColor: '#222', color: '#e6e6e6', padding: '10px', borderRadius: '4px' }}>{`{
  "email": "user@example.com",
  "password": "securepassword"
}`}</pre>
                    <p style={{ color: '#dcdcdc' }}><strong>Response (201):</strong></p>
                    <pre style={{ backgroundColor: '#222', color: '#e6e6e6', padding: '10px', borderRadius: '4px' }}>{`{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}`}</pre>
                </div>

                <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#1e1e1e', borderRadius: '5px' }}>
                    <h3 style={{ color: '#ffffff' }}>POST /api/auth/login</h3>
                    <p style={{ color: '#dcdcdc' }}><strong>Description:</strong> Login user and get JWT token</p>
                    <p style={{ color: '#dcdcdc' }}><strong>Request Body:</strong></p>
                    <pre style={{ backgroundColor: '#222', color: '#e6e6e6', padding: '10px', borderRadius: '4px' }}>{`{
  "email": "user@example.com",
  "password": "securepassword"
}`}</pre>
                    <p style={{ color: '#dcdcdc' }}><strong>Response (200):</strong></p>
                    <pre style={{ backgroundColor: '#222', color: '#e6e6e6', padding: '10px', borderRadius: '4px' }}>{`{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}`}</pre>
                </div>

                <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#1e1e1e', borderRadius: '5px' }}>
                    <h3 style={{ color: '#ffffff' }}>POST /api/auth/logout</h3>
                    <p style={{ color: '#dcdcdc' }}><strong>Description:</strong> Logout user (client should remove token)</p>
                    <p style={{ color: '#dcdcdc' }}><strong>Response (200):</strong></p>
                    <pre style={{ backgroundColor: '#222', color: '#e6e6e6', padding: '10px', borderRadius: '4px' }}>{`{
  "message": "Logout successful"
}`}</pre>
                </div>
            </section>

            <section style={{ marginTop: '30px' }}>
                <h2 style={{ color: '#ffffff' }}>Bookmarks Endpoints (Protected - Require JWT)</h2>
                <p style={{ color: '#dcdcdc' }}><strong>Authorization Header:</strong> <code style={{ color: '#ffffff' }}>Authorization: Bearer &lt;token&gt;</code></p>

                <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#1e1e1e', borderRadius: '5px' }}>
                    <h3 style={{ color: '#ffffff' }}>GET /api/bookmarks</h3>
                    <p style={{ color: '#dcdcdc' }}><strong>Description:</strong> Get user's bookmarks with pagination</p>
                    <p style={{ color: '#dcdcdc' }}><strong>Query Parameters:</strong></p>
                    <ul>
                        <li style={{ color: '#dcdcdc' }}><code style={{ color: '#ffffff' }}>page</code> (optional, default: 1)</li>
                        <li style={{ color: '#dcdcdc' }}><code style={{ color: '#ffffff' }}>pageSize</code> (optional, default: 10)</li>
                    </ul>
                    <p style={{ color: '#dcdcdc' }}><strong>Response (200):</strong></p>
                    <pre style={{ backgroundColor: '#222', color: '#e6e6e6', padding: '10px', borderRadius: '4px' }}>{`{
  "bookmarks": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "userId": "user-id",
      "url": "https://example.com",
      "description": "An example bookmark",
      "dateCreated": "2024-04-30T10:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 10,
    "total": 25,
    "pages": 3
  }
}`}</pre>
                </div>

                <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#1e1e1e', borderRadius: '5px' }}>
                    <h3 style={{ color: '#ffffff' }}>POST /api/bookmarks</h3>
                    <p style={{ color: '#dcdcdc' }}><strong>Description:</strong> Create a new bookmark</p>
                    <p style={{ color: '#dcdcdc' }}><strong>Request Body:</strong></p>
                    <pre style={{ backgroundColor: '#222', color: '#e6e6e6', padding: '10px', borderRadius: '4px' }}>{`{
  "url": "https://example.com",
  "description": "Optional description"
}`}</pre>
                    <p style={{ color: '#dcdcdc' }}><strong>Response (201):</strong></p>
                    <pre style={{ backgroundColor: '#222', color: '#e6e6e6', padding: '10px', borderRadius: '4px' }}>{`{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "userId": "user-id",
  "url": "https://example.com",
  "description": "Optional description",
  "dateCreated": "2024-04-30T10:00:00.000Z"
}`}</pre>
                </div>

                <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#1e1e1e', borderRadius: '5px' }}>
                    <h3 style={{ color: '#ffffff' }}>GET /api/bookmarks/:id</h3>
                    <p style={{ color: '#dcdcdc' }}><strong>Description:</strong> Get a specific bookmark</p>
                    <p style={{ color: '#dcdcdc' }}><strong>Response (200):</strong></p>
                    <pre style={{ backgroundColor: '#222', color: '#e6e6e6', padding: '10px', borderRadius: '4px' }}>{`{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "userId": "user-id",
  "url": "https://example.com",
  "description": "Optional description",
  "dateCreated": "2024-04-30T10:00:00.000Z"
}`}</pre>
                </div>

                <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#1e1e1e', borderRadius: '5px' }}>
                    <h3 style={{ color: '#ffffff' }}>PUT /api/bookmarks/:id</h3>
                    <p style={{ color: '#dcdcdc' }}><strong>Description:</strong> Update a bookmark</p>
                    <p style={{ color: '#dcdcdc' }}><strong>Request Body:</strong></p>
                    <pre style={{ backgroundColor: '#222', color: '#e6e6e6', padding: '10px', borderRadius: '4px' }}>{`{
  "url": "https://updated.com",
  "description": "Updated description"
}`}</pre>
                    <p style={{ color: '#dcdcdc' }}><strong>Response (200):</strong></p>
                    <pre style={{ backgroundColor: '#222', color: '#e6e6e6', padding: '10px', borderRadius: '4px' }}>{`{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "userId": "user-id",
  "url": "https://updated.com",
  "description": "Updated description",
  "dateCreated": "2024-04-30T10:00:00.000Z"
}`}</pre>
                </div>

                <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#1e1e1e', borderRadius: '5px' }}>
                    <h3 style={{ color: '#ffffff' }}>DELETE /api/bookmarks/:id</h3>
                    <p style={{ color: '#dcdcdc' }}><strong>Description:</strong> Delete a bookmark</p>
                    <p style={{ color: '#dcdcdc' }}><strong>Response (200):</strong></p>
                    <pre style={{ backgroundColor: '#222', color: '#e6e6e6', padding: '10px', borderRadius: '4px' }}>{`{
  "message": "Bookmark deleted successfully"
}`}</pre>
                </div>
            </section>

            <section style={{ marginTop: '30px', padding: '15px', backgroundColor: '#12321a', borderRadius: '5px' }}>
                <h2 style={{ color: '#ffffff' }}>Sample Data</h2>
                <p style={{ color: '#dcdcdc' }}>On first startup, sample bookmarks are automatically loaded for testing purposes.</p>
            </section>
        </main>
    );
}
