import React, { useState, useEffect } from 'react';

export default function TaskTracker({ program }) {
  const [selectedSubject, setSelectedSubject] = useState(program.subjects[0]?.id || '');
  const [completedTasks, setCompletedTasks] = useState(() => {
    const saved = localStorage.getItem(`taskProgress_${selectedSubject}`);
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });
  const [showCertificatePreview, setShowCertificatePreview] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(`taskProgress_${selectedSubject}`);
    setCompletedTasks(saved ? new Set(JSON.parse(saved)) : new Set());
  }, [selectedSubject]);

  useEffect(() => {
    localStorage.setItem(`taskProgress_${selectedSubject}`, JSON.stringify([...completedTasks]));
  }, [completedTasks, selectedSubject]);

  function toggleTask(taskId) {
    const updated = new Set(completedTasks);
    if (updated.has(taskId)) updated.delete(taskId);
    else updated.add(taskId);
    setCompletedTasks(updated);
  }

  const subject = program.subjects.find(s => s.id === selectedSubject);
  if (!subject) return null;

  const allTasks = subject.topics.flatMap(topic =>
    topic.practicalTasks.map((task, i) => ({
      id: `${topic.id}-${i}`,
      topicName: topic.name,
      task,
      topicColor: subject.color,
      estimateTime: '2-3 hours'
    }))
  );

  const completionPercent = allTasks.length > 0 ? Math.round((completedTasks.size / allTasks.length) * 100) : 0;

  return (
    <div style={{ marginTop: 30 }}>
      <h2 style={{ color: '#ebe7df', marginBottom: 20 }}>✓ Task Tracker & Learning Progress</h2>

      {/* Subject Selector */}
      <div style={{ marginBottom: 25 }}>
        <label style={{ color: '#b8b3a8', fontSize: 14, fontWeight: 600, display: 'block', marginBottom: 10 }}>
          SELECT SUBJECT:
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
          {program.subjects.map(s => (
            <button
              key={s.id}
              onClick={() => setSelectedSubject(s.id)}
              style={{
                padding: '12px 16px',
                background: selectedSubject === s.id ? s.color : '#0f0f0f',
                color: selectedSubject === s.id ? '#000' : '#ebe7df',
                border: `2px solid ${s.color}`,
                borderRadius: 8,
                cursor: 'pointer',
                fontWeight: 600,
                transition: 'all 0.2s ease'
              }}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      {/* Progress Overview */}
      <div style={{
        background: '#0f0f0f',
        padding: 20,
        borderRadius: 10,
        marginBottom: 25,
        borderLeft: `4px solid ${subject.color}`
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 15 }}>
          <div>
            <div style={{ color: '#999', fontSize: 12, fontWeight: 600, marginBottom: 5 }}>PROGRESS</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: subject.color }}>
              {completionPercent}%
            </div>
          </div>
          <div>
            <div style={{ color: '#999', fontSize: 12, fontWeight: 600, marginBottom: 5 }}>TASKS COMPLETED</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: '#10b981' }}>
              {completedTasks.size} / {allTasks.length}
            </div>
          </div>
          <div>
            <div style={{ color: '#999', fontSize: 12, fontWeight: 600, marginBottom: 5 }}>TOTAL TIME</div>
            <div style={{ fontSize: 18, color: '#7ab8e8', marginTop: 5 }}>
              ~{allTasks.length * 2.5} hours
            </div>
            <div style={{ color: '#999', fontSize: 11, marginTop: 3 }}>estimated</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div style={{ marginTop: 15, background: '#161616', borderRadius: 8, height: 10, overflow: 'hidden' }}>
          <div style={{
            height: '100%',
            background: `linear-gradient(90deg, ${subject.color}, #10b981)`,
            width: `${completionPercent}%`,
            transition: 'width 0.3s ease'
          }}></div>
        </div>
      </div>

      {/* Task Completion Status */}
      {completionPercent === 100 && (
        <div style={{
          background: '#0a3d1f',
          border: '2px solid #10b981',
          padding: 15,
          borderRadius: 8,
          marginBottom: 25,
          color: '#10b981'
        }}>
          <strong>🎉 Congratulations!</strong> You've completed all tasks for {subject.name}!
          <button
            onClick={() => setShowCertificatePreview(!showCertificatePreview)}
            style={{
              display: 'block',
              marginTop: 10,
              padding: '8px 16px',
              background: '#10b981',
              color: '#000',
              border: 'none',
              borderRadius: 6,
              cursor: 'pointer',
              fontWeight: 600
            }}
          >
            {showCertificatePreview ? 'Hide' : 'View'} Completion Certificate
          </button>
        </div>
      )}

      {/* Certificate Preview */}
      {showCertificatePreview && completionPercent === 100 && (
        <div style={{
          background: '#1a1a1a',
          border: '3px solid #f4d03f',
          padding: 30,
          borderRadius: 10,
          marginBottom: 25,
          textAlign: 'center'
        }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>🏆</div>
          <h3 style={{ color: '#f4d03f', margin: 0, marginBottom: 10 }}>COMPLETION CERTIFICATE</h3>
          <p style={{ color: '#999', margin: 0, marginBottom: 20 }}>Abroad Education Institute</p>
          <div style={{ borderTop: '1px solid #333', borderBottom: '1px solid #333', padding: '20px 0', margin: '20px 0' }}>
            <p style={{ color: '#ebe7df', fontSize: 14, margin: '5px 0' }}>
              This certifies that you have successfully completed all assigned tasks for
            </p>
            <p style={{ color: subject.color, fontSize: 18, fontWeight: 700, margin: '10px 0' }}>
              {subject.name}
            </p>
            <p style={{ color: '#999', fontSize: 12, margin: '15px 0 0 0' }}>
              Issued on {new Date().toLocaleDateString()} • Valid with Global Education Standards
            </p>
          </div>
          <div style={{ color: '#999', fontSize: 11 }}>
            This certificate recognizes completion of practical learning tasks aligned with industry standards.
          </div>
        </div>
      )}

      {/* Tasks List */}
      <h3 style={{ color: '#ebe7df', marginBottom: 15 }}>📋 All Tasks by Topic</h3>
      <div style={{ display: 'grid', gap: 15 }}>
        {subject.topics.map((topic, topicIdx) => {
          const topicTasks = allTasks.filter(t => t.topicName === topic.name);
          const topicCompleted = topicTasks.filter(t => completedTasks.has(t.id)).length;

          return (
            <div key={topic.id} style={{
              background: '#0f0f0f',
              border: `2px solid ${subject.color}`,
              borderRadius: 10,
              overflow: 'hidden'
            }}>
              {/* Topic Header */}
              <div style={{
                background: subject.color,
                color: '#000',
                padding: 15,
                fontWeight: 700,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span>{topic.name}</span>
                <span style={{ fontSize: 12, opacity: 0.8 }}>
                  {topicCompleted}/{topicTasks.length} tasks
                </span>
              </div>

              {/* Tasks */}
              <div style={{ padding: 15 }}>
                {topicTasks.map(taskItem => (
                  <div
                    key={taskItem.id}
                    style={{
                      display: 'flex',
                      alignItems: 'start',
                      gap: 12,
                      padding: 12,
                      background: '#161616',
                      borderRadius: 6,
                      marginBottom: 10,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                    onClick={() => toggleTask(taskItem.id)}
                  >
                    <input
                      type="checkbox"
                      checked={completedTasks.has(taskItem.id)}
                      onChange={() => toggleTask(taskItem.id)}
                      style={{
                        width: 20,
                        height: 20,
                        marginTop: 2,
                        cursor: 'pointer',
                        accentColor: subject.color
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{
                        color: '#ebe7df',
                        textDecoration: completedTasks.has(taskItem.id) ? 'line-through' : 'none',
                        opacity: completedTasks.has(taskItem.id) ? 0.6 : 1,
                        transition: 'all 0.2s ease'
                      }}>
                        {taskItem.task}
                      </div>
                      <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>
                        ⏱️ {taskItem.estimateTime}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Export Info */}
      <div style={{
        marginTop: 30,
        padding: 15,
        background: '#0f0f0f',
        borderRadius: 8,
        borderLeft: '4px solid #7ab8e8'
      }}>
        <strong style={{ color: '#ebe7df' }}>💡 Tip:</strong>
        <p style={{ color: '#b8b3a8', margin: '8px 0 0 0', fontSize: 13 }}>
          Mark tasks as complete as you work through them. Your progress is saved automatically.
          When you're done, use the "Download Curriculum PDF" button to get a detailed report with your completion certificate.
        </p>
      </div>
    </div>
  );
}
