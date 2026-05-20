import { personal, skillGroups, experience, projects, education, honours } from '@/lib/data'

export const BANNER = `
 █████╗ ██████╗ ████████╗ █████╗
██╔══██╗██╔══██╗╚══██╔══╝██╔══██╗
███████║██████╔╝   ██║   ███████║
██╔══██║██╔══██╗   ██║   ██╔══██║
██║  ██║██║  ██║   ██║   ██║  ██║
╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝   ╚═╝  ╚═╝`

export const BOOT_MESSAGES: { text: string; delay: number }[] = [
  { text: '╔═══════════════════════════════════════════════════════════╗', delay: 60 },
  { text: '║            ARTA-OS v5.0.0  —  Boot Sequence              ║', delay: 60 },
  { text: '╚═══════════════════════════════════════════════════════════╝', delay: 60 },
  { text: '', delay: 80 },
  { text: '[BIOS]  POST complete — 16384MB RAM OK', delay: 100 },
  { text: '[KERN]  Kernel 5.15.0-artaos SMP PREEMPT loading...', delay: 80 },
  { text: '[KERN]  Mounting /dev/portfolio on /...', delay: 80 },
  { text: '[KERN]  Loading modules: fastapi django postgresql redis docker', delay: 100 },
  { text: '[INFO]  Developer profile detected: arta_abbasi_zanjani', delay: 120 },
  { text: '[INFO]  5+ years experience — FinTech · InsurTech · EdTech', delay: 80 },
  { text: '[INFO]  AI subsystems: LangChain · LlamaIndex → ONLINE', delay: 100 },
  { text: '[INFO]  Blockchain services: TRX/Tron → CONNECTED', delay: 80 },
  { text: '[INFO]  Prometheus metrics collector → READY', delay: 80 },
  { text: '[OK  ]  All services nominal. Boot complete.', delay: 150 },
  { text: '', delay: 100 },
]

export function getBanner(): React.ReactNode {
  return (
    <div className="mb-2">
      <pre className="text-green-400 text-xs sm:text-sm leading-tight glow-sm">{BANNER}</pre>
      <div className="mt-2 text-green-600 text-xs sm:text-sm">
        Tech Lead  ·  Software Architect  ·  Distributed Systems Engineer
      </div>
      <div className="mt-1 text-gray-600 text-xs">
        ─────────────────────────────────────────────────────────
      </div>
      <div className="mt-1 text-amber-400 text-xs">
        Type <span className="text-green-300 font-bold">help</span> to explore.{' '}
        Type <span className="text-green-300 font-bold">whoami</span> to learn more.{' '}
        Press <span className="text-green-300 font-bold">↑↓</span> for history.
      </div>
    </div>
  )
}

function Divider({ label }: { label?: string }) {
  if (label) {
    return (
      <div className="flex items-center gap-2 my-2">
        <span className="text-gray-700">─</span>
        <span className="text-amber-400 text-xs uppercase tracking-widest">{label}</span>
        <span className="text-gray-700 flex-1">──────────────────────────────────────</span>
      </div>
    )
  }
  return <div className="text-gray-700 my-2">────────────────────────────────────────────────────</div>
}

function Cmd({ name, desc }: { name: string; desc: string }) {
  return (
    <div className="flex gap-2 text-xs py-0.5">
      <span className="text-green-300 w-28 shrink-0">{name}</span>
      <span className="text-gray-400">{desc}</span>
    </div>
  )
}

