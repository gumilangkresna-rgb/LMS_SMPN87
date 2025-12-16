'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateAssignmentPage() {
    const [title, setTitle] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [description, setDescription] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);

        // Mock API call
        console.log({ title, dueDate, description, courseId: 'mock' });

        // Simulate delay
        await new Promise(r => setTimeout(r, 500));

        alert('Tugas berhasil dibuat!');
        router.push('/dashboard/teacher');
        setSubmitting(false);
    };

    return (
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h1>Buat Tugas Baru</h1>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>Judul Tugas</label>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} style={{ width: '100%', padding: '0.5rem' }} required />
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>Deskripsi</label>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} style={{ width: '100%', padding: '0.5rem', minHeight: '100px' }} />
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>Tenggat Waktu</label>
                    <input type="datetime-local" value={dueDate} onChange={(e) => setDueDate(e.target.value)} style={{ width: '100%', padding: '0.5rem' }} required />
                </div>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                    {submitting ? 'Menyimpan...' : 'Buat Tugas'}
                </button>
            </form>
        </div>
    );
}
