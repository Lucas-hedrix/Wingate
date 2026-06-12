import React, { useState } from 'react';
import GlassCard from '../../components/GlassCard';
import GlassButton from '../../components/GlassButton';
import { Users, UserSquare2, BookOpen, Calendar, FileText, Plus } from 'lucide-react';
import { mockStudents, mockTeachers } from '../../utils/mockData';
import Modal from '../../components/Modal';
import GlassInput from '../../components/GlassInput';
import { useToast } from '../../contexts/ToastContext';

const AdminDashboard = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { addToast } = useToast();

  const handleAddStudent = (e) => {
    e.preventDefault();
    addToast('Student added successfully!', 'success');
    setIsModalOpen(false);
  };

  const stats = [
    { label: 'Total Students', value: '1,240', icon: Users, color: 'var(--color-teal)' },
    { label: 'Total Teachers', value: '85', icon: UserSquare2, color: 'var(--color-green)' },
    { label: 'Active Classes', value: '42', icon: BookOpen, color: '#f59e0b' },
    { label: 'Current Term', value: 'Term 2', icon: Calendar, color: '#8b5cf6' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Stats Grid */}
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
        {/* Recent Students */}
        <GlassCard className="delay-300 animate-slide-up">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Recent Students</h3>
            <GlassButton icon={<Plus size={16} />} onClick={() => setIsModalOpen(true)}>Add Student</GlassButton>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', color: 'var(--color-slate-400)' }}>
                  <th style={{ padding: '12px 8px', fontWeight: 500 }}>ID</th>
                  <th style={{ padding: '12px 8px', fontWeight: 500 }}>Name</th>
                  <th style={{ padding: '12px 8px', fontWeight: 500 }}>Grade</th>
                  <th style={{ padding: '12px 8px', fontWeight: 500 }}>Fee Status</th>
                </tr>
              </thead>
              <tbody>
                {mockStudents.map(student => (
                  <tr key={student.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '16px 8px' }}>{student.id}</td>
                    <td style={{ padding: '16px 8px', fontWeight: 500 }}>{student.name}</td>
                    <td style={{ padding: '16px 8px' }}>{student.grade}</td>
                    <td style={{ padding: '16px 8px' }}>
                      <span style={{ 
                        padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem',
                        background: student.feeStatus === 'Paid' ? 'rgba(125, 194, 66, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                        color: student.feeStatus === 'Paid' ? 'var(--color-green-light)' : '#fca5a5'
                      }}>
                        {student.feeStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>

        {/* Quick Actions */}
        <GlassCard className="delay-400 animate-slide-up">
          <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '20px' }}>Quick Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <GlassButton variant="secondary" icon={<FileText size={18} />} style={{ justifyContent: 'flex-start' }}>Generate Report Cards</GlassButton>
            <GlassButton variant="ghost" icon={<UserSquare2 size={18} />} style={{ justifyContent: 'flex-start', background: 'rgba(255,255,255,0.05)' }}>Manage Teachers</GlassButton>
            <GlassButton variant="ghost" icon={<BookOpen size={18} />} style={{ justifyContent: 'flex-start', background: 'rgba(255,255,255,0.05)' }}>Manage Subjects</GlassButton>
          </div>
        </GlassCard>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Student">
        <form onSubmit={handleAddStudent}>
          <GlassInput label="Full Name" placeholder="e.g. Samuel Okafor" required />
          <GlassInput label="Grade" placeholder="e.g. Grade 10" required />
          <GlassInput label="Parent Email" type="email" placeholder="parent@example.com" required />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '24px' }}>
            <GlassButton variant="ghost" type="button" onClick={() => setIsModalOpen(false)}>Cancel</GlassButton>
            <GlassButton type="submit">Save Student</GlassButton>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminDashboard;
