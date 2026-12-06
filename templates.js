const EMAIL_TEMPLATES = { sick: 'Dear {manager},

Please accept this email as formal notification that I will be unable to attend work from {from_date} to {to_date} due to {reason}.

During my absence, I can be reached via phone for emergencies. I plan to resume work on {resume_date}.

{closing},
{signature}', casual: 'Dear {manager},

I am writing to request casual leave from {from_date} to {to_date} ({total_days} days) for {reason}.

My pending tasks have been handed over. I will resume work on {resume_date}.

{closing},
{signature}', emergency: 'Dear {manager},

Due to an urgent family emergency ({reason}), I need to take unexpected leave starting {from_date} through {to_date}.

I will keep you updated and return to work on {resume_date}.

{closing},
{signature}' }; document.addEventListener('DOMContentLoaded', () => { console.log('Templates module loaded.'); });