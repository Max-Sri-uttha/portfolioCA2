
const gradesByYear = [
  {
    year: 'Year 4',
    note: 'In progress',
    modules: [
      { name: 'Deep Learning and ML Ops', grade: 'In progress' },
      { name: 'Language Models and NLP', grade: 'In progress' },
      { name: 'Data Visualisation', grade: 'In progress' },
      { name: 'Enterprise Performance and Architecture', grade: 'In progress' },
      { name: 'Ethics and IT', grade: 'In progress' },
      { name: 'Final Year Project', grade: 'In progress' }
    ]
  },
  {
    year: 'Year 3',
    modules: [
      { name: 'Cloud Services and Distributed Computing', grade: 'A' },
      { name: 'Data Structures and Algorithms', grade: 'B' },
      { name: 'Server-side Web Development', grade: 'B' },
      { name: 'Big Data Technologies', grade: 'B' },
      { name: 'Work Placement (On-Campus Internship Programme)', grade: 'Completed' }
    ]
  },
  {
    year: 'Year 2',
    modules: [
      { name: 'Project', grade: 'B' },
      { name: 'Discrete Mathematics', grade: 'B-' },
      { name: 'Network Fundamentals', grade: 'C+' },
      { name: 'Information Security', grade: 'C+' },
      { name: 'Database Administration and Analysis', grade: 'C+' },
      { name: 'Software Development 3', grade: 'C' },
      { name: 'Software Quality Assurance and Testing', grade: 'C' },
      { name: 'Advanced Database Technologies', grade: 'C' },
      { name: 'Client-side Web Development', grade: 'C' },
      { name: 'Management Science', grade: 'C' },
      { name: 'Routing and Switching', grade: 'C' },
      { name: 'Software Development', grade: 'C' }
    ]
  },
  {
    year: 'Year 1',
    modules: [
      { name: 'Critical Skills Development', grade: 'B' },
      { name: 'Operating Systems Fundamentals', grade: 'B' },
      { name: 'Social Media Communications', grade: 'B' },
      { name: 'Business and Information Systems', grade: 'C+' },
      { name: 'Database Fundamentals', grade: 'C+' },
      { name: 'Computer Architecture', grade: 'C' },
      { name: 'Statistics', grade: 'C' },
      { name: 'Systems Analysis', grade: 'C' },
      { name: 'Software Development 2', grade: 'C' },
      { name: 'Discrete Mathematics 1', grade: 'D' },
      { name: 'Software Development 1', grade: 'D' }
    ]
  }
];
 
function gradeClass(grade) {
  if (grade === 'Completed') return 'grade-done';
  if (grade === 'In progress') return 'grade-ip';
  return 'grade-' + grade.charAt(0).toLowerCase();
}
 
function buildGradesAccordion() {
  const accordion = document.getElementById('gradesAccordion');
  if (!accordion) return;
 
  let html = '';
  gradesByYear.forEach(function (yearData, index) {
    const id = 'year' + (gradesByYear.length - index);
    const isOpen = index === 1;
 
    let rows = '';
    yearData.modules.forEach(function (module) {
      rows +=
        '<tr>' +
          '<td>' + module.name + '</td>' +
          '<td class="text-end"><span class="grade-badge ' + gradeClass(module.grade) + '">' +
            module.grade + '</span></td>' +
        '</tr>';
    });
 
    const summary = yearData.note ? yearData.note : yearData.modules.length + ' modules';
 
    html +=
      '<div class="accordion-item">' +
        '<h3 class="accordion-header">' +
          '<button class="accordion-button' + (isOpen ? '' : ' collapsed') + '" type="button" ' +
                  'data-bs-toggle="collapse" data-bs-target="#' + id + '" ' +
                  'aria-expanded="' + isOpen + '" aria-controls="' + id + '">' +
            yearData.year +
            '<span class="year-summary">' + summary + '</span>' +
          '</button>' +
        '</h3>' +
        '<div id="' + id + '" class="accordion-collapse collapse' + (isOpen ? ' show' : '') + '" ' +
             'data-bs-parent="#gradesAccordion">' +
          '<div class="accordion-body">' +
            '<table class="table table-hover grades-table">' +
              '<thead><tr><th scope="col">Module</th><th scope="col" class="text-end">Grade</th></tr></thead>' +
              '<tbody>' + rows + '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +
      '</div>';
  });
 
  accordion.innerHTML = html;
}
 
