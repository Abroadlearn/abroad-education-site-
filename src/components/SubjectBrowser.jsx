import React, { useState } from 'react';

export default function SubjectBrowser({ program }) {
  const [expandedSubject, setExpandedSubject] = useState(null);
  const [selectedTopics, setSelectedTopics] = useState(new Set());

  function toggleTopic(topicId) {
    const updated = new Set(selectedTopics);
    if (updated.has(topicId)) updated.delete(topicId);
    else updated.add(topicId);
    setSelectedTopics(updated);
  }

  return (
    <div style={{ marginTop: 30 }}>
      <h2 style={{ color: '#ebe7df', marginBottom: 20 }}>📚 Curriculum by Subject</h2>
      
      <div style={{ display: 'grid', gap: 20 }}>
        {program.subjects.map(subject => (
          <div key={subject.id} style={{
            background: '#0f0f0f',
            border: `3px solid ${subject.color}`,
            borderRadius: 10,
            padding: 20,
            cursor: 'pointer'
          }} onClick={() => setExpandedSubject(expandedSubject === subject.id ? null : subject.id)}>
            
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 15 }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ color: subject.color, margin: '0 0 8px 0', fontSize: 20 }}>{subject.name}</h3>
                <p style={{ color: '#b8b3a8', margin: '0 0 12px 0', fontSize: 14 }}>{subject.description}</p>
              </div>
              <span style={{ fontSize: 24, color: '#999' }}>{expandedSubject === subject.id ? '▼' : '▶'}</span>
            </div>

            {/* Career & Market Info */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 15, marginBottom: 15, paddingBottom: 15, borderBottom: '1px solid #222' }}>
              <div>
                <div style={{ color: '#7ab8e8', fontSize: 12, fontWeight: 700 }}>CAREER ROLES</div>
                <div style={{ color: '#d4cfbe', fontSize: 13, marginTop: 5 }}>
                  {subject.careerRoles.join(' • ')}
                </div>
              </div>
              <div>
                <div style={{ color: '#7ab8e8', fontSize: 12, fontWeight: 700 }}>SALARY & MARKET</div>
                <div style={{ color: '#10b981', fontSize: 13, marginTop: 5 }}>
                  {subject.averageSalary}<br/><span style={{ color: '#999' }}>{subject.jobMarket}</span>
                </div>
              </div>
            </div>

            {/* Topics - Expanded */}
            {expandedSubject === subject.id && (
              <div style={{ marginTop: 20, paddingTop: 20, borderTop: '1px solid #222' }}>
                <h4 style={{ color: '#ebe7df', marginBottom: 15 }}>📖 Topics Covered</h4>
                {subject.topics.map(topic => (
                  <div key={topic.id} style={{
                    background: '#161616',
                    padding: 15,
                    borderRadius: 8,
                    marginBottom: 12,
                    borderLeft: `4px solid ${subject.color}`
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                      <input 
                        type="checkbox" 
                        checked={selectedTopics.has(topic.id)}
                        onChange={() => toggleTopic(topic.id)}
                        style={{ width: 18, height: 18, cursor: 'pointer' }}
                      />
                      <div style={{ flex: 1 }}>
                        <div style={{ color: '#ebe7df', fontWeight: 600 }}>{topic.name}</div>
                        <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>⏱️ {topic.duration}</div>
                      </div>
                    </div>

                    <div style={{ marginLeft: 28 }}>
                      <div style={{ color: '#7ab8e8', fontSize: 12, fontWeight: 600, marginBottom: 8 }}>Subtopics</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                        {topic.subtopics.map(st => (
                          <span key={st} style={{
                            background: 'rgba(123, 184, 232, 0.15)',
                            color: '#7ab8e8',
                            padding: '4px 10px',
                            borderRadius: 4,
                            fontSize: 12
                          }}>{st}</span>
                        ))}
                      </div>

                      <div style={{ color: '#b8b3a8', fontSize: 13, marginBottom: 12 }}>
                        <strong>Learning Outcomes:</strong>
                        <ul style={{ margin: '8px 0 0 0', paddingLeft: 20, color: '#999' }}>
                          {topic.learningOutcomes.map((lo, i) => <li key={i} style={{ marginBottom: 4 }}>{lo}</li>)}
                        </ul>
                      </div>

                      <div style={{ color: '#10b981', fontSize: 13 }}>
                        <strong>✓ Practical Tasks to Complete:</strong>
                        <ul style={{ margin: '8px 0 0 0', paddingLeft: 20, color: '#b8b3a8' }}>
                          {topic.practicalTasks.map((task, i) => <li key={i} style={{ marginBottom: 4 }}>{task}</li>)}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div style={{ marginTop: 30, padding: 15, background: '#0f0f0f', borderRadius: 8, borderLeft: '4px solid #7ab8e8' }}>
        <strong style={{ color: '#ebe7df' }}>Selected Topics: {selectedTopics.size}</strong>
        <p style={{ color: '#b8b3a8', margin: '8px 0 0 0', fontSize: 13 }}>
          Check topics above to build your personalized learning plan. You'll build a curriculum roadmap at the end.
        </p>
      </div>
    </div>
  );
}
