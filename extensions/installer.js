export async function installExtension({ sellerId, extensionId }) {
  // Installation à chaud : enregistre l'extension pour le vendeur
  // sans recompilation de l'application
  return {
    sellerId,
    extensionId,
    installedAt: new Date().toISOString(),
    status: 'installed',
  };
}
