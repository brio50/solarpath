import { useEffect, useRef, useState } from "react";
import license from "../../LICENSE?raw";

const TABS = ["License", "Privacy"];

// Joins hard-wrapped lines, so that the text reflows on narrow screens
const licenseText = license.trim().replace(/([^\n])\n(?!\n)/g, "$1 ");

function Section({ title, children }) {
  return (
    <section className="mt-4">
      <h3 className="font-semibold text-zinc-100">{title}</h3>
      <div className="mt-1">{children}</div>
    </section>
  );
}

function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="underline text-zinc-100 hover:text-emerald-400">
      {children}
    </a>
  );
}

// The footer's Legal button and the popup it opens. The consent banner's privacy link (public/consent.js) opens its Privacy tab.
export default function LegalDialog() {
  const dialogRef = useRef(null);
  const [tab, setTab] = useState("License");

  useEffect(() => {
    function openFromBanner(event) {
      if (!event.target.closest('a[href="#privacy"]')) return;
      event.preventDefault();
      setTab("Privacy");
      dialogRef.current.showModal();
    }
    document.addEventListener("click", openFromBanner);
    return () => document.removeEventListener("click", openFromBanner);
  }, []);

  const close = () => dialogRef.current.close();

  function switchWithArrows(event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const other = TABS.find((name) => name !== tab);
    setTab(other);
    document.getElementById(`legal-tab-${other}`).focus();
  }

  const panel = (name) => ({
    id: `legal-panel-${name}`, role: "tabpanel", "aria-labelledby": `legal-tab-${name}`, hidden: tab !== name,
  });

  return (
    <>
      <button type="button" onClick={() => dialogRef.current.showModal()} className="cursor-pointer hover:text-zinc-400 transition-colors">
        Legal
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby="legal-title"
        onClick={(event) => { if (event.target === dialogRef.current) close(); }}
        className="m-auto w-[calc(100%-2rem)] max-w-xl max-h-[85vh] overflow-y-auto rounded-xl border border-zinc-700 bg-zinc-900 text-left text-sm leading-relaxed text-zinc-300 backdrop:bg-black/70"
      >
        <div className="p-5">
          <div className="flex items-center justify-between">
            <h2 id="legal-title" className="text-lg font-semibold text-zinc-100">Legal</h2>
            <button type="button" onClick={close} aria-label="Close" className="cursor-pointer px-2 text-xl leading-none text-zinc-400 hover:text-zinc-100">×</button>
          </div>

          <div role="tablist" aria-label="Legal" onKeyDown={switchWithArrows} className="mt-3 flex border-b border-zinc-700">
            {TABS.map((name) => (
              <button
                key={name} type="button" role="tab" id={`legal-tab-${name}`} aria-controls={`legal-panel-${name}`}
                aria-selected={tab === name} tabIndex={tab === name ? 0 : -1} onClick={() => setTab(name)}
                className="-mb-px cursor-pointer border-b-2 border-transparent px-3 py-2 text-zinc-400 hover:text-zinc-100 aria-selected:border-emerald-500 aria-selected:text-zinc-100"
              >
                {name}
              </button>
            ))}
          </div>

          <div {...panel("License")}>
            <p className="mt-4 whitespace-pre-line">{licenseText}</p>
          </div>

          <div {...panel("Privacy")}>
            <Section title="Analytics">
              If you accept, this site uses Google Analytics to count visits. It sets cookies and sends usage data to Google.{" "}
              <ExternalLink href="https://policies.google.com/technologies/partner-sites">How Google uses this data</ExternalLink>.
              <p className="cookie-choices mt-2">
                <button type="button" data-cookie-choices onClick={close} className="cursor-pointer rounded-md border border-zinc-600 px-3 py-1 text-zinc-100 hover:bg-zinc-800">
                  Cookie choices
                </button>
              </p>
            </Section>

            <Section title="Your location">
              The page&apos;s address holds the place shown, its coordinates, the date and the facing direction, so that a view can be
              shared. With the crosshair button, the coordinates are your own, to about 10 metres. If you accept Google Analytics,
              this site gives it the address without any of these details.
            </Section>

            <Section title="Place search">
              Text typed into the search box is sent to OpenStreetMap to find the place.{" "}
              <ExternalLink href="https://osmfoundation.org/wiki/Privacy_Policy">OpenStreetMap&apos;s privacy policy</ExternalLink>.
            </Section>

            <Section title="Hosting and fonts">
              This site is hosted on GitHub Pages. GitHub logs visitors&apos; IP addresses for security purposes.{" "}
              <ExternalLink href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub&apos;s privacy statement</ExternalLink>.
              {" "}The fonts load from Google Fonts, so Google receives the IP address too.
            </Section>
          </div>
        </div>
      </dialog>
    </>
  );
}
