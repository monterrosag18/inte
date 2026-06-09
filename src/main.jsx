import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BarChart3,
  Bell,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Code2,
  Database,
  Eye,
  EyeOff,
  FileText,
  Flame,
  GraduationCap,
  Home,
  LineChart,
  Menu,
  MessageCircle,
  Play,
  Plus,
  Rocket,
  Search,
  Settings,
  SlidersHorizontal,
  Sparkles,
  Star,
  Target,
  Trophy,
  User,
  Users,
  X,
} from "lucide-react";
import "./styles.css";

const students = [
  ["Laura M.", 98, "Top Performer", "gold"],
  ["Daniel R.", 95, "Excellent", "cyan"],
  ["Camila T.", 92, "Excellent", "coral"],
  ["Andres V.", 89, "Great", "violet"],
  ["Sofia G.", 87, "Great", "pink"],
];

const skills = [
  ["Speaking", 88, "violet"],
  ["Writing", 76, "blue"],
  ["Listening", 82, "mint"],
  ["Grammar", 79, "gold"],
  ["Vocabulary", 71, "pink"],
];

const toolCards = [
  {
    title: "Trello",
    text: "Organize your tasks, sprint planning and team workflow.",
    label: "Tasks Completed",
    value: "72%",
    icon: LayoutIcon,
    color: "violet",
  },
  {
    title: "GitHub",
    text: "Store your code, collaborate and build amazing projects.",
    label: "Repositories",
    value: "8",
    icon: Code2,
    color: "mint",
  },
  {
    title: "Docusaurus",
    text: "Create and manage beautiful documentation for your projects.",
    label: "Docs Published",
    value: "5",
    icon: BookOpen,
    color: "green",
  },
  {
    title: "Discord",
    text: "Connect with your community and team in real time.",
    label: "Unread Messages",
    value: "3",
    icon: MessageCircle,
    color: "violet",
  },
  {
    title: "Challenges",
    text: "Complete coding challenges and level up your skills.",
    label: "Completed",
    value: "14 / 20",
    icon: Trophy,
    color: "orange",
  },
  {
    title: "Profile",
    text: "Track your progress, achievements and learning journey.",
    label: "Achievements",
    value: "12",
    icon: User,
    color: "blue",
  },
];

const views = [
  { id: "landing", label: "Landing", icon: Rocket },
  { id: "coder", label: "Coder", icon: Code2 },
  { id: "teacher", label: "Profesor Ingles", icon: GraduationCap },
  { id: "tl", label: "Team Leader", icon: Trophy },
  { id: "skills", label: "Habilidades", icon: Star },
  { id: "dashboard", label: "Dashboard", icon: BarChart3 },
  { id: "database", label: "DB Map", icon: Database },
];

const initialDbTables = [
  {
    id: "academies",
    name: "academies",
    domain: "Organization",
    color: "violet",
    x: 70,
    y: 70,
    fields: ["id PK", "name", "city", "status"],
  },
  {
    id: "cohorts",
    name: "cohorts",
    domain: "Organization",
    color: "violet",
    x: 330,
    y: 70,
    fields: ["id PK", "academy_id FK", "name", "start_date", "status"],
  },
  {
    id: "users",
    name: "users",
    domain: "Identity",
    color: "blue",
    x: 70,
    y: 270,
    fields: ["id PK", "full_name", "email", "global_role", "avatar_url"],
  },
  {
    id: "cohort_members",
    name: "cohort_members",
    domain: "Identity",
    color: "blue",
    x: 330,
    y: 270,
    fields: ["id PK", "cohort_id FK", "user_id FK", "cohort_role", "is_fixed_leader"],
  },
  {
    id: "cells",
    name: "cells",
    domain: "Scrum Core",
    color: "mint",
    x: 600,
    y: 70,
    fields: ["id PK", "cohort_id FK", "leader_user_id FK", "name", "base_number"],
  },
  {
    id: "sprints",
    name: "sprints",
    domain: "Scrum Core",
    color: "mint",
    x: 600,
    y: 270,
    fields: ["id PK", "cohort_id FK", "number", "start_date", "end_date", "status"],
  },
  {
    id: "sprint_cells",
    name: "sprint_cells",
    domain: "Sprint Runtime",
    color: "green",
    x: 870,
    y: 170,
    fields: ["id PK", "sprint_id FK", "cell_id FK", "leader_user_id FK", "github_url"],
  },
  {
    id: "sprint_cell_members",
    name: "sprint_cell_members",
    domain: "Sprint Runtime",
    color: "green",
    x: 1140,
    y: 170,
    fields: ["id PK", "sprint_cell_id FK", "user_id FK", "member_role", "joined_at"],
  },
  {
    id: "rotation_runs",
    name: "rotation_runs",
    domain: "Rotation",
    color: "gold",
    x: 870,
    y: 410,
    fields: ["id PK", "sprint_id FK", "generated_by FK", "status", "confirmed_at"],
  },
  {
    id: "rotation_assignments",
    name: "rotation_assignments",
    domain: "Rotation",
    color: "gold",
    x: 1140,
    y: 410,
    fields: ["id PK", "rotation_run_id FK", "rotator_user_id FK", "target_sprint_cell_id FK"],
  },
  {
    id: "kanban_boards",
    name: "kanban_boards",
    domain: "Kanban",
    color: "coral",
    x: 70,
    y: 520,
    fields: ["id PK", "sprint_cell_id FK", "title", "status"],
  },
  {
    id: "kanban_columns",
    name: "kanban_columns",
    domain: "Kanban",
    color: "coral",
    x: 330,
    y: 520,
    fields: ["id PK", "board_id FK", "name", "position"],
  },
  {
    id: "tasks",
    name: "tasks",
    domain: "Kanban",
    color: "coral",
    x: 600,
    y: 520,
    fields: ["id PK", "column_id FK", "assignee_user_id FK", "title", "priority", "status"],
  },
  {
    id: "ceremonies",
    name: "ceremonies",
    domain: "Ceremonies",
    color: "pink",
    x: 870,
    y: 650,
    fields: ["id PK", "sprint_cell_id FK", "type", "scheduled_at", "closed_at"],
  },
  {
    id: "ceremony_notes",
    name: "ceremony_notes",
    domain: "Ceremonies",
    color: "pink",
    x: 1140,
    y: 650,
    fields: ["id PK", "ceremony_id FK", "author_user_id FK", "content"],
  },
  {
    id: "evaluation_cycles",
    name: "evaluation_cycles",
    domain: "Evaluation",
    color: "violet",
    x: 70,
    y: 770,
    fields: ["id PK", "sprint_id FK", "status", "opened_at", "closed_at"],
  },
  {
    id: "evaluations",
    name: "evaluations",
    domain: "Evaluation",
    color: "violet",
    x: 330,
    y: 770,
    fields: ["id PK", "cycle_id FK", "evaluator_user_id FK", "evaluated_user_id FK", "type"],
  },
  {
    id: "evaluation_dimensions",
    name: "evaluation_dimensions",
    domain: "Evaluation",
    color: "violet",
    x: 600,
    y: 770,
    fields: ["id PK", "name", "description", "max_score"],
  },
  {
    id: "evaluation_scores",
    name: "evaluation_scores",
    domain: "Evaluation",
    color: "violet",
    x: 870,
    y: 770,
    fields: ["id PK", "evaluation_id FK", "dimension_id FK", "score", "comment"],
  },
  {
    id: "rose_awards",
    name: "rose_awards",
    domain: "Gamification",
    color: "pink",
    x: 1140,
    y: 850,
    fields: ["id PK", "sprint_id FK", "sprint_cell_id FK", "awarded_by FK", "reason"],
  },
  {
    id: "user_profiles",
    name: "user_profiles",
    domain: "Profile",
    color: "blue",
    x: 330,
    y: 1010,
    fields: ["id PK", "user_id FK", "bio", "xp", "level", "public_slug"],
  },
  {
    id: "github_links",
    name: "github_links",
    domain: "Integrations",
    color: "mint",
    x: 870,
    y: 1010,
    fields: ["id PK", "sprint_cell_id FK", "url", "link_type", "created_by FK"],
  },
];

