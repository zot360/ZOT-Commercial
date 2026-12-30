interface Extension {
  id: string;
  name: string;
  version: string;
  description: string;
  priceCents: number;
  category: string;
}

interface ExtensionManagerProps {
  extensions: Extension[];
  onInstall: (extensionId: string) => void;
  isSubscribed: boolean;
}

export default function ExtensionManager({
  extensions,
  onInstall,
  isSubscribed,
}: ExtensionManagerProps) {
  return (
    <section className="zot-extension-manager">
      <h2>Extensions installables</h2>
      {extensions.map((ext) => (
        <article key={ext.id} className="zot-extension-card">
          <h3>{ext.name}</h3>
          <p>{ext.description}</p>
          <span>{ext.priceCents / 100} €</span>
          <button
            disabled={!isSubscribed}
            onClick={() => onInstall(ext.id)}
          >
            {isSubscribed ? 'Installer' : 'Abonnement requis'}
          </button>
        </article>
      ))}
    </section>
  );
}
