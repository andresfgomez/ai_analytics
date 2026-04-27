// ─────────────────────────────────────────────────────────
// Mock Data – AI Metrics Dashboard
// ─────────────────────────────────────────────────────────

function rand(seed: number): number {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

// ── Types ────────────────────────────────────────────────
export type HierarchyLevel = 'svp' | 'vp' | 'director' | 'sm' | 'developer';

export interface OrgNode {
  id: string;
  name: string;
  level: HierarchyLevel;
  svpId?: string;
  vpId?: string;
  directorId?: string;
  smId?: string;
}

export interface UserStory {
  id: string;
  title: string;
  storyPoints: number;
  aiAdopted: boolean;
  aiEffortApplied: number;
  aiTool: string | null;
  tokensConsumed: number;
  month: string;
  sprint: number;
  developerId: string;
  smId: string;
  directorId: string;
  vpId: string;
  svpId: string;
}

// ── Constants ──────────────────────────────────────���─────
export const MONTHS = [
  '2025-10', '2025-11', '2025-12',
  '2026-01', '2026-02', '2026-03', '2026-04',
];
export const MONTH_LABELS: Record<string, string> = {
  '2025-10': 'Oct 2025',
  '2025-11': 'Nov 2025',
  '2025-12': 'Dec 2025',
  '2026-01': 'Jan 2026',
  '2026-02': 'Feb 2026',
  '2026-03': 'Mar 2026',
  '2026-04': 'Apr 2026',
};

const ADOPTION_RATES: Record<string, number> = {
  '2025-10': 0.30,
  '2025-11': 0.41,
  '2025-12': 0.52,
  '2026-01': 0.60,
  '2026-02': 0.68,
  '2026-03': 0.76,
  '2026-04': 0.83,
};

const SP_VALUES = [1, 2, 3, 5, 8, 13];
export const AI_TOOLS = ['Cursor', 'Claude Code', 'GitHub Copilot', 'ChatGPT'];

export const TOOL_COLORS: Record<string, string> = {
  'Cursor': '#6366f1',
  'Claude Code': '#f59e0b',
  'GitHub Copilot': '#10b981',
  'ChatGPT': '#3b82f6',
};

const TOKEN_RANGES: Record<string, [number, number]> = {
  'Cursor':          [45_000, 210_000],
  'Claude Code':     [90_000, 520_000],
  'GitHub Copilot':  [22_000, 140_000],
  'ChatGPT':         [50_000, 310_000],
};

const STORY_TITLES = [
  'Implement OAuth2 authentication flow',
  'Build REST API for user management',
  'Add unit tests for checkout module',
  'Refactor database connection layer',
  'Create responsive dashboard UI',
  'Fix memory leak in background worker',
  'Integrate Stripe payment gateway',
  'Implement full-text search feature',
  'Build user profile settings page',
  'Add PDF export functionality',
  'Optimize SQL queries for reporting',
  'Implement WebSocket real-time alerts',
  'Set up CI/CD pipeline with GitHub Actions',
  'Add global error handling middleware',
  'Build data validation microservice',
  'Implement RBAC access control system',
  'Create onboarding wizard flow',
  'Integrate analytics tracking events',
  'Build admin control panel features',
  'Write database migration scripts',
  'Create end-to-end API test suite',
  'Add rate limiting to public endpoints',
  'Build file upload microservice',
  'Add multi-language i18n support',
  'Implement audit trail logging',
  'Create bulk data export pipeline',
  'Build notification preferences UI',
  'Add dark mode toggle feature',
  'Optimize React component rendering',
  'Create infrastructure monitoring dashboard',
];

// ── Organization ─────────────────────────────────────────
export const svps: OrgNode[] = [
  { id: 'svp1', name: 'Carlos Montoya', level: 'svp' },
  { id: 'svp2', name: 'Ana Rivera',     level: 'svp' },
];

export const vps: OrgNode[] = [
  { id: 'vp1', name: 'Roberto Vargas',   level: 'vp', svpId: 'svp1' },
  { id: 'vp2', name: 'María Gutiérrez', level: 'vp', svpId: 'svp1' },
  { id: 'vp3', name: 'Diego Hernández', level: 'vp', svpId: 'svp2' },
  { id: 'vp4', name: 'Elena Martínez',  level: 'vp', svpId: 'svp2' },
];

export const directors: OrgNode[] = [
  { id: 'dir1', name: 'Laura Sánchez',    level: 'director', vpId: 'vp1', svpId: 'svp1' },
  { id: 'dir2', name: 'Pablo Morales',    level: 'director', vpId: 'vp1', svpId: 'svp1' },
  { id: 'dir3', name: 'Sofía Castro',     level: 'director', vpId: 'vp2', svpId: 'svp1' },
  { id: 'dir4', name: 'Andrés López',     level: 'director', vpId: 'vp2', svpId: 'svp1' },
  { id: 'dir5', name: 'Valentina Torres', level: 'director', vpId: 'vp3', svpId: 'svp2' },
  { id: 'dir6', name: 'Fernando Ruiz',    level: 'director', vpId: 'vp3', svpId: 'svp2' },
  { id: 'dir7', name: 'Isabel Mendoza',   level: 'director', vpId: 'vp4', svpId: 'svp2' },
  { id: 'dir8', name: 'Alejandro Ramos',  level: 'director', vpId: 'vp4', svpId: 'svp2' },
];

export const seniorManagers: OrgNode[] = [
  { id: 'sm1',  name: 'Jorge Peña',        level: 'sm', directorId: 'dir1', vpId: 'vp1', svpId: 'svp1' },
  { id: 'sm2',  name: 'Camila Rojas',      level: 'sm', directorId: 'dir1', vpId: 'vp1', svpId: 'svp1' },
  { id: 'sm3',  name: 'Ricardo Silva',     level: 'sm', directorId: 'dir2', vpId: 'vp1', svpId: 'svp1' },
  { id: 'sm4',  name: 'Natalia Flores',    level: 'sm', directorId: 'dir2', vpId: 'vp1', svpId: 'svp1' },
  { id: 'sm5',  name: 'Gabriel Ortiz',     level: 'sm', directorId: 'dir3', vpId: 'vp2', svpId: 'svp1' },
  { id: 'sm6',  name: 'Patricia Vega',     level: 'sm', directorId: 'dir3', vpId: 'vp2', svpId: 'svp1' },
  { id: 'sm7',  name: 'Mauricio Jiménez',  level: 'sm', directorId: 'dir4', vpId: 'vp2', svpId: 'svp1' },
  { id: 'sm8',  name: 'Daniela Reyes',     level: 'sm', directorId: 'dir4', vpId: 'vp2', svpId: 'svp1' },
  { id: 'sm9',  name: 'Sebastián Mora',    level: 'sm', directorId: 'dir5', vpId: 'vp3', svpId: 'svp2' },
  { id: 'sm10', name: 'Andrea Suárez',     level: 'sm', directorId: 'dir5', vpId: 'vp3', svpId: 'svp2' },
  { id: 'sm11', name: 'Cristian Medina',   level: 'sm', directorId: 'dir6', vpId: 'vp3', svpId: 'svp2' },
  { id: 'sm12', name: 'Lorena Herrera',    level: 'sm', directorId: 'dir6', vpId: 'vp3', svpId: 'svp2' },
  { id: 'sm13', name: 'Nicolás Aguilar',   level: 'sm', directorId: 'dir7', vpId: 'vp4', svpId: 'svp2' },
  { id: 'sm14', name: 'Marcela Ríos',      level: 'sm', directorId: 'dir7', vpId: 'vp4', svpId: 'svp2' },
  { id: 'sm15', name: 'Felipe Castillo',   level: 'sm', directorId: 'dir8', vpId: 'vp4', svpId: 'svp2' },
  { id: 'sm16', name: 'Verónica Espinoza', level: 'sm', directorId: 'dir8', vpId: 'vp4', svpId: 'svp2' },
];

const FIRST_NAMES = ['Javier','Daniela','Miguel','Valeria','Andrés','Lucía','Carlos','Paulina','Luis','Fernanda','Marco','Ana','Juan','Sofía','Pedro','Isabella','Diego','Camila','Rodrigo','Gabriela','Tomás','Natalia','Rafael','Mónica','Santiago','Laura','Mateo','Diana','Emilio','Claudia','Alejandro','Patricia','Óscar','Mariana','Ernesto','Beatriz','Félix','Silvia','Julio','Renata','Armando','Gisela','Héctor','Ximena','Eduardo','Rosa','Rubén','Teresa'];
const LAST_NAMES  = ['García','Rodríguez','López','Martínez','González','Pérez','Sánchez','Ramírez','Torres','Flores','Rivera','Gómez','Díaz','Reyes','Cruz','Morales','Ortiz','Gutiérrez','Chávez','Ramos','Vargas','Castillo','Jiménez','Moreno','Navarro','Medina','Aguilar','Castro','Ruiz','Herrera','Mendoza','Silva','Rojas','Vega','Suárez','Delgado','Núñez','Fuentes','Paredes','Molina'];

export const developers: OrgNode[] = seniorManagers.flatMap((sm, smIdx) =>
  [0, 1, 2].map(devIdx => {
    const ns = smIdx * 3 + devIdx;
    return {
      id: `dev-${sm.id}-${devIdx}`,
      name: `${FIRST_NAMES[ns % FIRST_NAMES.length]} ${LAST_NAMES[(ns * 7) % LAST_NAMES.length]}`,
      level: 'developer' as HierarchyLevel,
      smId: sm.id,
      directorId: sm.directorId,
      vpId: sm.vpId,
      svpId: sm.svpId,
    };
  })
);

// ── Story generation ─────────────────────────────────────
function generateStories(): UserStory[] {
  const stories: UserStory[] = [];
  developers.forEach((dev, di) => {
    MONTHS.forEach((month, mi) => {
      const n = 3 + Math.floor(rand(di * 997 + mi * 13) * 3); // 3-5 stories
      for (let i = 0; i < n; i++) {
        const seed = di * 100_000 + mi * 1_000 + i;
        const aiAdopted = rand(seed) < ADOPTION_RATES[month];
        const sp = SP_VALUES[Math.floor(rand(seed + 1) * SP_VALUES.length)];
        let aiEffort = sp;
        let tool: string | null = null;
        let tokens = 0;
        if (aiAdopted) {
          aiEffort = Math.max(1, Math.round(sp * (0.38 + rand(seed + 2) * 0.44)));
          tool = AI_TOOLS[Math.floor(rand(seed + 3) * AI_TOOLS.length)];
          const [lo, hi] = TOKEN_RANGES[tool];
          tokens = Math.floor(lo + rand(seed + 4) * (hi - lo));
        }
        stories.push({
          id: `s-${dev.id}-${month}-${i}`,
          title: STORY_TITLES[Math.floor(rand(seed + 5) * STORY_TITLES.length)],
          storyPoints: sp,
          aiAdopted,
          aiEffortApplied: aiEffort,
          aiTool: tool,
          tokensConsumed: tokens,
          month,
          sprint: mi * 2 + 1 + Math.floor(rand(seed + 6) * 2),
          developerId: dev.id,
          smId: dev.smId!,
          directorId: dev.directorId!,
          vpId: dev.vpId!,
          svpId: dev.svpId!,
        });
      }
    });
  });
  return stories;
}

export const userStories: UserStory[] = generateStories();