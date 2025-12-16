import prisma from '@/lib/prisma';

export default async function AdminDashboard() {
    const userCount = await prisma.user.count();
    const courseCount = await prisma.course.count();

    return (
        <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '1.5rem', fontWeight: 700 }}>Dasbor Administrator</h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="card">
                    <h3 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Total Pengguna</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary-color)' }}>{userCount}</p>
                </div>
                <div className="card">
                    <h3 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Total Mata Pelajaran</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--secondary-color)' }}>{courseCount}</p>
                </div>
                <div className="card">
                    <h3 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Aktivitas (Hari Ini)</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--accent-color)' }}>0</p>
                </div>
            </div>

            <div className="card">
                <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Manajemen Sistem</h2>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <button className="btn btn-primary" disabled>Kelola Pengguna</button>
                    <button className="btn btn-outline" disabled>Arsip Materi</button>
                    <button className="btn btn-outline" disabled>Pengaturan LMS</button>
                </div>
            </div>
        </div>
    );
}
