const examples = {
  travel: {
    question: 'What should I do before booking work travel?',
    answer: 'Submit a travel request to your manager before booking. Once approved, use the company booking portal and keep your receipts for reimbursement.',
    source: 'Travel & Expenses Policy',
  },
  project: {
    question: 'What did we agree on for the first rollout?',
    answer: 'The first rollout is limited to the support team. The project team will review feedback after two weeks before inviting more departments.',
    source: 'Rollout Planning Notes',
  },
  onboarding: {
    question: 'Where should a new employee start?',
    answer: 'Start with the first-week checklist. It covers account setup, required training, and the teams to contact for equipment and access.',
    source: 'New Employee Guide',
  },
};

const buttons = document.querySelectorAll('[data-example]');
const question = document.querySelector('#question');
const answer = document.querySelector('#answer');
const source = document.querySelector('#source');

for (const button of buttons) {
  button.addEventListener('click', () => {
    const example = examples[button.dataset.example];
    question.textContent = example.question;
    answer.textContent = example.answer;
    source.textContent = 'Example source · ' + example.source;
    for (const control of buttons) {
      control.setAttribute('aria-pressed', String(control === button));
    }
  });
}
