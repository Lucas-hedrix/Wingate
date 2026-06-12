import React from 'react';
import GlassCard from '../../components/GlassCard';
import { CalendarDays, ClipboardCheck, GraduationCap, Wallet, FileText, CheckCircle2 } from 'lucide-react';
import { mockResults, mockTimetable } from '../../utils/mockData';

const StudentDashboard = () => {
  const stats = [
    { label: 'Attendance', value: '95%', icon: ClipboardCheck, color: 'var(--color-teal)' },
    { label: 'Overall Grade', value: 'A', icon: GraduationCap, color: 'var(--color-green)' },
    { label: 'Fee Status', value: 'Paid', icon: Wallet, color: '#f59e0b' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Profile summary card */}
      <GlassCard className="animate-slide-up" style={{ display: 'flex', alignItems: 'center', gap: '24px', padding: '32px' }}>
        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--color-teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 600 }}>
          CE
        </div>
        <div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 600, marginBottom: '4px' }}>Chloe Eze</h2>
          <p style={{ color: 'var(--color-slate-400)', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span>ID: S001</span>
            <span>•</span>
            <span>Grade 10</span>
          </p>
        </div>
      </GlassCard>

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

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* Academic Results */}
        <GlassCard className="delay-300 animate-slide-up">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Recent Results</h3>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '6px 12px', borderRadius: '16px', fontSize: '0.8rem' }}>
              Term 2
            </div>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', color: 'var(--color-slate-400)' }}>
                  <th style={{ padding: '12px 8px', fontWeight: 500 }}>Subject</th>
                  <th style={{ padding: '12px 8px', fontWeight: 500 }}>Total (100)</th>
                  <th style={{ padding: '12px 8px', fontWeight: 500 }}>Grade</th>
                </tr>
              </thead>
              <tbody>
                {mockResults.map((result, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '16px 8px', fontWeight: 500 }}>{result.subject}</td>
                    <td style={{ padding: '16px 8px' }}>{result.total}</td>
                    <td style={{ padding: '16px 8px' }}>
                      <span style={{ 
                        color: result.grade === 'A' ? 'var(--color-green-light)' : 'var(--color-teal-light)',
                        fontWeight: 600
                      }}>
                        {result.grade}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>

        {/* Timetable */}
        <GlassCard className="delay-400 animate-slide-up">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <CalendarDays size={20} color="var(--color-teal)" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Today's Classes</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {mockTimetable.filter(t => t.day === 'Monday').map((session, idx) => (
              <div key={idx} style={{ 
                display: 'flex', alignItems: 'center', gap: '16px', 
                padding: '16px', background: 'rgba(255,255,255,0.02)', 
                borderRadius: '8px', borderLeft: '4px solid var(--color-teal)'
              }}>
                <div style={{ fontWeight: 600, minWidth: '80px' }}>{session.time}</div>
                <div>
                  <h4 style={{ fontWeight: 500 }}>{session.subject}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-slate-400)' }}>{session.teacher}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default StudentDashboard;
