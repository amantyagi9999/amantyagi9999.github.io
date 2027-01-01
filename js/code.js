// Build the code presentation from the original English page before any translation.
function buildCodeView(page) {
  const view = page.cloneNode(true);
  view.classList.add('code-view');
  view.querySelectorAll('[data-hi]').forEach(el => el.removeAttribute('data-hi'));
  const find = selector => view.querySelector(selector);
  const quote = value => JSON.stringify(value);
  const tokens = /(\/\/.*|"(?:[^"\\]|\\.)*"|@\w+|\b(?:public|class|record|return|new|true|int|boolean|static|void)\b|\b[A-Z]\w*\b|\b\w+(?=\())/g;

  function editor(file, source) {
    const panel = document.createElement('div');
    panel.className = 'editor';
    const tab = document.createElement('div');
    tab.className = 'file-tab';
    tab.textContent = file;
    panel.append(tab);
    const code = document.createElement('code');
    for (const line of source.split('\n')) {
      const row = document.createElement('span');
      row.className = 'code-line';
      const content = document.createElement('span');
      line.split(tokens).forEach((part, i) => {
        if (!(i % 2)) return content.append(part);
        const token = document.createElement('span');
        token.className = part.startsWith('//') ? 'comment' : part.startsWith('"') ? 'string'
          : part.startsWith('@') ? 'annotation' : /^[A-Z]/.test(part) ? 'type'
          : /^(public|class|record|return|new|true|int|boolean|static|void)$/.test(part) ? 'keyword' : 'method';
        token.textContent = part;
        content.append(token);
      });
      row.append(content);
      code.append(row);
    }
    panel.append(code);
    return panel;
  }

  const profile = editor('AmanTyagi.java', `@RestController
@RequestMapping("/api")
public class AmanTyagi {

    @GetMapping("/profile")
    public Profile profile() {
        boolean openToOpportunities = true;
        return new Profile(
            "Aman Tyagi",
            "AI Enabled Backend Engineer",
            "9+ years",
            "Java & Spring Boot",
            "GenAI: case document analysis",
            "Agentic AI: Spring project in progress",
            "Matrix IFS",
            "Bengaluru, India",
            openToOpportunities
        );
    }
}`);
  find('.art').replaceWith(profile);
  find('.status').textContent = 'openToOpportunities = true';
  find('.intro').textContent = '// 9+ years in Java & Spring Boot';
  find('.stack .label').textContent = 'dependencies';
  find('#experience > div > p:last-child').remove();

  function mount(id, label, target, file, body) {
    find('#' + id + ' .label').textContent = label;
    find('#' + id + ' ' + target).replaceWith(editor(file, body));
  }

  const roles = Array.from(view.querySelectorAll('#experience article'));
  const highlights = [
    ['Transaction monitoring for fraud investigations',
     'AI case analysis with Amazon Bedrock Guardrails',
     'Shared security modules and API specifications'],
    ['Led 3+ engineers building CRM applications',
     'Spring Boot, Salesforce Sales Cloud and CI/CD'],
    ['Email and SMS services for Santander Bank',
     'Release management and production support'],
    ['Enterprise applications in Java and Angular',
     'Spring MVC, Spring Boot and microservices']
  ];
  const jobs = roles.map((article, i) => {
    const text = tag => quote(article.querySelector(tag).textContent);
    const notes = highlights[i].map(line => '        // ' + line).join('\n');
    return notes + '\n        new Role(' + text('h3') + ',\n            ' +
      text('.role') + ',\n            ' + text('small') + ')';
  });
  mount('experience', '/api/experience', '.timeline', 'ExperienceController.java',
    '@GetMapping("/experience")\npublic List<Role> experience() {\n    return List.of(\n' +
    jobs.join(',\n\n') + '\n    );\n}');

  const study = ['h3', '.role', 'p:last-child', 'small'].map(tag =>
    '        ' + quote(find('#education article ' + tag).textContent));
  mount('education', '/api/education', '.timeline', 'EducationController.java',
    '@GetMapping("/education")\npublic Degree education() {\n    return new Degree(\n' +
    study.join(',\n') + '\n    );\n}');

  find('#work .label').textContent = '/api/projects';
  const summaries = [
    ['Banking', 'Accounts, cards and loans', 'Discovery, config and API gateway'],
    ['SystemDesign', 'Four load balancing strategies', 'URL shortener, parking and logging'],
    ['Booking', 'Room inventory and pricing', 'Checkout, payments and refunds'],
    ['Agent', 'Exploring AI agents in Java', 'In progress']
  ];
  view.querySelectorAll('.projects a').forEach((link, i) => {
    const [name, line1, line2] = summaries[i];
    const title = link.querySelector('h3').textContent;
    const stack = link.querySelector('small').textContent;
    const path = link.pathname.split('/').pop();
    link.setAttribute('aria-label', title + ' on GitHub');
    link.replaceChildren(editor(name + 'Project.java', '@GetMapping("/projects/' + path + '")\n' +
      'public Project ' + name.charAt(0).toLowerCase() + name.slice(1) + '() {\n' +
      '    // ' + line1 + '\n    // ' + line2 + '\n    return new Project(\n        ' +
      quote(title) + ',\n        ' + quote(stack) + '\n    );\n}'));
  });
  find('.more span').textContent = '// More code';

  const groups = Array.from(view.querySelectorAll('#skills dt'), term =>
    '        ' + quote(term.textContent) + ', List.of(\n            ' +
    term.nextElementSibling.textContent.split(', ').map(quote).join(', ') + ')');
  mount('skills', '/api/skills', 'dl', 'SkillsController.java',
    '@GetMapping("/skills")\npublic Map<String, List<String>> skills() {\n    return Map.of(\n' +
    groups.join(',\n') + '\n    );\n}');
  find('#resume .row').after(editor('ResumeController.java',
    '@GetMapping(value = "/resume", produces = "application/pdf")\npublic Resource resume() {\n    return new ClassPathResource("assets/Aman_Tyagi_Resume.pdf");\n}'));
  find('#contact .label').textContent = '/api/contact';
  find('#contact h2 + p').replaceWith(editor('ContactController.java',
    '@GetMapping("/contact")\npublic Contact contact() {\n    // Open to backend roles across India and remote\n    return new Contact(\n        ' +
    quote(find('#contact a[href^="mailto"]').textContent.trim()) + ',\n        ' +
    quote(find('#contact a[href^="tel"]').textContent.trim()) + '\n    );\n}'));
  return view;
}
