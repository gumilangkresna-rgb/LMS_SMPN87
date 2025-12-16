'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function UploadMaterialPage() {
    const [file, setFile] = useState<File | null>(null);
    const [title, setTitle] = useState('');
    const [courseId, setCourseId] = useState(''); // Ideally fetched from available courses
    const [uploading, setUploading] = useState(false);
    const router = useRouter();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file || !title) return;

        setUploading(true);
        const formData = new FormData();
        formData.append('file', file);
        formData.append('title', title);
        formData.append('courseId', 'mock-course-id'); // Hardcoded for demo

        try {
            const res = await fetch('/api/materials', {
                method: 'POST',
                body: formData,
            });

            if (res.ok) {
                alert('Materi berhasil diunggah!');
                router.push('/dashboard/teacher');
            } else {
                alert('Gagal mengunggah.');
            }
        } catch (e) {
            console.error(e);
            alert('Error.');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h1>Unggah Materi Pembelajaran</h1>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>Judul Materi</label>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} style={{ width: '100%', padding: '0.5rem' }} required />
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>File (PDF/Video)</label>
                    <input type="file" onChange={handleFileChange} required />
                </div>
                <button type="submit" className="btn btn-primary" disabled={uploading}>
                    {uploading ? 'Mengunggah...' : 'Unggah'}
                </button>
            </form>
        </div>
    );
}
