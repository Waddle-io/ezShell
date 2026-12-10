/** Faux Hexclave pour les tests : le cookie `hx=<json>` tient lieu de session. */
interface FakeIdentity {
  email: string | null;
  id?: string;
  verified?: boolean;
  github?: string;
}

export const hexclaveCookie = (identity: FakeIdentity) => `hx=${encodeURIComponent(JSON.stringify(identity))}`;

export const fakeHexclaveServer = {
  async getUser(options: { tokenStore: { headers: Headers } }) {
    const raw = options.tokenStore.headers.get("cookie")?.match(/(?:^|;\s*)hx=([^;]+)/)?.[1];
    if (!raw) return null;
    const identity = JSON.parse(decodeURIComponent(raw)) as FakeIdentity;
    return {
      id: identity.id ?? `hx_${identity.email ?? identity.github}`,
      primaryEmail: identity.email,
      primaryEmailVerified: identity.verified ?? true,
      listOAuthProviders: async () => (identity.github ? [{ type: "github", accountId: identity.github }] : []),
    };
  },
};
