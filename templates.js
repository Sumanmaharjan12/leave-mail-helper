const EMAIL_TEMPLATES = [ {
  id: 'casual',
  name: 'Casual Leave',
  type: 'Casual Leave',
  subject: 'Casual Leave Request - {name} ({from_date} to {to_date})',
  body: 'Dear {manager},\n\nI am writing to request casual leave from {from_date} to {to_date} ({total_days} days) due to {reason}.\n\nDuring my absence, I will ensure my tasks are up to date or handed over. I plan to resume work on {resume_date}.\n\n{closing},\n{signature}'
},
{
  id: 'sick',
  name: 'Sick Leave',
  type: 'Sick Leave',
  subject: 'Sick Leave Notification - {name} ({from_date})',
  body: 'Dear {manager},\n\nPlease accept this email as formal notification that I am unwell and will be unable to attend work from {from_date} to {to_date} due to {reason}.\n\nI will resume work on {resume_date}. For urgent matters, you may reach me via phone.\n\n{closing},\n{signature}'
},
{
  id: 'emergency',
  name: 'Emergency Leave',
  type: 'Emergency Leave',
  subject: 'Urgent Leave Request - {name} ({from_date})',
  body: 'Dear {manager},\n\nDue to an urgent family emergency ({reason}), I need to take unexpected leave starting {from_date} through {to_date}.\n\nI will keep you updated and return to work on {resume_date}.\n\n{closing},\n{signature}'
},
{
  id: 'annual',
  name: 'Annual Leave',
  type: 'Annual Leave',
  subject: 'Annual Leave Request - {name} ({from_date} to {to_date})',
  body: 'Dear {manager},\n\nI am writing to formally request annual leave from {from_date} to {to_date} ({total_days} days) for planned personal time and rest.\n\nMy pending responsibilities will be handed over prior to my departure. I will resume work on {resume_date}.\n\n{closing},\n{signature}'
},
{
  id: 'half_day',
  name: 'Half-Day Leave',
  type: 'Casual Leave',
  subject: 'Half-Day Leave Request - {name} ({from_date})',
  body: 'Dear {manager},\n\nI would like to request a half-day leave on {from_date} due to {reason}.\n\nI will resume work on {resume_date}.\n\n{closing},\n{signature}'
},
{
  id: 'medical_appointment',
  name: 'Medical Appointment',
  type: 'Sick Leave',
  subject: 'Medical Appointment Leave - {name} ({from_date})',
  body: 'Dear {manager},\n\nI am writing to inform you that I have a scheduled medical appointment on {from_date} due to {reason} and will need time off.\n\nI will resume work on {resume_date}.\n\n{closing},\n{signature}'
},
{
  id: 'wedding',
  name: 'Wedding / Family Function',
  type: 'Casual Leave',
  subject: 'Leave Request: Family Function - {name} ({from_date} to {to_date})',
  body: 'Dear {manager},\n\nI am requesting leave from {from_date} to {to_date} ({total_days} days) to attend a family function / wedding ({reason}).\n\nI will resume work on {resume_date}.\n\n{closing},\n{signature}'
},
{
  id: 'bereavement',
  name: 'Bereavement Leave',
  type: 'Emergency Leave',
  subject: 'Bereavement Leave Notice - {name}',
  body: 'Dear {manager},\n\nPlease accept this notification that I require bereavement leave from {from_date} to {to_date} due to {reason}.\n\nI will keep you updated and resume work on {resume_date}.\n\n{closing},\n{signature}'
},
{
  id: 'wfh',
  name: 'Work From Home',
  type: 'Work From Home',
  subject: 'Work From Home Request - {name} ({from_date})',
  body: 'Dear {manager},\n\nI would like to request permission to work from home from {from_date} to {to_date} due to {reason}.\n\nI will be fully reachable via email and chat during work hours.\n\n{closing},\n{signature}'
},
{
  id: 'extension',
  name: 'Leave Extension',
  type: 'Casual Leave',
  subject: 'Leave Extension Request - {name}',
  body: 'Dear {manager},\n\nDue to {reason}, I am writing to request an extension of my current leave through {to_date}.\n\nI plan to resume work on {resume_date}. Thank you for your understanding.\n\n{closing},\n{signature}'
}];

