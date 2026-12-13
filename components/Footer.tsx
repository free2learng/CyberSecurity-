const links: [string, string, string][] = [
  ['TryHackMe', 'https://tryhackme.com', 'Guided beginner paths: Pre Security, then Cyber Security 101'],
  ['OverTheWire Bandit', 'https://overthewire.org/wargames/bandit/', 'Free Linux command-line levels'],
  ['PortSwigger Web Security Academy', 'https://portswigger.net/web-security', 'Free web-attack labs: SQL injection, XSS and more'],
  ['picoCTF', 'https://picoctf.org', 'Free beginner capture-the-flag puzzles'],
  ['CyberDefenders', 'https://cyberdefenders.org', 'Blue-team labs: logs, forensics, incident response'],
  ['Hack The Box', 'https://www.hackthebox.com', 'Harder machines once the basics feel easy'],
  ['OWASP Top 10:2025', 'https://top10.owasp.org/2025/', 'The current list of top web application risks'],
  ['NIST Cybersecurity Framework 2.0', 'https://www.nist.gov/cyberframework', 'The framework behind module 7'],
];
export default function Footer() {
  return (
    <footer className="band foot">
      <div className="wrap">
        <h2>Keep practising on real labs</h2>
        <ul>{links.map(([t, u, d]) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer">{t}</a><span>{d}</span></li>)}</ul>
        <p>Content checked against sources available in December 2026. Real-world cases describe public reporting; figures marked &quot;about&quot; are estimates. Names, logs, passwords and IP addresses in the labs are made-up samples, and most IPs come from ranges reserved for documentation. Labs are simulations: nothing real is scanned or attacked. Your progress is saved in this browser only.</p>
      </div>
    </footer>
  );
}
