// Gera os currículos em public/ a partir deste arquivo.
// Uso: node resume/build.js  (precisa do Google Chrome e do pacote playwright-core)
const path = require("path");
const { chromium } = require(process.env.PLAYWRIGHT || "playwright-core");

const out = (file) => path.join(__dirname, "..", "public", file);

const a = (href, label = href.replace(/^https:\/\//, "")) =>
  `<a href="${href}">${label}</a>`;
const mindGroup = a("https://www.linkedin.com/company/mind-tech/", "Mind Group");
const linkedin = a("https://www.linkedin.com/in/matheus-tiburcio-82a337276/", "linkedin.com/in/matheus-tiburcio-82a337276");

const cv = {
  pt: {
    file: "Matheus Tiburcio - CV (PT).pdf",
    role: "Desenvolvedor Full Stack",
    phone: "Telefone",
    summary: `Desenvolvedor <b>Full Stack</b> com foco em aplicações <b>web</b> e <b>mobile</b> usando Next.js, React Native e TypeScript. No back-end, trabalho com Node.js e NestJS, com experiência em banco de dados. Atualmente na <b>${mindGroup}</b>, uma software house, atuo em projetos cobrindo toda a stack. Tenho experiência com freelance internacional, desenvolvendo interfaces para cliente estrangeiro.`,
    experience: "Experiência",
    fullStack: "Desenvolvedor Full Stack",
    since: "Fevereiro, 2026 - atualmente",
    frontend: "Desenvolvedor Frontend",
    freelance: "Junho, 2024 - 2025",
    kore: `O <b>Kore</b> é um sistema de <b>gestão financeira</b> desenvolvido com <b>Next.js, Firebase e Cloud Firestore</b>. A aplicação simplifica o controle financeiro permitindo criar categorias personalizadas com cores, ícones e valores padrão para agilizar lançamentos. O diferencial está na <b>automação</b>: o sistema utiliza <b>cron jobs serverless</b> para agendar transações recorrentes de forma segura, enviar lembretes de contas e disparar resumos semanais de gastos e do orçamento diretamente para o e-mail do usuário por meio da <b>Resend API</b>.`,
    personal: "projeto pessoal, 2026",
    boopaste: `O <b>boopaste</b> é uma <b>ferramenta de terminal para macOS</b> escrita em <b>Rust</b>: ao colar uma imagem no Ghostty ou no Terminal.app, ela salva o PNG e cola o caminho do arquivo, o que permite anexar prints em CLIs como o Claude Code. <b>Open source</b> sob licença MIT, instalável via <b>Homebrew</b> ou curl, com releases que têm atestado de procedência gerado no CI. Site em <b>Next.js, TypeScript e TailwindCSS</b>.`,
    education: "Educação",
    bachelor: "<b>Bacharel</b>, Ciência da Computação",
    technical: "<b>Curso Técnico</b>, Desenvolvimento de Sistemas",
    scrum: "Metodologia Scrum",
    english: "Inglês básico",
  },
  en: {
    file: "Matheus_Tiburcio - CV (EN).pdf",
    role: "Full Stack Developer",
    phone: "Phone",
    summary: `<b>Full Stack</b> developer focused on <b>web</b> and <b>mobile</b> applications using Next.js, React Native and TypeScript. On the back-end, I work with Node.js and NestJS, with experience in databases. Currently at <b>${mindGroup}</b>, a software house, I work on projects covering the entire stack. I also have international freelance experience, building interfaces for foreign clients.`,
    experience: "Experience",
    fullStack: "Full Stack Developer",
    since: "February, 2026 - present",
    frontend: "Frontend Developer",
    freelance: "June, 2024 - 2025",
    kore: `<b>Kore</b> is a <b>financial management</b> system built with <b>Next.js, Firebase and Cloud Firestore</b>. The application simplifies financial control by letting users create custom categories with colors, icons and default values to speed up entries. The standout feature is <b>automation</b>: the system uses <b>serverless cron jobs</b> to schedule recurring transactions securely, send bill reminders and deliver weekly spending and budget summaries straight to the user's email through the <b>Resend API</b>.`,
    personal: "personal project, 2026",
    boopaste: `<b>boopaste</b> is a <b>macOS terminal tool</b> written in <b>Rust</b>: when you paste an image into Ghostty or Terminal.app, it saves the PNG and pastes the file path, so screenshots can be attached in CLIs such as Claude Code. <b>Open source</b> under the MIT license, installable via <b>Homebrew</b> or curl, with releases that carry build provenance attestation from CI. Website built with <b>Next.js, TypeScript and TailwindCSS</b>.`,
    education: "Education",
    bachelor: "<b>Bachelor's</b>, Computer Science",
    technical: "<b>Technical Degree</b>, Systems Development",
    scrum: "Scrum Methodology",
    english: "Basic English",
  },
};

const html = (lang, t) => `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>Matheus Tiburcio - CV</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,700;1,400;1,700&display=block" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:924px;padding:28px 45px;font-family:Inter,sans-serif;font-size:15.5px;line-height:1.5;color:#111;background:#fafafa;-webkit-print-color-adjust:exact;print-color-adjust:exact}
a{color:#1a5dc9;text-decoration:underline}
h1{font-size:22px;text-transform:uppercase;line-height:1.4}
.role{font-size:20px;font-weight:700;font-style:italic;text-transform:uppercase}
.contact{font-size:17.5px;line-height:1.8;margin:6px 0 8px}
p a,.job a.plain{color:#111}
h2{font-size:25px;text-transform:uppercase;margin:19px 0 10px}
.job{font-size:16.5px;line-height:1.42;margin-bottom:13px}
.job i{display:block}
.project{margin:12px 7px 0}
.project li{margin:2px 0 0 30px;font-size:15.2px;line-height:1.55}
.project small{font-size:14px;color:#555}
.edu{font-size:17.5px;line-height:1.45;margin-bottom:12px}
ul.skills{display:grid;grid-template-columns:repeat(5,auto);grid-auto-flow:column;grid-template-rows:repeat(2,auto);justify-content:space-between;padding-left:20px;font-size:15px;line-height:1.55}
</style>
<h1>Matheus Henrique Gomes Tiburcio</h1>
<div class="role">${t.role}</div>
<div class="contact">
<div><b>Portfolio:</b> ${a("https://matheustiburcio.vercel.app")}</div>
<div><b>GitHub:</b> ${a("https://github.com/0kira-vgl")}</div>
<div><b>LinkedIn:</b> ${linkedin}</div>
<div><b>${t.phone}:</b> (15) 99680-5624</div>
<div><b>Email:</b> matheusgtiburcio@gmail.com</div>
</div>
<p>${t.summary}</p>
<h2>${t.experience}</h2>
<div class="job"><b>${mindGroup}</b>, Sorocaba - SP<br><b>${t.fullStack}</b><i>${t.since}</i></div>
<div class="job"><b>Freelancer</b>, Sorocaba - SP<br><b>${t.frontend}</b><i>${t.freelance}</i></div>
<div class="project"><b>Kore</b> (${a("https://ledger-financial.vercel.app")})<ul><li>${t.kore}</li></ul></div>
<div class="project"><b>boopaste</b> (${a("https://boopaste.vercel.app")} · ${a("https://github.com/0kira-vgl/boopaste")}) <small>${t.personal}</small><ul><li>${t.boopaste}</li></ul></div>
<h2>${t.education}</h2>
<div class="edu"><b>UNIP - Universidade Paulista</b><br>${t.bachelor}<br>2026 - 2030</div>
<div class="edu"><b>ETEC - Rubens de Faria e Souza</b><br>${t.technical}<br>2024 - 2025</div>
<h2>Skills</h2>
<ul class="skills">${["ReactJS", "React Native", "NextJS", "JavaScript", "TypeScript", "TailwindCSS", "NativeWind", t.scrum, t.english, "ShadcnUI"].map((s) => `<li>${s}</li>`).join("")}</ul>
</html>`;

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage({ viewport: { width: 924, height: 1307 } });
  for (const [lang, t] of Object.entries(cv)) {
    await page.setContent(html(lang, t), { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const height = await page.evaluate(() => document.body.scrollHeight);
    console.log(lang, "altura", height, "de 1307");
    await page.pdf({ path: out(t.file), format: "A4", scale: 794 / 924, printBackground: true });
  }
  await browser.close();
})();
