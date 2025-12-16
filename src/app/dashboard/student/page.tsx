export default function StudentDashboard() {
    return (
        <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '1.5rem', fontWeight: 700 }}>Dasbor Siswa</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
                <div className="card">
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Mata Pelajaran Saya</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Belum ada mata pelajaran yang diambil.</p>
                    {/* List of courses would act as cards here */}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                    <div className="card">
                        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Tugas Aktif</h2>
                        <p style={{ color: 'var(--text-secondary)' }}>Tidak ada tugas yang perlu dikumpulkan saat ini.</p>
                    </div>

                    <div className="card">
                        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Kuis Tersedia</h2>
                        <p style={{ color: 'var(--text-secondary)' }}>Tidak ada kuis yang aktif.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
