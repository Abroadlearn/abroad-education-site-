import React, { useState } from 'react';

export default function CareerRecommendationEngine() {
  const [step, setStep] = useState(1);
  const [userProfile, setUserProfile] = useState({
    background: '',
    level: '',
    goal: '',
    industries: []
  });
  const [recommendations, setRecommendations] = useState([]);
  const [selected, setSelected] = useState(null);
  const [enrollData, setEnrollData] = useState({ email: '', startDate: '' });

  // Optimized programs dataset
  const programs = [
    {
      id: 'web-dev',
      title: 'Full Stack Web Development',
      category: 'Tech',
      level: 'Intermediate',
      duration: '6 mo',
      salary: '$70-140k',
      industries: ['Technology', 'Startups'],
      careers: ['Developer', 'Engineer']
    },
    {
      id: 'data-sci',
      title: 'Data Science & ML',
      category: 'Tech',
      level: 'Advanced',
      duration: '9 mo',
      salary: '$90-160k',
      industries: ['Technology', 'Finance'],
      careers: ['Data Scientist', 'ML Engineer']
    },
    {
      id: 'ux-design',
      title: 'UX/UI Design',
      category: 'Design',
      level: 'Intermediate',
      duration: '4 mo',
      salary: '$65-120k',
      industries: ['Technology', 'Startups'],
      careers: ['UX Designer', 'Product Designer']
    },
    {
      id: 'cybersecurity',
      title: 'Cybersecurity',
      category: 'Tech',
      level: 'Advanced',
      duration: '8 mo',
      salary: '$80-150k',
      industries: ['Technology', 'Finance'],
      careers: ['Security Analyst', 'Penetration Tester']
    },
    {
      id: 'product-mgmt',
      title: 'Product Management',
      category: 'Business',
      level: 'Intermediate',
      duration: '4 mo',
      salary: '$80-160k',
      industries: ['Technology', 'Startups'],
      careers: ['Product Manager', 'Senior PM']
    }
  ];

  function generateRecommendations() {
    const scored = programs.map(p => ({
      ...p,
      match: Math.max(
        40 +
        (userProfile.industries.some(i => p.industries.includes(i)) ? 30 : 0) +
        (userProfile.goal.toLowerCase().includes(p.title.toLowerCase()) ? 20 : 0) +
        (userProfile.level === p.level || (userProfile.level === 'Advanced' && p.level !== 'Beginner') ? 10 : 0)
      )
    }));
    
    setRecommendations(scored.sort((a, b) => b.match - a.match).slice(0, 4));
    setStep(3);
  }

  function handleEnroll(prog) {
    setSelected(prog);
    setStep(4);
  }

  function submitEnroll(e) {
    e.preventDefault();
    localStorage.setItem('enrollment', JSON.stringify({ program: selected.id, date: new Date() }));
    setEnrolled(true);
    setStep(5);
  }

  return (
    <div style={{
      background: 'linear-gradient(135deg, #0a0e27 0%, #1a1f3a 100%)',
      minHeight: '100vh',
      padding: '30px 20px',
      color: '#e8eaf6',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        {/* Header */}
        {step < 5 && (
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <h1 style={{ fontSize: 40, fontWeight: 800, background: 'linear-gradient(90deg, #00d4ff 0%, #0099cc 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', margin: 0 }}>
              🤖 Find Your Path
            </h1>
          </div>
        )}

        {/* Step 1: Profile */}
        {step === 1 && (
          <div style={{ background: '#16213e', padding: 30, borderRadius: 12, border: '1px solid #00d4ff' }}>
            <h2 style={{ color: '#00d4ff', marginTop: 0 }}>Tell Us About Yourself</h2>
            
            <div style={{ marginBottom: 20 }}>
              <label style={{ color: '#b0bec5', fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 8 }}>Background</label>
              <select value={userProfile.background} onChange={(e) => setUserProfile({ ...userProfile, background: e.target.value })} style={{ width: '100%', padding: 10, background: '#0a0e27', border: '1px solid #333', borderRadius: 6, color: '#e8eaf6', fontSize: 13 }}>
                <option value="">Select</option>
                <option value="CS">Computer Science</option>
                <option value="Engineering">Engineering</option>
                <option value="Business">Business</option>
                <option value="Design">Design</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ color: '#b0bec5', fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 8 }}>Experience Level</label>
              <div style={{ display: 'flex', gap: 10 }}>
                {['Beginner', 'Intermediate', 'Advanced'].map(l => (
                  <button key={l} onClick={() => setUserProfile({ ...userProfile, level: l })} style={{ flex: 1, padding: 10, background: userProfile.level === l ? '#00d4ff20' : '#0a0e27', border: userProfile.level === l ? '2px solid #00d4ff' : '1px solid #333', borderRadius: 6, color: userProfile.level === l ? '#00d4ff' : '#e8eaf6', cursor: 'pointer', fontWeight: 600, fontSize: 12 }}>
                    {l}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={() => { if (userProfile.background && userProfile.level) setStep(2); }} style={{ width: '100%', padding: 12, background: 'linear-gradient(90deg, #00d4ff, #0099cc)', color: '#000', border: 'none', borderRadius: 6, fontWeight: 700, cursor: 'pointer', fontSize: 14 }}>
              Continue →
            </button>
          </div>
        )}

        {/* Step 2: Preferences */}
        {step === 2 && (
          <div style={{ background: '#16213e', padding: 30, borderRadius: 12, border: '1px solid #00d4ff' }}>
            <h2 style={{ color: '#00d4ff', marginTop: 0 }}>Your Goals</h2>

            <div style={{ marginBottom: 20 }}>
              <label style={{ color: '#b0bec5', fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 8 }}>Dream Job</label>
              <input type="text" placeholder="e.g., Data Scientist" value={userProfile.goal} onChange={(e) => setUserProfile({ ...userProfile, goal: e.target.value })} style={{ width: '100%', padding: 10, background: '#0a0e27', border: '1px solid #333', borderRadius: 6, color: '#e8eaf6', fontSize: 13 }} />
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ color: '#b0bec5', fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 8 }}>Industries</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 8 }}>
                {['Technology', 'Finance', 'Healthcare', 'Startups'].map(ind => (
                  <button key={ind} onClick={() => { const curr = [...userProfile.industries]; const idx = curr.indexOf(ind); idx > -1 ? curr.splice(idx, 1) : curr.push(ind); setUserProfile({ ...userProfile, industries: curr }); }} style={{ padding: 10, background: userProfile.industries.includes(ind) ? '#00d4ff20' : '#0a0e27', border: userProfile.industries.includes(ind) ? '2px solid #00d4ff' : '1px solid #333', borderRadius: 6, color: userProfile.industries.includes(ind) ? '#00d4ff' : '#e8eaf6', cursor: 'pointer', fontWeight: 600, fontSize: 12 }}>
                    {userProfile.industries.includes(ind) ? '✓ ' : ''}{ind}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setStep(1)} style={{ flex: 1, padding: 12, background: 'transparent', color: '#00d4ff', border: '1px solid #00d4ff', borderRadius: 6, fontWeight: 700, cursor: 'pointer' }}>
                ← Back
              </button>
              <button onClick={() => { if (userProfile.goal && userProfile.industries.length > 0) generateRecommendations(); }} style={{ flex: 1, padding: 12, background: 'linear-gradient(90deg, #00d4ff, #0099cc)', color: '#000', border: 'none', borderRadius: 6, fontWeight: 700, cursor: 'pointer' }}>
                Get Matches →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Recommendations */}
        {step === 3 && (
          <div>
            <h2 style={{ color: '#00d4ff', textAlign: 'center', marginBottom: 30, fontSize: 28 }}>Your Matches</h2>
            <div style={{ display: 'grid', gap: 15 }}>
              {recommendations.map((p, i) => (
                <div key={p.id} style={{ background: '#16213e', padding: 20, borderRadius: 12, border: i === 0 ? '2px solid #00d4ff' : '1px solid #333' }}>
                  {i === 0 && <div style={{ background: '#00d4ff', color: '#000', padding: '4px 12px', borderRadius: 12, fontSize: 11, fontWeight: 700, display: 'inline-block', marginBottom: 10 }}>⭐ TOP MATCH</div>}
                  <h3 style={{ color: '#00d4ff', margin: '0 0 8px 0', fontSize: 18 }}>{p.title}</h3>
                  <div style={{ display: 'flex', gap: 15, flexWrap: 'wrap', marginBottom: 12, fontSize: 13, color: '#b0bec5' }}>
                    <span>⏱️ {p.duration}</span>
                    <span>💰 {p.salary}</span>
                    <span style={{ background: 'linear-gradient(90deg, #00d4ff, #0099cc)', color: '#000', padding: '2px 10px', borderRadius: 10, fontWeight: 700 }}>{p.match}%</span>
                  </div>
                  <p style={{ margin: 0, color: '#b0bec5', fontSize: 13 }}>
                    <strong style={{ color: '#e8eaf6' }}>Careers:</strong> {p.careers.join(' • ')}
                  </p>
                  <button onClick={() => handleEnroll(p)} style={{ width: '100%', padding: 10, marginTop: 15, background: i === 0 ? 'linear-gradient(90deg, #00d4ff, #0099cc)' : 'transparent', color: i === 0 ? '#000' : '#00d4ff', border: i === 0 ? 'none' : '1px solid #00d4ff', borderRadius: 6, fontWeight: 700, cursor: 'pointer', fontSize: 13 }}>
                    Enroll Now →
                  </button>
                </div>
              ))}
            </div>
            <button onClick={() => setStep(1)} style={{ width: '100%', padding: 12, marginTop: 20, background: 'transparent', color: '#00d4ff', border: '1px solid #00d4ff', borderRadius: 6, fontWeight: 700, cursor: 'pointer', fontSize: 13 }}>
              ← New Search
            </button>
          </div>
        )}

        {/* Step 4: Enroll */}
        {step === 4 && selected && (
          <div style={{ background: '#16213e', padding: 30, borderRadius: 12, border: '2px solid #00d4ff', maxWidth: 500, margin: '0 auto' }}>
            <h2 style={{ color: '#00d4ff', marginTop: 0, textAlign: 'center' }}>Enroll in {selected.title}</h2>
            <form onSubmit={submitEnroll}>
              <div style={{ marginBottom: 15 }}>
                <label style={{ color: '#b0bec5', fontSize: 12, fontWeight: 700, display: 'block', marginBottom: 6 }}>Email *</label>
                <input type="email" required placeholder="your@email.com" style={{ width: '100%', padding: 10, background: '#0a0e27', border: '1px solid #333', borderRadius: 6, color: '#e8eaf6', fontSize: 13, boxSizing: 'border-box' }} />
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ color: '#b0bec5', fontSize: 12, fontWeight: 700, display: 'block', marginBottom: 6 }}>Start Date *</label>
                <input type="date" required style={{ width: '100%', padding: 10, background: '#0a0e27', border: '1px solid #333', borderRadius: 6, color: '#e8eaf6', fontSize: 13, boxSizing: 'border-box' }} />
              </div>
              <button type="submit" style={{ width: '100%', padding: 12, background: 'linear-gradient(90deg, #00d4ff, #0099cc)', color: '#000', border: 'none', borderRadius: 6, fontWeight: 700, cursor: 'pointer', fontSize: 14 }}>
                Confirm Enrollment
              </button>
            </form>
          </div>
        )}

        {/* Step 5: Success */}
        {step === 5 && (
          <div style={{ background: '#16213e', padding: 40, borderRadius: 12, border: '2px solid #10b981', textAlign: 'center', maxWidth: 500, margin: '0 auto' }}>
            <div style={{ fontSize: 60, marginBottom: 15 }}>🎉</div>
            <h2 style={{ color: '#10b981', marginTop: 0 }}>Enrollment Complete!</h2>
            <p style={{ color: '#b0bec5' }}>Check your email for next steps. Start learning today!</p>
            <button onClick={() => { setStep(1); setUserProfile({ background: '', level: '', goal: '', industries: [] }); setSelected(null); }} style={{ padding: '10px 25px', background: 'linear-gradient(90deg, #00d4ff, #0099cc)', color: '#000', border: 'none', borderRadius: 6, fontWeight: 700, cursor: 'pointer', fontSize: 13 }}>
              Explore More
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
