import Tag from "./Tag";
import styles from "./mockups.module.css";

function Frame({ title, right, caption, children }: { title: string; right?: string; caption?: string; children: React.ReactNode }) {
  return (
    <figure style={{ margin: 0 }}>
      <div className={styles.frame}>
        <div className={styles.head}>
          <span>{title}</span>
          {right && <span>{right}</span>}
        </div>
        <div className={styles.body}>{children}</div>
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}

/** 01 — le panneau de diagnostic */
export function PanelMock() {
  return (
    <Frame title="ezShell · diagnostic" right="Alt+E" caption="Aperçu du panneau (exemple).">
      <div className={styles.kv}><span className={styles.k}>Cause</span><span>vite n&apos;est pas installé dans ce projet.</span></div>
      <div className={styles.kv}><span className={styles.k}>Commande</span><code className={`${styles.cmd} ${styles.cmdAccent}`}>npm install -D vite</code></div>
      <div className={styles.kv}><span className={styles.k}>Risque</span><span><Tag tone="ok">faible</Tag></span></div>
      <div className={styles.keys}>
        <span><kbd>Entrée</kbd> insérer</span><span><kbd>e</kbd> modifier</span><span><kbd>c</kbd> copier</span><span><kbd>q</kbd> fermer</span>
      </div>
    </Frame>
  );
}

/** 02 — niveaux de risque */
export function RiskMock() {
  return (
    <Frame title="Niveau de risque" caption="Exemples de commandes et de leur traitement.">
      <div className={styles.riskRow}>
        <Tag tone="ok">faible</Tag>
        <code className={styles.cmd}>npm install -D vite</code>
        <p className={styles.riskNote}><kbd>Entrée</kbd> insère la commande dans le prompt.</p>
      </div>
      <div className={styles.riskRow}>
        <Tag tone="warn">moyen</Tag>
        <code className={styles.cmd}>sudo chown -R $USER ~/.npm</code>
        <p className={styles.riskNote}><kbd>Entrée</kbd> insère, tu relis avant de valider.</p>
      </div>
      <div className={styles.riskRow}>
        <Tag tone="danger">élevé</Tag>
        <code className={styles.cmd}>git reset --hard origin/main</code>
        <p className={styles.riskNote}><kbd>y</kbd> pour confirmer explicitement l&apos;insertion.</p>
      </div>
    </Frame>
  );
}

/** 03 — masquage des secrets */
export function RedactMock() {
  return (
    <Frame title="Masquage local" right="avant l'envoi" caption="Exemple de masquage (valeurs fictives).">
      <div className={styles.split}>
        <div>
          <div className={styles.label}>Dans ton terminal</div>
          <code className={styles.cmd}>{`git clone https://alice:s3cr3tpass@git.example.com/app.git`}</code>
        </div>
        <div>
          <div className={styles.label}>Ce qui est envoyé</div>
          <code className={styles.cmd}>
            {"git clone https://"}
            <span className={styles.masked}>[REDACTED_CREDENTIALS]</span>
            {"@git.example.com/app.git"}
          </code>
        </div>
        <div>
          <div className={styles.label}>Aussi masqués</div>
          <code className={styles.cmd}>
            {"Authorization: Bearer "}
            <span className={styles.masked}>[REDACTED_TOKEN]</span>
          </code>
        </div>
      </div>
    </Frame>
  );
}

/** 04 — gestionnaire de raccourcis */
export function ShortcutsMock() {
  const rows: [string, string][] = [
    ["Déclencheur shell", "Alt+E"],
    ["Insérer la commande", "Entrée"],
    ["Éditer la commande", "e"],
    ["Copier", "c"],
    ["Poser une question", "/"],
    ["Confirmer risque élevé", "y"],
    ["Quitter", "q"],
  ];
  return (
    <Frame title="Raccourcis clavier ezShell" caption="Le déclencheur se change dans le gestionnaire de raccourcis.">
      <table className={styles.table}>
        <thead>
          <tr><th scope="col">Action</th><th scope="col">Touche</th><th scope="col">Statut</th></tr>
        </thead>
        <tbody>
          {rows.map(([a, k]) => (
            <tr key={a}><td>{a}</td><td><kbd>{k}</kbd></td><td><Tag tone="ok">actif</Tag></td></tr>
          ))}
        </tbody>
      </table>
    </Frame>
  );
}

/** 05 — usage du jour, appareils, thème */
export function UsageMock() {
  return (
    <Frame title="Tableau de bord" right="exemple" caption="Valeurs d'exemple, pas des données réelles.">
      <div>
        <div className={styles.usage}><span>Requêtes aujourd&apos;hui</span><strong>7 / 25</strong></div>
        <div className={styles.meter} style={{ marginTop: 10 }}><span className={styles.fill} style={{ "--w": "28%" } as React.CSSProperties} /></div>
      </div>
      <div className={styles.device}>
        <span>Portable · Linux<br /><span className={styles.deviceMeta}>connecté avec ezsh login</span></span>
        <Tag>Révoquer</Tag>
      </div>
      <div className={styles.themes} aria-label="Thèmes disponibles">
        <span className={`${styles.chip} ${styles.chipLight}`}>Clair</span>
        <span className={`${styles.chip} ${styles.chipDark}`}>Sombre</span>
      </div>
    </Frame>
  );
}