document.addEventListener('DOMContentLoaded', () => {
  initTemplatesModule();
});

function initTemplatesModule() {
  renderTemplatesUI();
  setupTemplateListeners();
  // Preselect casual template on first load if preview is empty or default
  const subjectInput = document.getElementById('email-subject');
  if (subjectInput && !subjectInput.value) {
    applyTemplate('casual');
  }
}

function renderTemplatesUI() {
  const composeInputsCol = document.querySelector('.compose-inputs-col');
  if (!composeInputsCol) return;
  
  let container = document.getElementById('templates-section-card');
  if (!container) {
    container = document.createElement('div');
    container.id = 'templates-section-card';
    container.className = 'card';
    container.innerHTML = `
      <h2>Ready-Made Email Templates</h2>
      <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 8px;">Click any template to instantly populate your email preview:</p>
      <div id="templates-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 8px; margin-bottom: 12px;"></div>
      
      <hr class="divider" style="border: none; border-top: 1px solid var(--border-color); margin: 10px 0;">
      <h3 style="font-size: 1rem; font-weight: 600; margin-bottom: 6px;">My Custom Saved Templates</h3>
      <div id="custom-templates-grid" style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px;"></div>
      <div style="display: flex; gap: 8px;">
        <input type="text" id="save-template-name-input" placeholder="My template name...">
        <button id="save-current-template-btn" class="secondary-btn" style="white-space: nowrap;">💾 Save as my template</button>
      </div>
    `;
    // Insert before recipients or at the end of inputs column
    composeInputsCol.insertBefore(container, composeInputsCol.children[2]);
  }

  const grid = document.getElementById('templates-grid');
  if (grid) {
    grid.innerHTML = '';
    EMAIL_TEMPLATES.forEach(tpl => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'secondary-btn';
      btn.style.cssText = 'text-align: left; font-size: 0.85rem; padding: 8px 10px; justify-content: flex-start;';
      btn.textContent = tpl.name;
      btn.addEventListener('click', () => applyTemplate(tpl.id));
      grid.appendChild(btn);
    });
  }

  renderCustomTemplates();
}

function applyTemplate(templateId) {
  let tpl = EMAIL_TEMPLATES.find(t => t.id === templateId);
  if (!tpl) {
    const customTemplates = JSON.parse(localStorage.getItem('my_custom_templates') || '[]');
    tpl = customTemplates.find(t => t.id === templateId);
  }
  if (!tpl) return;

  if (tpl.type) {
    const leaveTypeEl = document.getElementById('leave-type');
    if (leaveTypeEl) leaveTypeEl.value = tpl.type;
  }

  updateEmailPreviewWithTemplate(tpl);
}

function updateEmailPreviewWithTemplate(tpl) {
  const managerName = document.getElementById('manager-name')?.value.trim() || 'Manager';
  const userName = document.getElementById('sig-name')?.value.trim() || 'Alex Johnson';
  const startDate = document.getElementById('start-date')?.value || new Date().toISOString().split('T')[0];
  const endDate = document.getElementById('end-date')?.value || startDate;
  const totalDays = document.getElementById('summary-days')?.textContent || '1';
  const resumeDate = document.getElementById('summary-resume')?.textContent || startDate;
  const reason = document.getElementById('reason-text')?.value.trim() || 'personal reasons';
  const closingStyle = document.getElementById('closing-style')?.value || 'Regards';
  
  const vars = {
    '{manager}': managerName,
    '{name}': userName,
    '{from_date}': startDate,
    '{to_date}': endDate,
    '{total_days}': totalDays,
    '{resume_date}': resumeDate,
    '{reason}': reason,
    '{closing}': closingStyle,
    '{signature}': userName
  };

  let subject = tpl.subject;
  let body = tpl.body;

  Object.keys(vars).forEach(key => {
    const regex = new RegExp(key, 'g');
    subject = subject.replace(regex, vars[key]);
    body = body.replace(regex, vars[key]);
  });

  const subjectInput = document.getElementById('email-subject');
  const bodyInput = document.getElementById('email-preview-body');
  if (subjectInput) subjectInput.value = subject;
  if (bodyInput) bodyInput.value = body;
}