const initialDbLinks = [
  ["academies", "cohorts", "1:N"],
  ["cohorts", "cohort_members", "1:N"],
  ["users", "cohort_members", "1:N"],
  ["cohorts", "cells", "1:N"],
  ["users", "cells", "leader"],
  ["cohorts", "sprints", "1:N"],
  ["sprints", "sprint_cells", "1:N"],
  ["cells", "sprint_cells", "1:N"],
  ["sprint_cells", "sprint_cell_members", "1:N"],
  ["users", "sprint_cell_members", "1:N"],
  ["sprints", "rotation_runs", "1:N"],
  ["rotation_runs", "rotation_assignments", "1:N"],
  ["users", "rotation_assignments", "rotator"],
  ["sprint_cells", "rotation_assignments", "target"],
  ["sprint_cells", "kanban_boards", "1:1"],
  ["kanban_boards", "kanban_columns", "1:N"],
  ["kanban_columns", "tasks", "1:N"],
  ["users", "tasks", "assignee"],
  ["sprint_cells", "ceremonies", "1:N"],
  ["ceremonies", "ceremony_notes", "1:N"],
  ["sprints", "evaluation_cycles", "1:N"],
  ["evaluation_cycles", "evaluations", "1:N"],
  ["users", "evaluations", "evaluator"],
  ["evaluation_dimensions", "evaluation_scores", "1:N"],
  ["evaluations", "evaluation_scores", "1:N"],
  ["sprints", "rose_awards", "1:N"],
  ["sprint_cells", "rose_awards", "winner"],
  ["users", "user_profiles", "1:1"],
  ["sprint_cells", "github_links", "1:N"],
];

const dbCanvasSize = { width: 5200, height: 3600 };
const dbTableSize = { width: 250, height: 112 };
const dbFreeSpace = { right: 1200, bottom: 900 };

const dbTablePositions = {
  academies: { x: 160, y: 520 },
  cohorts: { x: 620, y: 520 },
  users: { x: 160, y: 1030 },
  cohort_members: { x: 620, y: 1030 },
  user_profiles: { x: 1080, y: 1030 },
  cells: { x: 1080, y: 300 },
  sprints: { x: 1080, y: 700 },
  sprint_cells: { x: 1580, y: 520 },
  sprint_cell_members: { x: 2080, y: 300 },
  github_links: { x: 2080, y: 740 },
  rotation_runs: { x: 1580, y: 80 },
  rotation_assignments: { x: 2080, y: 80 },
  kanban_boards: { x: 1580, y: 1220 },
  kanban_columns: { x: 2080, y: 1220 },
  tasks: { x: 2580, y: 1220 },
  ceremonies: { x: 1580, y: 1680 },
  ceremony_notes: { x: 2080, y: 1680 },
  evaluation_cycles: { x: 620, y: 2140 },
  evaluations: { x: 1080, y: 2140 },
  evaluation_dimensions: { x: 1080, y: 2580 },
  evaluation_scores: { x: 1580, y: 2140 },
  rose_awards: { x: 2080, y: 2140 },
};