document.addEventListener('DOMContentLoaded', function () {
 
  document.getElementById('year').textContent = new Date().getFullYear();
 
  buildGradesAccordion();
 
  const navCollapse = document.getElementById('navLinks');
  document.querySelectorAll('#mainNav .nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      if (navCollapse.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });
 
  const projects = document.querySelectorAll('.project-item');
  const searchBox = document.getElementById('projectSearch');
  const filterButtons = document.querySelectorAll('[data-filter]');
  const resultCount = document.getElementById('resultCount');
  const noResults = document.getElementById('noResults');
  let category = 'all';
 
  function updateProjects() {
    const query = searchBox.value.trim().toLowerCase();
    let shown = 0;
 
    projects.forEach(function (project) {
      const categories = project.dataset.category.split(' ');
      const matchesCategory = category === 'all' || categories.includes(category);
      const matchesText = project.dataset.search.includes(query);
      const visible = matchesCategory && matchesText;
      project.classList.toggle('d-none', !visible);
      if (visible) shown++;
    });
 
    resultCount.textContent = 'Showing ' + shown + ' of ' + projects.length + ' projects';
    noResults.classList.toggle('d-none', shown > 0);
  }
 
  function setActiveFilter(button) {
    filterButtons.forEach(function (b) {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');
  }
 
  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      category = button.dataset.filter;
      setActiveFilter(button);
      updateProjects();
    });
  });
 
  searchBox.addEventListener('input', updateProjects);
 
  document.getElementById('resetFilters').addEventListener('click', function () {
    searchBox.value = '';
    category = 'all';
    setActiveFilter(document.querySelector('[data-filter="all"]'));
    updateProjects();
    searchBox.focus();
  });
 
  updateProjects();
 
  const projectModal = document.getElementById('projectModal');
  projectModal.addEventListener('show.bs.modal', function (event) {
    const button = event.relatedTarget;
    document.getElementById('projectModalTitle').textContent = button.dataset.title;
    document.getElementById('projectModalYear').innerHTML = button.dataset.year;
    document.getElementById('projectModalDescription').textContent = button.dataset.description;
    document.getElementById('projectModalTech').textContent = button.dataset.tech;
    document.querySelector('#projectModalIcon .bi').className = 'bi ' + button.dataset.icon;
  });
 
  const form = document.getElementById('contactForm');
  const message = document.getElementById('message');
  const charCount = document.getElementById('charCount');
  const sendBtn = document.getElementById('sendBtn');
 
  message.addEventListener('input', function () {
    charCount.textContent = message.value.length + ' / ' + message.maxLength;
  });
 
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const feedback = document.getElementById('formSuccess');
    feedback.classList.add('d-none');
    form.classList.add('was-validated');
 
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }
 
    sendBtn.disabled = true;
    sendBtn.querySelector('.btn-label').textContent = 'Sending…';
    sendBtn.querySelector('.spinner-border').classList.remove('d-none');
 
    setTimeout(function () {
      const values = new FormData(form);
      const firstName = String(values.get('fullName')).trim().split(/\s+/)[0];
      feedback.textContent = 'Thanks, ' + firstName +
        '! Your message passed validation. This is a demo form, so no email was sent. ' +
        'Please email maxleddy11@gmail.com directly.';
      feedback.classList.remove('d-none');
 
      form.reset();
      form.classList.remove('was-validated');
      charCount.textContent = '0 / ' + message.maxLength;
      sendBtn.disabled = false;
      sendBtn.querySelector('.btn-label').textContent = 'Send message';
      sendBtn.querySelector('.spinner-border').classList.add('d-none');
      feedback.focus();
    }, 900);
  });
 
  const copyToast = bootstrap.Toast.getOrCreateInstance(document.getElementById('copyToast'));
  const toastText = document.getElementById('copyToastText');
 
  document.querySelectorAll('.copy-email').forEach(function (button) {
    button.addEventListener('click', function () {
      const email = button.dataset.email;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(email).then(function () {
          toastText.textContent = 'Email copied: ' + email;
          copyToast.show();
        }).catch(function () {
          toastText.textContent = 'Could not copy. The email is ' + email;
          copyToast.show();
        });
      } else {
        toastText.textContent = 'The email is ' + email;
        copyToast.show();
      }
    });
  });
 
  const contactModal = document.getElementById('contactModal');
  let goToForm = false;
  document.getElementById('goToContact').addEventListener('click', function () {
    goToForm = true;
  });
  contactModal.addEventListener('hidden.bs.modal', function () {
    if (goToForm) {
      goToForm = false;
      document.getElementById('contact').scrollIntoView();
      document.getElementById('fullName').focus({ preventScroll: true });
    }
  });
 
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', function () {
    backToTop.classList.toggle('show', window.scrollY > 600);
  });
 
});