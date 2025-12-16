import Link from 'next/link';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            {/* Sidebar - simplified */}
            <aside style={{ width: '250px', background: 'white', borderRight: '1px solid var(--border-color)', padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                <div style={{ marginBottom: '2rem', fontWeight: 700, fontSize: '1.25rem', color: 'var(--primary-color)' }}>
                    LMS SMPN 87
                </div>

                <nav style={{ flex: 1 }}>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <li><Link href="/dashboard" style={{ display: 'block', padding: '0.5rem', borderRadius: '4px', background: 'var(--background-color)' }}>Dashboard</Link></li>
                        {/* Dynamic links would go here based on role */}
                    </ul>
                </nav>

                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                    <LogoutButton />
                </div>
            </aside>

            <main style={{ flex: 1, padding: '2rem', background: 'var(--background-color)' }}>
                {children}
            </main>
        </div>
    );
}

// Client component for logout
import LogoutButton from './logout-button';