const dbTableDetails = {
  academies: {
    titleEs: "Academias",
    summary: "Sedes o unidades academicas que agrupan cohortes.",
  },
  cohorts: {
    titleEs: "Cohortes",
    summary: "Grupo principal de estudiantes de una ruta o periodo.",
  },
  users: {
    titleEs: "Usuarios",
    summary: "Personas del sistema: admin, TL, lideres y estudiantes.",
  },
  cohort_members: {
    titleEs: "Miembros de cohorte",
    summary: "Une usuarios con una cohorte y define su rol dentro de ella.",
  },
  cells: {
    titleEs: "Celulas base",
    summary: "Equipos base de la cohorte con su lider fijo.",
  },
  sprints: {
    titleEs: "Sprints",
    summary: "Ciclos de trabajo con fechas, numero y estado.",
  },
  sprint_cells: {
    titleEs: "Celulas por sprint",
    summary: "La version real de cada celula durante un sprint especifico.",
  },
  sprint_cell_members: {
    titleEs: "Integrantes del sprint",
    summary: "Rotadores y lider asignados a cada celula del sprint.",
  },
  rotation_runs: {
    titleEs: "Generaciones de rotacion",
    summary: "Intentos de rotacion automatica antes de confirmar el sprint.",
  },
  rotation_assignments: {
    titleEs: "Asignaciones de rotacion",
    summary: "Resultado detallado: estudiante rotador hacia celula destino.",
  },
  kanban_boards: {
    titleEs: "Tableros Kanban",
    summary: "Tablero de trabajo de una celula en un sprint.",
  },
  kanban_columns: {
    titleEs: "Columnas Kanban",
    summary: "Estados visuales del tablero: To Do, Progress, Review, Done.",
  },
  tasks: {
    titleEs: "Tareas",
    summary: "Tickets del sprint, responsables, prioridad y estado.",
  },
  ceremonies: {
    titleEs: "Ceremonias Scrum",
    summary: "Planning, review y retrospectiva registradas en plataforma.",
  },
  ceremony_notes: {
    titleEs: "Notas de ceremonia",
    summary: "Acuerdos, conclusiones y evidencias escritas por el equipo.",
  },
  evaluation_cycles: {
    titleEs: "Ciclos de evaluacion",
    summary: "Apertura y cierre de evaluaciones asociadas a un sprint.",
  },
  evaluations: {
    titleEs: "Evaluaciones",
    summary: "Evaluacion lider-rotador, rotador-lider o autoevaluacion.",
  },
  evaluation_dimensions: {
    titleEs: "Dimensiones",
    summary: "Criterios evaluables: tecnica, liderazgo, comunicacion, equipo.",
  },
  evaluation_scores: {
    titleEs: "Puntajes",
    summary: "Notas por dimension y comentario asociado.",
  },
  rose_awards: {
    titleEs: "Rosas otorgadas",
    summary: "Reconocimiento del sprint para la celula ganadora.",
  },
  user_profiles: {
    titleEs: "Perfiles publicos",
    summary: "Nivel, XP, bio, historial visible e identidad del estudiante.",
  },
  github_links: {
    titleEs: "Links de GitHub",
    summary: "Repos u organizaciones vinculadas manualmente a una celula.",
  },
};

const dbDomainLanes = [
  ["Entrada academica", "academies", "cohorts"],
  ["Personas y roles", "users", "cohort_members", "user_profiles"],
  ["Configuracion Scrum", "cells", "sprints"],
  ["Centro logico: celula del sprint", "sprint_cells", "sprint_cell_members", "github_links"],
  ["Rotacion", "rotation_runs", "rotation_assignments"],
  ["Trabajo y ceremonias", "kanban_boards", "kanban_columns", "tasks", "ceremonies", "ceremony_notes"],
  ["Evaluacion y Rosa", "evaluation_cycles", "evaluations", "evaluation_dimensions", "evaluation_scores", "rose_awards"],
];

function LayoutIcon(props) {
  return <BarChart3 {...props} />;
}

function App() {
  const [active, setActive] = useState("landing");
  const CurrentView = useMemo(() => {
    return {
      landing: LandingPage,
      coder: CoderDashboard,
      teacher: TeacherDashboard,
      tl: TeamLeaderDashboard,
      skills: SkillsView,
      dashboard: GeneralDashboard,
      database: DatabaseMapView,
    }[active];
  }, [active]);

  return (
    <main className="prototype">
      <FloatingMenu active={active} setActive={setActive} />
      <CurrentView />
    </main>
  );
}

