import React, { useState, useEffect } from 'react';
import SubjectBrowser from '../components/SubjectBrowser';
import CareerPathMapper from '../components/CareerPathMapper';
import TaskTracker from '../components/TaskTracker';
import CourseRoadmap from '../components/CourseRoadmap';
import { generateProgramPDF } from '../utils/pdfGenerator';
import programsData from '../data/programs.json';

export default function ProgramsPage() {
  const [selectedProgram, setSelectedProgram] = useState(programsData.programs[0]?.id || '');
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [completedTasks, setCompletedTasks] = useState(new Set());
  const [activeTab, setActiveTab] = useState('roadmap');
  const [userInfo, setUserInfo] = useState({ fullName: '', email: '', phone: '' });
  const [showUserInfoModal, setShowUserInfoModal] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('allCompletedTasks');
    if (saved) setCompletedTasks(new Set(JSON.parse(saved)));
    
    const userSaved = localStorage.getItem('userInfo');
    if (userSaved) {
      setUserInfo(JSON.parse(userSaved));
      setShowUserInfoModal(false);
    }
  }, []);

  const program = programsData.programs.find(p => p.id === selectedProgram);

  const handleUserInfoSubmit = () => {
    if (!userInfo.fullName.trim() || !userInfo.email.trim()) {
      alert('Please enter name and email');
      return;
    }
    localStorage.setItem('userInfo', JSON.stringify(userInfo));
    setShowUserInfoModal(false);
  };

  const handleDownloadPDF = () => {
    if (selectedSubjects.length === 0) {
      alert('Please select at least one subject');
      return;
    }
    generateProgramPDF(program, selectedSubjects, completedTasks, userInfo.fullName, userInfo.email, userInfo.phone);
  };

  const inputStyle = {
    width: '100%',
    padding: '12px',
    background: '#0a0e27',
    border: '1px solid #333',
    borderRadius: 6,
    color: '#e8eaf6',
    fontSize: 13,
    boxSizing: 'border-box'
  };

  const btnPrimary = {
    padding: '12px 25px',
    background: 'linear-gradient(90deg, #00d4ff, #0099cc)',
    color: '#000',
    border: 'none',
    borderRadius: 6,
    fontWeight: 700,
    cursor: 'pointer',
    fontSize: 14
  };

  return (
    <div style={{ background: 'linear-gradient(135deg, #0a0e27, #1a1f3a, #16213e)', color: '#e8eaf6', minHeight: '100vh', padding: '30px 20px' }}>
      {/* User Info Modal */}
      {showUserInfoModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#1a1f3a', padding: 40, borderRadius: 12, maxWidth: 400, border: '2px solid #00d4ff' }}>
            <h2 style={{ color: '#00d4ff', marginTop: 0, fontSize: 24, textAlign: 'center' }}>🚀 Start Learning</h2>
            <p style={{ color: '#b0bec5', textAlign: 'center', marginBottom: 25, fontSize: 13 }}>Tell us about yourself</p>

            <div style={{ marginBottom: 15 }}>
              <label style={{ color: '#00d4ff', fontSize: 12, fontWeight: 700, display: 'block', marginBottom: 6 }}>Full Name *</label>
              <input
                type="text"
                placeholder="John Doe"
                value={userInfo.fullName}
                onChange={(e) => setUserInfo({ ...userInfo, fullName: e.target.value })}
                style={inputStyle}
              />
            </div>

            <div style={{ marginBottom: 15 }}>
              <label style={{ color: '#00d4ff', fontSize: 12, fontWeight: 700, display: 'block', marginBottom: 6 }}>Email *</label>
              <input
                type="email"
                placeholder="john@example.com"
                value={userInfo.email}
                onChange={(e) => setUserInfo({ ...userInfo, email: e.target.value })}
                style={inputStyle}
              />
            </div>

            <div style={{ marginBottom: 25 }}>
              <label style={{ color: '#00d4ff', fontSize: 12, fontWeight: 700, display: 'block', marginBottom: 6 }}>Phone (optional)</label>
              <input
                type="tel"
                placeholder="+1 555 123 4567"
                value={userInfo.phone}
                onChange={(e) => setUserInfo({ ...userInfo, phone: e.target.value })}
                style={inputStyle}
              />
            </div>

            <button onClick={handleUserInfoSubmit} style={{ ...btnPrimary, width: '100%' }}>
              Start Learning →
            </button>
          </div>
        </div>
      )}

      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ marginBottom: 40, textAlign: 'center' }}>
          <h1 style={{ color: '#00d4ff', fontSize: 36, margin: '0 0 12px 0', fontWeight: 800 }}>🎓 Learning Programs</h1>
          <p style={{ color: '#b0bec5', fontSize: 16, margin: 0 }}>Master skills with structured roadmaps</p>
        </div>

        {/* User Bar */}
        <div style={{ background: 'rgba(0,212,255,0.08)', padding: 15, borderRadius: 10, marginBottom: 25, display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #00d4ff', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <div style={{ color: '#999', fontSize: 11, fontWeight: 600 }}>👤 LEARNING AS</div>
            <div style={{ color: '#e8eaf6', fontSize: 14, fontWeight: 700, marginTop: 4 }}>
              {userInfo.fullName} • {userInfo.email}
            </div>
          </div>
          <button onClick={() => setShowUserInfoModal(true)} style={{ padding: '8px 16px', background: 'transparent', color: '#00d4ff', border: '1px solid #00d4ff', borderRadius: 6, cursor: 'pointer', fontSize: 12, fontWeight: 600 }}>
            Edit Profile
          </button>
        </div>

        {/* Program Selector */}
        <div style={{ marginBottom: 30 }}>
          <label style={{ color: '#b0bec5', fontSize: 11, fontWeight: 700, display: 'block', marginBottom: 10 }}>📌 SELECT PROGRAM</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
            {programsData.programs.map(p => (
              <button
                key={p.id}
                onClick={() => {
                  setSelectedProgram(p.id);
                  setSelectedSubjects([]);
                  setActiveTab('roadmap');
                }}
                style={{
                  padding: '20px',
                  background: selectedProgram === p.id ? '#00d4ff15' : '#0a0e27',
                  border: selectedProgram === p.id ? '2px solid #00d4ff' : '1px solid #333',
                  borderRadius: 10,
                  cursor: 'pointer',
                  color: '#e8eaf6',
                  textAlign: 'left'
                }}
              >
                <div style={{ fontSize: 28, marginBottom: 10 }}>{p.id === 'web-dev' ? '💻' : '📊'}</div>
                <h3 style={{ margin: '0 0 6px 0', fontSize: 15, fontWeight: 700 }}>{p.name}</h3>
                <p style={{ color: '#999', margin: 0, fontSize: 12 }}>⏱️ {p.duration}</p>
              </button>
            ))}
          </div>
        </div>

        {program && (
          <>
            {/* Tabs */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 25, borderBottom: '1px solid #333', paddingBottom: 12, overflowX: 'auto', flexWrap: 'wrap' }}>
              {[
                { id: 'roadmap', label: '🗺️ Roadmap' },
                { id: 'subjects', label: '📚 Curriculum' },
                { id: 'careers', label: '🚀 Careers' },
                { id: 'tasks', label: '✓ Progress' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    padding: '10px 16px',
                    background: activeTab === tab.id ? '#00d4ff15' : 'transparent',
                    border: activeTab === tab.id ? '2px solid #00d4ff' : 'none',
                    borderRadius: 6,
                    color: activeTab === tab.id ? '#00d4ff' : '#999',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: 13
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'roadmap' && <CourseRoadmap program={program} />}
            {activeTab === 'subjects' && <SubjectBrowser program={program} />}
            {activeTab === 'careers' && <CareerPathMapper program={program} />}
            {activeTab === 'tasks' && <TaskTracker program={program} />}

            {/* Download */}
            <div style={{ marginTop: 50, padding: 30, background: '#1a1f3a', borderRadius: 12, border: '2px solid #00d4ff', textAlign: 'center' }}>
              <h3 style={{ color: '#00d4ff', margin: '0 0 12px 0', fontSize: 20 }}>📥 Download Certificate</h3>
              <p style={{ color: '#b0bec5', margin: '0 0 20px 0', fontSize: 14 }}>Get PDF with roadmap, curriculum, and progress</p>
              <button onClick={handleDownloadPDF} style={btnPrimary}>
                📥 Download PDF
              </button>
            </div>

            {/* Standards */}
            <div style={{ marginTop: 30, padding: 30, background: '#0a0e27', borderRadius: 12, borderLeft: '4px solid #00d4ff' }}>
              <h3 style={{ color: '#00d4ff', marginTop: 0, fontSize: 20 }}>🏆 Global Standards</h3>
              <p style={{ color: '#b0bec5', marginBottom: 20, fontSize: 14 }}>Aligned with international best practices:</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
                {program.globalStandards.map(s => (
                  <div key={s} style={{ background: '#1a1f3a', padding: 15, borderRadius: 8, border: '1px solid #333', color: '#e8eaf6', fontWeight: 600, textAlign: 'center', fontSize: 13 }}>
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