function helpOutput(): React.ReactNode {
  return (
    <div className="text-xs space-y-0.5 mb-1">
      <div className="text-green-300 font-bold mb-2">AVAILABLE COMMANDS</div>

      <Divider label="Navigation" />
      <Cmd name="help" desc="Show this help message" />
      <Cmd name="clear" desc="Clear the terminal (also Ctrl+L)" />
      <Cmd name="banner" desc="Show ASCII art banner" />
      <Cmd name="history" desc="Show command history" />

      <Divider label="Portfolio" />
      <Cmd name="whoami" desc="Name, title, and links" />
      <Cmd name="about" desc="Personal bio and professional summary" />
      <Cmd name="skills" desc="Technical skills overview" />
      <Cmd name="experience" desc="Work history and key achievements" />
      <Cmd name="projects" desc="Featured open source & personal projects" />
      <Cmd name="education" desc="Academic background and honours" />
      <Cmd name="contact" desc="Get in touch" />

      <Divider label="File System" />
      <Cmd name="ls" desc="List directory contents" />
      <Cmd name="cat <file>" desc="Read a file  (try: cat about.txt)" />
      <Cmd name="man arta" desc="Manual page for Arta" />

      <Divider label="Fun" />
      <Cmd name="sudo hire-me" desc="Make the best decision of your life" />
      <Cmd name="uname -a" desc="System information" />
      <Cmd name="ping arta" desc="Ping the developer" />
    </div>
  )
}

function whoamiOutput(): React.ReactNode {
  return (
    <div className="text-xs space-y-1 mb-1">
      <div className="flex gap-3">
        <span className="text-gray-500 w-12 shrink-0">name</span>
        <span className="text-green-300 font-bold text-sm">{personal.name}</span>
      </div>
      <div className="flex gap-3">
        <span className="text-gray-500 w-12 shrink-0">role</span>
        <span className="text-amber-400">{personal.title}</span>
      </div>
      <div className="flex gap-3">
        <span className="text-gray-500 w-12 shrink-0">exp</span>
        <span className="text-gray-100">{personal.yearsExp} years in FinTech · InsurTech · EdTech</span>
      </div>
      <div className="flex gap-3">
        <span className="text-gray-500 w-12 shrink-0">loc</span>
        <span className="text-gray-100">{personal.location} 🇮🇷</span>
      </div>
      <Divider />
      <div className="flex gap-3">
        <span className="text-gray-500 w-12 shrink-0">email</span>
        <a href={`mailto:${personal.email}`} className="text-cyan-400 hover:text-cyan-200 underline underline-offset-2">
          {personal.email}
        </a>
      </div>
      <div className="flex gap-3">
        <span className="text-gray-500 w-12 shrink-0">github</span>
        <a href={personal.githubUrl} target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-cyan-200 underline underline-offset-2">
          {personal.github}
        </a>
      </div>
      <div className="flex gap-3">
        <span className="text-gray-500 w-12 shrink-0">in</span>
        <a href={personal.linkedinUrl} target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-cyan-200 underline underline-offset-2">
          {personal.linkedin}
        </a>
      </div>
    </div>
  )
}

function aboutOutput(): React.ReactNode {
  const lines = personal.summary.trim().split('\n')
  return (
    <div className="text-xs mb-1">
      <div className="text-green-300 font-bold mb-2">ABOUT</div>
      <div className="text-gray-100 leading-relaxed max-w-2xl">
        {lines.map((line, i) => (
          <span key={i}>{line.trim()} </span>
        ))}
      </div>
    </div>
  )
}

