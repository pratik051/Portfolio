import { useEffect, useState } from 'react';
import * as THREE from 'three';
import { ArrowUpRight, Mail, Code2, MapPin, Sparkles } from 'lucide-react';

function Github({ size = 24, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const USER = 'pratik051';
const EMAIL = 'pratikshah2056@gmail.com';
const projects = [
  { name: 'assignment', language: 'Repository', url: `https://github.com/${USER}/assignment`, description: 'Coursework and assignment work from my development journey.' },
  { name: 'Downloader', language: 'TypeScript', url: `https://github.com/${USER}/Downloader`, description: 'A TypeScript project. Visit the repository to explore the implementation.' },
  { name: 'lus-project', language: 'JavaScript', url: `https://github.com/${USER}/lus-project`, description: 'A JavaScript project from my GitHub portfolio.' },
  { name: 'Workshop-Full-stack-development', language: 'CSS', url: `https://github.com/${USER}/Workshop-Full-stack-development`, description: 'Workshop work focused on full-stack development.' },
  { name: 'oopd-workshop', language: 'Java', url: `https://github.com/${USER}/oopd-workshop`, description: 'Object-oriented programming and development workshop repository.' }
];
const skills = ['TypeScript', 'JavaScript', 'CSS', 'Java', 'Web Development', 'Full Stack Development', 'AI', 'Open Source Learning'];

function Orb() {
  useEffect(() => {
    const host = document.getElementById('orb-canvas'); if (!host) return;
    const scene = new THREE.Scene(); const camera = new THREE.PerspectiveCamera(38, 1, .1, 100); camera.position.z = 5;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); renderer.setSize(host.clientWidth, host.clientHeight); host.appendChild(renderer.domElement);
    const geometry = new THREE.IcosahedronGeometry(1.23, 5); const material = new THREE.MeshPhysicalMaterial({ color: 0x9b6bff, metalness: .62, roughness: .22, transmission: .12, thickness: 1.2, clearcoat: 1 });
    const sphere = new THREE.Mesh(geometry, material); scene.add(sphere);
    const wire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.34, 2), new THREE.MeshBasicMaterial({ color: 0x9b6bff, wireframe: true, transparent: true, opacity: .2 })); scene.add(wire);
    const coords = []; for (let i = 0; i < 450; i++) { const r = 2 + Math.random() * 1.5, a = Math.random() * Math.PI * 2, b = Math.acos(2 * Math.random() - 1); coords.push(r * Math.sin(b) * Math.cos(a), r * Math.sin(b) * Math.sin(a), r * Math.cos(b)); }
    const points = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: 0xcbb5ff, size: .018, transparent: true, opacity: .7 })); points.geometry.setAttribute('position', new THREE.Float32BufferAttribute(coords, 3)); scene.add(points);
    const light1 = new THREE.PointLight(0xa879ff, 30, 10); light1.position.set(2, 2, 3); scene.add(light1); const light2 = new THREE.PointLight(0x5544ff, 20, 10); light2.position.set(-3, -2, 2); scene.add(light2);
    let frame; const resize = () => { const w = host.clientWidth, h = host.clientHeight; camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h); };
    const observer = new ResizeObserver(resize); observer.observe(host);
    const animate = () => { frame = requestAnimationFrame(animate); sphere.rotation.y += .0025; sphere.rotation.x += .0012; wire.rotation.y -= .0014; points.rotation.y -= .00035; renderer.render(scene, camera); }; animate();
    return () => { cancelAnimationFrame(frame); observer.disconnect(); geometry.dispose(); material.dispose(); renderer.dispose(); if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement); };
  }, []);
  return <div className="orb-stage"><div id="orb-canvas" /><div className="orb-halo" /></div>;
}