function setupTemplateListeners() {
  const saveBtn = document.getElementById('save-current-template-btn');
  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      const nameInput = document.getElementById('save-template-name-input');
      const name = nameInput?.value.trim();
      if (!name) {
        alert('Please enter a name for your custom template.');
        return;
      }
      const subject = document.getElementById('email-subject')?.value || '';
      const body = document.getElementById('email-preview-body')?.value || '';
      
      const customTemplates = JSON.parse(localStorage.getItem('my_custom_templates') || '[]');
      const newTpl = {
        id: 'custom_' + Date.now(),
        name,
        subject,
        body
      };
      customTemplates.push(newTpl);
      localStorage.setItem('my_custom_templates', JSON.stringify(customTemplates));
      if (nameInput) nameInput.value = '';
      renderCustomTemplates();
      alert('Template saved successfully!');
    });
  }
}

function renderCustomTemplates() {
  const grid = document.getElementById('custom-templates-grid');
  if (!grid) return;
  grid.innerHTML = '';
  const customTemplates = JSON.parse(localStorage.getItem('my_custom_templates') || '[]');
  const defaultTplId = localStorage.getItem('default_template_id');

  if (customTemplates.length === 0) {
    grid.innerHTML = '<span style="font-size: 0.85rem; color: var(--text-muted); font-style: italic;">No custom templates saved yet.</span>';
    return;
  }

  customTemplates.forEach(tpl => {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'display: inline-flex; align-items: center; background: var(--primary-light); border: 1px solid var(--border-color); border-radius: 6px; padding: 4px 8px; gap: 6px; font-size: 0.85rem;';
    
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.style.cssText = 'background: none; border: none; cursor: pointer; color: var(--primary); font-weight: 500;';
    btn.textContent = tpl.name + (defaultTplId === tpl.id ? ' ⭐' : '');
    btn.addEventListener('click', () => applyTemplate(tpl.id));

    const defBtn = document.createElement('button');
    defBtn.type = 'button';
    defBtn.style.cssText = 'background: none; border: none; cursor: pointer; font-size: 0.75rem;';
    defBtn.title = 'Set as Default';
    defBtn.textContent = defaultTplId === tpl.id ? '★' : '☆';
    defBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      localStorage.setItem('default_template_id', tpl.id);
      renderCustomTemplates();
    });

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.style.cssText = 'background: none; border: none; cursor: pointer; color: var(--danger); font-size: 0.8rem;';
    delBtn.title = 'Delete Template';
    delBtn.textContent = '✕';
    delBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const updated = customTemplates.filter(t => t.id !== tpl.id);
      localStorage.setItem('my_custom_templates', JSON.stringify(updated));
      if (defaultTplId === tpl.id) localStorage.removeItem('default_template_id');
      renderCustomTemplates();
    });

    wrap.appendChild(btn);
    wrap.appendChild(defBtn);
    wrap.appendChild(delBtn);
    grid.appendChild(wrap);
  });
}

window.updateEmailPreview = function() {
  const defaultTplId = localStorage.getItem('default_template_id') || 'casual';
  let tpl = EMAIL_TEMPLATES.find(t => t.id === defaultTplId);
  if (!tpl) {
    const customTemplates = JSON.parse(localStorage.getItem('my_custom_templates') || '[]');
    tpl = customTemplates.find(t => t.id === defaultTplId);
  }
  if (!tpl) tpl = EMAIL_TEMPLATES[0];
  updateEmailPreviewWithTemplate(tpl);
};
