export default function TeacherDashboard() {
    return (
        <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '1.5rem', fontWeight: 700 }}>Dasbor Pendidik (Guru)</h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                <div className="card">
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Manajemen Materi</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Unggah modul, video, dan bahan ajar untuk siswa.</p>
                    <button className="btn btn-primary">Unggah Materi Baru</button>
                </div>

                <div className="card">
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Tugas & Penilaian</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Buat tugas baru atau nilai pengumpulan siswa.</p>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-outline">Buat Tugas</button>
                        <button className="btn btn-outline">Input Nilai</button>
                    </div>
                </div>

                <div className="card">
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Kuis & Ujian</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Kelola bank soal dan jadwal ujian.</p>
                    <button className="btn btn-outline">Buat Kuis</button>
                </div>
            </div>
        </div>
    );
}