function skillsOutput(filter?: string): React.ReactNode {
  const groups = filter
    ? skillGroups.filter(g => g.label.toLowerCase().includes(filter.toLowerCase()))
    : skillGroups

  if (groups.length === 0) {
    return <div className="text-red-400 text-xs">No skill category matching &quot;{filter}&quot;</div>
  }

  return (
    <div className="text-xs mb-1">
      <div className="text-green-300 font-bold mb-2">
        TECHNICAL SKILLS{filter ? ` — ${filter.toUpperCase()}` : ''}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {groups.map(group => (
          <div key={group.label}>
            <div className="flex items-center gap-1.5 mb-1">
              <span>{group.icon}</span>
              <span className="text-amber-400 uppercase tracking-wider text-[10px]">{group.label}</span>
            </div>
            <div className="flex flex-wrap gap-1 ml-5">
              {group.items.map(item => (
                <span
                  key={item}
                  className="px-1.5 py-0.5 border border-green-900 text-green-400 text-[10px] rounded"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function experienceOutput(): React.ReactNode {
  return (
    <div className="text-xs mb-1">
      <div className="text-green-300 font-bold mb-2">WORK EXPERIENCE</div>
      {experience.map(job => (
        <div key={job.company} className="mb-4">
          <div className="flex flex-wrap gap-2 items-baseline">
            <span className="text-amber-400 font-bold">{job.role}</span>
            <span className="text-gray-500">@</span>
            <span className="text-green-300">{job.company}</span>
            <span className="text-gray-600 ml-auto">{job.period}</span>
          </div>
          <div className="mt-2 ml-2 space-y-3">
            {job.subProjects.map(proj => (
              <div key={proj.name}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-gray-600">▸</span>
                  <span className="text-gray-200 font-medium">{proj.name}</span>
                </div>
                <ul className="ml-5 space-y-0.5">
                  {proj.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-green-800 shrink-0">·</span>
                      <span className="text-gray-400">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function projectsOutput(): React.ReactNode {
  return (
    <div className="text-xs mb-1">
      <div className="text-green-300 font-bold mb-2">PROJECTS</div>
      <div className="space-y-3">
        {projects.map(proj => (
          <div key={proj.name} className="border border-gray-800 rounded p-2.5 hover:border-green-900 transition-colors">
            <div className="flex flex-wrap items-start gap-2 mb-1">
              <span className="text-amber-400 font-bold">{proj.name}</span>
              <span className="text-gray-600 text-[10px] mt-0.5">{proj.type}</span>
              {proj.url && (
                <a
                  href={proj.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-cyan-400 hover:text-cyan-200 text-[10px] mt-0.5 ml-auto"
                >
                  → github
                </a>
              )}
            </div>
            <p className="text-gray-400 leading-relaxed mb-2">{proj.description}</p>
            <div className="flex flex-wrap gap-1">
              {proj.tags.map(tag => (
                <span key={tag} className="px-1.5 py-px border border-green-900 text-green-600 text-[10px] rounded">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function educationOutput(): React.ReactNode {
  const edu = education[0]
  return (
    <div className="text-xs mb-1">
      <div className="text-green-300 font-bold mb-2">EDUCATION</div>
      <div className="flex flex-wrap gap-2 items-baseline mb-1">
        <span className="text-amber-400 font-bold">{edu.degree}</span>
        <span className="text-gray-500">@</span>
        <span className="text-green-300">{edu.institution}</span>
        <span className="text-gray-600 ml-auto">{edu.period}</span>
      </div>
      <div className="text-gray-400 mb-2">GPA: <span className="text-gray-100">{edu.gpa}</span></div>
      <div className="mb-2">
        <div className="text-gray-500 mb-1">Notable Grades</div>
        <div className="ml-2 space-y-0.5">
          {edu.courses.map(c => (
            <div key={c.name} className="flex gap-3">
              <span className="text-gray-400 w-40">{c.name}</span>
              <span className="text-green-300 font-bold">{c.grade}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="text-gray-500 text-[11px] italic">{edu.extra}</div>
      <Divider label="Honours" />
      {honours.map((h, i) => (
        <div key={i} className="flex gap-2 text-gray-400">
          <span className="text-amber-400 shrink-0">★</span>
          <span>{h}</span>
        </div>
      ))}
    </div>
  )
}

function contactOutput(): React.ReactNode {
  return (
    <div className="text-xs mb-1">
      <div className="text-green-300 font-bold mb-2">CONTACT</div>
      <div className="space-y-1.5">
        <div className="flex gap-3">
          <span className="text-gray-500 w-16 shrink-0">Email</span>
          <a href={`mailto:${personal.email}`} className="text-cyan-400 hover:text-cyan-200 underline underline-offset-2">
            {personal.email}
          </a>
        </div>
        <div className="flex gap-3">
          <span className="text-gray-500 w-16 shrink-0">Phone</span>
          <span className="text-gray-100">{personal.phone}</span>
        </div>
        <div className="flex gap-3">
          <span className="text-gray-500 w-16 shrink-0">GitHub</span>
          <a href={personal.githubUrl} target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-cyan-200 underline underline-offset-2">
            {personal.github}
          </a>
        </div>
        <div className="flex gap-3">
          <span className="text-gray-500 w-16 shrink-0">LinkedIn</span>
          <a href={personal.linkedinUrl} target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-cyan-200 underline underline-offset-2">
            {personal.linkedin}
          </a>
        </div>
        <div className="flex gap-3">
          <span className="text-gray-500 w-16 shrink-0">Location</span>
          <span className="text-gray-100">Iran 🇮🇷</span>
        </div>
      </div>
      <div className="mt-3 text-gray-600 text-[10px]">
        Open to remote opportunities worldwide. Response within 24 hours.
      </div>
    </div>
  )
}

function lsOutput(): React.ReactNode {
  const files = [
    { perms: 'dr-xr-xr-x', size: '4096', name: '.', type: 'dir' },
    { perms: '-rw-r--r--', size: '1.2K', name: 'about.txt', type: 'file' },
    { perms: '-rw-r--r--', size: '3.4K', name: 'skills.md', type: 'file' },
    { perms: '-rw-r--r--', size: '8.1K', name: 'experience.json', type: 'file' },
    { perms: '-rw-r--r--', size: '5.7K', name: 'projects.md', type: 'file' },
    { perms: '-rw-r--r--', size: '2.3K', name: 'education.txt', type: 'file' },
    { perms: '-rw-r--r--', size: '0.5K', name: 'contact.txt', type: 'file' },
    { perms: '-r--------', size: '42K', name: 'resume.pdf', type: 'sensitive' },
    { perms: '-rwxr-xr-x', size: '1.0K', name: 'hire-me.sh', type: 'exec' },
  ]

  return (
    <div className="text-xs mb-1 font-mono">
      <div className="text-gray-600 mb-1">total {files.length}</div>
      {files.map(f => (
        <div key={f.name} className="flex gap-3">
          <span className="text-gray-600">{f.perms}</span>
          <span className="text-gray-600 w-8 text-right">{f.size}</span>
          <span
            className={
              f.type === 'dir'
                ? 'text-cyan-400 font-bold'
                : f.type === 'exec'
                ? 'text-green-300 font-bold'
                : f.type === 'sensitive'
                ? 'text-red-400'
                : 'text-gray-100'
            }
          >
            {f.name}
          </span>
        </div>
      ))}
      <div className="text-gray-600 mt-1 text-[10px]">Try: cat about.txt · cat skills.md · cat experience.json</div>
    </div>
  )
}

function catOutput(filename?: string): React.ReactNode {
  const map: Record<string, () => React.ReactNode> = {
    'about.txt': aboutOutput,
    'skills.md': () => skillsOutput(),
    'experience.json': experienceOutput,
    'projects.md': projectsOutput,
    'education.txt': educationOutput,
    'contact.txt': contactOutput,
    'resume.pdf': () => (
      <div className="text-xs">
        <span className="text-red-400">Permission denied:</span>
        <span className="text-gray-400 ml-2">resume.pdf requires direct contact 😄</span>
        <div className="text-gray-500 mt-1">Email: <a href={`mailto:${personal.email}`} className="text-cyan-400">{personal.email}</a></div>
      </div>
    ),
    'hire-me.sh': () => sudoHireMe(),
  }

  if (!filename) {
    return <div className="text-red-400 text-xs">cat: missing file operand. Try: cat about.txt</div>
  }

  const handler = map[filename.toLowerCase()]
  if (!handler) {
    return (
      <div className="text-red-400 text-xs">
        cat: {filename}: No such file or directory
        <div className="text-gray-500 mt-0.5">Try <span className="text-green-400">ls</span> to see available files.</div>
      </div>
    )
  }

  return handler()
}

function manOutput(topic?: string): React.ReactNode {
  if (!topic || topic.toLowerCase() !== 'arta') {
    return (
      <div className="text-xs text-red-400">
        No manual entry for {topic || '(empty)'}
        <div className="text-gray-500">Try: man arta</div>
      </div>
    )
  }

  return (
    <div className="text-xs mb-1">
      <div className="text-gray-100 font-bold mb-1">ARTA(1)                    DEVELOPER MANUAL                    ARTA(1)</div>
      <Divider />
      <div className="space-y-2">
        <div>
          <span className="text-amber-400 font-bold">NAME</span>
          <div className="ml-6 text-gray-300">arta — Tech Lead, Software Architect, Distributed Systems Engineer</div>
        </div>
        <div>
          <span className="text-amber-400 font-bold">SYNOPSIS</span>
          <div className="ml-6 text-gray-300">arta [--design | --build | --scale | --lead] &lt;system&gt;</div>
        </div>
        <div>
          <span className="text-amber-400 font-bold">DESCRIPTION</span>
          <div className="ml-6 text-gray-300 max-w-xl leading-relaxed">
            arta is a high-performance engineering tool specialising in distributed systems,
            clean architecture, and team leadership. Capable of designing and shipping production
            systems across FinTech, InsurTech, and EdTech domains with zero data-integrity incidents.
          </div>
        </div>
        <div>
          <span className="text-amber-400 font-bold">OPTIONS</span>
          <div className="ml-6 space-y-0.5">
            <div className="flex gap-3"><span className="text-green-300 w-28">--design</span><span className="text-gray-400">Architect clean, scalable systems (ADR-documented)</span></div>
            <div className="flex gap-3"><span className="text-green-300 w-28">--build</span><span className="text-gray-400">Implement with FastAPI, Django, PostgreSQL, Redis</span></div>
            <div className="flex gap-3"><span className="text-green-300 w-28">--scale</span><span className="text-gray-400">Shard databases, add caching, tune performance</span></div>
            <div className="flex gap-3"><span className="text-green-300 w-28">--lead</span><span className="text-gray-400">Mentor engineers, establish code review culture</span></div>
            <div className="flex gap-3"><span className="text-green-300 w-28">--ai</span><span className="text-gray-400">Integrate LLMs via LangChain, OpenAI, Anthropic APIs</span></div>
          </div>
        </div>
        <div>
          <span className="text-amber-400 font-bold">EXIT STATUS</span>
          <div className="ml-6 text-gray-300">0 — System delivered on time and in budget.</div>
        </div>
        <div>
          <span className="text-amber-400 font-bold">SEE ALSO</span>
          <div className="ml-6 text-cyan-400">experience(1), projects(1), contact(1)</div>
        </div>
      </div>
    </div>
  )
}

function sudoHireMe(): React.ReactNode {
  return (
    <div className="text-xs mb-1">
      <div className="text-gray-500">[sudo] password for visitor: <span className="text-gray-700">••••••••</span></div>
      <div className="text-gray-500 mt-1">Checking credentials...</div>
      <div className="text-green-400 mt-1">Access granted.</div>
      <div className="mt-2 text-gray-300">EXECUTING: hire-me --mode=immediately --salary=negotiable</div>
      <div className="mt-2 space-y-0.5">
        {[
          'Analysing candidate profile',
          'Checking code quality & ADRs',
          'Reviewing system design decisions',
          'Evaluating leadership impact',
          'Running background check',
        ].map((step, i) => (
          <div key={i} className="flex gap-2">
            <span className="text-green-600">▸</span>
            <span className="text-gray-400">{step}...</span>
            <span className="text-green-400 ml-auto">{'[' + '█'.repeat(16) + ']'} 100%</span>
          </div>
        ))}
      </div>
      <div className="mt-3 border border-green-800 rounded p-2">
        <div className="text-green-300 font-bold">⚡ RESULT: EXCEPTIONAL CANDIDATE</div>
        <div className="text-gray-400 mt-1">Recommendation: Schedule interview ASAP</div>
        <div className="text-gray-400">Contact: <a href={`mailto:${personal.email}`} className="text-cyan-400 underline">{personal.email}</a></div>
      </div>
    </div>
  )
}

function unameOutput(): React.ReactNode {
  return (
    <div className="text-xs text-gray-300">
      ARTA-OS 5.15.0-artaos-PREEMPT-SMP #1 FastAPI/DjangoARM64 GNU/Linux — FinTech Edition
    </div>
  )
}

function pingOutput(): React.ReactNode {
  return (
    <div className="text-xs mb-1 space-y-0.5">
      <div className="text-gray-500">PING arta.dev (available.for.work): 56 bytes</div>
      {[1, 2, 3].map(i => (
        <div key={i} className="text-gray-300">
          64 bytes from arta.dev: icmp_seq={i} ttl=64 time={(Math.random() * 5 + 1).toFixed(1)} ms
        </div>
      ))}
      <div className="text-green-400 mt-1">--- arta.dev ping statistics ---</div>
      <div className="text-gray-300">3 packets transmitted, 3 received, 0% packet loss</div>
      <div className="text-amber-400 mt-1">Status: ONLINE · Open to opportunities 🟢</div>
    </div>
  )
}

function notFoundOutput(cmd: string): React.ReactNode {
  return (
    <div className="text-xs">
      <span className="text-red-400">bash: {cmd}: command not found</span>
      <div className="text-gray-500 mt-0.5">Type <span className="text-green-400">help</span> to see available commands.</div>
    </div>
  )
}

export function processCommand(raw: string): React.ReactNode {
  const parts = raw.trim().split(/\s+/)
  const cmd = parts[0].toLowerCase()
  const args = parts.slice(1)

  switch (cmd) {
    case 'help':
    case '?':
      return helpOutput()

    case 'whoami':
      return whoamiOutput()

    case 'about':
    case 'bio':
      return aboutOutput()

    case 'skills':
      return skillsOutput(args[0])

    case 'experience':
    case 'exp':
    case 'work':
      return experienceOutput()

    case 'projects':
    case 'project':
      return projectsOutput()

    case 'education':
    case 'edu':
      return educationOutput()

    case 'contact':
    case 'email':
      return contactOutput()

    case 'banner':
    case 'logo':
      return getBanner()

    case 'ls':
    case 'dir':
      return lsOutput()

    case 'cat':
      return catOutput(args[0])

    case 'man':
      return manOutput(args[0])

    case 'sudo':
      if (args.join(' ').toLowerCase() === 'hire-me') return sudoHireMe()
      return <div className="text-red-400 text-xs">sudo: {args[0] || '(empty)'}: command not found</div>

    case 'uname':
      return unameOutput()

    case 'ping':
      return pingOutput()

    case 'history':
      return <div className="text-gray-500 text-xs">Use ↑↓ arrow keys to navigate command history.</div>

    case 'exit':
    case 'quit':
      return <div className="text-amber-400 text-xs">There is no escape from this portfolio 😄  Type <span className="text-green-400">help</span> for commands.</div>

    case 'clear':
      return null

    case 'echo':
      return <div className="text-gray-100 text-xs">{args.join(' ') || ''}</div>

    case 'pwd':
      return <div className="text-gray-100 text-xs">/home/arta/portfolio</div>

    case 'date':
      return <div className="text-gray-100 text-xs">{new Date().toUTCString()}</div>

    case 'uptime':
      return <div className="text-gray-100 text-xs">up 5+ years,  load average: 0.95, 0.87, 0.92  (coffee consumed: ∞)</div>

    case 'neofetch':
    case 'fastfetch':
      return (
        <div className="text-xs space-y-0.5">
          <div className="flex gap-8">
            <pre className="text-green-400 text-[10px] leading-tight">{BANNER}</pre>
            <div className="space-y-0.5 text-gray-300 self-center">
              <div><span className="text-green-300">OS:</span> ARTA-OS v5.0.0</div>
              <div><span className="text-green-300">Role:</span> Tech Lead · Software Architect</div>
              <div><span className="text-green-300">Lang:</span> Python 3.x (Expert)</div>
              <div><span className="text-green-300">DB:</span> PostgreSQL · Redis · MongoDB</div>
              <div><span className="text-green-300">Arch:</span> Clean · DDD · Microservices</div>
              <div><span className="text-green-300">AI:</span> LangChain · LlamaIndex · Anthropic</div>
              <div><span className="text-green-300">Uptime:</span> 5+ years</div>
            </div>
          </div>
        </div>
      )

    default:
      return notFoundOutput(cmd)
  }
}
