import type { AuthUser, SportFormatId } from "@/types";

/**
 * Demonstration authentication service.
 * Replace these methods with Supabase Auth calls when connecting the production backend.
 */
export interface AuthResult {
  user: AuthUser;
  mode: "demo";
  hasSetup: boolean;
  defaultFormat?: SportFormatId;
  redirectTo: string;
  message: string;
}

export interface DemoAccountPreset {
  id: string;
  label: string;
  subtitle: string;
  email: string;
  password: string;
  user: AuthUser;
  defaultFormat?: SportFormatId;
  redirectTo: string;
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const DEMO_ACCOUNTS: DemoAccountPreset[] = [
  {
    id: "football",
    label: "Football Coach",
    subtitle: "Arsenal · 11v11",
    email: "coach@garudaputra.fc",
    password: "Taktik2026!",
    user: {
      id: "demo-coach-football",
      name: "Coach Arif",
      email: "coach@garudaputra.fc",
      role: "head_coach",
      clubName: "Arsenal",
    },
    defaultFormat: "football-11",
    redirectTo: "/dashboard",
  },
  {
    id: "basketball",
    label: "Basketball Coach",
    subtitle: "Golden State Warriors · 5v5",
    email: "coach@garudahoops.id",
    password: "Taktik2026!",
    user: {
      id: "demo-coach-basketball",
      name: "Coach Raka",
      email: "coach@garudahoops.id",
      role: "head_coach",
      clubName: "Golden State Warriors",
    },
    defaultFormat: "basketball-5",
    redirectTo: "/dashboard",
  },
  {
    id: "parent",
    label: "Parent / Guardian",
    subtitle: "Hendra Maulana · 2 children",
    email: "parent@garudaputra.fc",
    password: "Taktik2026!",
    user: {
      id: "par-1",
      name: "Hendra Maulana",
      email: "parent@garudaputra.fc",
      role: "parent",
      clubName: "Arsenal",
    },
    redirectTo: "/parent",
  },
];

const EXTRA_SEEDED_EMAILS = new Set([
  "demo@taktikpro.com",
  "admin@taktikpro.com",
]);

export const authService = {
  async signIn(email: string, password: string): Promise<AuthResult> {
    await wait(400);
    if (!email || password.length < 6) {
      throw new Error("Please enter a valid email and password (minimum 6 characters).");
    }
    const normalized = email.trim().toLowerCase();
    const matchedPreset = DEMO_ACCOUNTS.find(
      (acc) => acc.email.toLowerCase() === normalized
    );

    if (matchedPreset) {
      return {
        user: matchedPreset.user,
        mode: "demo",
        hasSetup: true,
        defaultFormat: matchedPreset.defaultFormat,
        redirectTo: matchedPreset.redirectTo,
        message: `Signed in as ${matchedPreset.label}.`,
      };
    }

    if (EXTRA_SEEDED_EMAILS.has(normalized)) {
      return {
        user: {
          id: "demo-coach-1",
          name: "Coach Andi",
          email: normalized,
          role: "head_coach",
          clubName: "Arsenal",
        },
        mode: "demo",
        hasSetup: true,
        defaultFormat: "football-11",
        redirectTo: "/dashboard",
        message: "Signed in to pre-configured demo club workspace.",
      };
    }

    const namePart = email.split("@")[0].replace(/[._-]+/g, " ");
    const displayName = namePart.replace(/\b\w/g, (c) => c.toUpperCase()) || "Head Coach";
    return {
      user: {
        id: "demo-coach-custom",
        name: displayName,
        email: normalized,
        role: "head_coach",
        clubName: "Arsenal",
      },
      mode: "demo",
      hasSetup: true,
      defaultFormat: "football-11",
      redirectTo: "/dashboard",
      message: "Signed in using demonstration session with seeded club data.",
    };
  },

  async register(name: string, email: string, clubName?: string): Promise<AuthResult> {
    await wait(550);
    return {
      user: {
        id: "demo-coach-new",
        name,
        email,
        role: "head_coach",
        clubName: clubName || "New Club",
      },
      mode: "demo",
      hasSetup: false,
      redirectTo: "/onboarding",
      message: "Demo account created. Let's configure your team.",
    };
  },

  async requestPasswordReset(email: string): Promise<{ message: string; mode: "demo" }> {
    await wait(450);
    return {
      mode: "demo",
      message: `Demonstration reset link queued for ${email}. No email was sent.`,
    };
  },
};