function App() {
  const [profile, setProfile] = useState(null);
  useEffect(() => { fetch(`https://api.github.com/users/${USER}`).then(r => r.ok ? r.json() : null).then(setProfile).catch(() => {}); }, []);
  return <main>
    <nav className="nav wrap"><a className="brand" href="#top"><span className="brand-mark">K.</span><span>KAILASH<span className="muted">/DEV</span></span></a><div className="nav-links"><a href="#about">About</a><a href="#stack">Focus</a><a href="#work">Projects</a><a className="nav-cta" href={`https://github.com/${USER}`} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a></div></nav>
    <section id="top" className="hero wrap">
      <div className="hero-copy"><div className="eyebrow"><span className="pulse"/> CS STUDENT · FULL STACK DEVELOPER</div>
        <div className="identity"><img src="/profile.jpg" alt="Kailash Prasad Shah"/><span>HELLO, I'M KAILASH</span></div>
        <h1>Kailash Prasad<br/><span className="gradient">Shah.</span></h1>
        <p className="lead">CS Student | Full Stack Developer. Passionate about Web Development, AI &amp; Open Source Learning. Building. Improving. Learning.</p>
        <div className="hero-actions"><a className="button primary" href="#work">Explore my projects <ArrowUpRight size={16}/></a><a className="button secondary" href={`https://github.com/${USER}`} target="_blank" rel="noreferrer"><Github size={16}/> GitHub profile</a></div>
        <div className="hero-meta"><span><MapPin size={14}/> Nepal</span><span><Code2 size={14}/> Full Stack Developer</span><span><Sparkles size={14}/> Always learning</span></div>
      </div><Orb/><div className="hero-index">01 <span/> INTRODUCTION</div>
    </section>
    <section className="stats wrap"><div><span className="stat-label">PUBLIC REPOSITORIES</span><strong>{profile?.public_repos ?? '—'}</strong></div><div><span className="stat-label">FOLLOWERS</span><strong>{profile?.followers ?? '—'}</strong></div><div><span className="stat-label">FOLLOWING</span><strong>{profile?.following ?? '—'}</strong></div><div><span className="stat-label">LOCATION</span><strong className="stat-word">Nepal</strong></div></section>
    <section id="about" className="section wrap"><div className="section-kicker">01 / ABOUT</div><div className="section-content"><h2>Learning, building<br/><span className="muted">and improving.</span></h2><p className="section-text">I'm Kailash Prasad Shah, a Computer Science student and full stack developer. I'm passionate about web development, artificial intelligence and open-source learning. I use this space to share my coursework, workshop projects and development progress.</p><div className="mini-terminal"><div className="terminal-top"><span/><span/><span/> <label>kailash@dev:~</label></div><div className="terminal-body"><p><i>➜</i> whoami</p><p className="terminal-output">CS Student · Full Stack Developer · Lifelong learner</p><p><i>➜</i> <b className="blink">_</b></p></div></div></div></section>
    <section id="stack" className="section wrap"><div className="section-kicker">02 / INTERESTS</div><div className="section-content"><h2>What I'm<br/><span className="muted">learning and exploring.</span></h2><div className="skills">{skills.map(s => <span className="skill" key={s}><Code2 size={14}/>{s}</span>)}</div><p className="note">Languages and interests shown here are based on the repositories and profile bio visible on my GitHub.</p></div></section>
    <section id="work" className="section wrap"><div className="section-kicker">03 / GITHUB PROJECTS</div><div className="section-content"><div className="work-heading"><div><h2>My GitHub<br/><span className="muted">repositories.</span></h2><p className="section-text small">Pinned repositories from my GitHub profile.</p></div><a className="text-link" href={`https://github.com/${USER}?tab=repositories`} target="_blank" rel="noreferrer">All repositories <ArrowUpRight size={15}/></a></div><div className="project-grid">{projects.map((p, i) => <a className="project" href={p.url} target="_blank" rel="noreferrer" key={p.name}><div className="project-top"><span className="project-no">0{i + 1} / REPOSITORY</span><ArrowUpRight size={17}/></div><h3>{p.name.replaceAll('-', ' ')}</h3><p>{p.description}</p><div className="project-foot"><span className="language"><i/> {p.language}</span><span><Github size={13}/> GitHub</span></div></a>)}</div></div></section>
    <section className="contact wrap"><div><div className="section-kicker">04 / GET IN TOUCH</div><h2>Let's connect<br/><span className="gradient">and build.</span></h2><p>Interested in web development, AI, open source and collaborating on useful ideas.</p></div><div className="contact-links"><a href={`https://github.com/${USER}`} target="_blank" rel="noreferrer"><Github/> GitHub <ArrowUpRight/></a><a href={`mailto:${EMAIL}`}><Mail/> Email <ArrowUpRight/></a></div></section>
    <footer className="footer wrap"><span>© {new Date().getFullYear()} KAILASH PRASAD SHAH</span><span>DESIGNED & BUILT WITH CURIOSITY <span className="purple">✳</span></span><a href="#top">BACK TO TOP ↑</a></footer>
  </main>;
}
export default App;
