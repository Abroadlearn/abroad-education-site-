export async function generateProgramPDF(program, selectedSubjects, completedTasks, fullName = 'Learner', email = '', phone = '') {
  // Dynamically import jsPDF to avoid bundling issues
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  let yPosition = 10;

  // Helper functions
  const addLine = (space = 2) => { yPosition += space; };
  const checkNewPage = (needed = 10) => {
    if (yPosition > pageHeight - needed) {
      doc.addPage();
      yPosition = 10;
    }
  };

  // ========== HEADER WITH LOGO & BRANDING ==========
  doc.setFillColor(15, 15, 15); // Dark background
  doc.rect(0, 0, pageWidth, 25, 'F');

  // Logo placeholder (you can replace with actual logo)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(235, 231, 223);
  doc.text('🌍 ABROAD EDUCATION', 10, 15);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(184, 179, 168);
  doc.text('Global Career Learning Institute', pageWidth - 40, 18);

  yPosition = 28;

  // ========== TITLE ==========
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(235, 231, 223);
  doc.text('LEARNING CURRICULUM & CAREER ROADMAP', 10, yPosition);
  yPosition += 8;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(184, 179, 168);
  doc.text(`Prepared for: ${fullName}`, 10, yPosition);
  yPosition += 5;
  if (email) {
    doc.text(`Email: ${email}`, 10, yPosition);
    yPosition += 5;
  }
  if (phone) {
    doc.text(`Phone: ${phone}`, 10, yPosition);
    yPosition += 5;
  }
  yPosition += 6;
  doc.text(`Generated: ${new Date().toLocaleDateString()} | Valid with Global Education Standards`, 10, yPosition);
  addLine(8);

  // ========== SECTION: PROGRAM OVERVIEW ==========
  checkNewPage(20);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(122, 184, 232);
  doc.text('📚 PROGRAM OVERVIEW', 10, yPosition);
  addLine(6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(235, 231, 223);
  doc.text(`Program: ${program.name}`, 10, yPosition);
  addLine(5);

  doc.setTextColor(184, 179, 168);
  doc.setFontSize(9);
  doc.text('Program Description:', 10, yPosition);
  addLine(4);
  const descLines = doc.splitTextToSize(
    'This comprehensive program provides industry-aligned training combining theoretical knowledge with practical implementation skills. Topics cover both fundamental concepts and advanced techniques required for professional success.',
    pageWidth - 20
  );
  doc.text(descLines, 10, yPosition);
  yPosition += descLines.length * 4 + 5;

  // ========== SECTION: SELECTED SUBJECTS & TOPICS ==========
  checkNewPage(30);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(16, 185, 129);
  doc.text('✓ CURRICULUM PLAN', 10, yPosition);
  addLine(6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);

  selectedSubjects.forEach((subjectId, subjectIdx) => {
    const subject = program.subjects.find(s => s.id === subjectId);
    if (!subject) return;

    checkNewPage(15);

    // Subject header
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(235, 231, 223);
    doc.text(`${subjectIdx + 1}. ${subject.name}`, 10, yPosition);
    addLine(4);

    // Subject info
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(184, 179, 168);
    doc.text(`Career Roles: ${subject.careerRoles.join(', ')}`, 10, yPosition);
    addLine(4);
    doc.text(`Salary Range: ${subject.averageSalary}`, 10, yPosition);
    addLine(4);

    // Topics for this subject
    doc.setTextColor(122, 184, 232);
    doc.text('Topics:', 12, yPosition);
    addLine(3);

    subject.topics.forEach(topic => {
      checkNewPage(10);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(235, 231, 223);
      doc.setFontSize(9);
      doc.text(`• ${topic.name} (${topic.duration})`, 14, yPosition);
      addLine(3);

      // Subtopics
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(184, 179, 168);
      const subtopicText = doc.splitTextToSize(
        `Covers: ${topic.subtopics.join(', ')}`,
        pageWidth - 24
      );
      doc.text(subtopicText, 14, yPosition);
      yPosition += subtopicText.length * 3 + 2;

      // Learning outcomes (briefly)
      doc.setTextColor(122, 184, 232);
      doc.text('Learning Outcomes:', 14, yPosition);
      addLine(3);
      doc.setTextColor(184, 179, 168);
      topic.learningOutcomes.slice(0, 3).forEach(outcome => {
        doc.text(`◦ ${outcome}`, 16, yPosition);
        addLine(3);
      });
      if (topic.learningOutcomes.length > 3) {
        doc.text(`◦ +${topic.learningOutcomes.length - 3} more outcomes`, 16, yPosition);
        addLine(3);
      }
    });

    addLine(3);
  });

  // ========== SECTION: CAREER PATHWAYS ==========
  checkNewPage(30);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(122, 184, 232);
  doc.text('🚀 CAREER PROGRESSION ROADMAP', 10, yPosition);
  addLine(6);

  selectedSubjects.forEach(subjectId => {
    const subject = program.subjects.find(s => s.id === subjectId);
    if (!subject || !subject.careerPathways) return;

    checkNewPage(20);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(235, 231, 223);
    doc.text(`${subject.name}`, 10, yPosition);
    addLine(5);

    doc.setFont('helvetica', 'normal');
    subject.careerPathways.forEach((pathway, idx) => {
      checkNewPage(15);
      doc.setFontSize(9);
      doc.setTextColor(235, 231, 223);
      doc.text(`${pathway.level.toUpperCase()} - ${pathway.roles[0]}`, 12, yPosition);
      addLine(4);

      doc.setFontSize(8);
      doc.setTextColor(184, 179, 168);
      doc.text(`Experience: ${pathway.yearsExperience}`, 14, yPosition);
      addLine(3);
      doc.text(`Salary: ${pathway.salary}`, 14, yPosition);
      addLine(3);

      // Required skills
      doc.setTextColor(122, 184, 232);
      doc.text(`Key Skills: ${pathway.requiredSkills.slice(0, 4).join(', ')}${pathway.requiredSkills.length > 4 ? '...' : ''}`, 14, yPosition);
      addLine(4);
    });

    addLine(3);
  });

  // ========== SECTION: PRACTICAL TASKS & ASSIGNMENTS ==========
  checkNewPage(30);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(16, 185, 129);
  doc.text('✓ PRACTICAL ASSIGNMENTS & TASKS', 10, yPosition);
  addLine(6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);

  let taskCount = 0;
  selectedSubjects.forEach(subjectId => {
    const subject = program.subjects.find(s => s.id === subjectId);
    if (!subject) return;

    subject.topics.forEach(topic => {
      topic.practicalTasks.forEach((task, idx) => {
        checkNewPage(8);
        taskCount++;

        const isCompleted = completedTasks.has(`${topic.id}-${idx}`);
        if (isCompleted) {
          doc.setTextColor(16, 185, 129);
        } else {
          doc.setTextColor(184, 179, 168);
        }

        const marker = isCompleted ? '✓' : '○';
        const taskText = doc.splitTextToSize(`${marker} ${task}`, pageWidth - 24);
        doc.text(taskText, 12, yPosition);
        yPosition += taskText.length * 4 + 2;

        if (isCompleted) {
          doc.setTextColor(16, 185, 129);
          doc.setFontSize(7);
          doc.text(`[COMPLETED]`, pageWidth - 30, yPosition - 6);
        }
      });
    });
  });

  // ========== SECTION: GLOBAL STANDARDS & CERTIFICATIONS ==========
  checkNewPage(30);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(122, 184, 232);
  doc.text('🏆 GLOBAL EDUCATION STANDARDS & ALIGNMENT', 10, yPosition);
  addLine(6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(184, 179, 168);

  const standards = [
    { name: 'ISO/IEC 27001', desc: 'Information Security Management System' },
    { name: 'GDPR', desc: 'Data Privacy & Protection Compliance' },
    { name: 'W3C Web Standards', desc: 'Web Development Best Practices' },
    { name: 'WCAG 2.1', desc: 'Web Accessibility Guidelines' },
    { name: 'ABET Accreditation', desc: 'Engineering & Computing Standards' },
    { name: 'CRISP-DM', desc: 'Cross-Industry Standard Process for Data Mining' },
    { name: 'Bologna Process', desc: 'European Higher Education Standardization' }
  ];

  standards.forEach((std, idx) => {
    checkNewPage(6);
    doc.setTextColor(235, 231, 223);
    doc.text(`• ${std.name}`, 12, yPosition);
    doc.setTextColor(184, 179, 168);
    doc.text(std.desc, 16, yPosition + 3);
    addLine(6);
  });

  // ========== SECTION: COMPLETION SUMMARY ==========
  checkNewPage(20);
  doc.setFillColor(15, 15, 15);
  doc.rect(8, yPosition - 2, pageWidth - 16, 40, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(16, 185, 129);
  doc.text('COMPLETION SUMMARY', 12, yPosition + 5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(235, 231, 223);
  yPosition += 12;

  const totalTopics = selectedSubjects.reduce((sum, sid) => {
    return sum + (program.subjects.find(s => s.id === sid)?.topics.length || 0);
  }, 0);

  doc.text(`Total Topics Covered: ${totalTopics}`, 12, yPosition);
  yPosition += 5;
  doc.text(`Total Practical Tasks: ${taskCount}`, 12, yPosition);
  yPosition += 5;
  doc.text(`Estimated Learning Time: ~${taskCount * 2.5} hours`, 12, yPosition);
  yPosition += 5;
  doc.text(`Completion Status: ${Math.round((completedTasks.size / taskCount) * 100)}% Complete`, 12, yPosition);

  // ========== FOOTER ==========
  yPosition = pageHeight - 15;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(153, 153, 153);
  doc.text('© Abroad Education Institute | Global Career Learning Platform', pageWidth / 2, yPosition, { align: 'center' });
  doc.text('This curriculum is aligned with international education standards and best practices.', pageWidth / 2, yPosition + 4, { align: 'center' });

  // Save the PDF
  doc.save(`${learnerName}_Curriculum_${new Date().getFullYear()}.pdf`);
}
