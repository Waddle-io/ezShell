import CopyCommand from "../_ui/CopyCommand";

const PIPX_COMMANDS = [
  ["Debian / Ubuntu", "sudo apt install pipx && pipx ensurepath"],
  ["macOS (Homebrew)", "brew install pipx && pipx ensurepath"],
  ["Fedora", "sudo dnf install pipx && pipx ensurepath"],
  ["Arch Linux", "sudo pacman -S python-pipx && pipx ensurepath"],
  ["Windows (PowerShell)", "py -m pip install --user pipx; py -m pipx ensurepath"],
] as const;

export default function PipxHelp() {
  return (
    <details style={{ marginTop: "16px", fontSize: "13px", color: "var(--text-muted)" }}>
      <summary style={{ cursor: "pointer", color: "var(--text-dim)", userSelect: "none" }}>
        <span>pipx n'est pas encore installé ?</span>
      </summary>

      <div style={{ marginTop: "12px", padding: "16px", borderRadius: "8px", background: "var(--surface)", border: "1px solid var(--border)" }}>
        <p style={{ margin: "0 0 12px", fontSize: "13px" }}>
          Installez pipx sur votre système en une commande :
        </p>

        <div style={{ display: "grid", gap: "8px" }}>
          {PIPX_COMMANDS.map(([sys, cmd]) => (
            <div key={sys} style={{ display: "grid", gridTemplateColumns: "minmax(120px, auto) minmax(0, 1fr)", alignItems: "center", gap: "12px" }}>
              <span style={{ fontSize: "12px", color: "var(--text-dim)" }}>{sys}</span>
              <CopyCommand value={cmd} prompt={false} label={`Copier pour ${sys}`} />
            </div>
          ))}
        </div>
      </div>
    </details>
  );
}
