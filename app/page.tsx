import type { Metadata, Viewport } from "next";
import Button from "./_ui/Button";
import Card from "./_ui/Card";
import CopyCommand from "./_ui/CopyCommand";
import HeroTerminal from "./_ui/HeroTerminal";
import InstallTabs from "./_ui/InstallTabs";
import NumberedSection from "./_ui/NumberedSection";
import { PanelMock, RedactMock, RiskMock, ShortcutsMock, UsageMock } from "./_ui/Mockups";
import Reveal from "./_ui/Reveal";
import RichText from "./_ui/RichText";
import Tag from "./_ui/Tag";
import { FAQ, FEATURES, FINAL_CTA, HERO, INSTALL, OPEN_SOURCE, PRIVACY, QUOTAS, SITE } from "./_content/fr";
import { ANONYMOUS_PLAN, PLANS } from "@/lib/plans";
import { latestReleased } from "@/lib/version";
import PipxHelp from "./_landing/PipxHelp";
import styles from "./landing.module.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "ezShell · Ton terminal t'explique ses erreurs",
  description:
    "Assistant terminal pour développeurs. Diagnostic des erreurs shell et correction insérée directement dans ton prompt, sans exécution automatique. Open source (MIT).",
  applicationName: "ezShell",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "ezShell",
    locale: "fr_FR",
    title: "ezShell · Ton terminal t'explique ses erreurs",
    description: "Une commande plante ? Alt+E : ezShell analyse la cause et glisse la correction directement dans ton prompt.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ezShell · Ton terminal t'explique ses erreurs",
    description: "Une commande plante ? Alt+E : ezShell analyse la cause et glisse la correction directement dans ton prompt.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07080a" },
    { media: "(prefers-color-scheme: light)", color: "#f6f7f9" },
  ],
};

const MOCKUPS = [PanelMock, RiskMock, RedactMock, ShortcutsMock, UsageMock];

function SectionHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <Reveal className={styles.head}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 className={styles.h2}>{title}</h2>
      {lead && <p className={styles.lead}>{lead}</p>}
    </Reveal>
  );
}