function FloatingMenu({ active, setActive }) {
  return (
    <div className="floating-menu">
      <div className="floating-logo">R</div>
      {views.map((view) => {
        const Icon = view.icon;
        return (
          <button
            key={view.id}
            className={active === view.id ? "active" : ""}
            onClick={() => setActive(view.id)}
            title={view.label}
          >
            <Icon size={18} />
            <span>{view.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function LandingPage() {
  return (
    <section className="landing-page page">
      <header className="landing-nav">
        <Brand mark="R" title="Riwi" />
        <nav>
          <a>Inicio</a>
          <a>Servicios</a>
          <a>Dashboard</a>
          <a>Contacto</a>
        </nav>
        <button className="pill-button">Comenzar</button>
      </header>

      <section className="hero-grid">
        <div className="hero-copy">
          <span className="tag">
            <Sparkles size={14} /> Experiencias digitales inteligentes
          </span>
          <h1>
            Construimos <strong>experiencias digitales</strong>{" "}
            <em>inteligentes</em>
          </h1>
          <p>
            Disenamos dashboards, automatizacion y productos visuales que
            conectan datos, tecnologia y creatividad.
          </p>
          <div className="hero-actions">
            <button className="glow-button">Comenzar</button>
            <button className="ghost-button">
              Ver demo <Play size={17} />
            </button>
          </div>
          <div className="mini-benefits">
            <span>
              <Search size={17} /> Diseno estrategico
            </span>
            <span>
              <BarChart3 size={17} /> Datos inteligentes
            </span>
            <span>
              <CheckCircle2 size={17} /> Resultados reales
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="fox-orbit">
            <img src="/mockups/landing-main.jpeg" alt="" />
          </div>
          <MetricFloat title="Rendimiento" value="78%" top="8%" left="8%" />
          <MetricFloat title="Usuarios activos" value="12,540" top="18%" right="1%" />
          <MetricFloat title="Automatizaciones" value="132" bottom="18%" left="2%" />
        </div>
      </section>

      <section className="video-showcase">
        <div className="video-card">
          <img src="/mockups/landing-stars.jpeg" alt="" />
          <button className="play-button">
            <Play fill="currentColor" />
          </button>
          <div className="video-progress">
            <span>0:00 / 1:25</span>
            <div />
          </div>
        </div>
        <div className="go-panel">
          <blockquote>Transformamos ideas en productos digitales unicos.</blockquote>
          <button>GO</button>
        </div>
      </section>

      <section className="mission-grid">
        <div className="mission-stack">
          <InfoBlock icon={Target} title="MISION" color="coral">
            Crear soluciones digitales intuitivas y visualmente memorables que
            simplifiquen procesos y potencien decisiones.
          </InfoBlock>
          <InfoBlock icon={Sparkles} title="VISION" color="mint">
            Convertirnos en una referencia creativa y tecnologica en
            experiencias visuales para productos digitales.
          </InfoBlock>
        </div>
        <div className="wide-art">
          <img src="/mockups/landing-main.jpeg" alt="" />
        </div>
      </section>

      <section className="process-grid">
        <div>
          <h2>Como lo construimos?</h2>
          <ProcessStep n="01" title="Investigacion y estrategia" />
          <ProcessStep n="02" title="Diseno UX/UI" />
          <ProcessStep n="03" title="Arquitectura y dashboards" />
          <ProcessStep n="04" title="Automatizacion e inteligencia de datos" />
          <ProcessStep n="05" title="Deploy y optimizacion" />
        </div>
        <div className="code-art">
          <img src="/mockups/landing-compact.jpeg" alt="" />
          <div className="tech-stack">
            <span>API</span>
            <span>JS</span>
            <span>TS</span>
            <span>AWS</span>
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <Brand mark="R" title="Riwi" />
        <nav>
          <a>Inicio</a>
          <a>Servicios</a>
          <a>Dashboard</a>
          <a>Contacto</a>
        </nav>
        <div className="socials">
          <span>Tw</span>
          <span>In</span>
          <span>Ig</span>
        </div>
      </footer>
    </section>
  );
}

function CoderDashboard() {
  return (
    <DashboardShell
      title="Welcome back, Celula!"
      subtitle="Continue learning, building and growing."
      mode="coder"
      sideTitle="Coder Dashboard"
    >
      <section className="resource-header">
        <div>
          <h2>Your Tools & Resources</h2>
          <p>All the platforms you need in one place.</p>
        </div>
        <MiniProgress />
      </section>
      <section className="tool-grid">
        {toolCards.map((card) => (
          <ToolCard key={card.title} {...card} />
        ))}
      </section>
      <section className="bottom-row">
        <QuoteCard />
        <LevelCard />
      </section>
    </DashboardShell>
  );
}

function TeacherDashboard() {
  return (
    <DashboardShell
      title="English Performance Dashboard"
      subtitle="Track student growth and engagement."
      sideTitle="Analytics"
    >
      <section className="stats-row three">
        <StatCard icon={Users} label="Coders" value="124" note="Active students" color="coral" />
        <StatCard icon={BarChart3} label="Celula" value="86%" note="Avg. group performance" color="mint" />
        <MetricCard />
      </section>
      <section className="analytics-grid">
        <Panel className="chart-panel">
          <PanelTitle title="Progress Over Time" action="Filter Students" />
          <LineGraph />
        </Panel>
        <TopStudents />
        <Panel>
          <PanelTitle title="Skills Comparison" />
          <SkillBars />
        </Panel>
        <Panel>
          <PanelTitle title="Skills Distribution" />
          <BarGraph />
        </Panel>
      </section>
    </DashboardShell>
  );
}

function TeamLeaderDashboard() {
  return (
    <DashboardShell
      title="English Team Overview"
      subtitle="Track progress, engagement and performance."
      sideTitle="Analytics"
      mode="tl"
    >
      <section className="stats-row four">
        <StatCard icon={LineChart} label="Average Progress" value="84%" note="12% vs last month" color="violet" />
        <StatCard icon={Users} label="Active Students" value="124" note="8 new this week" color="blue" />
        <StatCard icon={Trophy} label="Best Student" value="Laura M." note="98 points" color="gold" />
        <StatCard icon={FileText} label="Homework Completion" value="92%" note="9% vs last month" color="mint" />
      </section>
      <section className="tl-grid">
        <Panel className="chart-panel">
          <PanelTitle title="Overall Progress Over Time" action="Filter Students" hot />
          <LineGraph extra />
        </Panel>
        <TopStudents />
        <Panel>
          <PanelTitle title="Skills Overview" />
          <SkillBars />
        </Panel>
        <Panel>
          <PanelTitle title="Attendance Heatmap" />
          <Heatmap />
        </Panel>
      </section>
      <section className="bottom-row">
        <QuoteCard />
        <LevelCard />
      </section>
    </DashboardShell>
  );
}

function SkillsView() {
  return (
    <DashboardShell
      title="Skills & Learning Journey"
      subtitle="Visual tracking for speaking, writing, grammar and growth."
      sideTitle="Skills"
      mode="skills"
    >
      <section className="skills-hero">
        <div>
          <span className="tag">
            <Star size={14} /> Level 7 Explorer
          </span>
          <h2>Every skill grows with consistent practice.</h2>
          <p>Follow each area, unlock achievements and keep the learning rose alive.</p>
        </div>
        <div className="rose-card">
          <img src="/mockups/coder-dashboard.jpeg" alt="" />
          <strong>620 / 1000 XP</strong>
          <div className="progress"><span style={{ width: "62%" }} /></div>
        </div>
      </section>
      <section className="skills-layout">
        <Panel>
          <PanelTitle title="Skill Mastery" />
          <SkillBars large />
        </Panel>
        <Panel>
          <PanelTitle title="Weekly Focus" />
          <BarGraph />
        </Panel>
        <Panel className="chart-panel">
          <PanelTitle title="Learning Progress" />
          <LineGraph />
        </Panel>
      </section>
    </DashboardShell>
  );
}

function GeneralDashboard() {
  return (
    <DashboardShell
      title="Fox Learning Dashboard"
      subtitle="A complete visual control center for the platform."
      sideTitle="Dashboard"
      mode="general"
    >
      <section className="general-grid">
        <Panel className="hero-panel">
          <div>
            <span className="tag">
              <Flame size={14} /> 12 Day streak
            </span>
            <h2>Learning, code and analytics in one universe.</h2>
            <p>Una vista general para navegar el estilo completo del producto.</p>
          </div>
          <img src="/mockups/team-overview.jpeg" alt="" />
        </Panel>
        <MiniProgress />
        <TopStudents compact />
        <Panel>
          <PanelTitle title="Platform Health" />
          <SkillBars />
        </Panel>
        <Panel className="chart-panel">
          <PanelTitle title="Global Growth" />
          <LineGraph extra />
        </Panel>
      </section>
    </DashboardShell>
  );
}

function DatabaseMapView() {
  const [tables, setTables] = useState(() =>
    initialDbTables.map((table) => ({
      ...table,
      ...dbTableDetails[table.id],
      ...dbTablePositions[table.id],
    }))
  );
  const [visibleIds, setVisibleIds] = useState(() => initialDbTables.map((table) => table.id));
  const [draftName, setDraftName] = useState("");
  const [draftFields, setDraftFields] = useState("");
  const [selectedId, setSelectedId] = useState("sprint_cells");
  const [zoom, setZoom] = useState(0.5);
  const [dragState, setDragState] = useState(null);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editDraft, setEditDraft] = useState({ titleEs: "", summary: "", fields: "" });
  const canvasRef = useRef(null);

  const visibleSet = useMemo(() => new Set(visibleIds), [visibleIds]);
  const visibleTables = tables.filter((table) => visibleSet.has(table.id));
  const selectedTable = tables.find((table) => table.id === selectedId) ?? visibleTables[0];
  const visibleLinks = initialDbLinks.filter(([from, to]) => visibleSet.has(from) && visibleSet.has(to));
  const customCount = tables.filter((table) => table.domain === "Draft").length;
  const titleFor = (id) => {
    const table = tables.find((item) => item.id === id);
    return table?.titleEs ?? table?.name ?? id;
  };
  const selectedRelations = selectedTable
    ? initialDbLinks
        .filter(([from, to]) => from === selectedTable.id || to === selectedTable.id)
        .map(([from, to, label]) =>
          from === selectedTable.id
            ? `Sale hacia ${titleFor(to)} (${label})`
            : `Recibe de ${titleFor(from)} (${label})`
        )
    : [];
  const referenceTables = visibleTables.slice(0, 8);

  const toggleTable = (id) => {
    setVisibleIds((current) => {
      if (current.includes(id)) {
        return current.filter((item) => item !== id);
      }
      return [...current, id];
    });
  };

  const addTable = () => {
    const cleanName = draftName.trim().toLowerCase().replace(/\s+/g, "_");
    if (!cleanName) return;

    const id = `draft_${cleanName}_${Date.now()}`;
    const newTable = {
      id,
      name: cleanName,
      titleEs: cleanName.replace(/_/g, " "),
      summary: "Tabla borrador agregada para discutir campos y relaciones.",
      domain: "Draft",
      color: "gold",
      x: 1300,
      y: 90 + customCount * 180,
      fields: draftFields
        .split(",")
        .map((field) => field.trim())
        .filter(Boolean)
        .slice(0, 7),
    };
    if (newTable.fields.length === 0) {
      newTable.fields = ["id PK", "created_at", "notes"];
    }

    setTables((current) => [...current, newTable]);
    setVisibleIds((current) => [...current, id]);
    setSelectedId(id);
    setDraftName("");
    setDraftFields("");
  };

  const removeDraftTable = (id) => {
    setTables((current) => current.filter((table) => table.id !== id));
    setVisibleIds((current) => current.filter((item) => item !== id));
    if (selectedId === id) {
      setSelectedId("sprint_cells");
    }
  };

  const centerLogic = () => {
    const canvas = canvasRef.current;
    const centerTable = tables.find((table) => table.id === "sprint_cells");
    if (!canvas || !centerTable) return;
    canvas.scrollLeft = Math.max(0, (centerTable.x + dbTableSize.width / 2) * zoom - canvas.clientWidth / 2);
    canvas.scrollTop = Math.max(0, (centerTable.y + dbTableSize.height / 2) * zoom - canvas.clientHeight / 2);
  };

  useEffect(() => {
    if (selectedId === "sprint_cells" || isFocusMode) {
      window.requestAnimationFrame(centerLogic);
    }
  }, [zoom, isFocusMode]);

  const beginEdit = () => {
    if (!selectedTable) return;
    setEditDraft({
      titleEs: selectedTable.titleEs ?? selectedTable.name,
      summary: selectedTable.summary ?? "",
      fields: selectedTable.fields.join("\n"),
    });
    setIsEditing(true);
  };

  const saveEdit = () => {
    if (!selectedTable) return;
    setTables((current) =>
      current.map((table) =>
        table.id === selectedTable.id
          ? {
              ...table,
              titleEs: editDraft.titleEs.trim() || table.titleEs,
              summary: editDraft.summary.trim() || table.summary,
              fields: editDraft.fields
                .split("\n")
                .map((field) => field.trim())
                .filter(Boolean),
            }
          : table
      )
    );
    setIsEditing(false);
  };

  const resetLayout = () => {
    setTables((current) =>
      current.map((table) =>
        dbTablePositions[table.id] ? { ...table, ...dbTablePositions[table.id] } : table
      )
    );
  };

  const startDrag = (id, event) => {
    if (event.button !== 0) return;
    const table = tables.find((item) => item.id === id);
    if (!table) return;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    setSelectedId(id);
    setDragState({
      id,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: table.x,
      originY: table.y,
    });
  };

  const moveDrag = (event) => {
    if (!dragState) return;
    const logicalMaxX = dbCanvasSize.width - dbTableSize.width - 40;
    const logicalMaxY = dbCanvasSize.height - 280;
    const nextX = Math.max(
      20,
      Math.min(logicalMaxX, dragState.originX + (event.clientX - dragState.startX) / zoom)
    );
    const nextY = Math.max(
      40,
      Math.min(logicalMaxY, dragState.originY + (event.clientY - dragState.startY) / zoom)
    );
    setTables((current) =>
      current.map((table) =>
        table.id === dragState.id ? { ...table, x: Math.round(nextX), y: Math.round(nextY) } : table
      )
    );
  };

  const endDrag = () => {
    setDragState(null);
  };

  return (
    <section className={`database-page page ${isFocusMode ? "focus-mode" : ""}`}>
      {!isFocusMode && <header className="db-hero panel">
        <div>
          <span className="tag">
            <Database size={14} /> B612 Data Architecture
          </span>
          <h1>Mapa visual de base de datos</h1>
          <p>
            Un espacio para entender que tabla se conecta con cual, prender o
            apagar partes del dominio y anotar nuevas tablas antes de llevarlo a
            PostgreSQL.
          </p>
        </div>
        <div className="db-summary">
          <strong>{tables.length}</strong>
          <span>tablas candidatas</span>
          <strong>{visibleLinks.length}</strong>
          <span>relaciones visibles</span>
        </div>
      </header>}

      <section className="db-reference-board panel">
        <div className="db-reference-main">
          <span className="tag">
            <Database size={14} /> Diccionario de tablas
          </span>
          <h2>{selectedTable ? selectedTable.titleEs : "Selecciona una tabla"}</h2>
          <p>
            {selectedTable
              ? `${selectedTable.summary} Nombre tecnico: ${selectedTable.name}.`
              : "Selecciona una tabla del mapa para ver su descripcion y referencias."}
          </p>
          <div className="db-reference-links">
            {selectedRelations.length > 0 ? (
              selectedRelations.map((relation) => <span key={relation}>{relation}</span>)
            ) : (
              <span>Sin relaciones directas visibles.</span>
            )}
          </div>
        </div>
        <div className="db-reference-list">
          {referenceTables.map((table) => (
            <button
              key={table.id}
              className={selectedTable?.id === table.id ? "active" : ""}
              onClick={() => setSelectedId(table.id)}
            >
              <strong>{table.titleEs}</strong>
              <small>{table.summary}</small>
            </button>
          ))}
        </div>
      </section>

      <section className="db-workspace">
        <aside className="db-controls panel">
          <div className="db-control-head">
            <h2>Tablas</h2>
            <button onClick={() => setVisibleIds(tables.map((table) => table.id))}>
              <Eye size={16} /> Ver todo
            </button>
            <button onClick={resetLayout}>
              Ordenar
            </button>
          </div>

          <div className="db-table-toggle-list">
            {tables.map((table) => {
              const isVisible = visibleSet.has(table.id);
              return (
                <button
                  key={table.id}
                  className={`db-toggle ${isVisible ? "active" : ""}`}
                  onClick={() => toggleTable(table.id)}
                >
                  {isVisible ? <Eye size={16} /> : <EyeOff size={16} />}
                  <span>{table.name}</span>
                  <small>{table.domain}</small>
                </button>
              );
            })}
          </div>

          <div className="db-add-box">
            <h3>Agregar tabla borrador</h3>
            <input
              value={draftName}
              onChange={(event) => setDraftName(event.target.value)}
              placeholder="ej: attendance_logs"
            />
            <textarea
              value={draftFields}
              onChange={(event) => setDraftFields(event.target.value)}
              placeholder="campos separados por coma: id PK, user_id FK, date"
            />
            <button onClick={addTable}>
              <Plus size={17} /> Agregar al mapa
            </button>
          </div>
        </aside>

        <main className="db-canvas-shell panel">
          <div className="db-canvas-toolbar">
            <div>
              <h2>Flujo del trabajo</h2>
              <p>{"El centro es Celulas por sprint: ahi convergen rotacion, equipo, tablero, ceremonias, evaluacion y rosa."}</p>
            </div>
            <div className="db-toolbar-actions">
              <div className="db-zoom-controls" aria-label="Zoom del mapa">
                {[0.32, 0.42, 0.5, 0.68, 0.85, 1].map((value) => (
                  <button
                    key={value}
                    className={zoom === value ? "active" : ""}
                    onClick={() => setZoom(value)}
                  >
                    {Math.round(value * 100)}%
                  </button>
                ))}
              </div>
              <button className="db-focus-button" onClick={() => setIsFocusMode((current) => !current)}>
                {isFocusMode ? "Salir de vista completa" : "Ver completo"}
              </button>
              <button className="db-focus-button" onClick={centerLogic}>
                Centrar logica
              </button>
              <div className="db-flow-pills">
                <span>Core</span>
                <span>Runtime</span>
                <span>Gamification</span>
              </div>
            </div>
          </div>

          <div className="db-canvas" ref={canvasRef}>
            <div
              className="db-map-scaled-space"
              style={{
                width: dbCanvasSize.width * zoom + dbFreeSpace.right,
                height: dbCanvasSize.height * zoom + dbFreeSpace.bottom,
              }}
            >
              <div
                className="db-map-plane"
                style={{
                  width: dbCanvasSize.width,
                  height: dbCanvasSize.height,
                  transform: `scale(${zoom})`,
                }}
              >
                <svg viewBox={`0 0 ${dbCanvasSize.width} ${dbCanvasSize.height}`} aria-hidden="true">
                  <defs>
                    <marker id="arrowHead" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
                      <path d="M0,0 L0,6 L9,3 z" />
                    </marker>
                  </defs>
                  {dbDomainLanes.map(([lane, ...ids]) => {
                    const laneTables = ids
                      .map((id) => tables.find((table) => table.id === id))
                      .filter(Boolean);
                    if (laneTables.every((table) => !visibleSet.has(table.id))) return null;
                    const minX = Math.min(...laneTables.map((table) => table.x)) - 24;
                    const minY = Math.min(...laneTables.map((table) => table.y)) - 58;
                    const maxX = Math.max(...laneTables.map((table) => table.x)) + dbTableSize.width + 24;
                    const maxY = Math.max(...laneTables.map((table) => table.y)) + 150;
                    return (
                      <g key={lane} className="db-lane">
                        <rect x={minX} y={minY} width={maxX - minX} height={maxY - minY} />
                        <text x={minX + 18} y={minY + 30}>{lane}</text>
                      </g>
                    );
                  })}
                  {visibleLinks.map(([from, to, label]) => {
                    const source = tables.find((table) => table.id === from);
                    const target = tables.find((table) => table.id === to);
                    if (!source || !target) return null;
                    const horizontal = Math.abs(target.x - source.x) >= Math.abs(target.y - source.y);
                    const x1 = source.x + (horizontal && target.x > source.x ? dbTableSize.width : dbTableSize.width / 2);
                    const y1 = source.y + (horizontal ? 76 : 148);
                    const x2 = target.x + (horizontal && target.x > source.x ? -8 : dbTableSize.width / 2);
                    const y2 = target.y + (horizontal ? 76 : -8);
                    const midX = (x1 + x2) / 2;
                    const midY = (y1 + y2) / 2;
                    return (
                      <g key={`${from}-${to}`}>
                        <path d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`} />
                        <text x={midX} y={midY - 8}>{label}</text>
                      </g>
                    );
                  })}
                </svg>

                {visibleTables.map((table) => (
                  <DatabaseTableCard
                    key={table.id}
                    table={table}
                    isSelected={selectedTable?.id === table.id}
                    onSelect={() => setSelectedId(table.id)}
                    onDragStart={startDrag}
                    onDragMove={moveDrag}
                    onDragEnd={endDrag}
                    onRemove={table.domain === "Draft" ? () => removeDraftTable(table.id) : null}
                  />
                ))}
              </div>
            </div>
          </div>
        </main>

        <aside className="db-inspector panel">
          <div className="db-inspector-head">
            <h2>Inspector</h2>
            {selectedTable && (
              <button onClick={isEditing ? saveEdit : beginEdit}>
                {isEditing ? "Guardar" : "Editar"}
              </button>
            )}
          </div>
          {selectedTable ? (
            <>
              <span className={`db-domain ${selectedTable.color}`}>{selectedTable.domain}</span>
              {isEditing ? (
                <div className="db-edit-form">
                  <label>
                    Titulo visible
                    <input
                      value={editDraft.titleEs}
                      onChange={(event) => setEditDraft((current) => ({ ...current, titleEs: event.target.value }))}
                    />
                  </label>
                  <label>
                    Descripcion
                    <textarea
                      value={editDraft.summary}
                      onChange={(event) => setEditDraft((current) => ({ ...current, summary: event.target.value }))}
                    />
                  </label>
                  <label>
                    Campos, uno por linea
                    <textarea
                      value={editDraft.fields}
                      onChange={(event) => setEditDraft((current) => ({ ...current, fields: event.target.value }))}
                    />
                  </label>
                  <button className="db-cancel-edit" onClick={() => setIsEditing(false)}>Cancelar</button>
                </div>
              ) : (
                <>
                  <h3>{selectedTable.titleEs ?? selectedTable.name}</h3>
                  <code>{selectedTable.name}</code>
                  <p>
                    {selectedTable.summary} Participa en{" "}
                    {
                      initialDbLinks.filter(([from, to]) => from === selectedTable.id || to === selectedTable.id)
                        .length
                    }{" "}
                    relaciones del borrador.
                  </p>
                  <div className="db-field-list">
                    {selectedTable.fields.map((field) => (
                      <span key={field}>{field}</span>
                    ))}
                  </div>
                </>
              )}
              <div className="db-inspector-note">
                <strong>Nota senior</strong>
                <p>
                  Primero validamos nombres, ownership y cardinalidad. Luego lo
                  llevamos a migraciones EF Core con constraints, indices y
                  seeds.
                </p>
              </div>
            </>
          ) : (
            <p>Selecciona una tabla para ver sus campos.</p>
          )}
        </aside>
      </section>
    </section>
  );
}

function DatabaseTableCard({ table, isSelected, onSelect, onRemove, onDragStart, onDragMove, onDragEnd }) {
  return (
    <article
      className={`db-table-card ${table.color} ${table.id === "sprint_cells" ? "core-table" : ""} ${isSelected ? "selected" : ""}`}
      style={{ left: table.x, top: table.y }}
      onClick={onSelect}
      onPointerDown={(event) => onDragStart(table.id, event)}
      onPointerMove={onDragMove}
      onPointerUp={onDragEnd}
      onPointerCancel={onDragEnd}
    >
      <header>
        <div>
          <span>{table.domain}</span>
          <h3>{table.titleEs ?? table.name}</h3>
          <code>{table.name}</code>
        </div>
        {onRemove && (
          <button
            onPointerDown={(event) => event.stopPropagation()}
            onClick={(event) => {
              event.stopPropagation();
              onRemove();
            }}
            aria-label={`Quitar ${table.name}`}
          >
            <X size={15} />
          </button>
        )}
      </header>
      <ul>
        {table.fields.map((field) => (
          <li key={field}>{field}</li>
        ))}
      </ul>
    </article>
  );
}

function DashboardShell({ title, subtitle, sideTitle, children, mode = "" }) {
  const navItems = [
    [Home, "Dashboard"],
    [Users, "Students"],
    [BarChart3, "Analytics"],
    [Trophy, "Rankings"],
    [CalendarDays, "Attendance"],
    [FileText, "Reports"],
    [Settings, "Settings"],
  ];

  return (
    <section className={`dashboard-page page ${mode}`}>
      <aside className="sidebar">
        <Brand mark="fox" title="Fox Learning" subtitle={sideTitle} />
        <nav>
          {navItems.map(([Icon, label], index) => (
            <button key={label} className={index === 0 ? "active" : ""}>
              <Icon size={20} />
              {label}
            </button>
          ))}
        </nav>
        <div className="side-card rose">
          <img src="/mockups/coder-dashboard.jpeg" alt="" />
          <p>The rose grows with every effort.</p>
          <div className="progress"><span style={{ width: "78%" }} /></div>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="topbar">
          <div>
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </div>
          <div className="search-box">
            <Search size={19} />
            <span>Search anything...</span>
          </div>
          <div className="top-actions">
            <button><Bell size={20} /></button>
            <button><Settings size={20} /></button>
            <div className="profile-pill">
              <span className="avatar">AR</span>
              <div>
                <strong>Alex R.</strong>
                <small>Team Leader</small>
              </div>
              <ChevronDown size={16} />
            </div>
          </div>
        </header>
        {children}
      </main>
    </section>
  );
}

function Brand({ mark, title, subtitle }) {
  return (
    <div className="brand">
      <div className={`brand-mark ${mark === "fox" ? "fox" : ""}`}>{mark === "fox" ? "" : mark}</div>
      <div>
        <strong>{title}</strong>
        {subtitle && <span>{subtitle}</span>}
      </div>
    </div>
  );
}

function MetricFloat({ title, value, ...style }) {
  return (
    <div className="metric-float" style={style}>
      <span>{title}</span>
      <strong>{value}</strong>
      <MiniSpark />
    </div>
  );
}

function MiniSpark() {
  return (
    <svg viewBox="0 0 120 40" aria-hidden="true">
      <polyline points="2,34 18,27 31,30 47,18 64,21 80,11 98,15 118,4" />
    </svg>
  );
}

function InfoBlock({ icon: Icon, title, children, color }) {
  return (
    <div className={`info-block ${color}`}>
      <Icon size={34} />
      <div>
        <h3>{title}</h3>
        <p>{children}</p>
      </div>
    </div>
  );
}

function ProcessStep({ n, title }) {
  return (
    <div className="process-step">
      <span>{n}</span>
      <div>
        <strong>{title}</strong>
        <p>Conectamos estrategia, visualizacion y tecnologia.</p>
      </div>
    </div>
  );
}

function MiniProgress() {
  return (
    <div className="mini-progress panel">
      <div>
        <span>My Progress</span>
        <strong>84%</strong>
      </div>
      <div className="progress"><span style={{ width: "84%" }} /></div>
      <MiniSpark />
    </div>
  );
}

function ToolCard({ title, text, label, value, icon: Icon, color }) {
  return (
    <article className={`tool-card panel ${color}`}>
      <div className="tool-copy">
        <h3>
          <Icon size={36} />
          {title}
        </h3>
        <p>{text}</p>
        <button>Open {title}</button>
      </div>
      <div className="tool-art">
        <img src="/mockups/coder-dashboard.jpeg" alt="" />
      </div>
      <footer>
        <span>{label}</span>
        <strong>{value}</strong>
      </footer>
    </article>
  );
}

function Panel({ children, className = "" }) {
  return <section className={`panel ${className}`}>{children}</section>;
}

function PanelTitle({ title, action, hot }) {
  return (
    <div className="panel-title">
      <div>
        <h3>{title}</h3>
      </div>
      {action && (
        <button className={hot ? "hot-filter" : ""}>
          <SlidersHorizontal size={17} /> {action}
        </button>
      )}
    </div>
  );
}

function StatCard({ icon: Icon, label, value, note, color }) {
  return (
    <article className={`stat-card panel ${color}`}>
      <div className="stat-icon">
        <Icon size={28} />
      </div>
      <span>{label}</span>
      <strong>{value}</strong>
      <p>{note}</p>
      <MiniSpark />
    </article>
  );
}

function MetricCard() {
  return (
    <article className="metric-card panel">
      <h3>Metricas</h3>
      <div>
        <span>Attendance Avg.</span>
        <strong>92%</strong>
      </div>
      <div>
        <span>Homework Comp.</span>
        <strong>89%</strong>
      </div>
      <div>
        <span>Overall Score</span>
        <strong>8.6</strong>
      </div>
    </article>
  );
}

function LineGraph({ extra = false }) {
  const lines = [
    { color: "#b65cff", points: "10,160 70,128 130,98 190,91 250,73 310,76 370,59 430,37 490,30 550,22 610,15 670,4" },
    { color: "#58a8ff", points: "10,190 70,160 130,136 190,130 250,111 310,112 370,88 430,75 490,64 550,53 610,39 670,26" },
    { color: "#58e0c1", points: "10,210 70,185 130,167 190,164 250,150 310,148 370,130 430,116 490,103 550,95 610,83 670,68" },
    { color: "#ffc354", points: "10,228 70,205 130,190 190,184 250,170 310,168 370,151 430,139 490,126 550,118 610,104 670,89" },
  ];
  if (extra) {
    lines.push({ color: "#ff5a8f", points: "10,240 70,235 130,226 190,218 250,207 310,201 370,192 430,184 490,178 550,171 610,163 670,152" });
  }
  return (
    <div className="line-graph">
      <div className="legend">
        {["Speaking", "Listening", "Grammar", "Attendance", extra ? "Homework" : ""].filter(Boolean).map((item, i) => (
          <span key={item} style={{ "--dot": lines[i].color }}>{item}</span>
        ))}
      </div>
      <svg viewBox="0 0 700 260" preserveAspectRatio="none">
        <defs>
          <linearGradient id="graphGlow" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#a95cff" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#a95cff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M10 160 L70 128 L130 98 L190 91 L250 73 L310 76 L370 59 L430 37 L490 30 L550 22 L610 15 L670 4 L670 250 L10 250 Z" fill="url(#graphGlow)" />
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={`h-${i}`} x1="0" x2="700" y1={30 + i * 40} y2={30 + i * 40} />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={`v-${i}`} x1={35 + i * 58} x2={35 + i * 58} y1="18" y2="246" />
        ))}
        {lines.map((line) => (
          <polyline key={line.color} points={line.points} style={{ "--line": line.color }} />
        ))}
      </svg>
      <div className="week-labels">
        {Array.from({ length: 12 }).map((_, i) => <span key={i}>W{i + 1}</span>)}
      </div>
    </div>
  );
}

function SkillBars({ large = false }) {
  return (
    <div className={`skill-bars ${large ? "large" : ""}`}>
      {skills.map(([name, value, color]) => (
        <div key={name} className={`skill-row ${color}`}>
          <span>{name}</span>
          <div className="progress"><span style={{ width: `${value}%` }} /></div>
          <strong>{value}%</strong>
        </div>
      ))}
    </div>
  );
}

function BarGraph() {
  return (
    <div className="bar-graph">
      {skills.slice(0, 4).map(([name, value, color]) => (
        <div key={name}>
          <strong>{value}%</strong>
          <span className={color} style={{ height: `${value}%` }} />
          <small>{name}</small>
        </div>
      ))}
    </div>
  );
}

function TopStudents({ compact = false }) {
  return (
    <Panel className={`top-students ${compact ? "compact" : ""}`}>
      <PanelTitle title="Top Students" />
      <div className="student-list">
        {students.map(([name, score, badge, color], index) => (
          <article key={name} className={color}>
            <span className="rank">{index + 1}</span>
            <span className="student-avatar">{name.slice(0, 2)}</span>
            <div>
              <strong>{name}</strong>
              <small>{badge}</small>
              <div className="progress"><span style={{ width: `${score}%` }} /></div>
            </div>
            <b>{score}</b>
          </article>
        ))}
      </div>
      <button className="full-ranking">View Full Ranking</button>
    </Panel>
  );
}

function Heatmap() {
  return (
    <div className="heatmap">
      {Array.from({ length: 84 }).map((_, i) => (
        <span key={i} style={{ "--heat": `${35 + ((i * 17) % 65)}%` }} />
      ))}
    </div>
  );
}

function QuoteCard() {
  return (
    <Panel className="quote-card">
      <span>“</span>
      <p>What is essential is invisible to the eyes, but very real in the heart.</p>
      <div className="rose-mini" />
    </Panel>
  );
}

function LevelCard() {
  return (
    <Panel className="level-card">
      <div className="orb" />
      <div>
        <span>Team Level</span>
        <strong>Explorer</strong>
        <div className="progress"><span style={{ width: "62%" }} /></div>
      </div>
      <b>Lv. 7</b>
    </Panel>
  );
}

createRoot(document.getElementById("root")).render(<App />);
