import { config, formatPrice } from './config.js';

const questions = [
  { label: 'Objetivo', prompt: 'Qual é seu objetivo principal?', options: ['Hipertrofia', 'Composição corporal', 'Condicionamento físico'] },
  { label: 'Experiência', prompt: 'Qual é seu nível de experiência?', options: ['Iniciante', 'Intermediário', 'Avançado'] },
  { label: 'Frequência', prompt: 'Quantos dias por semana pretende treinar?', options: ['1 a 2 dias', '3 a 4 dias', '5 a 7 dias'] },
  { label: 'Local', prompt: 'Onde costuma treinar?', options: ['Academia', 'Em casa', 'Ao ar livre', 'Em mais de um local'] },
  { label: 'Período', prompt: 'Por quanto tempo deseja receber acompanhamento?', options: config.plans.map(plan => plan.days + ' dias') }
];

export function initQuiz(root, openContact) {
  let answers = [];
  let step = 0;

  function render(moveFocus = true) {
    const question = questions[step];
    if (question) {
      const options = question.options.map((option, index) =>
        '<label><input type="radio" name="answer" value="' + index + '"' +
        (answers[step] === index ? ' checked' : '') + ' aria-describedby="quiz-status">' + option + '</label>').join('');
      root.innerHTML = '<p class="eyebrow">PERGUNTA ' + (step + 1) + ' DE ' + questions.length +
        '</p><progress aria-label="Respostas preenchidas" max="' + questions.length +
        '" value="' + answers.filter(Number.isInteger).length +
        '"></progress><h3 tabindex="-1" id="quiz-heading">' + question.prompt +
        '</h3><form novalidate><fieldset aria-labelledby="quiz-heading">' + options +
        '</fieldset><p id="quiz-status" class="quiz-status" role="status"></p><div class="actions">' +
        (step ? '<button type="button" class="button outline" data-action="back">Voltar</button>' : '') +
        '<button type="submit" class="button">' + (step === questions.length - 1 ? 'Ver recomendação' : 'Continuar') +
        '</button><button type="button" class="text-button" data-action="reset">Reiniciar</button></div></form>';
    } else {
      const plan = config.plans[answers.at(-1)];
      const profile = questions.map((question, index) => [question.label, question.options[answers[index]]]);
      const rows = profile.map(([label, value]) => '<div><dt>' + label + '</dt><dd>' + value + '</dd></div>').join('');
      const message = config.greeting + '\n\nMeu perfil no quiz:\n' +
        profile.map(([label, value]) => label + ': ' + value).join('\n') +
        '\nPlano sugerido: ' + plan.name + ' — ' + formatPrice(plan.price) + ' (valor demonstrativo).';
      root.innerHTML = '<p class="eyebrow">QUIZ CONCLUÍDO</p><progress aria-label="Respostas preenchidas" max="' +
        questions.length + '" value="' + questions.length + '"></progress><h3 tabindex="-1" id="quiz-heading">Plano ' +
        plan.name + '</h3><p>Acompanhamento individual online por ' + plan.days + ' dias com foco em ' +
        profile[0][1].toLowerCase() + '. <strong>' + formatPrice(plan.price) +
        '</strong> · valor demonstrativo.</p><dl>' + rows + '</dl><div class="actions">' +
        '<button class="button" data-action="contact" type="button">Encaminhar ao WhatsApp</button>' +
        '<button class="button outline" data-action="back" type="button">Voltar</button>' +
        '<button class="text-button" data-action="reset" type="button">Reiniciar</button></div>';
      root.querySelector('[data-action="contact"]').addEventListener('click', () => openContact(message));
    }

    if (moveFocus) root.querySelector('h3').focus({ preventScroll: true });
  }

  root.addEventListener('change', event => {
    if (event.target.name !== 'answer') return;
    answers[step] = Number(event.target.value);
    root.querySelector('progress').value = answers.filter(Number.isInteger).length;
    root.querySelector('.quiz-status').textContent = '';
  });

  root.addEventListener('submit', event => {
    event.preventDefault();
    const selected = event.target.querySelector(':checked');
    if (!selected) {
      root.querySelector('.quiz-status').textContent = 'Selecione uma opção para continuar.';
      event.target.querySelector('input').focus();
      return;
    }
    answers[step] = Number(selected.value);
    step += 1;
    render();
  });

  root.addEventListener('click', event => {
    const action = event.target.closest('button')?.dataset.action;
    if (action === 'back') {
      step -= 1;
      render();
    }
    if (action === 'reset') {
      answers = [];
      step = 0;
      render();
    }
  });

  render(false);

  return goal => {
    const option = questions[0].options.indexOf(goal);
    if (option < 0) return;
    answers = [option];
    step = 0;
    render();
  };
}

