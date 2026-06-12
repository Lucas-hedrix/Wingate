import React, { useState } from 'react';
import GlassCard from '../../components/GlassCard';
import GlassButton from '../../components/GlassButton';
import { BookOpen, Users, ClipboardCheck, FileText, Upload } from 'lucide-react';
import { mockClasses, mockStudents } from '../../utils/mockData';
import Modal from '../../components/Modal';
import GlassInput from '../../components/GlassInput';
import { useToast } from '../../contexts/ToastContext';

const TeacherDashboard = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { addToast } = useToast();

  const handleUploadScores = (e) => {
    e.preventDefault();
    addToast('Scores uploaded successfully!', 'success');
    setIsModalOpen(false);
  };

  const stats = [
    { label: 'My Classes', value: '2', icon: BookOpen, color: 'var(--color-teal)' },
    { label: 'Total Students', value: '55', icon: Users, color: 'var(--color-green)' },
    { label: 'Attendance Rate', value: '94%', icon: ClipboardCheck, color: '#f59e0b' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
        {stats.map((stat, idx) => (
          <GlassCard key={idx} className={`delay-${(idx + 1) * 100} animate-slide-up`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ 
                width: '48px', height: '48px', borderRadius: '12px', 
                background: `${stat.color}20`, display: 'flex', 
                alignItems: 'center', justifyContent: 'center' 
              }}>
                <stat.icon size={24} color={stat.color} />
              </div>
              <div>
                <p style={{ color: 'var(--color-slate-400)', fontSize: '0.9rem' }}>{stat.label}</p>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 600 }}>{stat.value}</h3>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <GlassCard className="delay-300 animate-slide-up">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>My Classes</h3>
            <GlassButton icon={<Upload size={16} />} onClick={() => setIsModalOpen(true)}>Upload Scores</GlassButton>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', color: 'var(--color-slate-400)' }}>
                  <th style={{ padding: '12px 8px', fontWeight: 500 }}>Class Name</th>
                  <th style={{ padding: '12px 8px', fontWeight: 500 }}>Enrolled</th>
                  <th style={{ padding: '12px 8px', fontWeight: 500 }}>Capacity</th>
                </tr>
              </thead>
              <tbody>
                {mockClasses.filter(c => c.teacher === 'Lucas Gish').map(c => (
                  <tr key={c.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '16px 8px', fontWeight: 500 }}>{c.name}</td>
                    <td style={{ padding: '16px 8px' }}>{c.enrolled} Students</td>
                    <td style={{ padding: '16px 8px' }}>{c.capacity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>

        <GlassCard className="delay-400 animate-slide-up">
          <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '20px' }}>Tasks</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <GlassButton variant="secondary" icon={<ClipboardCheck size={18} />} style={{ justifyContent: 'flex-start' }}>Mark Attendance</GlassButton>
            <GlassButton variant="ghost" icon={<FileText size={18} />} style={{ justifyContent: 'flex-start', background: 'rgba(255,255,255,0.05)' }}>Add Comments</GlassButton>
            <GlassButton variant="ghost" icon={<Users size={18} />} style={{ justifyContent: 'flex-start', background: 'rgba(255,255,255,0.05)' }}>View Class List</GlassButton>
          </div>
        </GlassCard>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Upload CA/Exam Scores">
        <form onSubmit={handleUploadScores}>
          <GlassInput label="Select Class" as="select" required>
            <option value="">-- Choose Class --</option>
            <option value="C02">Grade 10 Science</option>
          </GlassInput>
          <GlassInput label="Assessment Type" as="select" required>
            <option value="">-- Choose Type --</option>
            <option value="ca">Continuous Assessment (CA)</option>
            <option value="exam">Final Exam</option>
          </GlassInput>
          <GlassInput label="Upload CSV File" type="file" accept=".csv" required />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '24px' }}>
            <GlassButton variant="ghost" type="button" onClick={() => setIsModalOpen(false)}>Cancel</GlassButton>
            <GlassButton type="submit">Upload</GlassButton>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default TeacherDashboard;