export default function Home() {
  const version = latestReleased();

  return (
    <>
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <main id="contenu" className={styles.wrap}>
        {/* Hero */}
        <section className={styles.hero} aria-labelledby="titre">
          <div className={styles.glow} aria-hidden="true" />
          
          <h1 id="titre" className={styles.title}>
            {HERO.titleLead} <em>{HERO.titleEmphasis}</em>
          </h1>
          <p className={styles.subtitle}>
            Une commande échoue ? Appuie sur <kbd>Alt</kbd>+<kbd>E</kbd> 
          </p>
          <div className={styles.tags}>
            {HERO.tags.map((t) => (
              <Tag key={t} tone="accent">{t}</Tag>
            ))}
          </div>
          <div className={styles.actions}>
            <Button href="#installation" size="lg">{HERO.primary}</Button>
            <Button href="/docs" variant="secondary" size="lg">{HERO.secondary}</Button>
          </div>
          <div className={styles.demo}>
            <HeroTerminal version={version} />
          </div>
        </section>

        {/* Sections numérotées */}
        <div id="fonctionnalites">
          {FEATURES.map((f, i) => {
            const Mock = MOCKUPS[i];
            return (
              <div key={f.id}>
                <NumberedSection id={f.id} n={String(i + 1).padStart(2, "0")} title={f.title} bullets={f.bullets} tags={f.tags} flip={i % 2 === 1}>
                  <Mock />
                </NumberedSection>
                {i === 2 && (
                  <Reveal className={styles.mid}>
                    <p>Prêt pour ta prochaine erreur ?</p>
                    <Button href="#installation" size="lg">{HERO.primary}</Button>
                  </Reveal>
                )}
              </div>
            );
          })}
        </div>

        {/* Installation */}
        <section id="installation" className={styles.block} aria-labelledby="install-t">
          <Reveal className={styles.head}>
            <p className={styles.eyebrow}>{INSTALL.eyebrow}</p>
            <h2 id="install-t" className={styles.h2}>{INSTALL.title}</h2>
            <p className={styles.lead}>{INSTALL.intro}</p>
          </Reveal>
          <PipxHelp />
          <div className={styles.steps}>
            <Reveal><Card className={styles.step}>
              <span className={styles.stepNum} aria-hidden="true">1</span>
              <h3>{INSTALL.steps[0].title}</h3>
              <p>{INSTALL.steps[0].text}</p>
              <CopyCommand value={SITE.installCommand} label="Copier la commande d'installation" />
            </Card></Reveal>
            <Reveal delay={80}><Card className={styles.step}>
              <span className={styles.stepNum} aria-hidden="true">2</span>
              <h3>{INSTALL.steps[1].title}</h3>
              <p>{INSTALL.steps[1].text}</p>
              <InstallTabs shells={INSTALL.shells} />
              <p><RichText text={INSTALL.autoInstall} /></p>
            </Card></Reveal>
            <Reveal delay={160}><Card className={styles.step}>
              <span className={styles.stepNum} aria-hidden="true">3</span>
              <h3>{INSTALL.steps[2].title}</h3>
              <p>Ouvre un nouveau terminal. Tape une commande fausse, puis <kbd>Alt</kbd>+<kbd>E</kbd>.</p>
              <CopyCommand value={INSTALL.testCommand} label="Copier la commande de test" />
            </Card></Reveal>
          </div>
          <p className={styles.fine}>{INSTALL.update} · {INSTALL.uninstall}</p>
        </section>

        {/* Quotas */}
        <section id="quotas" className={styles.block} aria-labelledby="quotas-t">
          <Reveal className={styles.head}>
            <p className={styles.eyebrow}>{QUOTAS.eyebrow}</p>
            <h2 id="quotas-t" className={styles.h2}>{QUOTAS.title}</h2>
            <p className={styles.lead}>{QUOTAS.intro}</p>
          </Reveal>
          <div className={styles.grid2}>
            <Reveal><Card className={styles.quota}>
              <h3>{ANONYMOUS_PLAN.name}</h3>
              <div className={styles.big}>{ANONYMOUS_PLAN.dailyQuota}<small>{QUOTAS.perDay}</small></div>
              <p>{QUOTAS.anonymousNote}</p>
            </Card></Reveal>
            <Reveal delay={80}><Card className={styles.quota}>
              <h3>{PLANS.free.name}</h3>
              <div className={styles.big}>{PLANS.free.dailyQuota}<small>{QUOTAS.perDay}</small></div>
              <p>{QUOTAS.accountNote}</p>
            </Card></Reveal>
          </div>
          <p className={styles.fine}><RichText text={QUOTAS.ownKey} /></p>
        </section>

        {/* Open source */}
        <section id="open-source" className={styles.block} aria-labelledby="os-t">
          <Reveal>
            <Card className={styles.os}>
              <p className={styles.eyebrow}>{OPEN_SOURCE.eyebrow}</p>
              <h2 id="os-t" className={styles.h2}>{OPEN_SOURCE.title}</h2>
              <p>{OPEN_SOURCE.text}</p>
              <div className={styles.tags}>
                {OPEN_SOURCE.tags.map((t) => <Tag key={t}>{t}</Tag>)}
              </div>
              <Button href={SITE.github} external variant="secondary">{OPEN_SOURCE.cta}</Button>
            </Card>
          </Reveal>
        </section>

        {/* Confidentialité */}
        <section id="confidentialite" className={styles.block} aria-labelledby="priv-t">
          <Reveal className={styles.head}>
            <p className={styles.eyebrow}>{PRIVACY.eyebrow}</p>
            <h2 id="priv-t" className={styles.h2}>{PRIVACY.title}</h2>
          </Reveal>
          <div className={styles.grid2}>
            <Reveal><Card>
              <h3 className={styles.cardTitle}><Tag tone="accent">envoyé</Tag>{PRIVACY.sentTitle}</h3>
              <ul className={`${styles.list} ${styles.sent}`}>{PRIVACY.sent.map((s) => <li key={s}>{s}</li>)}</ul>
            </Card></Reveal>
            <Reveal delay={80}><Card>
              <h3 className={styles.cardTitle}><Tag tone="danger">jamais</Tag>{PRIVACY.neverTitle}</h3>
              <ul className={`${styles.list} ${styles.never}`}>{PRIVACY.never.map((s) => <li key={s}>{s}</li>)}</ul>
            </Card></Reveal>
          </div>
          <p className={styles.fine}><a href="/confidentialite">{PRIVACY.more}</a></p>
        </section>

        {/* FAQ */}
        <section id="faq" className={styles.block} aria-labelledby="faq-t">
          <SectionHead eyebrow={FAQ.eyebrow} title={FAQ.title} />
          <Reveal className={styles.faq}>
            {FAQ.items.map((it) => (
              <details key={it.q}>
                <summary>{it.q}</summary>
                <p><RichText text={it.a} /></p>
              </details>
            ))}
          </Reveal>
        </section>

        {/* CTA final */}
        <Reveal className={styles.final}>
          <h2>{FINAL_CTA.title}</h2>
          <p>{FINAL_CTA.text}</p>
          <div className={styles.finalCmd}>
            <CopyCommand value={SITE.installCommand} label="Copier la commande d'installation" />
          </div>
          <Button href="#installation" size="lg">{HERO.primary}</Button>
        </Reveal>
      </main>
    </>
  );
}
