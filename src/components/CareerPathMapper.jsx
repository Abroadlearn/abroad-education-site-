import React, { useState } from 'react';

export default function CareerPathMapper({ program }) {
  const [expandedRole, setExpandedRole] = useState(null);

  function getCareerPathsForSubject(subjectId) {
    const subject = program.subjects.find(s => s.id === subjectId);
    if (!subject || !subject.careerPathways) return [];
    return subject.careerPathways;
  }

  function calculateSalaryProgression(careerPathways) {
    if (!careerPathways) return [];
    return careerPathways.map(cp => {
      const match = cp.salary.match(/(\d+)/g);
      return match ? parseInt(match[0]) : 0;
    });
  }

  return (
    <div style={{ marginTop: 30 }}>
      <h2 style={{ color: '#ebe7df', marginBottom: 20 }}>🚀 Career Progression & Pathways</h2>

      {program.subjects.map((subject, idx) => (
        <div key={subject.id} style={{ marginBottom: 30 }}>
          <h3 style={{ color: subject.color, marginBottom: 15 }}>{subject.name} - Career Journey</h3>

          {subject.careerPathways ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
              {subject.careerPathways.map((pathway, i) => (
                <div 
                  key={i}
                  onClick={() => setExpandedRole(expandedRole === `${idx}-${i}` ? null : `${idx}-${i}`)}
                  style={{
                    background: '#0f0f0f',
                    border: `2px solid ${subject.color}`,
                    borderRadius: 10,
                    padding: 20,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {/* Level Badge */}
                  <div style={{
                    display: 'inline-block',
                    padding: '6px 12px',
                    borderRadius: 20,
                    background: subject.color,
                    color: '#000',
                    fontWeight: 700,
                    fontSize: 12,
                    marginBottom: 12
                  }}>
                    {pathway.level.toUpperCase()}
                  </div>

                  {/* Role & Timeline */}
                  <h4 style={{ color: '#ebe7df', margin: '0 0 5px 0', fontSize: 16 }}>
                    {pathway.roles[0]}
                  </h4>
                  <div style={{ color: '#999', fontSize: 13, marginBottom: 12 }}>
                    📅 {pathway.yearsExperience}
                  </div>

                  {/* Salary */}
                  <div style={{ 
                    fontSize: 18, 
                    fontWeight: 700, 
                    color: '#10b981',
                    marginBottom: 15,
                    padding: '10px 0',
                    borderBottom: `1px solid #222`,
                    borderTop: `1px solid #222`
                  }}>
                    {pathway.salary}
                  </div>

                  {/* Expandable Content */}
                  {expandedRole === `${idx}-${i}` && (
                    <div style={{ marginTop: 15, paddingTop: 15, borderTop: '1px solid #222' }}>
                      {/* Key Responsibilities */}
                      <div style={{ marginBottom: 15 }}>
                        <div style={{ color: '#7ab8e8', fontSize: 12, fontWeight: 700, marginBottom: 8 }}>KEY RESPONSIBILITIES</div>
                        <ul style={{ margin: 0, paddingLeft: 20, color: '#b8b3a8', fontSize: 13 }}>
                          {pathway.keyResponsibilities.map((r, j) => (
                            <li key={j} style={{ marginBottom: 5 }}>{r}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Required Skills */}
                      <div style={{ marginBottom: 15 }}>
                        <div style={{ color: '#7ab8e8', fontSize: 12, fontWeight: 700, marginBottom: 8 }}>REQUIRED SKILLS</div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                          {pathway.requiredSkills.map(skill => (
                            <span key={skill} style={{
                              background: 'rgba(123, 184, 232, 0.15)',
                              color: '#7ab8e8',
                              padding: '5px 12px',
                              borderRadius: 4,
                              fontSize: 12
                            }}>{skill}</span>
                          ))}
                        </div>
                      </div>

                      {/* Topics to Prioritize */}
                      <div style={{ marginBottom: 15 }}>
                        <div style={{ color: '#10b981', fontSize: 12, fontWeight: 700, marginBottom: 8 }}>TOPICS TO PRIORITIZE</div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                          {pathway.topicsToPrioritize.map(topic => (
                            <span key={topic} style={{
                              background: 'rgba(16, 185, 129, 0.15)',
                              color: '#10b981',
                              padding: '5px 12px',
                              borderRadius: 4,
                              fontSize: 12
                            }}>✓ {topic}</span>
                          ))}
                        </div>
                      </div>

                      {/* Next Level Growth */}
                      {pathway.pathToNext && (
                        <div style={{
                          background: 'rgba(139, 92, 246, 0.1)',
                          padding: 12,
                          borderRadius: 6,
                          color: '#d9c9ff',
                          fontSize: 13
                        }}>
                          <strong>📈 Path to Next Level:</strong>
                          <p style={{ margin: '8px 0 0 0' }}>{pathway.pathToNext}</p>
                        </div>
                      )}
                    </div>
                  )}

                  <div style={{ 
                    marginTop: 12, 
                    color: '#999', 
                    fontSize: 12, 
                    textAlign: 'right' 
                  }}>
                    {expandedRole === `${idx}-${i}` ? '▲ Show less' : '▼ Show more'}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ color: '#999', fontStyle: 'italic' }}>No career pathway data available</div>
          )}
        </div>
      ))}

      {/* Salary Progression Indicator */}
      <div style={{ marginTop: 30, padding: 20, background: '#0f0f0f', borderRadius: 10 }}>
        <h3 style={{ color: '#ebe7df', marginBottom: 15 }}>💰 Typical Salary Progression</h3>
        <p style={{ color: '#b8b3a8', fontSize: 13, marginBottom: 15 }}>
          Salaries vary by location, company, and experience. These are global market averages.
        </p>
        {program.subjects.map((subject, idx) => {
          const salaries = calculateSalaryProgression(subject.careerPathways);
          return salaries.length > 0 && (
            <div key={subject.id} style={{ marginBottom: 20 }}>
              <div style={{ color: '#ebe7df', fontWeight: 600, marginBottom: 10 }}>{subject.name}</div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 15, height: 150 }}>
                {salaries.map((salary, i) => {
                  const maxSalary = Math.max(...salaries);
                  const height = (salary / maxSalary) * 120;
                  return (
                    <div key={i} style={{ flex: 1 }}>
                      <div style={{
                        background: subject.color,
                        height: height,
                        borderRadius: '8px 8px 0 0',
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'center',
                        paddingBottom: 8
                      }}>
                        <span style={{ color: '#000', fontSize: 11, fontWeight: 700 }}>
                          ${(salary / 1000).toFixed(0)}k
                        </span>
                      </div>
                      <div style={{ color: '#999', fontSize: 12, marginTop: 8, textAlign: 'center' }}>
                        Level {i + 1}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
