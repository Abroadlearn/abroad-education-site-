import React, { useState } from 'react';

export default function CourseRoadmap({ program }) {
  const [expandedTopic, setExpandedTopic] = useState(null);

  return (
    <div style={{ marginBottom: 40 }}>
      <h2 style={{ color: '#00d4ff', marginBottom: 40, fontSize: 32 }}>
        🗺️ Your Learning Roadmap
      </h2>

      <div style={{ display: 'grid', gap: 30 }}>
        {program.subjects.map((subject, subjectIdx) => (
          <div key={subject.id}>
            {/* Subject Header */}
            <div style={{
              padding: 20,
              background: 'linear-gradient(135deg, #1a1f3a 0%, #16213e 100%)',
              borderRadius: 12,
              border: '3px solid #00d4ff',
              marginBottom: 20
            }}>
              <h3 style={{ color: '#00d4ff', margin: 0, fontSize: 24 }}>
                {subjectIdx + 1}. {subject.name}
              </h3>
              <p style={{ color: '#b0bec5', margin: '10px 0 0 0', fontSize: 14 }}>
                {subject.careerRoles.join(' • ')}
              </p>
            </div>

            {/* Topic Flow */}
            <div style={{ position: 'relative', paddingLeft: 30 }}>
              {subject.topics.map((topic, topicIdx) => (
                <div key={topic.id} style={{ marginBottom: 30, position: 'relative' }}>
                  {/* Vertical Line */}
                  {topicIdx < subject.topics.length - 1 && (
                    <div style={{
                      position: 'absolute',
                      left: '-15px',
                      top: 60,
                      width: 2,
                      height: 80,
                      background: 'linear-gradient(180deg, #00d4ff 0%, transparent 100%)',
                    }} />
                  )}

                  {/* Topic Node */}
                  <div
                    onClick={() => setExpandedTopic(expandedTopic === topic.id ? null : topic.id)}
                    style={{
                      padding: 20,
                      background: '#1a1f3a',
                      border: '2px solid #00d4ff',
                      borderRadius: 10,
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      position: 'relative'
                    }}
                  >
                    {/* Duration Badge */}
                    <div style={{
                      position: 'absolute',
                      top: -15,
                      right: 20,
                      background: '#00d4ff',
                      color: '#000',
                      padding: '5px 15px',
                      borderRadius: 20,
                      fontSize: 12,
                      fontWeight: 700
                    }}>
                      {topic.duration}
                    </div>

                    {/* Topic Title */}
                    <h4 style={{ color: '#00d4ff', margin: '0 0 10px 0', fontSize: 18 }}>
                      {topicIdx + 1}. {topic.name}
                      <span style={{ fontSize: 20, marginLeft: 10 }}>
                        {expandedTopic === topic.id ? '▼' : '▶'}
                      </span>
                    </h4>

                    {/* Subtopics Preview */}
                    <div style={{ color: '#b0bec5', fontSize: 13, marginBottom: 10 }}>
                      {topic.subtopics.slice(0, 3).map(st => (
                        <span key={st} style={{
                          display: 'inline-block',
                          background: 'rgba(0, 212, 255, 0.1)',
                          border: '1px solid #00d4ff',
                          padding: '4px 12px',
                          borderRadius: 20,
                          marginRight: 8,
                          marginBottom: 8,
                          fontSize: 12
                        }}>
                          {st}
                        </span>
                      ))}
                      {topic.subtopics.length > 3 && (
                        <span style={{ color: '#999', fontSize: 12 }}>
                          +{topic.subtopics.length - 3} more
                        </span>
                      )}
                    </div>

                    {/* Learning Outcome Summary */}
                    <div style={{ color: '#e8eaf6', fontSize: 13, fontWeight: 500 }}>
                      You'll learn: {topic.learningOutcomes[0]}
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {expandedTopic === topic.id && (
                    <div style={{
                      marginTop: 15,
                      padding: 20,
                      background: '#0f1629',
                      border: '1px solid #00d4ff',
                      borderRadius: 10,
                      borderTop: 'none'
                    }}>
                      <h5 style={{ color: '#00d4ff', marginTop: 0, marginBottom: 10 }}>
                        📚 All Subtopics
                      </h5>
                      <div style={{ marginBottom: 20 }}>
                        {topic.subtopics.map(st => (
                          <div key={st} style={{
                            padding: '8px 0',
                            color: '#e8eaf6',
                            fontSize: 13,
                            borderBottom: '1px solid #333',
                            paddingLeft: 20,
                            position: 'relative'
                          }}>
                            <span style={{ position: 'absolute', left: 0 }}>▪</span>
                            {st}
                          </div>
                        ))}
                      </div>

                      <h5 style={{ color: '#00d4ff', margin: '20px 0 10px 0' }}>
                        🎯 Learning Outcomes
                      </h5>
                      <ul style={{ margin: 0, paddingLeft: 20, color: '#b0bec5', fontSize: 13 }}>
                        {topic.learningOutcomes.map(outcome => (
                          <li key={outcome} style={{ marginBottom: 8 }}>
                            {outcome}
                          </li>
                        ))}
                      </ul>

                      <h5 style={{ color: '#00d4ff', margin: '20px 0 10px 0' }}>
                        ✓ Practical Tasks ({topic.practicalTasks.length})
                      </h5>
                      <ol style={{ margin: 0, paddingLeft: 20, color: '#b0bec5', fontSize: 13 }}>
                        {topic.practicalTasks.map((task, i) => (
                          <li key={i} style={{ marginBottom: 6 }}>
                            {task}
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Subject Completion Info */}
            <div style={{
              marginTop: 30,
              padding: 15,
              background: 'rgba(0, 212, 255, 0.1)',
              border: '1px solid #00d4ff',
              borderRadius: 8,
              color: '#e8eaf6',
              fontSize: 13
            }}>
              <strong>📊 Subject Overview:</strong>
              <p style={{ margin: '8px 0 0 0', color: '#b0bec5' }}>
                {subject.topics.length} topics • {subject.topics.reduce((sum, t) => sum + t.practicalTasks.length, 0)} tasks • {subject.careerRoles.length} career roles
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div style={{
        marginTop: 60,
        padding: 30,
        background: '#0f1629',
        border: '1px solid #333',
        borderRadius: 12
      }}>
        <h3 style={{ color: '#e8eaf6', marginTop: 0, fontSize: 16 }}>
          📖 How to Use This Roadmap
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20, color: '#b0bec5', fontSize: 13 }}>
          <div>
            <div style={{ color: '#00d4ff', fontWeight: 600, marginBottom: 8 }}>1️⃣ Start Here</div>
            <p style={{ margin: 0 }}>
              Topics flow from top to bottom. Begin with the first topic and work your way down.
            </p>
          </div>
          <div>
            <div style={{ color: '#00d4ff', fontWeight: 600, marginBottom: 8 }}>2️⃣ Click to Expand</div>
            <p style={{ margin: 0 }}>
              Click any topic card to see detailed subtopics, learning outcomes, and practical tasks.
            </p>
          </div>
          <div>
            <div style={{ color: '#00d4ff', fontWeight: 600, marginBottom: 8 }}>3️⃣ Complete Tasks</div>
            <p style={{ margin: 0 }}>
              Track your progress in the "Progress" tab. Complete all practical tasks for each topic.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
