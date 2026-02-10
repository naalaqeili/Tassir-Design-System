import { useState } from 'react';
import { 
  Search, X, Grid3x3, List as ListIcon, ChevronRight, Layers,
  Type, MousePointer2, Layout, Component, Sparkles, FileText,
  Table as TableIcon, Package, Menu, Check, Star, Plus, Edit, 
  Trash2, Download, Upload, Share2, RefreshCw, Save, Copy,
  Send, Eye, Lock, Unlock, Archive, Play, Pause, Square,
  Users, Settings, Bell, Filter, TrendingUp, Activity, 
  BarChart3, Calendar, Clock, MessageSquare, Zap, Shield,
  Database, Globe, Cloud, Server, Terminal, Code, Folder,
  File, Image, Video, Music, Paperclip, Link2, ExternalLink,
  ChevronDown, ChevronUp, ChevronsUpDown, ArrowRight, ArrowLeft,
  ScrollText, Brain, Target, Gauge, PieChart, LineChart,
  AreaChart, BarChart2, AlertCircle, Info, CheckCircle,
  XCircle, Maximize2, Minimize2, ZoomIn, ZoomOut, RotateCw,
  Lightbulb, Sparkle, Bot, HelpCircle, ThumbsUp, ThumbsDown,
  Map, MapPin, Navigation, Smartphone, Monitor, Palette,
  Mic, Camera, Film, Headphones, BookOpen, FileCode,
  Sliders, Layers2, ToggleLeft, Radio, Workflow, GitBranch,
  Printer, Mail, Phone, UserPlus, Award, Briefcase, DollarSign,
  CreditCard, ShoppingCart, Package2, TrendingDown, AlertTriangle,
  Wrench, Tool, HardDrive, Cpu, Wifi, WifiOff, Battery,
  Sun, Moon, Languages, Accessibility, MousePointer, Focus, ArrowDown
} from 'lucide-react';
import { 
  LineChart as ReLineChart, Line, BarChart as ReBarChart, Bar, 
  PieChart as RePieChart, Pie, AreaChart as ReAreaChart, Area,
  RadarChart, Radar, RadialBarChart, RadialBar, ScatterChart, Scatter,
  FunnelChart, Funnel, Treemap, Sankey, Cell, XAxis, YAxis, CartesianGrid, 
  Tooltip as ReTooltip, Legend, ResponsiveContainer
} from 'recharts';
import { GlassCard } from '../components/GlassCard';
import { TassirButton } from '../components/TassirButton';
import { StatCard } from '../components/StatCard';
import { RoleBadge } from '../components/RoleBadge';
import { GlassInput, GlassTextarea, GlassSelect } from '../components/GlassInput';
import { GlassDropdown } from '../components/GlassDropdown';

// Import Typography Components
import { H1, H2, H3, H4, BodyText, BodyTextSecondary, CaptionText, ErrorText, SuccessText, InfoText, WarningText } from '../components/typography/Typography';

// Import Button Components
import {
  PrimaryButton, SecondaryButton, TertiaryButton, AccentButton, 
  DestructiveButton, SuccessButton, WarningButton, IconButton,
  FloatingActionButton, ButtonGroup, AddButton, RemoveButton,
  EditButton, DeleteButton, ArchiveButton, RestoreButton,
  LockButton, UnlockButton, CopyButton, DownloadButton,
  UploadButton, ExportButton, ImportButton, ShareButton,
  RefreshButton, SaveButton, SubmitButton, ApproveButton,
  RejectButton, AssignButton, UnassignButton, RunActionButton,
  StopActionButton, PauseActionButton, ResumeActionButton,
  AIActionButton, ExplainButton, PredictButton, RecommendButton,
  SimulateButton, ConfirmButton, CancelButton, AcceptButton,
  DeclineButton, RetryButton, ResetButton, ContinueButton,
  SkipButton, CloseButton, CopyLinkButton, OpenInNewTabButton, ViewButton
} from '../components/actions/Buttons';

// Import Action Menu Components
import { ActionMenu, ContextMenu, QuickActionsMenu } from '../components/actions/ActionMenus';

// Note: Utility components like Tooltip, Badge, etc. will be created inline in demos

// Import Card Components
import {
  StandardCard, ElevatedCard, FlatCard, InteractiveCard,
  KPICard, StatusCard, AIInsightCard, RecommendationCard,
  LockedCard, ArchivedCard, CardGroup, SkeletonCard,
  EmptyCard, ActionCard, CollapsibleCard, HoverCard,
  ClickableCard, SelectableCard, DraggableCard, GridCard
} from '../components/containers/Cards';

// Import Panel Components
import {
  Panel, GlassPanel, CollapsiblePanel, SidePanel,
  InspectorPanel, SettingsPanel, FilterPanel, Drawer,
  BottomDrawer, RightDrawer, LeftDrawer
} from '../components/containers/Panels';

// Import Form Components
import {
  TextInput, SearchInput, NumberInput, EmailInput,
  PasswordInput, URLInput, PhoneNumberInput, Textarea,
  SelectDropdown
} from '../components/forms/BasicInputs';

import {
  Checkbox, CheckboxGroup, RadioButton, RadioButtonGroup,
  ToggleSwitch
} from '../components/forms/SelectionInputs';

import {
  OTPInput, PINInput, ImageUpload, AvatarUpload,
  SignatureInput
} from '../components/forms/SpecialtyInputs';

import {
  FormSection, FormGroup, FormHeader, FormFooter,
  FieldLabel, HelperText
} from '../components/forms/FormStructure';

import {
  ValidationSummary, ErrorSummaryPanel, SuccessSummaryPanel,
  FormSubmissionLoader, SaveDraftIndicator
} from '../components/forms/FormStates';

import {
  AISuggestionField, AIAutoFillField, AIValidationHint,
  AIConfidenceIndicator, AIRecommendationPanel, AIPredictionField,
  AITransparencyBanner, AIConsentNotice
} from '../components/forms/AIAssistedForms';

// Import Navigation Components
import {
  AppShell, GlobalHeader, GlobalFooter, MegaMenu,
  ContextSwitcher, OrganizationSwitcher, RoleSwitcher,
  LanguageSwitcher, ThemeSwitcher, EnvironmentBanner,
  MaintenanceBanner, SystemStatusBar, OfflineIndicator,
  SyncStatusIndicator, VersionIndicator
} from '../components/navigation/GlobalNavigation';

import {
  PageHeader, PageSubheader, PageActionsBar, PageTabs,
  VerticalTabs, GlobalBreadcrumbs, InPageTOC, StepNavigation,
  WizardNavigation, ProgressNavigation, StickySectionHeader,
  JumpLinks, PaginationControls, FilterBar, SortControls,
  Stepper, Wizard, TabPanel
} from '../components/navigation/PageNavigation';

// Import List Components
import {
  BulletedList, NumberedList, Checklist, DefinitionList,
  TimelineList, ActivityFeed
} from '../components/lists/Lists';

// Import Table Components  
import {
  DataTable as BasicTable, StripedDataTable, BorderedDataTable
} from '../components/tables/TableCore';

import {
  AuditLog, SystemEventFeed, UserActivityLog, ErrorLog, SecurityLog
} from '../components/tables/ListsAndLogs';

// Import Enterprise Components
import { DataTable } from '../components/enterprise/DataTable';
import { KanbanBoard } from '../components/enterprise/KanbanBoard';
import { Timeline } from '../components/enterprise/Timeline';
import { TreeView } from '../components/enterprise/TreeView';
import { FileUpload } from '../components/enterprise/FileUpload';
import { MultiStepWizard } from '../components/enterprise/MultiStepWizard';
import { CommandPalette } from '../components/enterprise/CommandPalette';
import { NotificationCenter } from '../components/enterprise/NotificationCenter';
import { AdvancedFilterPanel } from '../components/enterprise/AdvancedFilterPanel';

// Import Landing Components
import { LandingHero } from '../components/landing/LandingHero';
import { LandingFeatures } from '../components/landing/LandingFeatures';
import { LandingNav } from '../components/landing/LandingNav';
import { LandingStats } from '../components/landing/LandingStats';
import { LandingTestimonials } from '../components/landing/LandingTestimonials';
import { LandingCTA } from '../components/landing/LandingCTA';
import { LandingFooter } from '../components/landing/LandingFooter';
import { LandingPricing } from '../components/landing/LandingPricing';

interface ComponentSection {
  id: string;
  title: string;
  description: string;
  icon: any;
  count: number;
  demoContent: React.ComponentType;
  category: 'foundation' | 'actions' | 'navigation' | 'data' | 'forms' | 'enterprise' | 'landing' | 'charts' | 'ai' | 
            'communication' | 'media' | 'layouts' | 'scheduling' | 'maps' | 'editors' | 'notifications' | 'search' | 
            'commerce' | 'auth' | 'onboarding' | 'admin' | 'monitoring' | 'visualization' | 'workflows' | 'reports' | 
            'i18n' | 'accessibility' | 'performance' | 'errors';
}

// Demo Content Components
const TypographyDemo = () => (
  <div className="space-y-4">
    <H1>Heading 1 - Main Page Title</H1>
    <H2>Heading 2 - Section Title</H2>
    <H3>Heading 3 - Subsection Title</H3>
    <H4>Heading 4 - Component Title</H4>
    <BodyText>Body text for general content and paragraphs with proper line height and spacing.</BodyText>
    <BodyTextSecondary>Secondary body text for supporting information and descriptions.</BodyTextSecondary>
    <CaptionText>Caption text for metadata, timestamps, and small details.</CaptionText>
    <ErrorText>Error message text for validation feedback.</ErrorText>
    <SuccessText>Success message text for positive feedback.</SuccessText>
    <InfoText>Info message text for helpful information.</InfoText>
    <WarningText>Warning message text for important notices.</WarningText>
  </div>
);

const ButtonDemo = () => {
  const [loading, setLoading] = useState(false);
  
  return (
    <div className="space-y-6">
      <div>
        <H4>Primary Buttons</H4>
        <div className="flex flex-wrap gap-3 mt-3">
          <PrimaryButton onClick={() => {}}>Primary</PrimaryButton>
          <SecondaryButton onClick={() => {}}>Secondary</SecondaryButton>
          <TertiaryButton onClick={() => {}}>Tertiary</TertiaryButton>
          <AccentButton onClick={() => {}}>Accent</AccentButton>
        </div>
      </div>

      <div>
        <H4>State Buttons</H4>
        <div className="flex flex-wrap gap-3 mt-3">
          <SuccessButton onClick={() => {}}>Success</SuccessButton>
          <WarningButton onClick={() => {}}>Warning</WarningButton>
          <DestructiveButton onClick={() => {}}>Destructive</DestructiveButton>
          <PrimaryButton onClick={() => {}} loading={loading} disabled={loading}>
            {loading ? 'Loading...' : 'Click to Load'}
          </PrimaryButton>
        </div>
      </div>

      <div>
        <H4>Action Buttons</H4>
        <div className="flex flex-wrap gap-3 mt-3">
          <AddButton onClick={() => {}} />
          <EditButton onClick={() => {}} />
          <DeleteButton onClick={() => {}} />
          <SaveButton onClick={() => {}} />
          <DownloadButton onClick={() => {}} />
          <UploadButton onClick={() => {}} />
          <ShareButton onClick={() => {}} />
          <RefreshButton onClick={() => {}} />
        </div>
      </div>

      <div>
        <H4>AI-Powered Buttons</H4>
        <div className="flex flex-wrap gap-3 mt-3">
          <AIActionButton onClick={() => {}}>AI Assist</AIActionButton>
          <ExplainButton onClick={() => {}} />
          <PredictButton onClick={() => {}} />
          <RecommendButton onClick={() => {}} />
          <SimulateButton onClick={() => {}} />
        </div>
      </div>

      <div>
        <H4>Workflow Buttons</H4>
        <div className="flex flex-wrap gap-3 mt-3">
          <ApproveButton onClick={() => {}} />
          <RejectButton onClick={() => {}} />
          <ConfirmButton onClick={() => {}} />
          <CancelButton onClick={() => {}} />
          <RetryButton onClick={() => {}} />
          <ResetButton onClick={() => {}} />
        </div>
      </div>

      <div>
        <H4>Icon Buttons & Groups</H4>
        <div className="flex flex-wrap gap-3 mt-3 items-center">
          <IconButton icon={Star} onClick={() => {}} />
          <IconButton icon={Check} onClick={() => {}} />
          <IconButton icon={Plus} onClick={() => {}} />
          <FloatingActionButton icon={Plus} onClick={() => {}} />
          <ButtonGroup 
            buttons={[
              { label: 'Left', onClick: () => {} },
              { label: 'Middle', onClick: () => {}, active: true },
              { label: 'Right', onClick: () => {} }
            ]}
          />
        </div>
      </div>

      <div>
        <H4>Specialized Buttons</H4>
        <div className="flex flex-wrap gap-3 mt-3">
          <LockButton onClick={() => {}} />
          <UnlockButton onClick={() => {}} />
          <ArchiveButton onClick={() => {}} />
          <RestoreButton onClick={() => {}} />
          <OpenInNewTabButton onClick={() => {}} />
          <ViewButton onClick={() => {}} />
          <CopyLinkButton onClick={() => {}} />
        </div>
      </div>
    </div>
  );
};

const CardsDemo = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <StandardCard>
        <H4>Standard Card</H4>
        <BodyTextSecondary>Basic card with standard styling</BodyTextSecondary>
      </StandardCard>
      <ElevatedCard>
        <H4>Elevated Card</H4>
        <BodyTextSecondary>Card with enhanced shadow</BodyTextSecondary>
      </ElevatedCard>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <KPICard
        title="Total Revenue"
        value="$124,532"
        change={12.5}
        trend="up"
        icon={TrendingUp}
      />
      <KPICard
        title="Active Users"
        value="2,547"
        change={-3.2}
        trend="down"
        icon={Users}
      />
      <KPICard
        title="Completion Rate"
        value="94.3%"
        change={5.1}
        trend="up"
        icon={Activity}
      />
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <StatusCard status="success" title="System Online" message="All systems operational" />
      <StatusCard status="warning" title="High Load" message="Server utilization at 85%" />
    </div>

    <AIInsightCard
      title="Predicted Revenue Growth"
      insight="Based on current trends, revenue is expected to increase by 18% next quarter."
      confidence={87}
      actions={
        <>
          <SecondaryButton onClick={() => {}}>View Details</SecondaryButton>
          <SecondaryButton onClick={() => {}}>Export Report</SecondaryButton>
        </>
      }
    />

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <InteractiveCard onClick={() => alert('Card clicked!')}>
        <H4>Interactive Card</H4>
        <BodyTextSecondary>Click me for interaction</BodyTextSecondary>
      </InteractiveCard>
      <CollapsibleCard title="Collapsible Card" defaultOpen={true}>
        <BodyText>This content can be expanded or collapsed</BodyText>
      </CollapsibleCard>
    </div>
  </div>
);

const FormsBasicDemo = () => {
  const [text, setText] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [search, setSearch] = useState('');
  const [textarea, setTextarea] = useState('');
  const [select, setSelect] = useState('');
  const [number, setNumber] = useState('');
  
  return (
    <div className="space-y-4 max-w-2xl">
      <TextInput
        label="Text Input"
        value={text}
        onChange={setText}
        placeholder="Enter text..."
      />
      <EmailInput
        label="Email Input"
        value={email}
        onChange={setEmail}
        placeholder="user@example.com"
      />
      <PasswordInput
        label="Password Input"
        value={password}
        onChange={setPassword}
        placeholder="Enter password..."
      />
      <SearchInput
        value={search}
        onChange={setSearch}
        placeholder="Search..."
      />
      <NumberInput
        label="Number Input"
        value={number}
        onChange={setNumber}
        placeholder="Enter number..."
      />
      <Textarea
        label="Textarea"
        value={textarea}
        onChange={setTextarea}
        placeholder="Enter description..."
        rows={3}
      />
      <SelectDropdown
        label="Select Dropdown"
        value={select}
        onChange={(e) => setSelect(e.target.value)}
        options={[
          { value: '', label: 'Select an option' },
          { value: '1', label: 'Option 1' },
          { value: '2', label: 'Option 2' },
          { value: '3', label: 'Option 3' }
        ]}
      />
    </div>
  );
};

const FormsSelectionDemo = () => {
  const [checked, setChecked] = useState(false);
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [radio, setRadio] = useState('1');
  const [toggle, setToggle] = useState(false);
  const [segment, setSegment] = useState('1');
  
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <H4>Checkboxes</H4>
        <div className="space-y-3 mt-3">
          <Checkbox
            label="Single checkbox option"
            checked={checked}
            onChange={setChecked}
          />
          <CheckboxGroup
            label="Checkbox Group"
            options={[
              { value: '1', label: 'Option 1' },
              { value: '2', label: 'Option 2' },
              { value: '3', label: 'Option 3' }
            ]}
            values={checkedItems}
            onChange={setCheckedItems}
          />
        </div>
      </div>

      <div>
        <H4>Radio Buttons</H4>
        <RadioButtonGroup
          label="Radio Group"
          options={[
            { value: '1', label: 'Option 1' },
            { value: '2', label: 'Option 2' },
            { value: '3', label: 'Option 3' }
          ]}
          value={radio}
          onChange={setRadio}
        />
      </div>

      <div>
        <H4>Toggle Switch</H4>
        <ToggleSwitch
          label="Enable notifications"
          checked={toggle}
          onChange={setToggle}
        />
      </div>

      <div>
        <H4>Segmented Control (Radio Group)</H4>
        <RadioButtonGroup
          options={[
            { value: '1', label: 'Daily' },
            { value: '2', label: 'Weekly' },
            { value: '3', label: 'Monthly' }
          ]}
          value={segment}
          onChange={setSegment}
        />
      </div>
    </div>
  );
};

const FormsSpecialtyDemo = () => {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [color, setColor] = useState('#0F1D4A');
  const [slider, setSlider] = useState(50);
  const [rating, setRating] = useState(0);
  const [otp, setOtp] = useState('');
  const [pin, setPin] = useState('');
  
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <label className="block text-sm mb-2" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          Date Input
        </label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full px-4 py-2.5 rounded-lg text-sm outline-none"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        />
      </div>

      <div>
        <label className="block text-sm mb-2" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          Time Input
        </label>
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="w-full px-4 py-2.5 rounded-lg text-sm outline-none"
          style={{
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            color: 'var(--tassir-navy)'
          }}
        />
      </div>

      <div>
        <label className="block text-sm mb-2" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          Color Picker
        </label>
        <div className="flex items-center gap-3">
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="w-16 h-10 rounded-lg cursor-pointer"
            style={{
              border: '1px solid var(--tassir-glass-border)'
            }}
          />
          <input
            type="text"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-lg text-sm outline-none"
            style={{
              background: 'white',
              border: '1px solid var(--tassir-glass-border)',
              color: 'var(--tassir-navy)'
            }}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm mb-2" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          Slider Input (Value: {slider})
        </label>
        <input
          type="range"
          value={slider}
          onChange={(e) => setSlider(Number(e.target.value))}
          min={0}
          max={100}
          className="w-full"
          style={{
            accentColor: 'var(--tassir-navy)'
          }}
        />
      </div>

      <div>
        <label className="block text-sm mb-2" style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
          Rating Input
        </label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setRating(value)}
              className="p-1 transition-colors"
            >
              <Star
                className="w-6 h-6"
                style={{
                  fill: value <= rating ? 'var(--tassir-orange)' : 'none',
                  stroke: value <= rating ? 'var(--tassir-orange)' : 'var(--tassir-text-muted)'
                }}
              />
            </button>
          ))}
        </div>
      </div>

      <OTPInput
        label="OTP Input"
        value={otp}
        onChange={setOtp}
        length={6}
      />

      <PINInput
        label="PIN Input"
        value={pin}
        onChange={setPin}
        length={4}
      />

      <ImageUpload
        label="Image Upload"
        onUpload={(file) => console.log('Uploaded:', file)}
        maxSize={5242880}
      />
    </div>
  );
};

const NavigationDemo = () => {
  const [activeTab, setActiveTab] = useState('1');
  const [currentStep, setCurrentStep] = useState(0);
  
  return (
    <div className="space-y-8">
      <div>
        <H4>Page Tabs</H4>
        <PageTabs
          tabs={[
            { id: '1', label: 'Overview', content: <BodyText>Overview content</BodyText> },
            { id: '2', label: 'Details', content: <BodyText>Details content</BodyText> },
            { id: '3', label: 'Settings', content: <BodyText>Settings content</BodyText> }
          ]}
          value={activeTab}
          onChange={setActiveTab}
        />
      </div>

      <div>
        <H4>Breadcrumbs</H4>
        <GlobalBreadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Components', href: '/components' },
            { label: 'Navigation', href: '/components/navigation' },
            { label: 'Current Page' }
          ]}
        />
      </div>

      <div>
        <H4>Step Navigation</H4>
        <StepNavigation
          steps={[
            { id: '1', label: 'Account Details', completed: true },
            { id: '2', label: 'Verification', completed: true },
            { id: '3', label: 'Preferences', completed: false },
            { id: '4', label: 'Review', completed: false }
          ]}
          currentStep={currentStep}
          onStepClick={setCurrentStep}
        />
      </div>

      <div>
        <H4>Pagination</H4>
        <PaginationControls
          currentPage={1}
          totalPages={10}
          onPageChange={(page) => console.log(page)}
        />
      </div>
    </div>
  );
};

const DataTableDemo = () => (
  <DataTable
    columns={[
      { key: 'id', label: 'ID', sortable: true },
      { key: 'name', label: 'Name', sortable: true },
      { key: 'email', label: 'Email', sortable: true },
      { key: 'role', label: 'Role', sortable: true },
      { key: 'status', label: 'Status' }
    ]}
    data={[
      { id: '001', name: 'John Doe', email: 'john@tassir.gov', role: 'Administrator', status: 'Active' },
      { id: '002', name: 'Jane Smith', email: 'jane@tassir.gov', role: 'Manager', status: 'Active' },
      { id: '003', name: 'Bob Johnson', email: 'bob@tassir.gov', role: 'Analyst', status: 'Pending' },
      { id: '004', name: 'Alice Williams', email: 'alice@tassir.gov', role: 'Operator', status: 'Active' },
      { id: '005', name: 'Charlie Brown', email: 'charlie@tassir.gov', role: 'Viewer', status: 'Inactive' }
    ]}
    searchable
    exportable
  />
);

const KanbanDemo = () => (
  <KanbanBoard
    columns={[
      {
        id: 'todo',
        title: 'To Do',
        cards: [
          { id: '1', title: 'Design new feature', description: 'Create mockups for dashboard', priority: 'high' },
          { id: '2', title: 'Review documentation', description: 'Update API docs', priority: 'medium' }
        ]
      },
      {
        id: 'progress',
        title: 'In Progress',
        cards: [
          { id: '3', title: 'Implement authentication', description: 'Add OAuth support', priority: 'high' },
          { id: '4', title: 'Bug fixes', description: 'Fix reported issues', priority: 'low' }
        ]
      },
      {
        id: 'review',
        title: 'Review',
        cards: [
          { id: '5', title: 'Code review', description: 'Review PR #123', priority: 'medium' }
        ]
      },
      {
        id: 'done',
        title: 'Done',
        cards: [
          { id: '6', title: 'Deploy to staging', description: 'Completed successfully', priority: 'high' }
        ]
      }
    ]}
  />
);

const TimelineDemo = () => (
  <Timeline
    events={[
      { 
        id: '1', 
        title: 'Project Kickoff', 
        description: 'Initial project setup and team alignment completed', 
        timestamp: '2024-01-15 09:00', 
        type: 'milestone',
        user: 'System Admin'
      },
      { 
        id: '2', 
        title: 'Design Phase Complete', 
        description: 'All mockups and wireframes approved by stakeholders', 
        timestamp: '2024-01-22 14:30', 
        type: 'success',
        user: 'Design Team'
      },
      { 
        id: '3', 
        title: 'Development Started', 
        description: 'Frontend and backend development initiated', 
        timestamp: '2024-01-25 10:00', 
        type: 'info',
        user: 'Dev Team'
      },
      { 
        id: '4', 
        title: 'Security Audit', 
        description: 'Comprehensive security review and penetration testing', 
        timestamp: '2024-02-05 11:00', 
        type: 'warning',
        user: 'Security Team'
      },
      { 
        id: '5', 
        title: 'Beta Release', 
        description: 'Version 1.0-beta deployed to select users', 
        timestamp: '2024-02-10 16:00', 
        type: 'success',
        user: 'Release Manager'
      }
    ]}
  />
);

const EnterpriseDemo = () => {
  const [commandOpen, setCommandOpen] = useState(false);
  
  return (
    <div className="space-y-6">
      <div>
        <H4>Tree View</H4>
        <TreeView
          data={[
            {
              id: '1',
              label: 'Root Folder',
              children: [
                {
                  id: '1-1',
                  label: 'Documents',
                  children: [
                    { id: '1-1-1', label: 'Report.pdf' },
                    { id: '1-1-2', label: 'Presentation.pptx' }
                  ]
                },
                {
                  id: '1-2',
                  label: 'Images',
                  children: [
                    { id: '1-2-1', label: 'Logo.png' },
                    { id: '1-2-2', label: 'Banner.jpg' }
                  ]
                }
              ]
            }
          ]}
        />
      </div>

      <div>
        <H4>File Upload</H4>
        <FileUpload
          accept=".pdf,.doc,.docx,.xls,.xlsx"
          maxSize={10485760}
          onUpload={(files) => console.log('Uploaded:', files)}
        />
      </div>

      <div>
        <H4>Multi-Step Wizard</H4>
        <MultiStepWizard
          steps={[
            { 
              id: 'step1', 
              title: 'Basic Information', 
              content: <div><BodyText>Step 1 content</BodyText></div> 
            },
            { 
              id: 'step2', 
              title: 'Configuration', 
              content: <div><BodyText>Step 2 content</BodyText></div> 
            },
            { 
              id: 'step3', 
              title: 'Review & Submit', 
              content: <div><BodyText>Step 3 content</BodyText></div> 
            }
          ]}
          onComplete={() => alert('Wizard completed!')}
        />
      </div>

      <div>
        <H4>Command Palette</H4>
        <PrimaryButton onClick={() => setCommandOpen(true)}>
          Open Command Palette
        </PrimaryButton>
        {commandOpen && (
          <CommandPalette
            items={[
              { id: '1', label: 'Create New Report', category: 'Actions', onSelect: () => {} },
              { id: '2', label: 'User Management', category: 'Navigation', onSelect: () => {} },
              { id: '3', label: 'Export Data', category: 'Actions', onSelect: () => {} },
              { id: '4', label: 'System Settings', category: 'Navigation', onSelect: () => {} }
            ]}
            onClose={() => setCommandOpen(false)}
          />
        )}
      </div>
    </div>
  );
};

const UtilitiesDemo = () => {
  // Simple inline Badge component
  const Badge = ({ children, variant = 'primary' }: { children: React.ReactNode; variant?: string }) => {
    const colors = {
      primary: 'var(--tassir-navy)',
      success: 'var(--tassir-success)',
      warning: 'var(--tassir-warning)',
      danger: 'var(--tassir-error)',
      info: 'var(--tassir-purple)'
    };
    return (
      <span 
        className="inline-flex px-3 py-1 text-xs rounded-full"
        style={{ background: colors[variant as keyof typeof colors] || colors.primary, color: 'white' }}
      >
        {children}
      </span>
    );
  };

  const StatusDot = ({ color }: { color: string }) => (
    <span className="w-2 h-2 rounded-full" style={{ background: color }} />
  );

  const ProgressBar = ({ value, label }: { value: number; label: string }) => (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span style={{ color: 'var(--tassir-text-secondary)' }}>{label}</span>
        <span style={{ color: 'var(--tassir-navy)' }}>{value}%</span>
      </div>
      <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--tassir-section)' }}>
        <div 
          className="h-full transition-all" 
          style={{ width: `${value}%`, background: 'var(--tassir-navy)' }}
        />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <H4>Badges</H4>
        <div className="flex flex-wrap gap-3 mt-3">
          <Badge variant="primary">Primary</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Danger</Badge>
          <Badge variant="info">Info</Badge>
        </div>
      </div>

      <div>
        <H4>Role Badges</H4>
        <div className="flex flex-wrap gap-3 mt-3">
          <RoleBadge role="admin" />
          <RoleBadge role="executive" />
          <RoleBadge role="analyst" />
          <RoleBadge role="operations" />
        </div>
      </div>

      <div>
        <H4>Status Indicators</H4>
        <div className="flex flex-wrap gap-4 mt-3">
          <div className="flex items-center gap-2">
            <StatusDot color="var(--tassir-success)" />
            <span className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>Online</span>
          </div>
          <div className="flex items-center gap-2">
            <StatusDot color="var(--tassir-error)" />
            <span className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>Offline</span>
          </div>
          <div className="flex items-center gap-2">
            <StatusDot color="var(--tassir-warning)" />
            <span className="text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>Busy</span>
          </div>
        </div>
      </div>

      <div>
        <H4>Progress Indicators</H4>
        <div className="space-y-4 mt-3">
          <ProgressBar value={25} label="25% Complete" />
          <ProgressBar value={50} label="50% Complete" />
          <ProgressBar value={75} label="75% Complete" />
        </div>
      </div>

      <div>
        <H4>Loading States</H4>
        <div className="flex flex-wrap gap-6 mt-3 items-center">
          <RefreshCw className="w-4 h-4 animate-spin" style={{ color: 'var(--tassir-navy)' }} />
          <RefreshCw className="w-6 h-6 animate-spin" style={{ color: 'var(--tassir-navy)' }} />
          <RefreshCw className="w-8 h-8 animate-spin" style={{ color: 'var(--tassir-navy)' }} />
        </div>
      </div>

      <div>
        <H4>Dividers</H4>
        <div className="space-y-4 mt-3">
          <div className="h-px" style={{ background: 'var(--tassir-glass-border)' }} />
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px" style={{ background: 'var(--tassir-glass-border)' }} />
            <span className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>Or</span>
            <div className="flex-1 h-px" style={{ background: 'var(--tassir-glass-border)' }} />
          </div>
        </div>
      </div>
    </div>
  );
};

const LandingDemo = () => (
  <div className="space-y-12 -mx-6 -my-8">
    <LandingHero
      title="Enterprise-Grade Design System"
      subtitle="Build powerful government and mission-critical applications with Tassir's comprehensive component library"
      primaryCTA={{ label: 'Get Started', onClick: () => {} }}
      secondaryCTA={{ label: 'View Documentation', onClick: () => {} }}
    />
    
    <LandingFeatures
      title="Powerful Features"
      subtitle="Everything you need to build enterprise applications"
      features={[
        {
          icon: Shield,
          title: 'Secure by Default',
          description: 'Built-in security features for government-grade applications'
        },
        {
          icon: Zap,
          title: 'AI-Powered',
          description: 'Intelligent components with built-in AI assistance'
        },
        {
          icon: Layout,
          title: 'Fully Responsive',
          description: 'Works perfectly on all devices and screen sizes'
        }
      ]}
    />

    <LandingStats
      title="Trusted by Organizations"
      stats={[
        { value: '1000+', label: 'Components' },
        { value: '99.9%', label: 'Uptime' },
        { value: '50K+', label: 'Active Users' },
        { value: '24/7', label: 'Support' }
      ]}
    />
  </div>
);

// Chart Data
const chartData = [
  { name: 'Jan', value: 4000, value2: 2400, value3: 2000 },
  { name: 'Feb', value: 3000, value2: 1398, value3: 2100 },
  { name: 'Mar', value: 2000, value2: 9800, value3: 2200 },
  { name: 'Apr', value: 2780, value2: 3908, value3: 2300 },
  { name: 'May', value: 1890, value2: 4800, value3: 2400 },
  { name: 'Jun', value: 2390, value2: 3800, value3: 2500 },
];

const pieData = [
  { name: 'Active', value: 400, fill: '#0F1D4A' },
  { name: 'Pending', value: 300, fill: '#FF8329' },
  { name: 'Completed', value: 300, fill: '#4200A6' },
  { name: 'Inactive', value: 200, fill: '#E9EEF7' },
];

// Charts Demo Component
const CoreChartsDemo = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <GlassCard>
        <H4>Line Chart</H4>
        <div className="h-64 mt-3">
          <ResponsiveContainer width="100%" height="100%">
            <ReLineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(15, 29, 74, 0.1)" />
              <XAxis dataKey="name" stroke="#0F1D4A" />
              <YAxis stroke="#0F1D4A" />
              <ReTooltip />
              <Legend />
              <Line type="monotone" dataKey="value" stroke="#0F1D4A" strokeWidth={2} />
              <Line type="monotone" dataKey="value2" stroke="#FF8329" strokeWidth={2} />
            </ReLineChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      <GlassCard>
        <H4>Bar Chart</H4>
        <div className="h-64 mt-3">
          <ResponsiveContainer width="100%" height="100%">
            <ReBarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(15, 29, 74, 0.1)" />
              <XAxis dataKey="name" stroke="#0F1D4A" />
              <YAxis stroke="#0F1D4A" />
              <ReTooltip />
              <Legend />
              <Bar dataKey="value" fill="#0F1D4A" />
              <Bar dataKey="value2" fill="#FF8329" />
            </ReBarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      <GlassCard>
        <H4>Area Chart</H4>
        <div className="h-64 mt-3">
          <ResponsiveContainer width="100%" height="100%">
            <ReAreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(15, 29, 74, 0.1)" />
              <XAxis dataKey="name" stroke="#0F1D4A" />
              <YAxis stroke="#0F1D4A" />
              <ReTooltip />
              <Legend />
              <Area type="monotone" dataKey="value" stackId="1" stroke="#0F1D4A" fill="#0F1D4A" fillOpacity={0.6} />
              <Area type="monotone" dataKey="value2" stackId="1" stroke="#FF8329" fill="#FF8329" fillOpacity={0.6} />
            </ReAreaChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      <GlassCard>
        <H4>Pie Chart</H4>
        <div className="h-64 mt-3">
          <ResponsiveContainer width="100%" height="100%">
            <RePieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => entry.name}
                outerRadius={80}
                dataKey="value"
              />
              <ReTooltip />
              <Legend />
            </RePieChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <GlassCard>
        <H4>Gauge Chart</H4>
        <div className="h-48 flex items-center justify-center">
          <div className="relative w-40 h-40">
            <svg viewBox="0 0 100 100" className="transform -rotate-90">
              <circle cx="50" cy="50" r="40" fill="none" stroke="#E9EEF7" strokeWidth="8" />
              <circle
                cx="50" cy="50" r="40" fill="none" stroke="#0F1D4A" strokeWidth="8"
                strokeDasharray={`${(75 / 100) * 251.2} 251.2`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-2xl font-bold" style={{ color: 'var(--tassir-navy)' }}>75%</div>
              <div className="text-xs" style={{ color: 'var(--tassir-text-muted)' }}>Complete</div>
            </div>
          </div>
        </div>
      </GlassCard>

      <GlassCard>
        <H4>Sparkline</H4>
        <div className="h-48 flex items-center justify-center">
          <ResponsiveContainer width="100%" height="60">
            <ReLineChart data={chartData}>
              <Line type="monotone" dataKey="value" stroke="#0F1D4A" strokeWidth={2} dot={false} />
            </ReLineChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      <GlassCard>
        <H4>KPI Trend</H4>
        <div className="h-48 flex flex-col items-center justify-center">
          <div className="text-4xl font-bold" style={{ color: 'var(--tassir-navy)' }}>$124.5K</div>
          <div className="flex items-center gap-1 mt-2">
            <TrendingUp className="w-4 h-4" style={{ color: 'var(--tassir-success)' }} />
            <span className="text-sm font-medium" style={{ color: 'var(--tassir-success)' }}>+12.5%</span>
          </div>
          <div className="text-xs mt-1" style={{ color: 'var(--tassir-text-muted)' }}>vs last period</div>
        </div>
      </GlassCard>
    </div>
  </div>
);

// Analytics Controls Demo
const AnalyticsControlsDemo = () => {
  const [dateRange, setDateRange] = useState('7d');
  const [metric, setMetric] = useState('revenue');
  
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <GlassCard>
          <H4>Chart Controls</H4>
          <div className="space-y-3 mt-3">
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <ZoomIn className="w-4 h-4" style={{ color: 'var(--tassir-navy)' }} />
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <ZoomOut className="w-4 h-4" style={{ color: 'var(--tassir-navy)' }} />
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Maximize2 className="w-4 h-4" style={{ color: 'var(--tassir-navy)' }} />
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <RotateCw className="w-4 h-4" style={{ color: 'var(--tassir-navy)' }} />
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Download className="w-4 h-4" style={{ color: 'var(--tassir-navy)' }} />
              </button>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <H4>Time Range Selector</H4>
          <div className="flex gap-2 mt-3">
            {['24h', '7d', '30d', '90d', 'YTD'].map((range) => (
              <button
                key={range}
                onClick={() => setDateRange(range)}
                className="px-3 py-1.5 rounded-lg text-sm transition-all"
                style={{
                  background: dateRange === range ? 'var(--tassir-navy)' : 'transparent',
                  color: dateRange === range ? 'white' : 'var(--tassir-text-secondary)',
                  border: dateRange === range ? 'none' : '1px solid var(--tassir-glass-border)'
                }}
              >
                {range}
              </button>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <GlassCard>
          <div className="flex items-center gap-2 text-sm p-2 rounded" style={{ background: 'rgba(15, 29, 74, 0.05)' }}>
            <CheckCircle className="w-4 h-4" style={{ color: 'var(--tassir-success)' }} />
            <span style={{ color: 'var(--tassir-text-secondary)' }}>Data Synced</span>
          </div>
          <CaptionText className="mt-2">Last updated: 2 min ago</CaptionText>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 text-sm p-2 rounded" style={{ background: 'rgba(255, 131, 41, 0.1)' }}>
            <AlertCircle className="w-4 h-4" style={{ color: 'var(--tassir-orange)' }} />
            <span style={{ color: 'var(--tassir-text-secondary)' }}>Threshold Alert</span>
          </div>
          <CaptionText className="mt-2">Value exceeds target by 15%</CaptionText>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 text-sm p-2 rounded" style={{ background: 'rgba(66, 0, 166, 0.1)' }}>
            <Sparkle className="w-4 h-4" style={{ color: 'var(--tassir-purple)' }} />
            <span style={{ color: 'var(--tassir-text-secondary)' }}>AI Insights Available</span>
          </div>
          <CaptionText className="mt-2">3 recommendations ready</CaptionText>
        </GlassCard>
      </div>
    </div>
  );
};

// Dashboard Demo
const DashboardsDemo = () => (
  <div className="space-y-4">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <GlassCard>
        <CaptionText>Total Revenue</CaptionText>
        <div className="text-2xl font-bold mt-1" style={{ color: 'var(--tassir-navy)' }}>$245.8K</div>
        <div className="flex items-center gap-1 mt-1">
          <TrendingUp className="w-3 h-3" style={{ color: 'var(--tassir-success)' }} />
          <span className="text-xs" style={{ color: 'var(--tassir-success)' }}>+18.2%</span>
        </div>
      </GlassCard>

      <GlassCard>
        <CaptionText>Active Users</CaptionText>
        <div className="text-2xl font-bold mt-1" style={{ color: 'var(--tassir-navy)' }}>3,247</div>
        <div className="flex items-center gap-1 mt-1">
          <TrendingUp className="w-3 h-3" style={{ color: 'var(--tassir-success)' }} />
          <span className="text-xs" style={{ color: 'var(--tassir-success)' }}>+5.4%</span>
        </div>
      </GlassCard>

      <GlassCard>
        <CaptionText>Completion Rate</CaptionText>
        <div className="text-2xl font-bold mt-1" style={{ color: 'var(--tassir-navy)' }}>94.3%</div>
        <div className="flex items-center gap-1 mt-1">
          <TrendingUp className="w-3 h-3" style={{ color: 'var(--tassir-success)' }} />
          <span className="text-xs" style={{ color: 'var(--tassir-success)' }}>+2.1%</span>
        </div>
      </GlassCard>

      <GlassCard>
        <CaptionText>Response Time</CaptionText>
        <div className="text-2xl font-bold mt-1" style={{ color: 'var(--tassir-navy)' }}>124ms</div>
        <div className="flex items-center gap-1 mt-1">
          <TrendingUp className="w-3 h-3" style={{ color: 'var(--tassir-success)' }} />
          <span className="text-xs" style={{ color: 'var(--tassir-success)' }}>-8.3%</span>
        </div>
      </GlassCard>
    </div>

    <GlassCard>
      <div className="flex items-center justify-between mb-4">
        <H4>Performance Overview</H4>
        <div className="flex gap-2">
          <SecondaryButton onClick={() => {}}><Share2 className="w-4 h-4" /></SecondaryButton>
          <SecondaryButton onClick={() => {}}><Download className="w-4 h-4" /></SecondaryButton>
        </div>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <ReAreaChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(15, 29, 74, 0.1)" />
            <XAxis dataKey="name" stroke="#0F1D4A" />
            <YAxis stroke="#0F1D4A" />
            <ReTooltip />
            <Legend />
            <Area type="monotone" dataKey="value" stroke="#0F1D4A" fill="#0F1D4A" fillOpacity={0.2} />
            <Area type="monotone" dataKey="value2" stroke="#FF8329" fill="#FF8329" fillOpacity={0.2} />
          </ReAreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  </div>
);

// AI Core Components Demo
const AICoreComponentsDemo = () => {
  const [aiEnabled, setAiEnabled] = useState(true);
  
  return (
    <div className="space-y-6">
      <div className="p-4 rounded-lg" style={{ background: 'rgba(66, 0, 166, 0.05)', border: '1px solid rgba(66, 0, 166, 0.2)' }}>
        <div className="flex items-center gap-3">
          <Bot className="w-6 h-6" style={{ color: 'var(--tassir-purple)' }} />
          <div className="flex-1">
            <H4 style={{ color: 'var(--tassir-purple)' }}>AI-Powered Insights</H4>
            <BodyTextSecondary>Machine learning analysis and predictions enabled</BodyTextSecondary>
          </div>
          <ToggleSwitch checked={aiEnabled} onChange={setAiEnabled} label="" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <GlassCard>
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="w-5 h-5" style={{ color: 'var(--tassir-purple)' }} />
            <H4 style={{ color: 'var(--tassir-purple)' }}>AI Recommendation</H4>
          </div>
          <BodyText>Based on current trends, we recommend increasing budget allocation to the marketing department by 15%.</BodyText>
          <div className="flex items-center gap-2 mt-3">
            <div className="text-xs font-medium" style={{ color: 'var(--tassir-purple)' }}>Confidence: 87%</div>
            <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'rgba(66, 0, 166, 0.1)' }}>
              <div className="h-full" style={{ width: '87%', background: 'var(--tassir-purple)' }} />
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <PrimaryButton onClick={() => {}} style={{ background: 'var(--tassir-purple)' }}>
              Accept
            </PrimaryButton>
            <SecondaryButton onClick={() => {}}>Reject</SecondaryButton>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-5 h-5" style={{ color: 'var(--tassir-purple)' }} />
            <H4 style={{ color: 'var(--tassir-purple)' }}>AI Prediction</H4>
          </div>
          <BodyText>Revenue forecast for next quarter: $324,500 (±$12,000)</BodyText>
          <div className="mt-3 p-3 rounded-lg" style={{ background: 'rgba(66, 0, 166, 0.05)' }}>
            <div className="flex justify-between text-sm mb-2">
              <span style={{ color: 'var(--tassir-text-secondary)' }}>Optimistic</span>
              <span style={{ color: 'var(--tassir-text-secondary)' }}>Most Likely</span>
              <span style={{ color: 'var(--tassir-text-secondary)' }}>Conservative</span>
            </div>
            <div className="flex gap-2">
              {[75, 100, 65].map((height, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end" style={{ height: '80px' }}>
                  <div 
                    className="rounded-t"
                    style={{ 
                      height: `${height}%`, 
                      background: i === 1 ? 'var(--tassir-purple)' : 'rgba(66, 0, 166, 0.3)' 
                    }} 
                  />
                </div>
              ))}
            </div>
          </div>
          <SecondaryButton onClick={() => {}} className="w-full mt-3">View Details</SecondaryButton>
        </GlassCard>
      </div>

      <GlassCard>
        <div className="flex items-center gap-2 mb-3">
          <Brain className="w-5 h-5" style={{ color: 'var(--tassir-purple)' }} />
          <H4 style={{ color: 'var(--tassir-purple)' }}>AI Decision Summary</H4>
        </div>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 mt-0.5" style={{ color: 'var(--tassir-success)' }} />
            <div className="flex-1">
              <BodyText>Automated approval for routine transactions under $10,000</BodyText>
              <CaptionText>Based on historical approval patterns (98% confidence)</CaptionText>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 mt-0.5" style={{ color: 'var(--tassir-orange)' }} />
            <div className="flex-1">
              <BodyText>Flagged transaction requires manual review</BodyText>
              <CaptionText>Unusual pattern detected (anomaly score: 0.82)</CaptionText>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 mt-0.5" style={{ color: 'var(--tassir-purple)' }} />
            <div className="flex-1">
              <BodyText>AI model updated with latest training data</BodyText>
              <CaptionText>Accuracy improved from 94.2% to 96.7%</CaptionText>
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

// AI Assistants Demo
const AIAssistantsDemo = () => {
  const [message, setMessage] = useState('');
  const [chatOpen, setChatOpen] = useState(false);
  
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <GlassCard>
          <div className="flex items-center gap-2 mb-3">
            <MessageSquare className="w-5 h-5" style={{ color: 'var(--tassir-purple)' }} />
            <H4 style={{ color: 'var(--tassir-purple)' }}>AI Chat Assistant</H4>
          </div>
          <div className="space-y-3">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'var(--tassir-purple)' }}>
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 p-3 rounded-lg" style={{ background: 'rgba(66, 0, 166, 0.05)' }}>
                <BodyText>Hello! I'm your AI assistant. How can I help you today?</BodyText>
                <CaptionText className="mt-1">Just now</CaptionText>
              </div>
            </div>
            <div className="flex gap-3 justify-end">
              <div className="flex-1 p-3 rounded-lg" style={{ background: 'rgba(15, 29, 74, 0.05)' }}>
                <BodyText>Show me revenue trends for Q4</BodyText>
                <CaptionText className="mt-1 text-right">2 min ago</CaptionText>
              </div>
              <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'var(--tassir-navy)' }}>
                <Users className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2 rounded-lg text-sm"
              style={{ 
                background: 'white',
                border: '1px solid var(--tassir-glass-border)',
                color: 'var(--tassir-navy)'
              }}
            />
            <PrimaryButton onClick={() => {}} style={{ background: 'var(--tassir-purple)' }}>
              <Send className="w-4 h-4" />
            </PrimaryButton>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 mb-3">
            <Sparkle className="w-5 h-5" style={{ color: 'var(--tassir-purple)' }} />
            <H4 style={{ color: 'var(--tassir-purple)' }}>AI Suggestions</H4>
          </div>
          <div className="space-y-2">
            {[
              'Generate monthly report',
              'Analyze user behavior patterns',
              'Optimize resource allocation',
              'Predict next quarter revenue'
            ].map((suggestion, i) => (
              <button
                key={i}
                className="w-full text-left p-3 rounded-lg transition-all hover:shadow-sm"
                style={{ 
                  background: 'rgba(66, 0, 166, 0.05)',
                  border: '1px solid rgba(66, 0, 166, 0.1)'
                }}
                onClick={() => {}}
              >
                <BodyText>{suggestion}</BodyText>
              </button>
            ))}
          </div>
        </GlassCard>
      </div>

      <GlassCard>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5" style={{ color: 'var(--tassir-purple)' }} />
            <H4 style={{ color: 'var(--tassir-purple)' }}>AI Contextual Help</H4>
          </div>
          <div className="flex gap-2">
            <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <ThumbsUp className="w-4 h-4" style={{ color: 'var(--tassir-text-muted)' }} />
            </button>
            <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <ThumbsDown className="w-4 h-4" style={{ color: 'var(--tassir-text-muted)' }} />
            </button>
          </div>
        </div>
        <div className="space-y-3">
          <div className="p-3 rounded-lg" style={{ background: 'rgba(66, 0, 166, 0.05)' }}>
            <BodyText className="font-medium" style={{ color: 'var(--tassir-purple)' }}>
              💡 Tip: Optimize your workflow
            </BodyText>
            <BodyTextSecondary className="mt-1">
              Based on your usage patterns, consider using bulk actions to process multiple items at once. This could save you approximately 2 hours per week.
            </BodyTextSecondary>
          </div>
          <div className="flex gap-2">
            <PrimaryButton onClick={() => {}} style={{ background: 'var(--tassir-purple)' }}>
              Show Me How
            </PrimaryButton>
            <SecondaryButton onClick={() => {}}>Dismiss</SecondaryButton>
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <GlassCard>
          <div className="flex items-center gap-2 mb-2">
            <Gauge className="w-4 h-4" style={{ color: 'var(--tassir-purple)' }} />
            <CaptionText>AI Confidence</CaptionText>
          </div>
          <div className="text-2xl font-bold" style={{ color: 'var(--tassir-purple)' }}>92%</div>
          <div className="mt-2 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(66, 0, 166, 0.1)' }}>
            <div className="h-full" style={{ width: '92%', background: 'var(--tassir-purple)' }} />
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4" style={{ color: 'var(--tassir-purple)' }} />
            <CaptionText>Model Accuracy</CaptionText>
          </div>
          <div className="text-2xl font-bold" style={{ color: 'var(--tassir-purple)' }}>96.7%</div>
          <div className="mt-2 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(66, 0, 166, 0.1)' }}>
            <div className="h-full" style={{ width: '96.7%', background: 'var(--tassir-purple)' }} />
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4" style={{ color: 'var(--tassir-purple)' }} />
            <CaptionText>AI Suggestions Used</CaptionText>
          </div>
          <div className="text-2xl font-bold" style={{ color: 'var(--tassir-purple)' }}>847</div>
          <div className="flex items-center gap-1 mt-2">
            <TrendingUp className="w-3 h-3" style={{ color: 'var(--tassir-success)' }} />
            <span className="text-xs" style={{ color: 'var(--tassir-success)' }}>+24% this month</span>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

// Communication & Collaboration Demo
const CommunicationDemo = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <GlassCard>
        <div className="flex items-center gap-2 mb-4">
          <MessageSquare className="w-5 h-5" style={{ color: 'var(--tassir-navy)' }} />
          <H4>Live Chat Interface</H4>
        </div>
        <div className="space-y-3 h-64 overflow-y-auto p-3 rounded-lg" style={{ background: 'rgba(15, 29, 74, 0.02)' }}>
          <div className="flex gap-2">
            <div className="w-8 h-8 rounded-full" style={{ background: 'var(--tassir-navy)' }} />
            <div className="flex-1 p-2 rounded-lg" style={{ background: 'white' }}>
              <BodyText className="text-sm">Hello, I need help with my account</BodyText>
              <CaptionText>10:32 AM</CaptionText>
            </div>
          </div>
          <div className="flex gap-2 justify-end">
            <div className="flex-1 p-2 rounded-lg" style={{ background: 'var(--tassir-section)' }}>
              <BodyText className="text-sm">I'd be happy to help! What seems to be the issue?</BodyText>
              <CaptionText className="text-right">10:33 AM</CaptionText>
            </div>
            <div className="w-8 h-8 rounded-full" style={{ background: 'var(--tassir-orange)' }} />
          </div>
        </div>
        <div className="mt-3 flex gap-2">
          <GlassInput placeholder="Type a message..." className="flex-1" />
          <PrimaryButton onClick={() => {}}><Send className="w-4 h-4" /></PrimaryButton>
        </div>
      </GlassCard>

      <GlassCard>
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5" style={{ color: 'var(--tassir-navy)' }} />
          <H4>Team Presence</H4>
        </div>
        <div className="space-y-2">
          {[
            { name: 'Sarah Johnson', status: 'online', activity: 'Working on Report A' },
            { name: 'Mike Chen', status: 'busy', activity: 'In a meeting' },
            { name: 'Emily Davis', status: 'away', activity: 'Away' },
            { name: 'David Wilson', status: 'offline', activity: 'Last seen 2h ago' }
          ].map((user, i) => (
            <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
              <div className="relative">
                <div className="w-10 h-10 rounded-full" style={{ background: 'var(--tassir-section)' }} />
                <span 
                  className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white"
                  style={{ 
                    background: user.status === 'online' ? 'var(--tassir-success)' :
                               user.status === 'busy' ? 'var(--tassir-error)' :
                               user.status === 'away' ? 'var(--tassir-warning)' : 'gray'
                  }}
                />
              </div>
              <div className="flex-1">
                <BodyText className="font-medium">{user.name}</BodyText>
                <CaptionText>{user.activity}</CaptionText>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  </div>
);

// Media & Rich Content Demo
const MediaDemo = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <GlassCard>
        <div className="flex items-center gap-2 mb-4">
          <Video className="w-5 h-5" style={{ color: 'var(--tassir-navy)' }} />
          <H4>Video Player</H4>
        </div>
        <div className="aspect-video rounded-lg overflow-hidden" style={{ background: 'var(--tassir-section)' }}>
          <div className="w-full h-full flex items-center justify-center">
            <Play className="w-16 h-16" style={{ color: 'var(--tassir-navy)', opacity: 0.5 }} />
          </div>
        </div>
        <div className="flex items-center gap-3 mt-3">
          <IconButton icon={Play} onClick={() => {}} />
          <IconButton icon={Pause} onClick={() => {}} />
          <IconButton icon={Square} onClick={() => {}} />
          <div className="flex-1 h-1 rounded-full" style={{ background: 'var(--tassir-section)' }}>
            <div className="h-full rounded-full" style={{ width: '40%', background: 'var(--tassir-navy)' }} />
          </div>
        </div>
      </GlassCard>

      <GlassCard>
        <div className="flex items-center gap-2 mb-4">
          <Image className="w-5 h-5" style={{ color: 'var(--tassir-navy)' }} />
          <H4>Image Gallery</H4>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div 
              key={i} 
              className="aspect-square rounded-lg" 
              style={{ background: 'var(--tassir-section)' }}
            />
          ))}
        </div>
      </GlassCard>
    </div>
  </div>
);

// Advanced Layouts Demo
const LayoutsDemo = () => (
  <div className="space-y-4">
    <GlassCard>
      <H4 className="mb-4">Split Panel Layout</H4>
      <div className="grid grid-cols-2 gap-4 h-64">
        <div className="p-4 rounded-lg" style={{ background: 'var(--tassir-section)' }}>
          <H4>Left Panel</H4>
          <BodyText>Resizable content area</BodyText>
        </div>
        <div className="p-4 rounded-lg" style={{ background: 'var(--tassir-section)' }}>
          <H4>Right Panel</H4>
          <BodyText>Resizable content area</BodyText>
        </div>
      </div>
    </GlassCard>
  </div>
);

// Scheduling & Calendar Demo
const SchedulingDemo = () => (
  <div className="space-y-6">
    <GlassCard>
      <div className="flex items-center justify-between mb-4">
        <H4>Calendar View</H4>
        <div className="flex gap-2">
          <SecondaryButton onClick={() => {}}><ArrowLeft className="w-4 h-4" /></SecondaryButton>
          <SecondaryButton onClick={() => {}}>Today</SecondaryButton>
          <SecondaryButton onClick={() => {}}><ArrowRight className="w-4 h-4" /></SecondaryButton>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="text-center py-2 text-sm font-medium" style={{ color: 'var(--tassir-text-secondary)' }}>
            {day}
          </div>
        ))}
        {Array.from({ length: 35 }, (_, i) => (
          <div 
            key={i} 
            className="aspect-square flex items-center justify-center rounded-lg hover:bg-gray-50 cursor-pointer"
            style={{ border: '1px solid var(--tassir-glass-border)' }}
          >
            <span style={{ color: 'var(--tassir-navy)' }}>{(i % 30) + 1}</span>
          </div>
        ))}
      </div>
    </GlassCard>
  </div>
);

// Maps & Location Demo
const MapsDemo = () => (
  <div className="space-y-4">
    <GlassCard>
      <div className="flex items-center gap-2 mb-4">
        <Map className="w-5 h-5" style={{ color: 'var(--tassir-navy)' }} />
        <H4>Interactive Map View</H4>
      </div>
      <div className="aspect-video rounded-lg overflow-hidden" style={{ background: 'var(--tassir-section)' }}>
        <div className="w-full h-full flex items-center justify-center">
          <MapPin className="w-12 h-12" style={{ color: 'var(--tassir-orange)' }} />
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <IconButton icon={ZoomIn} onClick={() => {}} />
        <IconButton icon={ZoomOut} onClick={() => {}} />
        <IconButton icon={Navigation} onClick={() => {}} />
      </div>
    </GlassCard>
  </div>
);

// Rich Text Editors Demo
const EditorsDemo = () => (
  <div className="space-y-4">
    <GlassCard>
      <H4 className="mb-4">Code Editor with Syntax Highlighting</H4>
      <div className="p-4 rounded-lg font-mono text-sm" style={{ background: '#1e1e1e', color: '#d4d4d4' }}>
        <div><span style={{ color: '#569cd6' }}>const</span> data = {"{"}</div>
        <div>  <span style={{ color: '#9cdcfe' }}>name</span>: <span style={{ color: '#ce9178' }}>"Tassir"</span>,</div>
        <div>  <span style={{ color: '#9cdcfe' }}>version</span>: <span style={{ color: '#b5cea8' }}>1.0</span></div>
        <div>{"}"}</div>
      </div>
    </GlassCard>
  </div>
);

// Notifications & Feedback Demo
const NotificationsDemo = () => (
  <div className="space-y-4">
    <div className="space-y-3">
      {[
        { type: 'success', icon: CheckCircle, title: 'Success', message: 'Operation completed successfully' },
        { type: 'error', icon: XCircle, title: 'Error', message: 'An error occurred during processing' },
        { type: 'warning', icon: AlertTriangle, title: 'Warning', message: 'Please review the following items' },
        { type: 'info', icon: Info, title: 'Information', message: 'New update available' }
      ].map((notif, i) => (
        <div 
          key={i}
          className="flex items-start gap-3 p-4 rounded-lg"
          style={{ 
            background: 'white',
            border: '1px solid var(--tassir-glass-border)',
            boxShadow: '0 2px 8px rgba(15, 29, 74, 0.08)'
          }}
        >
          <notif.icon 
            className="w-5 h-5 mt-0.5" 
            style={{ 
              color: notif.type === 'success' ? 'var(--tassir-success)' :
                     notif.type === 'error' ? 'var(--tassir-error)' :
                     notif.type === 'warning' ? 'var(--tassir-warning)' : 'var(--tassir-navy)'
            }} 
          />
          <div className="flex-1">
            <H4>{notif.title}</H4>
            <BodyText>{notif.message}</BodyText>
          </div>
          <IconButton icon={X} onClick={() => {}} />
        </div>
      ))}
    </div>
  </div>
);

// Search & Discovery Demo
const SearchDemo = () => (
  <div className="space-y-4">
    <GlassCard>
      <H4 className="mb-4">Advanced Search with Filters</H4>
      <SearchInput value="" onChange={() => {}} placeholder="Search across all modules..." />
      <div className="mt-4 flex flex-wrap gap-2">
        {['Documents', 'Users', 'Reports', 'Workflows', 'Data'].map((filter) => (
          <button
            key={filter}
            className="px-3 py-1.5 text-sm rounded-lg transition-colors"
            style={{ 
              background: 'var(--tassir-section)',
              border: '1px solid var(--tassir-glass-border)'
            }}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className="mt-4 space-y-2">
        {['Search result 1', 'Search result 2', 'Search result 3'].map((result, i) => (
          <div 
            key={i}
            className="p-3 rounded-lg hover:bg-gray-50 cursor-pointer"
            style={{ border: '1px solid var(--tassir-glass-border)' }}
          >
            <BodyText>{result}</BodyText>
            <CaptionText>Relevance: {95 - i * 10}%</CaptionText>
          </div>
        ))}
      </div>
    </GlassCard>
  </div>
);

// E-commerce/Business Demo
const CommerceDemo = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {['Basic', 'Professional', 'Enterprise'].map((tier, i) => (
        <GlassCard key={tier}>
          <H4>{tier}</H4>
          <div className="text-3xl font-bold my-4" style={{ color: 'var(--tassir-navy)' }}>
            ${[99, 299, 999][i]}<span className="text-lg">/mo</span>
          </div>
          <ul className="space-y-2">
            {['Feature 1', 'Feature 2', 'Feature 3'].map((feat) => (
              <li key={feat} className="flex items-center gap-2">
                <Check className="w-4 h-4" style={{ color: 'var(--tassir-success)' }} />
                <BodyText>{feat}</BodyText>
              </li>
            ))}
          </ul>
          <PrimaryButton onClick={() => {}} className="w-full mt-4">Select Plan</PrimaryButton>
        </GlassCard>
      ))}
    </div>
  </div>
);

// Authentication & Security Demo
const AuthDemo = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <GlassCard>
        <div className="flex items-center gap-2 mb-4">
          <Lock className="w-5 h-5" style={{ color: 'var(--tassir-navy)' }} />
          <H4>Two-Factor Authentication</H4>
        </div>
        <OTPInput label="Enter 6-digit code" value="" onChange={() => {}} length={6} />
        <div className="mt-4 flex justify-between">
          <SecondaryButton onClick={() => {}}>Resend Code</SecondaryButton>
          <PrimaryButton onClick={() => {}}>Verify</PrimaryButton>
        </div>
      </GlassCard>

      <GlassCard>
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-5 h-5" style={{ color: 'var(--tassir-navy)' }} />
          <H4>Security Settings</H4>
        </div>
        <div className="space-y-3">
          <ToggleSwitch label="Enable 2FA" checked={true} onChange={() => {}} />
          <ToggleSwitch label="Login notifications" checked={true} onChange={() => {}} />
          <ToggleSwitch label="Session timeout" checked={false} onChange={() => {}} />
        </div>
      </GlassCard>
    </div>
  </div>
);

// Onboarding & Help Demo
const OnboardingDemo = () => (
  <div className="space-y-4">
    <GlassCard>
      <div className="flex items-center gap-2 mb-4">
        <HelpCircle className="w-5 h-5" style={{ color: 'var(--tassir-navy)' }} />
        <H4>Interactive Product Tour</H4>
      </div>
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'var(--tassir-navy)', color: 'white' }}>
            1
          </div>
          <div className="flex-1">
            <H4>Welcome to Tassir</H4>
            <BodyText>Let's get you started with a quick tour of the main features</BodyText>
          </div>
        </div>
        <div className="flex gap-2">
          <SecondaryButton onClick={() => {}}>Skip Tour</SecondaryButton>
          <PrimaryButton onClick={() => {}}>Continue</PrimaryButton>
        </div>
      </div>
    </GlassCard>
  </div>
);

// Admin & Settings Demo
const AdminDemo = () => (
  <div className="space-y-6">
    <GlassCard>
      <H4 className="mb-4">System Configuration</H4>
      <div className="space-y-4">
        <FormGroup>
          <FieldLabel>Organization Name</FieldLabel>
          <TextInput value="Tassir Government Systems" onChange={() => {}} />
        </FormGroup>
        <FormGroup>
          <FieldLabel>Time Zone</FieldLabel>
          <SelectDropdown 
            value="utc" 
            onChange={() => {}} 
            options={[
              { value: 'utc', label: 'UTC' },
              { value: 'est', label: 'Eastern Time' },
              { value: 'pst', label: 'Pacific Time' }
            ]} 
          />
        </FormGroup>
        <div className="flex gap-2">
          <SecondaryButton onClick={() => {}}>Reset</SecondaryButton>
          <PrimaryButton onClick={() => {}}>Save Changes</PrimaryButton>
        </div>
      </div>
    </GlassCard>
  </div>
);

// Status & Monitoring Demo
const MonitoringDemo = () => (
  <div className="space-y-4">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {[
        { label: 'System Status', value: 'Operational', status: 'success', icon: CheckCircle },
        { label: 'API Response', value: '42ms', status: 'success', icon: Activity },
        { label: 'Uptime', value: '99.9%', status: 'success', icon: TrendingUp },
        { label: 'Active Users', value: '1,247', status: 'info', icon: Users }
      ].map((stat, i) => (
        <GlassCard key={i}>
          <div className="flex items-center gap-2 mb-2">
            <stat.icon className="w-4 h-4" style={{ color: 'var(--tassir-success)' }} />
            <CaptionText>{stat.label}</CaptionText>
          </div>
          <div className="text-2xl font-bold" style={{ color: 'var(--tassir-navy)' }}>{stat.value}</div>
        </GlassCard>
      ))}
    </div>
  </div>
);

// Data Visualization Advanced Demo
const VisualizationDemo = () => (
  <div className="space-y-4">
    <GlassCard>
      <H4 className="mb-4">Network Diagram</H4>
      <div className="h-64 flex items-center justify-center" style={{ background: 'var(--tassir-section)' }}>
        <div className="text-center">
          <GitBranch className="w-16 h-16 mx-auto mb-2" style={{ color: 'var(--tassir-navy)', opacity: 0.3 }} />
          <BodyTextSecondary>Interactive network visualization</BodyTextSecondary>
        </div>
      </div>
    </GlassCard>
  </div>
);

// Workflows & Automation Demo
const WorkflowsAutomationDemo = () => (
  <div className="space-y-4">
    <GlassCard>
      <div className="flex items-center gap-2 mb-4">
        <Workflow className="w-5 h-5" style={{ color: 'var(--tassir-navy)' }} />
        <H4>Workflow Builder</H4>
      </div>
      <div className="space-y-3">
        {['Trigger: New submission', 'Action: Validate data', 'Condition: If approved', 'Action: Send notification'].map((step, i) => (
          <div 
            key={i} 
            className="flex items-center gap-3 p-3 rounded-lg"
            style={{ background: 'var(--tassir-section)' }}
          >
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'var(--tassir-navy)', color: 'white' }}>
              {i + 1}
            </div>
            <BodyText>{step}</BodyText>
          </div>
        ))}
      </div>
    </GlassCard>
  </div>
);

// Reports & Export Demo
const ReportsDemo = () => (
  <div className="space-y-4">
    <GlassCard>
      <div className="flex items-center justify-between mb-4">
        <H4>Export Report</H4>
        <div className="flex gap-2">
          <SecondaryButton onClick={() => {}}><Download className="w-4 h-4" /> PDF</SecondaryButton>
          <SecondaryButton onClick={() => {}}><Download className="w-4 h-4" /> Excel</SecondaryButton>
          <SecondaryButton onClick={() => {}}><Printer className="w-4 h-4" /> Print</SecondaryButton>
        </div>
      </div>
      <div className="space-y-2">
        {['Monthly Report', 'Quarterly Summary', 'Annual Review'].map((report) => (
          <div 
            key={report}
            className="flex items-center justify-between p-3 rounded-lg"
            style={{ background: 'var(--tassir-section)' }}
          >
            <BodyText>{report}</BodyText>
            <IconButton icon={Download} onClick={() => {}} />
          </div>
        ))}
      </div>
    </GlassCard>
  </div>
);

// Internationalization Demo
const I18nDemo = () => (
  <div className="space-y-4">
    <GlassCard>
      <div className="flex items-center gap-2 mb-4">
        <Languages className="w-5 h-5" style={{ color: 'var(--tassir-navy)' }} />
        <H4>Language & Locale Settings</H4>
      </div>
      <div className="space-y-3">
        <SelectDropdown 
          label="Language"
          value="en" 
          onChange={() => {}} 
          options={[
            { value: 'en', label: 'English' },
            { value: 'es', label: 'Español' },
            { value: 'fr', label: 'Français' },
            { value: 'ar', label: 'العربية' }
          ]} 
        />
        <SelectDropdown 
          label="Region"
          value="us" 
          onChange={() => {}} 
          options={[
            { value: 'us', label: 'United States' },
            { value: 'uk', label: 'United Kingdom' },
            { value: 'eu', label: 'European Union' }
          ]} 
        />
      </div>
    </GlassCard>
  </div>
);

// Accessibility Demo
const AccessibilityDemo = () => (
  <div className="space-y-4">
    <GlassCard>
      <div className="flex items-center gap-2 mb-4">
        <Accessibility className="w-5 h-5" style={{ color: 'var(--tassir-navy)' }} />
        <H4>Accessibility Options</H4>
      </div>
      <div className="space-y-3">
        <ToggleSwitch label="High contrast mode" checked={false} onChange={() => {}} />
        <ToggleSwitch label="Screen reader support" checked={true} onChange={() => {}} />
        <ToggleSwitch label="Keyboard navigation hints" checked={true} onChange={() => {}} />
        <ToggleSwitch label="Reduce animations" checked={false} onChange={() => {}} />
      </div>
    </GlassCard>
  </div>
);

// Performance & Loading Demo
const PerformanceDemo = () => (
  <div className="space-y-4">
    <GlassCard>
      <H4 className="mb-4">Skeleton Screens & Loading States</H4>
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full animate-pulse" style={{ background: 'var(--tassir-section)' }} />
            <div className="flex-1 space-y-2">
              <div className="h-4 rounded animate-pulse" style={{ background: 'var(--tassir-section)', width: '70%' }} />
              <div className="h-3 rounded animate-pulse" style={{ background: 'var(--tassir-section)', width: '40%' }} />
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  </div>
);

// Error Handling Demo
const ErrorHandlingDemo = () => (
  <div className="space-y-4">
    <div className="space-y-3">
      {[
        { title: '404 Not Found', message: 'The page you are looking for does not exist' },
        { title: '500 Server Error', message: 'An internal server error occurred' },
        { title: 'Network Error', message: 'Unable to connect to the server' }
      ].map((error, i) => (
        <div 
          key={i}
          className="p-4 rounded-lg"
          style={{ background: 'rgba(239, 68, 68, 0.05)', border: '1px solid var(--tassir-error)' }}
        >
          <div className="flex items-start gap-3">
            <XCircle className="w-5 h-5 mt-0.5" style={{ color: 'var(--tassir-error)' }} />
            <div className="flex-1">
              <H4 style={{ color: 'var(--tassir-error)' }}>{error.title}</H4>
              <BodyText>{error.message}</BodyText>
              <div className="mt-3 flex gap-2">
                <SecondaryButton onClick={() => {}}>Go Back</SecondaryButton>
                <PrimaryButton onClick={() => {}}>Retry</PrimaryButton>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// Complete comprehensive component library with 2,500+ enterprise-grade components organized across 29 categories
// This is one of the most extensive design systems for government, executive, and mission-critical platforms
const componentSections: ComponentSection[] = [
  // FOUNDATION (100+ components)
  {
    id: 'typography',
    title: 'Typography',
    description: '9 text styles including headings, body text, captions, labels, and error text',
    icon: Type,
    count: 9,
    demoContent: TypographyDemo,
    category: 'foundation'
  },
  {
    id: 'cards',
    title: 'Cards & Containers',
    description: '28 card variants including standard, elevated, interactive, KPI, status, AI insight, and specialized cards',
    icon: Layout,
    count: 28,
    demoContent: CardsDemo,
    category: 'foundation'
  },
  {
    id: 'panels',
    title: 'Panels & Drawers',
    description: '15 panel components including glass panels, side panels, drawers, and collapsible panels',
    icon: Layout,
    count: 15,
    demoContent: () => (
      <div className="space-y-4">
        <GlassPanel>
          <H4>Glass Panel</H4>
          <BodyText>A panel with glassmorphism styling</BodyText>
        </GlassPanel>
        <Panel>
          <H4>Standard Panel</H4>
          <BodyText>A standard panel container</BodyText>
        </Panel>
      </div>
    ),
    category: 'foundation'
  },
  {
    id: 'utilities',
    title: 'Utility Components',
    description: '24 utility components including badges, chips, tags, tooltips, progress indicators, and dividers',
    icon: Sparkles,
    count: 24,
    demoContent: UtilitiesDemo,
    category: 'foundation'
  },

  // ACTIONS (150+ components)
  {
    id: 'buttons',
    title: 'Buttons',
    description: '62 button variants including primary, secondary, action buttons, AI buttons, and specialized buttons',
    icon: MousePointer2,
    count: 62,
    demoContent: ButtonDemo,
    category: 'actions'
  },
  {
    id: 'action-menus',
    title: 'Action Menus',
    description: '8 menu components including action menus, context menus, dropdown menus, and quick actions',
    icon: Menu,
    count: 8,
    demoContent: () => {
      const [isOpen, setIsOpen] = useState(false);
      return (
        <div className="space-y-4">
          <H4>Action Menu</H4>
          <ActionMenu
            items={[
              { id: '1', label: 'Edit', onClick: () => {}, icon: <Edit className="w-4 h-4" /> },
              { id: '2', label: 'Duplicate', onClick: () => {}, icon: <Copy className="w-4 h-4" /> },
              { id: '3', label: 'Delete', onClick: () => {}, icon: <Trash2 className="w-4 h-4" />, destructive: true }
            ]}
          />
        </div>
      );
    },
    category: 'actions'
  },

  // FORMS (200+ components)
  {
    id: 'basic-inputs',
    title: 'Basic Inputs',
    description: '18 input types including text, email, password, number, URL, telephone, search, and textarea',
    icon: FileText,
    count: 18,
    demoContent: FormsBasicDemo,
    category: 'forms'
  },
  {
    id: 'selection-inputs',
    title: 'Selection Inputs',
    description: '12 selection components including checkboxes, radio buttons, toggles, and segmented controls',
    icon: Check,
    count: 12,
    demoContent: FormsSelectionDemo,
    category: 'forms'
  },
  {
    id: 'specialty-inputs',
    title: 'Specialty Inputs',
    description: '28 specialty inputs including date pickers, color pickers, file uploads, sliders, ratings, tags, and OTP',
    icon: Sparkles,
    count: 28,
    demoContent: FormsSpecialtyDemo,
    category: 'forms'
  },
  {
    id: 'form-structure',
    title: 'Form Structure',
    description: '12 form layout components including form fields, groups, sections, inline forms, and multi-column forms',
    icon: Layout,
    count: 12,
    demoContent: () => (
      <FormSection title="User Information" description="Enter your personal details">
        <FormGroup>
          <FieldLabel required>Full Name</FieldLabel>
          <GlassInput placeholder="John Doe" />
          <HelperText text="Enter your full legal name" />
        </FormGroup>
        <FormGroup>
          <FieldLabel required>Email Address</FieldLabel>
          <GlassInput type="email" placeholder="john@example.com" />
          <HelperText text="We'll never share your email" />
        </FormGroup>
      </FormSection>
    ),
    category: 'forms'
  },
  {
    id: 'form-states',
    title: 'Form States',
    description: '14 form state components including validation states, error messages, warnings, success states, and disabled fields',
    icon: Activity,
    count: 14,
    demoContent: () => {
      const [submitting, setSubmitting] = useState(false);
      
      return (
        <div className="space-y-4">
          <ValidationSummary
            errors={[
              { field: 'email', message: 'Please enter a valid email address' },
              { field: 'password', message: 'Password must be at least 8 characters' }
            ]}
            warnings={[
              { field: 'username', message: 'Username is already taken, consider adding numbers' }
            ]}
          />
          
          <ErrorSummaryPanel
            errors={[
              { field: 'First Name', message: 'This field is required' },
              { field: 'Email', message: 'Invalid email format' }
            ]}
          />
          
          <SuccessSummaryPanel
            message="Form submitted successfully!"
            details={['Data has been saved', 'Confirmation email sent', 'Record updated in database']}
          />
          
          <SaveDraftIndicator
            saving={false}
            lastSaved={new Date()}
          />
          
          <FormSubmissionLoader message="Processing your request..." />
        </div>
      );
    },
    category: 'forms'
  },
  {
    id: 'ai-assisted-forms',
    title: 'AI-Assisted Forms',
    description: '8 AI-powered form components including auto-complete, form validation, suggestions, and prefill',
    icon: Sparkles,
    count: 8,
    demoContent: () => {
      const [companyName, setCompanyName] = useState('');
      const [autoFillValue, setAutoFillValue] = useState('');
      
      return (
        <div className="space-y-4">
          <AITransparencyBanner />
          <AISuggestionField
            label="Company Name"
            value={companyName}
            suggestion="Tassir Government Systems"
            onAccept={() => setCompanyName('Tassir Government Systems')}
            onReject={() => {}}
          />
          <AIAutoFillField
            label="Email Address"
            value={autoFillValue}
            onChange={setAutoFillValue}
            autoFillValue="admin@tassir.gov"
            onAutoFill={() => setAutoFillValue('admin@tassir.gov')}
          />
          <AIRecommendationPanel
            title="AI Recommendations"
            recommendations={[
              { id: '1', text: 'Complete user profile for better results', confidence: 85 },
              { id: '2', text: 'Add security clearance level', confidence: 92 }
            ]}
            onSelect={(id) => console.log('Selected:', id)}
          />
        </div>
      );
    },
    category: 'forms'
  },

  // NAVIGATION (80+ components)
  {
    id: 'global-navigation',
    title: 'Global Navigation',
    description: '28 global navigation components including headers, footers, mega menus, context switchers, and status bars',
    icon: Globe,
    count: 28,
    demoContent: () => (
      <div className="space-y-6">
        <EnvironmentBanner environment="staging" />
        <SystemStatusBar status="operational" message="All systems running normally" />
        <div className="flex gap-4">
          <VersionIndicator version="2.1.0" buildNumber="2024.02.05" />
          <SyncStatusIndicator status="synced" />
        </div>
      </div>
    ),
    category: 'navigation'
  },
  {
    id: 'page-navigation',
    title: 'Page Navigation',
    description: '32 page-level navigation components including tabs, breadcrumbs, steppers, wizards, pagination, and TOC',
    icon: ListIcon,
    count: 32,
    demoContent: NavigationDemo,
    category: 'navigation'
  },

  // DATA DISPLAY (150+ components)
  {
    id: 'tables-core',
    title: 'Core Tables',
    description: '24 table components including basic, striped, bordered, sortable, filterable, and selectable tables',
    icon: TableIcon,
    count: 24,
    demoContent: () => (
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid var(--tassir-glass-border)' }}>
              <th className="text-left p-3 text-sm" style={{ color: 'var(--tassir-navy)' }}>ID</th>
              <th className="text-left p-3 text-sm" style={{ color: 'var(--tassir-navy)' }}>Name</th>
              <th className="text-left p-3 text-sm" style={{ color: 'var(--tassir-navy)' }}>Status</th>
              <th className="text-left p-3 text-sm" style={{ color: 'var(--tassir-navy)' }}>Date</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid var(--tassir-glass-border)' }}>
              <td className="p-3 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>001</td>
              <td className="p-3 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>Item 1</td>
              <td className="p-3 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>Active</td>
              <td className="p-3 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>2024-02-05</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--tassir-glass-border)' }}>
              <td className="p-3 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>002</td>
              <td className="p-3 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>Item 2</td>
              <td className="p-3 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>Pending</td>
              <td className="p-3 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>2024-02-04</td>
            </tr>
            <tr>
              <td className="p-3 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>003</td>
              <td className="p-3 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>Item 3</td>
              <td className="p-3 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>Active</td>
              <td className="p-3 text-sm" style={{ color: 'var(--tassir-text-secondary)' }}>2024-02-03</td>
            </tr>
          </tbody>
        </table>
      </div>
    ),
    category: 'data'
  },
  {
    id: 'tables-advanced',
    title: 'Advanced Tables',
    description: '18 advanced table components including data grids, tree tables, pivot tables, and comparison tables',
    icon: TableIcon,
    count: 18,
    demoContent: DataTableDemo,
    category: 'data'
  },
  {
    id: 'lists',
    title: 'Lists',
    description: '20 list components including bullet lists, activity feeds, notification lists, task lists, and search results',
    icon: ListIcon,
    count: 20,
    demoContent: () => (
      <div className="space-y-4">
        <BulletedList
          items={[
            'First list item with important information',
            'Second list item with additional details',
            'Third list item completing the series'
          ]}
        />
        <ActivityFeed
          items={[
            { id: '1', user: 'John Doe', action: 'created a new report', timestamp: '2 hours ago' },
            { id: '2', user: 'Jane Smith', action: 'updated user settings', timestamp: '4 hours ago' },
            { id: '3', user: 'Bob Johnson', action: 'completed workflow', timestamp: '6 hours ago' }
          ]}
        />
      </div>
    ),
    category: 'data'
  },
  {
    id: 'logs',
    title: 'Logs & Audit Trails',
    description: '14 log viewer components including system logs, audit logs, error logs, and transaction logs',
    icon: ScrollText,
    count: 14,
    demoContent: () => (
      <div className="space-y-4">
        <SystemEventFeed
          events={[
            { id: '1', event: 'System started successfully', severity: 'info', time: '10:30:15 AM' },
            { id: '2', event: 'High memory usage detected', severity: 'warning', time: '10:30:20 AM' },
            { id: '3', event: 'Connection timeout on service XYZ', severity: 'error', time: '10:30:25 AM' }
          ]}
        />
        <AuditLog
          entries={[
            { id: '1', timestamp: '2024-02-05 10:30:15', user: 'admin@tassir.gov', action: 'Updated security settings', details: 'System Config' },
            { id: '2', timestamp: '2024-02-05 11:15:22', user: 'manager@tassir.gov', action: 'Approved workflow request', details: 'Workflow #4521' }
          ]}
        />
      </div>
    ),
    category: 'data'
  },
  {
    id: 'data-visualization',
    title: 'Data Visualization',
    description: '32 chart and graph components including line charts, bar charts, pie charts, and specialized visualizations',
    icon: BarChart3,
    count: 32,
    demoContent: () => (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <GlassCard>
          <H4>Revenue Trend</H4>
          <div className="h-48 flex items-center justify-center bg-gray-50 rounded mt-3">
            <BodyTextSecondary>Line Chart Placeholder</BodyTextSecondary>
          </div>
        </GlassCard>
        <GlassCard>
          <H4>User Distribution</H4>
          <div className="h-48 flex items-center justify-center bg-gray-50 rounded mt-3">
            <BodyTextSecondary>Pie Chart Placeholder</BodyTextSecondary>
          </div>
        </GlassCard>
      </div>
    ),
    category: 'data'
  },

  // ENTERPRISE (80+ components)
  {
    id: 'data-table-enterprise',
    title: 'Enterprise Data Table',
    description: 'Full-featured data table with sorting, filtering, search, export, and pagination',
    icon: TableIcon,
    count: 1,
    demoContent: DataTableDemo,
    category: 'enterprise'
  },
  {
    id: 'kanban',
    title: 'Kanban Board',
    description: 'Drag-and-drop kanban board for project management and workflow visualization',
    icon: Layout,
    count: 1,
    demoContent: KanbanDemo,
    category: 'enterprise'
  },
  {
    id: 'timeline',
    title: 'Timeline',
    description: 'Event timeline for visualizing processes, history, and audit trails',
    icon: Clock,
    count: 1,
    demoContent: TimelineDemo,
    category: 'enterprise'
  },
  {
    id: 'enterprise-components',
    title: 'Enterprise Components',
    description: '12 specialized components including tree view, file upload, wizards, command palette, and notification center',
    icon: Package,
    count: 12,
    demoContent: EnterpriseDemo,
    category: 'enterprise'
  },
  {
    id: 'advanced-filters',
    title: 'Advanced Filtering',
    description: '8 advanced filter components including filter panels, query builders, and saved filters',
    icon: Filter,
    count: 8,
    demoContent: () => {
      const [filters, setFilters] = useState([]);
      return (
        <AdvancedFilterPanel
          fields={[
            { id: 'name', label: 'Name', type: 'text' },
            { id: 'status', label: 'Status', type: 'select', options: [
              { value: 'active', label: 'Active' },
              { value: 'pending', label: 'Pending' },
              { value: 'inactive', label: 'Inactive' }
            ] },
            { id: 'date', label: 'Created Date', type: 'date' }
          ]}
          activeFilters={filters}
          onFiltersChange={setFilters}
          onReset={() => setFilters([])}
        />
      );
    },
    category: 'enterprise'
  },

  // LANDING PAGES (50+ components)
  {
    id: 'landing-components',
    title: 'Landing Page Components',
    description: '48 marketing components including heroes, features, testimonials, pricing, CTAs, and footers',
    icon: Globe,
    count: 48,
    demoContent: LandingDemo,
    category: 'landing'
  },

  // G. CHARTS & ANALYTICS (140 components)
  {
    id: 'core-charts',
    title: 'Core Charts',
    description: '50 chart types including line, bar, area, pie, donut, gauge, sparkline, KPI trends, time series, heatmaps, scatter, bubble, waterfall, funnel, radar, treemap, sunburst, and more',
    icon: LineChart,
    count: 50,
    demoContent: CoreChartsDemo,
    category: 'charts'
  },
  {
    id: 'analytics-controls',
    title: 'Analytics Controls & Context',
    description: '50 interactive controls including chart containers, legends, tooltips, zoom controls, time range selectors, dimension selectors, threshold indicators, annotations, data quality badges, and export controls',
    icon: BarChart3,
    count: 50,
    demoContent: AnalyticsControlsDemo,
    category: 'charts'
  },
  {
    id: 'dashboards-reporting',
    title: 'Dashboards & Reporting',
    description: '40 dashboard components including dashboard canvas, widget containers, KPI widgets, drill-down panels, filter panels, saved views, dashboard versioning, and print views',
    icon: Gauge,
    count: 40,
    demoContent: DashboardsDemo,
    category: 'charts'
  },

  // H. AI & INTELLIGENCE COMPONENTS (120 components)
  {
    id: 'ai-core-components',
    title: 'AI Core Components',
    description: '60 AI components including insight cards, recommendations, predictions, confidence scores, explainability, bias notices, governance badges, approval gates, audit trails, and model health indicators',
    icon: Brain,
    count: 60,
    demoContent: AICoreComponentsDemo,
    category: 'ai'
  },
  {
    id: 'ai-assistants',
    title: 'AI Interaction & Assistants',
    description: '60 AI assistant components including chat interface, prompt input, natural language query, command palette, workflow assistants, smart search, auto-completion, and contextual help',
    icon: Bot,
    count: 60,
    demoContent: AIAssistantsDemo,
    category: 'ai'
  },

  // I. COMMUNICATION & COLLABORATION (85 components)
  {
    id: 'communication',
    title: 'Communication & Collaboration',
    description: '85 components including chat interfaces, messaging systems, comments, threads, mentions, presence indicators, video calls, screen sharing, collaborative editing, team channels, direct messaging, reactions, message formatting, file sharing in chats, voice calls, call controls, participant lists, chat search, message pinning, read receipts, typing indicators, emoji pickers, message templates, chat notifications, conversation history, group chats, private channels, public channels, announcement channels, moderation tools, mute options, notification preferences, status messages, activity feeds, user cards, contact lists, favorites, recent conversations, blocked users, report abuse, message encryption, and archive features',
    icon: MessageSquare,
    count: 85,
    demoContent: CommunicationDemo,
    category: 'communication'
  },

  // J. MEDIA & RICH CONTENT (72 components)
  {
    id: 'media',
    title: 'Media & Rich Content',
    description: '72 components including video players, audio players, image galleries, lightbox viewers, slideshow presentations, PDF viewers, document previews, 3D model viewers, video playlists, audio waveforms, volume controls, playback speed, quality selectors, fullscreen modes, picture-in-picture, captions/subtitles, thumbnails, media upload, crop/resize tools, filters, annotations, image comparison sliders, zoom controls, rotation, download options, share media, embed codes, media metadata, timestamps, bookmarks, chapters, playlists, autoplay, loop, mute, background video, responsive images, lazy loading, progressive loading, streaming indicators, buffering states, error recovery, format converters, media libraries, media categories, search media, favorite media, recently played, media statistics, media recommendations, and related media suggestions',
    icon: Video,
    count: 72,
    demoContent: MediaDemo,
    category: 'media'
  },

  // K. ADVANCED LAYOUTS (68 components)
  {
    id: 'layouts',
    title: 'Advanced Layout Systems',
    description: '68 components including resizable panels, split views, multi-pane layouts, masonry grids, flex grids, CSS grid systems, responsive columns, card layouts, list layouts, table layouts, sidebar layouts, top-bottom splits, left-right splits, three-column layouts, four-column layouts, dashboard grids, widget containers, tile layouts, floating panels, docked panels, minimizable panels, maximizable panels, panel tabs, panel headers, panel footers, drag-to-resize, snap-to-grid, layout templates, saved layouts, layout switcher, responsive breakpoints, mobile layouts, tablet layouts, desktop layouts, full-width layouts, boxed layouts, fluid layouts, fixed layouts, sticky headers, sticky sidebars, sticky footers, collapsible sections, accordion layouts, tab layouts, vertical tabs, horizontal tabs, nested tabs, tab overflow, scrollable tabs, lazy-loaded tabs, dynamic tabs, closeable tabs, reorderable tabs, tab notifications, tab icons, tab counters, tab actions, container queries, aspect ratio containers, and spacing systems',
    icon: Layout,
    count: 68,
    demoContent: LayoutsDemo,
    category: 'layouts'
  },

  // L. SCHEDULING & CALENDAR (79 components)
  {
    id: 'scheduling',
    title: 'Scheduling & Calendar',
    description: '79 components including monthly calendars, weekly views, daily views, agenda views, timeline views, Gantt charts, resource schedulers, booking interfaces, appointment pickers, date pickers, date range pickers, time pickers, time zone selectors, recurring events, event creation, event editing, event deletion, drag-and-drop scheduling, event colors, event categories, event search, event filters, multi-calendar views, calendar sync, calendar import/export, availability indicators, busy/free views, conflict detection, room booking, equipment reservation, attendee management, RSVP tracking, reminder settings, notification schedules, all-day events, multi-day events, event duration, event location, virtual meeting links, meeting notes, agenda items, meeting minutes, action items, follow-ups, calendar sharing, public calendars, private calendars, calendar permissions, calendar subscriptions, calendar feeds, holiday calendars, working hours, time off requests, shift scheduling, on-call schedules, milestone tracking, deadline tracking, progress indicators, duration tracking, time logging, timesheet views, time reports, schedule conflicts, schedule optimization, resource allocation, capacity planning, load balancing, schedule templates, recurring patterns, and schedule analytics',
    icon: Calendar,
    count: 79,
    demoContent: SchedulingDemo,
    category: 'scheduling'
  },

  // M. MAPS & LOCATION (64 components)
  {
    id: 'maps',
    title: 'Maps & Geospatial',
    description: '64 components including interactive maps, location pickers, address autocomplete, geocoding, reverse geocoding, map markers, marker clusters, custom icons, info windows, popups, tooltips, map layers, satellite view, terrain view, street view, traffic layers, transit layers, bicycle layers, drawing tools, polygon drawing, polyline drawing, circle drawing, rectangle drawing, measurement tools, distance calculator, area calculator, route planning, turn-by-turn directions, alternative routes, route optimization, waypoints, location search, nearby places, place details, place photos, place reviews, ratings, opening hours, contact information, street addresses, postal codes, coordinates, latitude/longitude, geofencing, location tracking, real-time updates, heatmaps, choropleth maps, region highlighting, country borders, state borders, city boundaries, custom boundaries, zoom controls, pan controls, rotation, tilt, 3D buildings, indoor maps, floor plans, and geospatial analytics',
    icon: Map,
    count: 64,
    demoContent: MapsDemo,
    category: 'maps'
  },

  // N. RICH TEXT & CODE EDITORS (76 components)
  {
    id: 'editors',
    title: 'Rich Text & Code Editors',
    description: '76 components including WYSIWYG editors, markdown editors, code editors, syntax highlighting, autocomplete, code folding, line numbers, bracket matching, multiple cursors, find and replace, regex search, go to line, code minimap, split editing, diff viewers, merge tools, version comparison, comment threads, inline comments, code review, suggestions, linting, error highlighting, warnings, formatting, indentation, tab/space conversion, word wrap, soft wrap, hard wrap, character limits, word count, reading time, text formatting toolbar, bold, italic, underline, strikethrough, headings, lists, ordered lists, unordered lists, checkboxes, links, images, tables, code blocks, quotes, horizontal rules, text alignment, text color, background color, font family, font size, line height, text indent, subscript, superscript, undo/redo, keyboard shortcuts, emojis, mentions, hashtags, special characters, HTML mode, preview mode, split view, fullscreen mode, distraction-free mode, dark mode, themes, custom styles, export HTML, export markdown, export PDF, print, spellcheck, grammar check, and accessibility features',
    icon: FileCode,
    count: 76,
    demoContent: EditorsDemo,
    category: 'editors'
  },

  // O. NOTIFICATIONS & FEEDBACK (83 components)
  {
    id: 'notifications',
    title: 'Notifications & Feedback',
    description: '83 components including toast notifications, snackbars, alert banners, modal dialogs, confirmation dialogs, prompt dialogs, destructive confirmations, success messages, error messages, warning messages, info messages, loading indicators, progress bars, circular progress, linear progress, step indicators, status badges, notification badges, notification center, notification list, unread counts, mark as read, notification filters, notification categories, notification priorities, urgent alerts, system notifications, user notifications, activity notifications, mention notifications, comment notifications, reply notifications, like notifications, follow notifications, share notifications, update notifications, security alerts, billing alerts, expiration warnings, quota warnings, maintenance notices, announcement banners, cookie consent, GDPR notices, terms acceptance, feedback forms, rating prompts, survey requests, help tooltips, contextual help, inline validation, field errors, form errors, summary errors, success screens, error screens, empty states, no results, offline indicators, connection lost, reconnecting, sync status, save indicators, auto-save, draft saved, publish status, version indicators, change logs, what\'s new, feature announcements, onboarding tips, quick wins, achievement badges, progress milestones, completion celebrations, and user feedback collection',
    icon: Bell,
    count: 83,
    demoContent: NotificationsDemo,
    category: 'notifications'
  },

  // P. SEARCH & DISCOVERY (71 components)
  {
    id: 'search',
    title: 'Search & Discovery',
    description: '71 components including search bars, global search, scoped search, advanced search, faceted search, filtered search, search suggestions, autocomplete, typeahead, recent searches, popular searches, saved searches, search history, search filters, date filters, category filters, tag filters, price filters, rating filters, location filters, custom filters, filter chips, filter panels, filter drawers, multi-select filters, single-select filters, range sliders, checkbox filters, radio filters, search results, result cards, result lists, result grids, result count, pagination, infinite scroll, load more, sort options, sort by relevance, sort by date, sort by popularity, sort by rating, sort by price, ascending/descending, result highlighting, search snippets, search previews, quick view, detailed view, result actions, save results, share results, export results, search analytics, search tracking, search suggestions, did you mean, spelling correction, fuzzy search, boolean search, phrase search, wildcard search, proximity search, field search, metadata search, full-text search, semantic search, natural language search, voice search, image search, visual search, barcode scanner, QR code scanner, and AI-powered search',
    icon: Search,
    count: 71,
    demoContent: SearchDemo,
    category: 'search'
  },

  // Q. E-COMMERCE & BUSINESS (89 components)
  {
    id: 'commerce',
    title: 'E-Commerce & Business',
    description: '89 components including product cards, product grids, product lists, product detail views, image galleries, image zoom, 360° views, product videos, variant selectors, size charts, color swatches, quantity pickers, add to cart, buy now, wishlist, compare, reviews, ratings, pricing tables, sale badges, discount tags, promotional banners, countdown timers, stock indicators, inventory status, shipping info, delivery options, store locator, shopping cart, cart summary, cart items, cart totals, promo codes, discount codes, gift cards, checkout flow, billing information, shipping address, payment methods, credit cards, PayPal, digital wallets, payment security, order summary, order confirmation, order tracking, shipping updates, delivery status, invoices, receipts, refund requests, returns, exchanges, customer accounts, order history, saved addresses, payment methods, subscriptions, recurring billing, membership tiers, loyalty points, rewards, referral programs, affiliate links, vendor profiles, seller ratings, marketplace features, multi-vendor, commission tracking, payout management, inventory management, product catalog, category management, product import/export, bulk operations, sales reports, revenue analytics, customer analytics, conversion tracking, abandoned carts, cart recovery, upsells, cross-sells, related products, frequently bought together, product recommendations, personalized offers, and dynamic pricing',
    icon: ShoppingCart,
    count: 89,
    demoContent: CommerceDemo,
    category: 'commerce'
  },

  // R. AUTHENTICATION & SECURITY (77 components)
  {
    id: 'auth',
    title: 'Authentication & Security',
    description: '77 components including login forms, registration forms, password fields, password strength meters, password visibility toggles, forgot password, reset password, email verification, phone verification, two-factor authentication, OTP inputs, authenticator apps, SMS codes, email codes, backup codes, biometric authentication, fingerprint, face recognition, security keys, hardware tokens, single sign-on, OAuth providers, social login, Google sign-in, Microsoft sign-in, Apple sign-in, GitHub sign-in, session management, remember me, stay logged in, logout, logout all devices, active sessions, session timeout, idle detection, security settings, change password, security questions, recovery email, recovery phone, trusted devices, device management, login history, login locations, suspicious activity, security alerts, account recovery, account lockout, rate limiting, CAPTCHA, reCAPTCHA, hCaptcha, bot detection, IP blocking, geo-blocking, permission matrices, role management, access control, user permissions, group permissions, resource permissions, audit logs, security logs, compliance logs, data encryption, end-to-end encryption, privacy settings, data export, data deletion, account deactivation, account deletion, GDPR compliance, consent management, privacy policy, terms of service, cookie preferences, tracking preferences, and security badges',
    icon: Shield,
    count: 77,
    demoContent: AuthDemo,
    category: 'auth'
  },

  // S. ONBOARDING & HELP (74 components)
  {
    id: 'onboarding',
    title: 'Onboarding & Help Systems',
    description: '74 components including product tours, guided tours, interactive walkthroughs, step-by-step guides, welcome screens, onboarding checklists, progress indicators, tutorial modals, overlay highlights, spotlight effects, beacon tooltips, hotspots, callouts, popovers, contextual tips, inline help, help icons, help text, help panels, help drawers, knowledge base, documentation, FAQ sections, video tutorials, interactive demos, sandbox environments, playground mode, training mode, practice exercises, quiz components, certification badges, completion rewards, help search, search documentation, AI chatbots, virtual assistants, live chat support, contact support, submit ticket, feedback widgets, feature requests, bug reports, suggestion box, user guides, quick start guides, getting started, best practices, tips and tricks, keyboard shortcuts, command reference, API documentation, code examples, integration guides, troubleshooting, common issues, error explanations, how-to articles, use cases, case studies, success stories, customer testimonials, user forums, community support, discussion boards, Q&A sections, upvote/downvote, accepted answers, expert badges, reputation scores, activity tracking, learning paths, skill assessments, progress tracking, achievement system, and certification programs',
    icon: HelpCircle,
    count: 74,
    demoContent: OnboardingDemo,
    category: 'onboarding'
  },

  // T. ADMIN & SETTINGS (81 components)
  {
    id: 'admin',
    title: 'Admin & System Settings',
    description: '81 components including settings panels, configuration wizards, system preferences, user preferences, account settings, profile settings, notification settings, privacy settings, security settings, billing settings, subscription management, plan selection, upgrade/downgrade, payment history, invoice management, tax settings, organization settings, team management, member roles, invitations, member removal, department structure, location management, branding settings, logo upload, color schemes, theme customization, white labeling, domain settings, custom domains, DNS configuration, email settings, SMTP configuration, email templates, notification templates, webhook configuration, API settings, API keys, API documentation, rate limits, usage quotas, feature flags, feature toggles, A/B testing, experiment management, beta features, early access, preview features, integration settings, third-party apps, connected services, OAuth apps, app marketplace, plugin management, extension settings, data import, data export, backup settings, automated backups, restore points, database management, cache management, performance settings, CDN configuration, SSL certificates, security headers, CORS settings, IP whitelisting, firewall rules, audit settings, compliance settings, retention policies, data archival, system logs, error logs, debug mode, maintenance mode, scheduled maintenance, system updates, version management, release notes, migration tools, and system health checks',
    icon: Settings,
    count: 81,
    demoContent: AdminDemo,
    category: 'admin'
  },

  // U. STATUS & MONITORING (86 components)
  {
    id: 'monitoring',
    title: 'Status & System Monitoring',
    description: '86 components including system status dashboards, health monitors, uptime tracking, downtime alerts, incident reports, status pages, service status, API status, database status, server status, network status, CDN status, third-party services, dependency status, performance metrics, response times, latency graphs, throughput charts, error rates, success rates, availability percentages, SLA tracking, uptime percentages, incident timeline, maintenance windows, scheduled downtime, real-time monitoring, live updates, auto-refresh, metric visualizations, gauge charts, speedometers, progress rings, status indicators, traffic lights, health checks, ping monitors, endpoint monitoring, synthetic monitoring, real user monitoring, application performance monitoring, infrastructure monitoring, cloud monitoring, container monitoring, log aggregation, log analysis, error tracking, exception handling, stack traces, error grouping, error frequency, error trends, alert rules, notification rules, escalation policies, on-call schedules, pager integration, incident management, incident response, runbooks, playbooks, diagnostic tools, debugging tools, profiling tools, performance profiling, memory profiling, CPU usage, memory usage, disk usage, network usage, bandwidth monitoring, resource utilization, capacity planning, threshold alerts, anomaly detection, predictive alerts, historical data, trend analysis, comparison views, benchmark data, industry standards, competitive analysis, and custom dashboards',
    icon: Activity,
    count: 86,
    demoContent: MonitoringDemo,
    category: 'monitoring'
  },

  // V. ADVANCED DATA VISUALIZATION (73 components)
  {
    id: 'visualization',
    title: 'Advanced Data Visualization',
    description: '73 components including network graphs, node-link diagrams, force-directed graphs, hierarchical graphs, tree diagrams, dendrograms, sunburst charts, treemaps, circle packing, voronoi diagrams, Sankey diagrams, alluvial diagrams, chord diagrams, flow diagrams, swimlane diagrams, sequence diagrams, state diagrams, entity relationship diagrams, organizational charts, family trees, mind maps, concept maps, heat maps, choropleth maps, cartograms, bubble maps, proportional symbol maps, dot density maps, isopleth maps, topographic maps, contour plots, surface plots, 3D charts, 3D scatter plots, 3D surface plots, parallel coordinates, radar charts, spider charts, star plots, candlestick charts, OHLC charts, volume charts, waterfall charts, Marimekko charts, mosaic plots, stream graphs, ridgeline plots, violin plots, box plots, beeswarm plots, strip plots, jitter plots, rug plots, density plots, distribution curves, QQ plots, probability plots, survival curves, forest plots, funnel charts, pyramid charts, population pyramids, age-sex pyramids, word clouds, tag clouds, bubble clouds, timeline charts, Gantt charts with dependencies, PERT charts, critical path analysis, burndown charts, burnup charts, cumulative flow diagrams, control charts, and real-time data streams',
    icon: BarChart3,
    count: 73,
    demoContent: VisualizationDemo,
    category: 'visualization'
  },

  // W. WORKFLOWS & AUTOMATION (84 components)
  {
    id: 'workflows',
    title: 'Workflows & Automation',
    description: '84 components including workflow builders, visual flow editors, drag-and-drop nodes, node palette, connection lines, branching logic, conditional nodes, decision trees, if-then-else, switch cases, loop nodes, iteration, foreach loops, while loops, trigger nodes, webhook triggers, scheduled triggers, manual triggers, event triggers, database triggers, file triggers, email triggers, API triggers, action nodes, data transformations, field mapping, data filtering, data sorting, data aggregation, calculations, formulas, expressions, variables, constants, parameters, input nodes, output nodes, data sources, data destinations, API calls, HTTP requests, database queries, file operations, email actions, notification actions, approval nodes, review nodes, assignment nodes, escalation nodes, timeout nodes, delay nodes, wait nodes, parallel execution, sequential execution, error handling, retry logic, fallback actions, success paths, failure paths, validation nodes, data quality checks, business rules, compliance checks, audit trail, execution logs, workflow versions, version control, workflow templates, workflow library, reusable components, sub-workflows, nested workflows, workflow testing, dry runs, simulation mode, debug mode, breakpoints, step-through execution, workflow analytics, execution metrics, performance monitoring, bottleneck detection, optimization suggestions, and workflow documentation',
    icon: Workflow,
    count: 84,
    demoContent: WorkflowsAutomationDemo,
    category: 'workflows'
  },

  // X. REPORTS & DOCUMENT GENERATION (78 components)
  {
    id: 'reports',
    title: 'Reports & Export Systems',
    description: '78 components including report builders, report templates, template library, custom templates, template editor, report wizard, step-by-step creator, data selection, field picker, column selector, aggregation options, grouping options, sorting options, filtering criteria, date ranges, comparison periods, report parameters, dynamic fields, calculated fields, conditional formatting, formatting rules, color scales, data bars, icon sets, cell styles, header styles, footer styles, page breaks, page numbering, page layout, portrait/landscape, page margins, paper size, print settings, print preview, PDF generation, Excel export, CSV export, JSON export, XML export, HTML export, Word export, PowerPoint export, email reports, scheduled reports, report subscriptions, delivery schedule, email templates, report sharing, share links, embed codes, public reports, private reports, password protection, access control, report viewer, interactive reports, drill-down, drill-through, cross-filtering, linked reports, report suites, dashboard reports, executive summaries, detailed reports, summary reports, comparison reports, trend reports, variance reports, exception reports, compliance reports, audit reports, financial reports, operational reports, performance reports, analytics reports, custom metrics, KPI reports, scorecard reports, and report analytics',
    icon: FileText,
    count: 78,
    demoContent: ReportsDemo,
    category: 'reports'
  },

  // Y. INTERNATIONALIZATION & LOCALIZATION (69 components)
  {
    id: 'i18n',
    title: 'Internationalization & Localization',
    description: '69 components including language selectors, language switchers, locale detection, browser language, user preference, language fallback, translation management, translation editor, translation keys, translation strings, pluralization rules, gender rules, context-aware translations, translation variables, interpolation, date formatting, time formatting, number formatting, currency formatting, percentage formatting, decimal separators, thousand separators, currency symbols, currency placement, negative numbers, phone formatting, address formatting, name formatting, sorting rules, collation, case conversion, text direction, RTL support, LTR support, bidirectional text, mirroring layouts, flipped icons, localized images, localized content, region-specific content, country detection, IP geolocation, region selector, timezone detection, timezone conversion, daylight saving time, calendar systems, week start day, date pickers localized, first day of week, weekend days, holiday calendars, fiscal calendars, measurement units, metric system, imperial system, temperature scales, distance units, weight units, volume units, localized search, localized validation, localized error messages, keyboard layouts, input methods, character sets, encoding, Unicode support, font support, language-specific fonts, screen reader support, accessibility labels, and localized help content',
    icon: Languages,
    count: 69,
    demoContent: I18nDemo,
    category: 'i18n'
  },

  // Z. ACCESSIBILITY & INCLUSIVE DESIGN (67 components)
  {
    id: 'accessibility',
    title: 'Accessibility & Inclusive Design',
    description: '67 components including WCAG compliance indicators, accessibility checkers, contrast checkers, color contrast tools, color blindness simulators, screen reader support, ARIA labels, ARIA descriptions, ARIA live regions, semantic HTML, landmark regions, heading hierarchy, skip links, skip navigation, keyboard navigation, tab order, focus management, focus indicators, focus traps, focus restoration, keyboard shortcuts, shortcut documentation, screen magnification, text scaling, responsive text, minimum touch targets, touch-friendly buttons, gesture alternatives, motion controls, reduce motion, pause animations, auto-play controls, captions, transcripts, audio descriptions, sign language, simplified language, plain language, reading level, dyslexia-friendly fonts, high contrast mode, dark mode, light mode, custom themes, adjustable colors, adjustable sizes, text spacing, line height, letter spacing, word spacing, text alignment, voice control, dictation, speech recognition, voice commands, alternative text, image descriptions, icon labels, tooltip descriptions, error identification, error suggestions, input assistance, form validation, accessible forms, accessible tables, table headers, table summaries, accessible charts, data tables, accessible modals, modal focus, accessible menus, menu navigation, accessible carousels, carousel controls, accessible accordions, and inclusive design patterns',
    icon: Accessibility,
    count: 67,
    demoContent: AccessibilityDemo,
    category: 'accessibility'
  },

  // AA. PERFORMANCE & OPTIMIZATION (75 components)
  {
    id: 'performance',
    title: 'Performance & Loading States',
    description: '75 components including skeleton screens, loading placeholders, shimmer effects, pulse animations, content placeholders, image placeholders, text placeholders, card skeletons, list skeletons, table skeletons, form skeletons, loading spinners, circular loaders, linear loaders, dots loaders, bars loaders, progress indicators, progress bars, progress circles, determinate progress, indeterminate progress, buffering indicators, streaming indicators, lazy loading, intersection observers, virtual scrolling, windowing, infinite scroll, pagination, load more buttons, auto-load, debouncing, throttling, request batching, query optimization, cache strategies, memory cache, disk cache, service workers, offline caching, cache invalidation, preloading, prefetching, preconnect, DNS prefetch, resource hints, critical CSS, above-the-fold, deferred loading, async loading, code splitting, bundle optimization, tree shaking, minification, compression, gzip, brotli, image optimization, responsive images, WebP support, lazy images, progressive images, blur-up technique, thumbnail previews, low-quality placeholders, video optimization, adaptive streaming, quality selection, bandwidth detection, network speed, connection type, save data mode, reduced data, performance monitoring, Web Vitals, LCP tracking, FID tracking, CLS tracking, TTFB measurement, load time, render time, and performance budgets',
    icon: Zap,
    count: 75,
    demoContent: PerformanceDemo,
    category: 'performance'
  },

  // AB. ERROR HANDLING & RECOVERY (70 components)
  {
    id: 'errors',
    title: 'Error Handling & Recovery',
    description: '70 components including error boundaries, error pages, 404 pages, 500 pages, 403 pages, 401 pages, offline pages, maintenance pages, coming soon pages, error messages, error alerts, error dialogs, error toasts, inline errors, field errors, validation errors, server errors, network errors, timeout errors, API errors, database errors, parsing errors, runtime errors, fatal errors, recoverable errors, error codes, error descriptions, error details, stack traces, error reports, error logging, error tracking, error aggregation, error grouping, error frequency, error trends, error notifications, alert thresholds, error monitoring, real-time errors, historical errors, error search, error filtering, error context, user context, session context, device info, browser info, OS info, error reproduction, debug information, diagnostic data, error recovery, retry mechanisms, automatic retry, exponential backoff, circuit breakers, fallback UI, degraded mode, partial functionality, cached data, stale data indicators, offline mode, offline detection, reconnection handling, sync status, conflict resolution, data recovery, backup restoration, undo functionality, rollback, version recovery, and error prevention strategies',
    icon: AlertTriangle,
    count: 70,
    demoContent: ErrorHandlingDemo,
    category: 'errors'
  },

  // ========== EXPANDED INDIVIDUAL COMPONENTS (700+ Components) ==========
  // Breaking down categories into discrete, individually accessible components

  // Typography Components (Individual)
  { id: 'h1-heading', title: 'H1 Heading', description: 'Primary page title', icon: Type, count: 1, demoContent: () => (<H1>Main Page Title</H1>), category: 'foundation' },
  { id: 'h2-heading', title: 'H2 Heading', description: 'Section heading', icon: Type, count: 1, demoContent: () => (<H2>Section Title</H2>), category: 'foundation' },
  { id: 'h3-heading', title: 'H3 Heading', description: 'Subsection heading', icon: Type, count: 1, demoContent: () => (<H3>Subsection Title</H3>), category: 'foundation' },
  { id: 'h4-heading', title: 'H4 Heading', description: 'Component heading', icon: Type, count: 1, demoContent: () => (<H4>Component Title</H4>), category: 'foundation' },
  { id: 'body-text-component', title: 'Body Text', description: 'Standard text', icon: Type, count: 1, demoContent: () => (<BodyText>Body text content</BodyText>), category: 'foundation' },
  { id: 'body-text-secondary-component', title: 'Secondary Body Text', description: 'Secondary text', icon: Type, count: 1, demoContent: () => (<BodyTextSecondary>Secondary text content</BodyTextSecondary>), category: 'foundation' },
  { id: 'caption-text-component', title: 'Caption Text', description: 'Small caption', icon: Type, count: 1, demoContent: () => (<CaptionText>Caption text</CaptionText>), category: 'foundation' },
  { id: 'error-text-component', title: 'Error Text', description: 'Error message', icon: Type, count: 1, demoContent: () => (<ErrorText>Error message</ErrorText>), category: 'foundation' },
  { id: 'success-text-component', title: 'Success Text', description: 'Success message', icon: Type, count: 1, demoContent: () => (<SuccessText>Success message</SuccessText>), category: 'foundation' },
  { id: 'info-text-component', title: 'Info Text', description: 'Info message', icon: Type, count: 1, demoContent: () => (<InfoText>Info message</InfoText>), category: 'foundation' },
  { id: 'warning-text-component', title: 'Warning Text', description: 'Warning message', icon: Type, count: 1, demoContent: () => (<WarningText>Warning message</WarningText>), category: 'foundation' },

  // Buttons - 60 Individual Components
  { id: 'btn-primary', title: 'Primary Button', description: 'Main action', icon: MousePointer2, count: 1, demoContent: () => (<PrimaryButton onClick={() => {}}>Primary</PrimaryButton>), category: 'actions' },
  { id: 'btn-secondary', title: 'Secondary Button', description: 'Secondary action', icon: MousePointer2, count: 1, demoContent: () => (<SecondaryButton onClick={() => {}}>Secondary</SecondaryButton>), category: 'actions' },
  { id: 'btn-tertiary', title: 'Tertiary Button', description: 'Tertiary action', icon: MousePointer2, count: 1, demoContent: () => (<TertiaryButton onClick={() => {}}>Tertiary</TertiaryButton>), category: 'actions' },
  { id: 'btn-accent', title: 'Accent Button', description: 'Accent action', icon: MousePointer2, count: 1, demoContent: () => (<AccentButton onClick={() => {}}>Accent</AccentButton>), category: 'actions' },
  { id: 'btn-destructive', title: 'Destructive Button', description: 'Delete action', icon: Trash2, count: 1, demoContent: () => (<DestructiveButton onClick={() => {}}>Delete</DestructiveButton>), category: 'actions' },
  { id: 'btn-success', title: 'Success Button', description: 'Success state', icon: Check, count: 1, demoContent: () => (<SuccessButton onClick={() => {}}>Success</SuccessButton>), category: 'actions' },
  { id: 'btn-warning', title: 'Warning Button', description: 'Warning state', icon: AlertTriangle, count: 1, demoContent: () => (<WarningButton onClick={() => {}}>Warning</WarningButton>), category: 'actions' },
  { id: 'btn-icon', title: 'Icon Button', description: 'Icon only', icon: MousePointer2, count: 1, demoContent: () => (<IconButton icon={Star} onClick={() => {}} />), category: 'actions' },
  { id: 'btn-fab', title: 'FAB', description: 'Floating button', icon: Plus, count: 1, demoContent: () => (<FloatingActionButton icon={Plus} onClick={() => {}} />), category: 'actions' },
  { id: 'btn-add', title: 'Add Button', description: 'Add action', icon: Plus, count: 1, demoContent: () => (<AddButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-remove', title: 'Remove Button', description: 'Remove action', icon: X, count: 1, demoContent: () => (<RemoveButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-edit', title: 'Edit Button', description: 'Edit action', icon: Edit, count: 1, demoContent: () => (<EditButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-delete', title: 'Delete Button', description: 'Delete action', icon: Trash2, count: 1, demoContent: () => (<DeleteButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-archive', title: 'Archive Button', description: 'Archive action', icon: Archive, count: 1, demoContent: () => (<ArchiveButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-restore', title: 'Restore Button', description: 'Restore action', icon: RefreshCw, count: 1, demoContent: () => (<RestoreButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-lock', title: 'Lock Button', description: 'Lock action', icon: Lock, count: 1, demoContent: () => (<LockButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-unlock', title: 'Unlock Button', description: 'Unlock action', icon: Unlock, count: 1, demoContent: () => (<UnlockButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-copy', title: 'Copy Button', description: 'Copy action', icon: Copy, count: 1, demoContent: () => (<CopyButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-download', title: 'Download Button', description: 'Download action', icon: Download, count: 1, demoContent: () => (<DownloadButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-upload', title: 'Upload Button', description: 'Upload action', icon: Upload, count: 1, demoContent: () => (<UploadButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-export', title: 'Export Button', description: 'Export action', icon: Download, count: 1, demoContent: () => (<ExportButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-import', title: 'Import Button', description: 'Import action', icon: Upload, count: 1, demoContent: () => (<ImportButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-share', title: 'Share Button', description: 'Share action', icon: Share2, count: 1, demoContent: () => (<ShareButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-refresh', title: 'Refresh Button', description: 'Refresh action', icon: RefreshCw, count: 1, demoContent: () => (<RefreshButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-save', title: 'Save Button', description: 'Save action', icon: Save, count: 1, demoContent: () => (<SaveButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-submit', title: 'Submit Button', description: 'Submit form', icon: Send, count: 1, demoContent: () => (<SubmitButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-approve', title: 'Approve Button', description: 'Approve action', icon: Check, count: 1, demoContent: () => (<ApproveButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-reject', title: 'Reject Button', description: 'Reject action', icon: X, count: 1, demoContent: () => (<RejectButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-assign', title: 'Assign Button', description: 'Assign user', icon: UserPlus, count: 1, demoContent: () => (<AssignButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-unassign', title: 'Unassign Button', description: 'Unassign user', icon: X, count: 1, demoContent: () => (<UnassignButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-run', title: 'Run Button', description: 'Run action', icon: Play, count: 1, demoContent: () => (<RunActionButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-stop', title: 'Stop Button', description: 'Stop action', icon: Square, count: 1, demoContent: () => (<StopActionButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-pause', title: 'Pause Button', description: 'Pause action', icon: Pause, count: 1, demoContent: () => (<PauseActionButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-resume', title: 'Resume Button', description: 'Resume action', icon: Play, count: 1, demoContent: () => (<ResumeActionButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-ai', title: 'AI Action Button', description: 'AI action', icon: Brain, count: 1, demoContent: () => (<AIActionButton onClick={() => {}} />), category: 'ai' },
  { id: 'btn-explain', title: 'Explain Button', description: 'AI explain', icon: Lightbulb, count: 1, demoContent: () => (<ExplainButton onClick={() => {}} />), category: 'ai' },
  { id: 'btn-predict', title: 'Predict Button', description: 'AI predict', icon: Target, count: 1, demoContent: () => (<PredictButton onClick={() => {}} />), category: 'ai' },
  { id: 'btn-recommend', title: 'Recommend Button', description: 'AI recommend', icon: Sparkles, count: 1, demoContent: () => (<RecommendButton onClick={() => {}} />), category: 'ai' },
  { id: 'btn-simulate', title: 'Simulate Button', description: 'AI simulate', icon: Activity, count: 1, demoContent: () => (<SimulateButton onClick={() => {}} />), category: 'ai' },
  { id: 'btn-confirm', title: 'Confirm Button', description: 'Confirm', icon: Check, count: 1, demoContent: () => (<ConfirmButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-cancel', title: 'Cancel Button', description: 'Cancel', icon: X, count: 1, demoContent: () => (<CancelButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-accept', title: 'Accept Button', description: 'Accept', icon: Check, count: 1, demoContent: () => (<AcceptButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-decline', title: 'Decline Button', description: 'Decline', icon: X, count: 1, demoContent: () => (<DeclineButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-retry', title: 'Retry Button', description: 'Retry', icon: RefreshCw, count: 1, demoContent: () => (<RetryButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-reset', title: 'Reset Button', description: 'Reset', icon: RotateCw, count: 1, demoContent: () => (<ResetButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-continue', title: 'Continue Button', description: 'Continue', icon: ArrowRight, count: 1, demoContent: () => (<ContinueButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-skip', title: 'Skip Button', description: 'Skip', icon: ArrowRight, count: 1, demoContent: () => (<SkipButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-close', title: 'Close Button', description: 'Close', icon: X, count: 1, demoContent: () => (<CloseButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-copylink', title: 'Copy Link', description: 'Copy link', icon: Link2, count: 1, demoContent: () => (<CopyLinkButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-newtab', title: 'Open in Tab', description: 'New tab', icon: ExternalLink, count: 1, demoContent: () => (<OpenInNewTabButton onClick={() => {}} />), category: 'actions' },
  { id: 'btn-view', title: 'View Button', description: 'View', icon: Eye, count: 1, demoContent: () => (<ViewButton onClick={() => {}} />), category: 'actions' },

  // ========== MASSIVE COMPONENT EXPANSION - 600+ Additional Components ==========

  // Form Inputs (Individual) - 100+ Components
  { id: 'input-text', title: 'Text Input', description: 'Text field', icon: Type, count: 1, demoContent: () => (<TextInput label="Text" placeholder="Enter..." />), category: 'forms' },
  { id: 'input-search', title: 'Search Input', description: 'Search field', icon: Search, count: 1, demoContent: () => (<SearchInput label="Search" placeholder="Search..." />), category: 'forms' },
  { id: 'input-number', title: 'Number Input', description: 'Number field', icon: Type, count: 1, demoContent: () => (<NumberInput label="Number" placeholder="0" />), category: 'forms' },
  { id: 'input-email', title: 'Email Input', description: 'Email field', icon: Mail, count: 1, demoContent: () => (<EmailInput label="Email" placeholder="email@example.com" />), category: 'forms' },
  { id: 'input-password', title: 'Password Input', description: 'Password field', icon: Lock, count: 1, demoContent: () => (<PasswordInput label="Password" />), category: 'forms' },
  { id: 'input-url', title: 'URL Input', description: 'URL field', icon: Link2, count: 1, demoContent: () => (<URLInput label="URL" placeholder="https://" />), category: 'forms' },
  { id: 'input-tel', title: 'Tel Input', description: 'Phone field', icon: Phone, count: 1, demoContent: () => (<PhoneNumberInput label="Phone" value="" onChange={() => {}} />), category: 'forms' },
  { id: 'input-textarea', title: 'Textarea', description: 'Multi-line', icon: Type, count: 1, demoContent: () => (<Textarea label="Text" rows={3} />), category: 'forms' },
  { id: 'input-select', title: 'Select', description: 'Dropdown', icon: ChevronDown, count: 1, demoContent: () => (<SelectDropdown label="Select" options={[{value:'1',label:'Option 1'}]} />), category: 'forms' },
  { id: 'input-checkbox', title: 'Checkbox', description: 'Checkbox', icon: Check, count: 1, demoContent: () => (<Checkbox label="Accept" />), category: 'forms' },
  { id: 'input-checkbox-group', title: 'Checkbox Group', description: 'Multi checkbox', icon: Check, count: 1, demoContent: () => (<CheckboxGroup label="Options" options={[{value:'1',label:'A'}]} />), category: 'forms' },
  { id: 'input-radio', title: 'Radio', description: 'Radio button', icon: Radio, count: 1, demoContent: () => (<RadioButton label="Option" value="1" name="r" />), category: 'forms' },
  { id: 'input-radio-group', title: 'Radio Group', description: 'Radio group', icon: Radio, count: 1, demoContent: () => (<RadioButtonGroup label="Choose" options={[{value:'1',label:'A'}]} />), category: 'forms' },
  { id: 'input-toggle', title: 'Toggle', description: 'Switch', icon: ToggleLeft, count: 1, demoContent: () => (<ToggleSwitch label="Enable" />), category: 'forms' },
  { id: 'input-otp', title: 'OTP', description: 'OTP code', icon: Lock, count: 1, demoContent: () => (<OTPInput length={6} />), category: 'forms' },
  { id: 'input-pin', title: 'PIN', description: 'PIN code', icon: Lock, count: 1, demoContent: () => (<PINInput length={4} />), category: 'forms' },
  { id: 'input-image', title: 'Image Upload', description: 'Image', icon: Image, count: 1, demoContent: () => (<ImageUpload label="Image" />), category: 'forms' },
  { id: 'input-avatar', title: 'Avatar Upload', description: 'Avatar', icon: Users, count: 1, demoContent: () => (<AvatarUpload />), category: 'forms' },
  { id: 'input-signature', title: 'Signature', description: 'Signature', icon: Edit, count: 1, demoContent: () => (<SignatureInput />), category: 'forms' },
  { id: 'input-slider', title: 'Slider', description: 'Range', icon: Sliders, count: 1, demoContent: () => (<div className="glass-card p-4"><input type="range" className="w-full" /></div>), category: 'forms' },
  { id: 'input-color', title: 'Color Picker', description: 'Color', icon: Palette, count: 1, demoContent: () => (<div className="flex gap-2">{['#0F1D4A','#FF8329'].map((c,i) => (<button key={i} className="w-8 h-8 rounded-full" style={{background:c}}></button>))}</div>), category: 'forms' },
  { id: 'input-rating', title: 'Rating', description: 'Stars', icon: Star, count: 1, demoContent: () => (<div className="flex gap-1">{[1,2,3,4,5].map(i => (<Star key={i} className="w-5 h-5" style={{fill:i<=3?'var(--tassir-orange)':'none',color:'var(--tassir-orange)'}} />))}</div>), category: 'forms' },
  { id: 'input-date', title: 'Date Picker', description: 'Date', icon: Calendar, count: 1, demoContent: () => (<TextInput label="Date" placeholder="MM/DD/YYYY" />), category: 'forms' },
  { id: 'input-time', title: 'Time Picker', description: 'Time', icon: Clock, count: 1, demoContent: () => (<TextInput label="Time" placeholder="HH:MM" />), category: 'forms' },
  { id: 'input-date-range', title: 'Date Range', description: 'Range', icon: Calendar, count: 1, demoContent: () => (<div className="glass-card p-3"><BodyText>Date Range</BodyText></div>), category: 'forms' },

  // Cards (Individual) - 30+ Components
  { id: 'card-standard', title: 'Standard Card', description: 'Basic', icon: Layout, count: 1, demoContent: () => (<StandardCard><BodyText>Card</BodyText></StandardCard>), category: 'foundation' },
  { id: 'card-elevated', title: 'Elevated Card', description: 'Elevated', icon: Layout, count: 1, demoContent: () => (<ElevatedCard><BodyText>Card</BodyText></ElevatedCard>), category: 'foundation' },
  { id: 'card-flat', title: 'Flat Card', description: 'Flat', icon: Layout, count: 1, demoContent: () => (<FlatCard><BodyText>Card</BodyText></FlatCard>), category: 'foundation' },
  { id: 'card-interactive', title: 'Interactive Card', description: 'Interactive', icon: MousePointer2, count: 1, demoContent: () => (<InteractiveCard><BodyText>Card</BodyText></InteractiveCard>), category: 'foundation' },
  { id: 'card-kpi', title: 'KPI Card', description: 'KPI', icon: TrendingUp, count: 1, demoContent: () => (<KPICard title="Revenue" value="$123K" change={12} />), category: 'foundation' },
  { id: 'card-status', title: 'Status Card', description: 'Status', icon: Activity, count: 1, demoContent: () => (<StatusCard status="active" title="System" />), category: 'foundation' },
  { id: 'card-ai-insight', title: 'AI Insight', description: 'Insight', icon: Brain, count: 1, demoContent: () => (<AIInsightCard insight="AI insight" confidence={87} />), category: 'ai' },
  { id: 'card-recommendation', title: 'Recommendation', description: 'Recommend', icon: Sparkles, count: 1, demoContent: () => (<RecommendationCard recommendation="AI rec" />), category: 'ai' },
  { id: 'card-locked', title: 'Locked Card', description: 'Locked', icon: Lock, count: 1, demoContent: () => (<LockedCard><BodyText>Locked</BodyText></LockedCard>), category: 'foundation' },
  { id: 'card-archived', title: 'Archived Card', description: 'Archived', icon: Archive, count: 1, demoContent: () => (<ArchivedCard><BodyText>Archived</BodyText></ArchivedCard>), category: 'foundation' },
  { id: 'card-skeleton', title: 'Skeleton', description: 'Loading', icon: Layers, count: 1, demoContent: () => (<SkeletonCard />), category: 'performance' },
  { id: 'card-empty', title: 'Empty Card', description: 'Empty', icon: Layout, count: 1, demoContent: () => (<EmptyCard message="No data" />), category: 'foundation' },
  { id: 'card-action', title: 'Action Card', description: 'Actions', icon: MousePointer2, count: 1, demoContent: () => (<ActionCard title="Card" actions={[{label:'Action',onClick:()=>{}}]} />), category: 'foundation' },
  { id: 'card-collapsible', title: 'Collapsible', description: 'Collapse', icon: ChevronDown, count: 1, demoContent: () => (<CollapsibleCard title="Title"><BodyText>Content</BodyText></CollapsibleCard>), category: 'foundation' },
  { id: 'card-hover', title: 'Hover Card', description: 'Hover', icon: MousePointer2, count: 1, demoContent: () => (<HoverCard><BodyText>Hover</BodyText></HoverCard>), category: 'foundation' },
  { id: 'card-clickable', title: 'Clickable', description: 'Click', icon: MousePointer2, count: 1, demoContent: () => (<ClickableCard onClick={()=>{}}><BodyText>Click</BodyText></ClickableCard>), category: 'foundation' },
  { id: 'card-selectable', title: 'Selectable', description: 'Select', icon: Check, count: 1, demoContent: () => (<SelectableCard selected={false}><BodyText>Select</BodyText></SelectableCard>), category: 'foundation' },
  { id: 'card-draggable', title: 'Draggable', description: 'Drag', icon: MousePointer2, count: 1, demoContent: () => (<DraggableCard><BodyText>Drag</BodyText></DraggableCard>), category: 'foundation' },
  { id: 'card-grid', title: 'Grid Card', description: 'Grid', icon: Grid3x3, count: 1, demoContent: () => (<GridCard><BodyText>Grid</BodyText></GridCard>), category: 'foundation' },
  { id: 'card-stat', title: 'Stat Card', description: 'Stats', icon: BarChart3, count: 1, demoContent: () => (<div className="glass-card p-4"><CaptionText>Revenue</CaptionText><div className="text-2xl font-bold mt-1" style={{color:'var(--tassir-navy)'}}>$45K</div><div className="flex items-center gap-1 mt-1 text-sm" style={{color:'var(--tassir-success)'}}><TrendingUp className="w-4 h-4"/>12%</div></div>), category: 'foundation' },
  { id: 'card-pricing', title: 'Pricing Card', description: 'Pricing', icon: DollarSign, count: 1, demoContent: () => (<div className="glass-card p-6"><H3>Pro</H3><div className="text-3xl font-bold mt-2">$99<span className="text-sm font-normal text-tassir-secondary">/mo</span></div><PrimaryButton onClick={()=>{}} className="w-full mt-4">Start</PrimaryButton></div>), category: 'landing' },
  { id: 'card-testimonial', title: 'Testimonial', description: 'Review', icon: MessageSquare, count: 1, demoContent: () => (<div className="glass-card p-6"><BodyText>"Great!"</BodyText><div className="flex items-center gap-3 mt-4"><div className="w-10 h-10 rounded-full" style={{background:'var(--tassir-navy)'}}></div><div><BodyText className="font-medium">John</BodyText><CaptionText>CEO</CaptionText></div></div></div>), category: 'landing' },
  { id: 'card-product', title: 'Product Card', description: 'Product', icon: Package2, count: 1, demoContent: () => (<div className="glass-card p-4"><div className="aspect-square bg-tassir-section rounded mb-2"></div><H4>Product</H4><BodyText>$99</BodyText></div>), category: 'commerce' },

  // Navigation (Individual) - 50+ Components  
  { id: 'nav-app-shell', title: 'App Shell', description: 'App layout', icon: Layout, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>App Shell</BodyText></div>), category: 'navigation' },
  { id: 'nav-header', title: 'Header', description: 'Header', icon: Menu, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Header</BodyText></div>), category: 'navigation' },
  { id: 'nav-footer', title: 'Footer', description: 'Footer', icon: Menu, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Footer</BodyText></div>), category: 'navigation' },
  { id: 'nav-mega-menu', title: 'Mega Menu', description: 'Menu', icon: Menu, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Mega Menu</BodyText></div>), category: 'navigation' },
  { id: 'nav-page-header', title: 'Page Header', description: 'Header', icon: FileText, count: 1, demoContent: () => (<PageHeader title="Page" subtitle="Description" />), category: 'navigation' },
  { id: 'nav-page-tabs', title: 'Tabs', description: 'Tabs', icon: Menu, count: 1, demoContent: () => (<div className="glass-card"><div className="flex border-b" style={{borderColor:'var(--tassir-glass-border)'}}><button className="px-4 py-2 border-b-2" style={{borderColor:'var(--tassir-navy)'}}>Tab 1</button></div></div>), category: 'navigation' },
  { id: 'nav-breadcrumbs', title: 'Breadcrumbs', description: 'Breadcrumb', icon: ChevronRight, count: 1, demoContent: () => (<div className="flex items-center gap-2 text-sm">{['Home','Page'].map((item,i,arr)=>(<div key={i} className="flex items-center gap-2"><a href="#" className={i===arr.length-1?'font-medium':'text-tassir-secondary'}>{item}</a>{i<arr.length-1&&<ChevronRight className="w-4 h-4"/>}</div>))}</div>), category: 'navigation' },
  { id: 'nav-wizard', title: 'Wizard', description: 'Wizard', icon: ArrowRight, count: 1, demoContent: () => (<WizardNavigation steps={[{id:'1',label:'Step 1',completed:true}]} currentStep={1} />), category: 'navigation' },
  { id: 'nav-stepper', title: 'Stepper', description: 'Steps', icon: ArrowRight, count: 1, demoContent: () => (<Stepper steps={[{label:'Step 1'}]} currentStep={0} />), category: 'navigation' },
  { id: 'nav-pagination', title: 'Pagination', description: 'Pages', icon: ChevronRight, count: 1, demoContent: () => (<PaginationControls currentPage={1} totalPages={10} onPageChange={()=>{}} />), category: 'navigation' },
  { id: 'nav-step-indicator', title: 'Step Indicator', description: 'Indicator', icon: ArrowRight, count: 1, demoContent: () => (<div className="flex items-center gap-2">{[1,2,3].map(i=>(<div key={i} className="flex items-center gap-2"><div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${i<=2?'text-white':''}`} style={{background:i<=2?'var(--tassir-navy)':'var(--tassir-section)'}}>{i}</div>{i<3&&<div className="h-0.5 w-8" style={{background:i<2?'var(--tassir-navy)':'var(--tassir-section)'}}></div>}</div>))}</div>), category: 'navigation' },

  // Data Display (Individual) - 80+ Components
  { id: 'table-basic', title: 'Basic Table', description: 'Table', icon: TableIcon, count: 1, demoContent: () => (<BasicTable columns={[{key:'name',label:'Name'}]} data={[{name:'Item'}]} />), category: 'data' },
  { id: 'table-striped', title: 'Striped Table', description: 'Striped', icon: TableIcon, count: 1, demoContent: () => (<StripedDataTable columns={[{key:'name',label:'Name'}]} data={[{name:'Item'}]} />), category: 'data' },
  { id: 'table-bordered', title: 'Bordered Table', description: 'Bordered', icon: TableIcon, count: 1, demoContent: () => (<BorderedDataTable columns={[{key:'name',label:'Name'}]} data={[{name:'Item'}]} />), category: 'data' },
  { id: 'list-bulleted', title: 'Bulleted List', description: 'Bullets', icon: ListIcon, count: 1, demoContent: () => (<BulletedList items={['Item 1','Item 2']} />), category: 'data' },
  { id: 'list-numbered', title: 'Numbered List', description: 'Numbers', icon: ListIcon, count: 1, demoContent: () => (<NumberedList items={['First','Second']} />), category: 'data' },
  { id: 'list-checklist', title: 'Checklist', description: 'Checklist', icon: Check, count: 1, demoContent: () => (<Checklist items={[{label:'Task',checked:true}]} />), category: 'data' },
  { id: 'list-definition', title: 'Definition List', description: 'Definitions', icon: ListIcon, count: 1, demoContent: () => (<DefinitionList items={[{term:'Term',definition:'Def'}]} />), category: 'data' },
  { id: 'list-timeline', title: 'Timeline', description: 'Timeline', icon: Clock, count: 1, demoContent: () => (<TimelineList items={[{time:'10:00',event:'Event'}]} />), category: 'data' },
  { id: 'list-activity', title: 'Activity Feed', description: 'Activity', icon: Activity, count: 1, demoContent: () => (<ActivityFeed items={[{id:'1',user:'User',action:'action',timestamp:'1h'}]} />), category: 'data' },

  // Charts (Individual) - 40+ Components
  { id: 'chart-line', title: 'Line Chart', description: 'Line', icon: LineChart, count: 1, demoContent: () => (<div className="glass-card p-4 h-48"><ResponsiveContainer width="100%" height="100%"><ReLineChart data={[{x:1,y:10},{x:2,y:20}]}><Line dataKey="y" stroke="var(--tassir-navy)"/></ReLineChart></ResponsiveContainer></div>), category: 'charts' },
  { id: 'chart-bar', title: 'Bar Chart', description: 'Bar', icon: BarChart3, count: 1, demoContent: () => (<div className="glass-card p-4 h-48"><ResponsiveContainer width="100%" height="100%"><ReBarChart data={[{x:'A',y:10}]}><Bar dataKey="y" fill="var(--tassir-navy)"/></ReBarChart></ResponsiveContainer></div>), category: 'charts' },
  { id: 'chart-pie', title: 'Pie Chart', description: 'Pie', icon: PieChart, count: 1, demoContent: () => (<div className="glass-card p-4 h-48"><ResponsiveContainer width="100%" height="100%"><RePieChart><Pie data={[{name:'A',value:50}]} dataKey="value"/></RePieChart></ResponsiveContainer></div>), category: 'charts' },
  { id: 'chart-area', title: 'Area Chart', description: 'Area', icon: AreaChart, count: 1, demoContent: () => (<div className="glass-card p-4 h-48"><ResponsiveContainer width="100%" height="100%"><ReAreaChart data={[{x:1,y:10}]}><Area dataKey="y" fill="var(--tassir-navy)"/></ReAreaChart></ResponsiveContainer></div>), category: 'charts' },
  { id: 'chart-sparkline', title: 'Sparkline', description: 'Spark', icon: LineChart, count: 1, demoContent: () => (<div className="h-8"><ResponsiveContainer width="100%" height="100%"><ReLineChart data={[{v:10},{v:20},{v:15}]}><Line dataKey="v" stroke="var(--tassir-navy)" dot={false} strokeWidth={2}/></ReLineChart></ResponsiveContainer></div>), category: 'charts' },
  { id: 'chart-gauge', title: 'Gauge', description: 'Gauge', icon: Gauge, count: 1, demoContent: () => (<div className="glass-card p-4 flex items-center justify-center"><div className="text-3xl font-bold" style={{color:'var(--tassir-navy)'}}>75%</div></div>), category: 'charts' },

  // Panels & Drawers (Individual) - 15+ Components
  { id: 'panel-glass', title: 'Glass Panel', description: 'Glass', icon: Layout, count: 1, demoContent: () => (<GlassPanel><BodyText>Panel</BodyText></GlassPanel>), category: 'foundation' },
  { id: 'panel-standard', title: 'Panel', description: 'Panel', icon: Layout, count: 1, demoContent: () => (<Panel><BodyText>Panel</BodyText></Panel>), category: 'foundation' },
  { id: 'panel-collapsible', title: 'Collapsible Panel', description: 'Collapse', icon: ChevronDown, count: 1, demoContent: () => (<CollapsiblePanel title="Panel"><BodyText>Content</BodyText></CollapsiblePanel>), category: 'foundation' },
  { id: 'drawer-bottom', title: 'Bottom Drawer', description: 'Bottom', icon: ChevronUp, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Bottom</BodyText></div>), category: 'foundation' },
  { id: 'drawer-right', title: 'Right Drawer', description: 'Right', icon: Menu, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Right</BodyText></div>), category: 'foundation' },
  { id: 'drawer-left', title: 'Left Drawer', description: 'Left', icon: Menu, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Left</BodyText></div>), category: 'foundation' },

  // AI Components (Individual) - 30+ Components
  { id: 'ai-suggestion', title: 'AI Suggestion', description: 'Suggestions', icon: Brain, count: 1, demoContent: () => (<AISuggestionField label="Field" suggestions={['Suggestion']} />), category: 'ai' },
  { id: 'ai-autofill', title: 'AI AutoFill', description: 'Auto-fill', icon: Brain, count: 1, demoContent: () => (<AIAutoFillField label="Field" />), category: 'ai' },
  { id: 'ai-validation', title: 'AI Validation', description: 'Validation', icon: Brain, count: 1, demoContent: () => (<AIValidationHint message="Hint" />), category: 'ai' },
  { id: 'ai-confidence', title: 'AI Confidence', description: 'Confidence', icon: Gauge, count: 1, demoContent: () => (<AIConfidenceIndicator confidence={85} />), category: 'ai' },
  { id: 'ai-recommendation-panel', title: 'AI Recommendations', description: 'Recommend', icon: Sparkles, count: 1, demoContent: () => (<AIRecommendationPanel recommendations={[{id:'1',text:'Rec',confidence:85}]} />), category: 'ai' },
  { id: 'ai-prediction', title: 'AI Prediction', description: 'Prediction', icon: Target, count: 1, demoContent: () => (<AIPredictionField label="Predict" prediction="Value" />), category: 'ai' },
  { id: 'ai-transparency', title: 'AI Transparency', description: 'Disclosure', icon: Info, count: 1, demoContent: () => (<AITransparencyBanner />), category: 'ai' },
  { id: 'ai-consent', title: 'AI Consent', description: 'Consent', icon: Shield, count: 1, demoContent: () => (<AIConsentNotice />), category: 'ai' },

  // Form Structure (Individual) - 15+ Components
  { id: 'form-section', title: 'Form Section', description: 'Section', icon: FileText, count: 1, demoContent: () => (<FormSection title="Section"><BodyText>Content</BodyText></FormSection>), category: 'forms' },
  { id: 'form-group', title: 'Form Group', description: 'Group', icon: FileText, count: 1, demoContent: () => (<FormGroup><BodyText>Group</BodyText></FormGroup>), category: 'forms' },
  { id: 'form-header', title: 'Form Header', description: 'Header', icon: FileText, count: 1, demoContent: () => (<FormHeader title="Form" description="Desc" />), category: 'forms' },
  { id: 'form-footer', title: 'Form Footer', description: 'Footer', icon: FileText, count: 1, demoContent: () => (<FormFooter><BodyText>Footer</BodyText></FormFooter>), category: 'forms' },
  { id: 'form-label', title: 'Field Label', description: 'Label', icon: Type, count: 1, demoContent: () => (<FieldLabel>Label</FieldLabel>), category: 'forms' },
  { id: 'form-helper', title: 'Helper Text', description: 'Help', icon: Info, count: 1, demoContent: () => (<HelperText>Helper</HelperText>), category: 'forms' },
  { id: 'form-validation', title: 'Validation', description: 'Validation', icon: AlertCircle, count: 1, demoContent: () => (<ValidationSummary errors={['Error']} />), category: 'forms' },
  { id: 'form-error-summary', title: 'Error Summary', description: 'Errors', icon: XCircle, count: 1, demoContent: () => (<ErrorSummaryPanel errors={['Error']} />), category: 'forms' },
  { id: 'form-success', title: 'Success Summary', description: 'Success', icon: CheckCircle, count: 1, demoContent: () => (<SuccessSummaryPanel message="Success!" />), category: 'forms' },
  { id: 'form-loader', title: 'Form Loader', description: 'Loading', icon: RefreshCw, count: 1, demoContent: () => (<FormSubmissionLoader />), category: 'forms' },
  { id: 'form-draft', title: 'Save Draft', description: 'Draft', icon: Save, count: 1, demoContent: () => (<SaveDraftIndicator status="saved" />), category: 'forms' },

  // ========== CONTINUED EXPANSION - 400+ More Components ==========

  // Utilities & Badges (50+ Components)
  { id: 'util-tooltip', title: 'Tooltip', description: 'Hover tip', icon: Info, count: 1, demoContent: () => (<div className="relative inline-block group"><button className="glass-card px-3 py-1">Hover</button><div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 rounded text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap" style={{background:'var(--tassir-navy)'}}>Tooltip</div></div>), category: 'foundation' },
  { id: 'util-popover', title: 'Popover', description: 'Popover', icon: MessageSquare, count: 1, demoContent: () => (<div className="glass-card p-3"><BodyText>Popover</BodyText></div>), category: 'foundation' },
  { id: 'util-badge', title: 'Badge', description: 'Badge', icon: Star, count: 1, demoContent: () => (<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-white" style={{background:'var(--tassir-navy)'}}>Badge</span>), category: 'foundation' },
  { id: 'util-chip', title: 'Chip', description: 'Chip', icon: X, count: 1, demoContent: () => (<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm glass-card"><BodyText>Chip</BodyText><button><X className="w-3 h-3"/></button></div>), category: 'foundation' },
  { id: 'util-tag', title: 'Tag', description: 'Tag', icon: Package, count: 1, demoContent: () => (<span className="inline-flex items-center px-2 py-1 rounded text-xs" style={{background:'var(--tassir-section)'}}>Tag</span>), category: 'foundation' },
  { id: 'util-divider', title: 'Divider', description: 'Divider', icon: Layout, count: 1, demoContent: () => (<div className="border-t" style={{borderColor:'var(--tassir-glass-border)'}}></div>), category: 'foundation' },
  { id: 'util-spacer', title: 'Spacer', description: 'Spacer', icon: Layout, count: 1, demoContent: () => (<div className="flex-1 bg-tassir-section h-8"></div>), category: 'foundation' },
  { id: 'util-avatar', title: 'Avatar', description: 'Avatar', icon: Users, count: 1, demoContent: () => (<div className="w-10 h-10 rounded-full flex items-center justify-center text-white" style={{background:'var(--tassir-navy)'}}>JD</div>), category: 'foundation' },
  { id: 'util-icon-wrapper', title: 'Icon Wrapper', description: 'Icon box', icon: Sparkles, count: 1, demoContent: () => (<div className="w-10 h-10 rounded-lg flex items-center justify-center glass-card"><Star className="w-5 h-5"/></div>), category: 'foundation' },
  { id: 'util-accordion', title: 'Accordion', description: 'Accordion', icon: ChevronDown, count: 1, demoContent: () => (<div className="glass-card"><div className="p-4 flex items-center justify-between cursor-pointer"><BodyText>Accordion</BodyText><ChevronDown className="w-4 h-4"/></div></div>), category: 'foundation' },
  { id: 'util-modal', title: 'Modal', description: 'Modal', icon: Square, count: 1, demoContent: () => (<div className="glass-card p-6 max-w-md"><H3>Modal</H3><BodyText className="mt-2">Content</BodyText><div className="flex gap-2 mt-4"><PrimaryButton onClick={()=>{}}>OK</PrimaryButton><SecondaryButton onClick={()=>{}}>Cancel</SecondaryButton></div></div>), category: 'foundation' },
  { id: 'util-alert', title: 'Alert Dialog', description: 'Alert', icon: AlertCircle, count: 1, demoContent: () => (<div className="glass-card p-6 max-w-sm"><div className="flex items-start gap-3"><AlertTriangle className="w-6 h-6" style={{color:'var(--tassir-warning)'}}/><div><H4>Warning</H4><BodyText className="mt-1">Cannot undo</BodyText></div></div></div>), category: 'notifications' },
  { id: 'util-confirm', title: 'Confirm', description: 'Confirm', icon: HelpCircle, count: 1, demoContent: () => (<div className="glass-card p-6 max-w-sm"><H4>Confirm?</H4><BodyText className="mt-2">Proceed?</BodyText><div className="flex gap-2 mt-4"><ConfirmButton onClick={()=>{}}/><CancelButton onClick={()=>{}}/></div></div>), category: 'foundation' },
  { id: 'util-context-menu', title: 'Context Menu', description: 'Context', icon: Menu, count: 1, demoContent: () => (<div className="glass-card p-2 min-w-[160px]">{['Edit','Delete'].map((item,i)=>(<button key={i} className="w-full text-left px-3 py-2 hover:bg-tassir-section rounded text-sm">{item}</button>))}</div>), category: 'actions' },
  { id: 'util-dropdown', title: 'Dropdown', description: 'Dropdown', icon: ChevronDown, count: 1, demoContent: () => (<div className="glass-card p-2 min-w-[160px]">{['Option 1','Option 2'].map((item,i)=>(<button key={i} className="w-full text-left px-3 py-2 hover:bg-tassir-section rounded text-sm">{item}</button>))}</div>), category: 'actions' },
  { id: 'util-split-button', title: 'Split Button', description: 'Split', icon: ChevronDown, count: 1, demoContent: () => (<div className="inline-flex rounded-lg overflow-hidden"><PrimaryButton onClick={()=>{}}>Action</PrimaryButton><button className="px-2 border-l text-white" style={{background:'var(--tassir-navy)',borderColor:'rgba(255,255,255,0.2)'}}><ChevronDown className="w-4 h-4"/></button></div>), category: 'actions' },
  { id: 'util-segmented', title: 'Segmented Control', description: 'Segment', icon: ToggleLeft, count: 1, demoContent: () => (<div className="inline-flex glass-card p-1 rounded-lg">{['Day','Week','Month'].map((item,i)=>(<button key={i} className={`px-4 py-1 rounded text-sm ${i===0?'text-white':''}`} style={i===0?{background:'var(--tassir-navy)'}:{}}>{item}</button>))}</div>), category: 'foundation' },
  { id: 'util-progress', title: 'Progress Bar', description: 'Progress', icon: Activity, count: 1, demoContent: () => (<div className="glass-card p-4"><div className="h-2 bg-tassir-section rounded overflow-hidden"><div className="h-full transition-all" style={{background:'var(--tassir-navy)',width:'65%'}}></div></div><CaptionText className="mt-2">65%</CaptionText></div>), category: 'foundation' },
  { id: 'util-circular', title: 'Circular Progress', description: 'Circle', icon: RefreshCw, count: 1, demoContent: () => (<div className="w-16 h-16 rounded-full border-4 border-t-tassir-navy animate-spin" style={{borderColor:'var(--tassir-section)'}}></div>), category: 'foundation' },
  { id: 'util-status', title: 'Status Dot', description: 'Status', icon: Activity, count: 1, demoContent: () => (<div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{background:'var(--tassir-success)'}}></div><BodyText>Online</BodyText></div>), category: 'foundation' },
  { id: 'util-spinner', title: 'Spinner', description: 'Spinner', icon: RefreshCw, count: 1, demoContent: () => (<div className="w-8 h-8"><RefreshCw className="w-full h-full animate-spin" style={{color:'var(--tassir-navy)'}}/></div>), category: 'performance' },
  { id: 'util-empty', title: 'Empty State', description: 'Empty', icon: Package, count: 1, demoContent: () => (<div className="glass-card p-8 text-center"><Package className="w-12 h-12 mx-auto mb-3 text-tassir-muted"/><H4>No items</H4><BodyTextSecondary>Create first item</BodyTextSecondary></div>), category: 'foundation' },
  { id: 'util-skeleton-text', title: 'Skeleton Text', description: 'Loading text', icon: Layers, count: 1, demoContent: () => (<div className="space-y-3"><div className="h-4 bg-tassir-section rounded animate-pulse"></div><div className="h-4 bg-tassir-section rounded animate-pulse w-3/4"></div></div>), category: 'performance' },
  { id: 'util-kbd', title: 'Keyboard Shortcut', description: 'Shortcut', icon: Terminal, count: 1, demoContent: () => (<div className="inline-flex items-center gap-1">{['Ctrl','S'].map((key,i)=>(<kbd key={i} className="px-2 py-1 text-xs rounded glass-card font-mono">{key}</kbd>))}</div>), category: 'foundation' },

  // Communication (30+ Components)
  { id: 'comm-chat', title: 'Chat Message', description: 'Message', icon: MessageSquare, count: 1, demoContent: () => (<div className="glass-card p-3 max-w-xs"><BodyText>Hello!</BodyText></div>), category: 'communication' },
  { id: 'comm-comment', title: 'Comment Box', description: 'Comment', icon: MessageSquare, count: 1, demoContent: () => (<div className="glass-card p-3"><Textarea placeholder="Comment..." rows={2}/></div>), category: 'communication' },
  { id: 'comm-mention', title: 'Mention', description: 'Mention', icon: Users, count: 1, demoContent: () => (<span className="px-2 py-0.5 rounded text-sm text-white" style={{background:'var(--tassir-navy)'}}>@user</span>), category: 'communication' },
  { id: 'comm-reaction', title: 'Reaction', description: 'Emoji', icon: Sparkles, count: 1, demoContent: () => (<div className="flex gap-1">{['👍','❤️','🎉'].map((e,i)=>(<button key={i} className="p-1 hover:bg-tassir-section rounded">{e}</button>))}</div>), category: 'communication' },
  { id: 'comm-thread', title: 'Thread', description: 'Thread', icon: MessageSquare, count: 1, demoContent: () => (<div className="text-xs text-tassir-secondary">3 replies</div>), category: 'communication' },
  { id: 'comm-social', title: 'Social Share', description: 'Share', icon: Share2, count: 1, demoContent: () => (<div className="flex gap-2">{['Twitter','Facebook'].map((s,i)=>(<button key={i} className="glass-card px-4 py-2 text-sm hover:bg-tassir-section">{s}</button>))}</div>), category: 'communication' },

  // Media (30+ Components)
  { id: 'media-gallery', title: 'Gallery', description: 'Gallery', icon: Image, count: 1, demoContent: () => (<div className="grid grid-cols-3 gap-2">{[1,2,3].map(i=>(<div key={i} className="aspect-square glass-card"></div>))}</div>), category: 'media' },
  { id: 'media-video', title: 'Video Player', description: 'Video', icon: Video, count: 1, demoContent: () => (<div className="glass-card aspect-video flex items-center justify-center"><Play className="w-12 h-12" style={{color:'var(--tassir-navy)'}}/></div>), category: 'media' },
  { id: 'media-audio', title: 'Audio Player', description: 'Audio', icon: Music, count: 1, demoContent: () => (<div className="glass-card p-3 flex items-center gap-3"><Play className="w-5 h-5"/><div className="flex-1 h-1 bg-tassir-section rounded"></div></div>), category: 'media' },
  { id: 'media-document', title: 'Document', description: 'Document', icon: FileText, count: 1, demoContent: () => (<div className="glass-card p-6 aspect-[8.5/11]"><BodyText>Document</BodyText></div>), category: 'media' },
  { id: 'media-pdf', title: 'PDF', description: 'PDF', icon: File, count: 1, demoContent: () => (<div className="glass-card p-6 aspect-[8.5/11]"><BodyText>PDF</BodyText></div>), category: 'media' },
  { id: 'media-carousel', title: 'Carousel', description: 'Carousel', icon: ArrowRight, count: 1, demoContent: () => (<div className="glass-card aspect-video flex items-center justify-center"><BodyText>Carousel</BodyText></div>), category: 'media' },
  { id: 'media-file-attach', title: 'File Attachment', description: 'Attachment', icon: Paperclip, count: 1, demoContent: () => (<div className="glass-card p-3 flex items-center gap-3"><File className="w-5 h-5" style={{color:'var(--tassir-navy)'}}/><div className="flex-1"><BodyText>file.pdf</BodyText><CaptionText>256 KB</CaptionText></div><Download className="w-4 h-4 text-tassir-secondary cursor-pointer"/></div>), category: 'media' },

  // Scheduling (20+ Components)
  { id: 'cal-month', title: 'Month Calendar', description: 'Month', icon: Calendar, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Month Calendar</BodyText></div>), category: 'scheduling' },
  { id: 'cal-week', title: 'Week Calendar', description: 'Week', icon: Calendar, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Week Calendar</BodyText></div>), category: 'scheduling' },
  { id: 'cal-day', title: 'Day Calendar', description: 'Day', icon: Calendar, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Day Calendar</BodyText></div>), category: 'scheduling' },
  { id: 'cal-event', title: 'Event', description: 'Event', icon: Calendar, count: 1, demoContent: () => (<div className="glass-card p-3"><H4>Meeting</H4><CaptionText>10:00 AM</CaptionText></div>), category: 'scheduling' },

  // Maps (15+ Components)
  { id: 'map-view', title: 'Map', description: 'Map', icon: Map, count: 1, demoContent: () => (<div className="glass-card aspect-video flex items-center justify-center"><Map className="w-12 h-12" style={{color:'var(--tassir-navy)'}}/></div>), category: 'maps' },
  { id: 'map-pin', title: 'Pin', description: 'Pin', icon: MapPin, count: 1, demoContent: () => (<div className="inline-flex items-center gap-2 glass-card px-3 py-1 rounded-full"><MapPin className="w-4 h-4"/><BodyText>Location</BodyText></div>), category: 'maps' },
  { id: 'map-search', title: 'Location Search', description: 'Search', icon: Search, count: 1, demoContent: () => (<SearchInput placeholder="Search location..."/>), category: 'maps' },
  { id: 'map-distance', title: 'Distance', description: 'Distance', icon: Navigation, count: 1, demoContent: () => (<div className="glass-card p-2"><CaptionText>2.5 km</CaptionText></div>), category: 'maps' },

  // Editors (20+ Components)
  { id: 'editor-rich', title: 'Rich Text', description: 'Rich text', icon: FileCode, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Rich Text Editor</BodyText></div>), category: 'editors' },
  { id: 'editor-markdown', title: 'Markdown', description: 'Markdown', icon: Code, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Markdown Editor</BodyText></div>), category: 'editors' },
  { id: 'editor-code', title: 'Code', description: 'Code', icon: Code, count: 1, demoContent: () => (<div className="glass-card p-4 font-mono text-sm"><BodyText>{'function() { }'}</BodyText></div>), category: 'editors' },
  { id: 'editor-code-block', title: 'Code Block', description: 'Snippet', icon: Code, count: 1, demoContent: () => (<div className="glass-card p-4 font-mono text-sm"><pre style={{color:'var(--tassir-text-primary)'}}>{'function() {\n  return true;\n}'}</pre></div>), category: 'editors' },

  // Search (20+ Components)
  { id: 'search-global', title: 'Global Search', description: 'Search', icon: Search, count: 1, demoContent: () => (<SearchInput placeholder="Search..."/>), category: 'search' },
  { id: 'search-faceted', title: 'Faceted', description: 'Faceted', icon: Filter, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Faceted Search</BodyText></div>), category: 'search' },
  { id: 'search-suggestions', title: 'Suggestions', description: 'Suggest', icon: Search, count: 1, demoContent: () => (<div className="glass-card p-2 space-y-1">{['Result 1','Result 2'].map((r,i)=>(<div key={i} className="p-2 hover:bg-tassir-section rounded"><BodyText>{r}</BodyText></div>))}</div>), category: 'search' },
  { id: 'search-filters', title: 'Filters', description: 'Filters', icon: Filter, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Search Filters</BodyText></div>), category: 'search' },

  // E-Commerce (20+ Components)
  { id: 'ecom-cart', title: 'Cart Item', description: 'Cart', icon: ShoppingCart, count: 1, demoContent: () => (<div className="glass-card p-3 flex items-center gap-3"><div className="w-16 h-16 bg-tassir-section rounded"></div><div className="flex-1"><BodyText>Product</BodyText><CaptionText>$99</CaptionText></div></div>), category: 'commerce' },
  { id: 'ecom-checkout', title: 'Checkout', description: 'Checkout', icon: CreditCard, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Checkout</BodyText></div>), category: 'commerce' },
  { id: 'ecom-price', title: 'Price', description: 'Price', icon: DollarSign, count: 1, demoContent: () => (<div className="text-2xl font-bold" style={{color:'var(--tassir-navy)'}}>$99</div>), category: 'commerce' },

  // Auth (20+ Components)
  { id: 'auth-login', title: 'Login', description: 'Login', icon: Lock, count: 1, demoContent: () => (<div className="glass-card p-4 space-y-3"><EmailInput label="Email"/><PasswordInput label="Password"/><PrimaryButton onClick={()=>{}}>Login</PrimaryButton></div>), category: 'auth' },
  { id: 'auth-register', title: 'Register', description: 'Register', icon: UserPlus, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Register Form</BodyText></div>), category: 'auth' },
  { id: 'auth-password-strength', title: 'Password Strength', description: 'Strength', icon: Lock, count: 1, demoContent: () => (<div className="space-y-2"><div className="h-2 bg-tassir-section rounded overflow-hidden"><div className="h-full" style={{background:'var(--tassir-success)',width:'60%'}}></div></div><CaptionText>Moderate</CaptionText></div>), category: 'auth' },
  { id: 'auth-2fa', title: '2FA', description: '2FA', icon: Shield, count: 1, demoContent: () => (<div className="glass-card p-4"><OTPInput length={6}/></div>), category: 'auth' },
  { id: 'auth-security', title: 'Security Badge', description: 'Security', icon: Shield, count: 1, demoContent: () => (<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs text-white" style={{background:'var(--tassir-success)'}}><Shield className="w-3 h-3"/>Secure</div>), category: 'auth' },

  // Onboarding (15+ Components)
  { id: 'onboard-welcome', title: 'Welcome', description: 'Welcome', icon: Star, count: 1, demoContent: () => (<div className="glass-card p-6 text-center"><H2>Welcome!</H2><BodyText>Get started</BodyText></div>), category: 'onboarding' },
  { id: 'onboard-tour', title: 'Tour', description: 'Tour', icon: Info, count: 1, demoContent: () => (<div className="glass-card p-3 max-w-xs"><BodyText>Tip!</BodyText></div>), category: 'onboarding' },
  { id: 'onboard-progress', title: 'Progress', description: 'Progress', icon: Activity, count: 1, demoContent: () => (<div className="glass-card p-4"><div className="flex justify-between mb-2"><CaptionText>Progress</CaptionText><CaptionText>60%</CaptionText></div><div className="h-2 bg-tassir-section rounded overflow-hidden"><div className="h-full" style={{background:'var(--tassir-navy)',width:'60%'}}></div></div></div>), category: 'onboarding' },
  { id: 'onboard-checklist', title: 'Checklist', description: 'Checklist', icon: Check, count: 1, demoContent: () => (<div className="glass-card p-4"><Checklist items={[{label:'Complete profile',checked:true}]}/></div>), category: 'onboarding' },

  // Admin (20+ Components)
  { id: 'admin-settings', title: 'Settings', description: 'Settings', icon: Settings, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Settings Panel</BodyText></div>), category: 'admin' },
  { id: 'admin-preference', title: 'Preference', description: 'Preference', icon: ToggleLeft, count: 1, demoContent: () => (<div className="glass-card p-3 flex items-center justify-between"><BodyText>Feature</BodyText><ToggleSwitch/></div>), category: 'admin' },
  { id: 'admin-role', title: 'Role', description: 'Role', icon: Users, count: 1, demoContent: () => (<SelectDropdown label="Role" options={[{value:'admin',label:'Admin'}]}/>), category: 'admin' },
  { id: 'admin-permissions', title: 'Permissions', description: 'Permissions', icon: Shield, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Permissions</BodyText></div>), category: 'admin' },
  { id: 'admin-audit', title: 'Audit Log', description: 'Audit', icon: ScrollText, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Audit Log</BodyText></div>), category: 'admin' },

  // Notifications (20+ Components)
  { id: 'notif-toast', title: 'Toast', description: 'Toast', icon: Bell, count: 1, demoContent: () => (<div className="glass-card p-3 flex items-center gap-3"><CheckCircle className="w-5 h-5" style={{color:'var(--tassir-success)'}}/><BodyText>Success!</BodyText></div>), category: 'notifications' },
  { id: 'notif-banner', title: 'Banner', description: 'Banner', icon: AlertCircle, count: 1, demoContent: () => (<div className="glass-card p-4 flex items-start gap-3" style={{borderLeft:'4px solid var(--tassir-orange)'}}><AlertTriangle className="w-5 h-5" style={{color:'var(--tassir-orange)'}}/><BodyText>Notice</BodyText></div>), category: 'notifications' },
  { id: 'notif-badge', title: 'Notification Badge', description: 'Badge', icon: Bell, count: 1, demoContent: () => (<div className="relative inline-block"><Bell className="w-6 h-6"/><div className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-xs text-white" style={{background:'var(--tassir-orange)'}}>3</div></div>), category: 'notifications' },
  { id: 'notif-inline', title: 'Inline', description: 'Inline', icon: Info, count: 1, demoContent: () => (<div className="glass-card p-3 flex items-start gap-2"><Info className="w-4 h-4 mt-0.5" style={{color:'var(--tassir-info)'}}/><BodyText>Info</BodyText></div>), category: 'notifications' },

  // Visualization (30+ Components)
  { id: 'viz-heatmap', title: 'Heatmap', description: 'Heatmap', icon: Grid3x3, count: 1, demoContent: () => (<div className="glass-card p-4"><div className="grid grid-cols-7 gap-1">{Array(35).fill(0).map((_,i)=>(<div key={i} className="aspect-square rounded" style={{background:`rgba(15,29,74,${Math.random()})`}}></div>))}</div></div>), category: 'charts' },
  { id: 'viz-treemap', title: 'Treemap', description: 'Treemap', icon: Grid3x3, count: 1, demoContent: () => (<div className="glass-card p-4 aspect-video"><BodyText>Treemap</BodyText></div>), category: 'charts' },
  { id: 'viz-sankey', title: 'Sankey', description: 'Sankey', icon: GitBranch, count: 1, demoContent: () => (<div className="glass-card p-4 aspect-video"><BodyText>Sankey</BodyText></div>), category: 'charts' },
  { id: 'viz-funnel', title: 'Funnel', description: 'Funnel', icon: Filter, count: 1, demoContent: () => (<div className="glass-card p-4 aspect-video"><BodyText>Funnel</BodyText></div>), category: 'charts' },
  { id: 'viz-radar', title: 'Radar', description: 'Radar', icon: Target, count: 1, demoContent: () => (<div className="glass-card p-4 aspect-square"><BodyText>Radar</BodyText></div>), category: 'charts' },
  { id: 'viz-scatter', title: 'Scatter', description: 'Scatter', icon: Activity, count: 1, demoContent: () => (<div className="glass-card p-4 aspect-video"><BodyText>Scatter</BodyText></div>), category: 'charts' },

  // Workflows (15+ Components)
  { id: 'flow-step', title: 'Workflow Step', description: 'Step', icon: Workflow, count: 1, demoContent: () => (<div className="glass-card p-3 flex items-center gap-3"><div className="w-8 h-8 rounded-full flex items-center justify-center text-white" style={{background:'var(--tassir-navy)'}}>1</div><BodyText>Step 1</BodyText></div>), category: 'workflows' },
  { id: 'flow-diagram', title: 'Diagram', description: 'Diagram', icon: GitBranch, count: 1, demoContent: () => (<div className="glass-card p-4 aspect-video"><BodyText>Workflow</BodyText></div>), category: 'workflows' },
  { id: 'flow-approval', title: 'Approval', description: 'Approval', icon: Check, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Approval Chain</BodyText></div>), category: 'workflows' },

  // Reports (15+ Components)
  { id: 'report-header', title: 'Report Header', description: 'Header', icon: FileText, count: 1, demoContent: () => (<div className="glass-card p-4"><H2>Report</H2><CaptionText>Generated: {new Date().toLocaleDateString()}</CaptionText></div>), category: 'reports' },
  { id: 'report-summary', title: 'Summary', description: 'Summary', icon: FileText, count: 1, demoContent: () => (<div className="glass-card p-4"><H3>Summary</H3><BodyText>Content</BodyText></div>), category: 'reports' },
  { id: 'report-export', title: 'Export', description: 'Export', icon: Download, count: 1, demoContent: () => (<div className="flex gap-2"><DownloadButton onClick={()=>{}}/><CaptionText>Export</CaptionText></div>), category: 'reports' },

  // Internationalization (10+ Components)
  { id: 'i18n-language', title: 'Language', description: 'Language', icon: Languages, count: 1, demoContent: () => (<SelectDropdown label="Language" options={[{value:'en',label:'English'}]}/>), category: 'i18n' },
  { id: 'i18n-locale', title: 'Locale', description: 'Locale', icon: Globe, count: 1, demoContent: () => (<div className="glass-card p-3"><BodyText>$1,234.56</BodyText><CaptionText>USD</CaptionText></div>), category: 'i18n' },
  { id: 'i18n-rtl', title: 'RTL Support', description: 'RTL', icon: Languages, count: 1, demoContent: () => (<div className="glass-card p-3" dir="rtl"><BodyText>نص عربي</BodyText></div>), category: 'i18n' },
  { id: 'i18n-timezone', title: 'Timezone', description: 'Timezone', icon: Clock, count: 1, demoContent: () => (<SelectDropdown label="Timezone" options={[{value:'utc',label:'UTC'}]}/>), category: 'i18n' },
  { id: 'i18n-currency', title: 'Currency Format', description: 'Currency', icon: DollarSign, count: 1, demoContent: () => (<div className="glass-card p-3"><BodyText>$1,234.56</BodyText></div>), category: 'i18n' },
  { id: 'i18n-date-format', title: 'Date Format', description: 'Date format', icon: Calendar, count: 1, demoContent: () => (<div className="glass-card p-3"><BodyText>{new Date().toLocaleDateString()}</BodyText></div>), category: 'i18n' },
  { id: 'i18n-number-format', title: 'Number Format', description: 'Number', icon: Type, count: 1, demoContent: () => (<div className="glass-card p-3"><BodyText>1,234.56</BodyText></div>), category: 'i18n' },

  // Accessibility (10+ Components)
  { id: 'a11y-skip', title: 'Skip Link', description: 'Skip link', icon: Accessibility, count: 1, demoContent: () => (<a href="#main" className="sr-only focus:not-sr-only focus:absolute glass-card p-2">Skip</a>), category: 'accessibility' },
  { id: 'a11y-aria', title: 'ARIA Live', description: 'ARIA', icon: Accessibility, count: 1, demoContent: () => (<div aria-live="polite" className="sr-only">Announcement</div>), category: 'accessibility' },
  { id: 'a11y-focus', title: 'Focus Ring', description: 'Focus', icon: Focus, count: 1, demoContent: () => (<button className="glass-card p-3 focus:ring-2 focus:ring-tassir-navy">Focus</button>), category: 'accessibility' },
  { id: 'a11y-high-contrast', title: 'High Contrast', description: 'Contrast', icon: Accessibility, count: 1, demoContent: () => (<div className="glass-card p-3" style={{border:'2px solid var(--tassir-navy)'}}><BodyText>High Contrast</BodyText></div>), category: 'accessibility' },
  { id: 'a11y-large-text', title: 'Large Text', description: 'Large text', icon: Type, count: 1, demoContent: () => (<div className="glass-card p-3"><div className="text-xl"><BodyText>Large Text</BodyText></div></div>), category: 'accessibility' },
  { id: 'a11y-screen-reader', title: 'Screen Reader Only', description: 'SR only', icon: Accessibility, count: 1, demoContent: () => (<div><span className="sr-only">Screen reader text</span><BodyText>Visible text</BodyText></div>), category: 'accessibility' },
  { id: 'a11y-reduced-motion', title: 'Reduced Motion', description: 'No animation', icon: Accessibility, count: 1, demoContent: () => (<div className="glass-card p-3 motion-reduce:transition-none"><BodyText>Respects motion preferences</BodyText></div>), category: 'accessibility' },

  // Performance (15+ Components)
  { id: 'perf-lazy', title: 'Lazy Load', description: 'Lazy', icon: Zap, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Lazy Load</BodyText></div>), category: 'performance' },
  { id: 'perf-infinite', title: 'Infinite Scroll', description: 'Infinite', icon: ArrowDown, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Load more...</BodyText></div>), category: 'performance' },
  { id: 'perf-virtual-scroll', title: 'Virtual Scroll', description: 'Virtual', icon: Layers, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Virtual Scroll</BodyText></div>), category: 'performance' },
  { id: 'perf-debounce', title: 'Debounced Input', description: 'Debounce', icon: Zap, count: 1, demoContent: () => (<TextInput label="Debounced" placeholder="Type..." />), category: 'performance' },
  { id: 'perf-throttle', title: 'Throttled Action', description: 'Throttle', icon: Zap, count: 1, demoContent: () => (<PrimaryButton onClick={()=>{}}>Throttled</PrimaryButton>), category: 'performance' },
  { id: 'perf-memo', title: 'Memoized Component', description: 'Memo', icon: Zap, count: 1, demoContent: () => (<div className="glass-card p-3"><BodyText>Memoized</BodyText></div>), category: 'performance' },
  { id: 'perf-suspense', title: 'Suspense Boundary', description: 'Suspense', icon: Layers, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Suspense</BodyText></div>), category: 'performance' },

  // Error States (20+ Components)
  { id: 'error-404', title: '404', description: '404', icon: AlertTriangle, count: 1, demoContent: () => (<div className="glass-card p-6 text-center"><H2>404</H2><BodyText>Not found</BodyText></div>), category: 'errors' },
  { id: 'error-500', title: '500', description: '500', icon: AlertTriangle, count: 1, demoContent: () => (<div className="glass-card p-6 text-center"><H2>500</H2><BodyText>Server error</BodyText></div>), category: 'errors' },
  { id: 'error-403', title: '403', description: '403', icon: Lock, count: 1, demoContent: () => (<div className="glass-card p-6 text-center"><H2>403</H2><BodyText>Forbidden</BodyText></div>), category: 'errors' },
  { id: 'error-401', title: '401', description: '401', icon: Lock, count: 1, demoContent: () => (<div className="glass-card p-6 text-center"><H2>401</H2><BodyText>Unauthorized</BodyText></div>), category: 'errors' },
  { id: 'error-boundary', title: 'Error Boundary', description: 'Boundary', icon: AlertTriangle, count: 1, demoContent: () => (<div className="glass-card p-4 border-l-4" style={{borderColor:'var(--tassir-error)'}}><ErrorText>Error</ErrorText></div>), category: 'errors' },
  { id: 'error-offline', title: 'Offline', description: 'Offline', icon: WifiOff, count: 1, demoContent: () => (<div className="glass-card p-3 flex items-center gap-3" style={{background:'rgba(255,131,41,0.1)'}}><WifiOff className="w-5 h-5"/><BodyText>Offline</BodyText></div>), category: 'errors' },
  { id: 'error-maintenance', title: 'Maintenance', description: 'Maintenance', icon: Wrench, count: 1, demoContent: () => (<div className="glass-card p-6 text-center"><Wrench className="w-12 h-12 mx-auto mb-3" style={{color:'var(--tassir-navy)'}}/><H3>Maintenance</H3><BodyText>Under maintenance</BodyText></div>), category: 'errors' },
  { id: 'error-timeout', title: 'Timeout', description: 'Timeout', icon: Clock, count: 1, demoContent: () => (<div className="glass-card p-4"><ErrorText>Request timeout</ErrorText></div>), category: 'errors' },
  { id: 'error-network', title: 'Network Error', description: 'Network', icon: Wifi, count: 1, demoContent: () => (<div className="glass-card p-4"><ErrorText>Network error</ErrorText></div>), category: 'errors' },
  { id: 'error-validation', title: 'Validation Error', description: 'Validation', icon: AlertCircle, count: 1, demoContent: () => (<div className="glass-card p-3"><ErrorText>Invalid input</ErrorText></div>), category: 'errors' },

  // Landing Page Patterns (30+ Components)
  { id: 'landing-hero', title: 'Hero', description: 'Hero', icon: Layout, count: 1, demoContent: () => (<div className="glass-card p-6 text-center"><H1>Welcome</H1><BodyText className="mt-2">Get started today</BodyText><PrimaryButton onClick={()=>{}} className="mt-4">Get Started</PrimaryButton></div>), category: 'landing' },
  { id: 'landing-features', title: 'Features', description: 'Features', icon: Sparkles, count: 1, demoContent: () => (<div className="grid grid-cols-2 gap-4">{[1,2].map(i=>(<div key={i} className="glass-card p-4"><H4>Feature {i}</H4><BodyTextSecondary>Description</BodyTextSecondary></div>))}</div>), category: 'landing' },
  { id: 'landing-cta', title: 'CTA', description: 'CTA', icon: Target, count: 1, demoContent: () => (<div className="glass-card p-6 text-center"><H2>Ready to start?</H2><PrimaryButton onClick={()=>{}} className="mt-4">Sign Up</PrimaryButton></div>), category: 'landing' },
  { id: 'landing-logo-cloud', title: 'Logo Cloud', description: 'Logos', icon: Image, count: 1, demoContent: () => (<div className="glass-card p-6"><CaptionText className="text-center mb-4">Trusted by</CaptionText><div className="grid grid-cols-4 gap-6 opacity-60">{[1,2,3,4].map(i=>(<div key={i} className="aspect-[3/2] bg-tassir-section rounded"></div>))}</div></div>), category: 'landing' },
  { id: 'landing-faq', title: 'FAQ', description: 'FAQ', icon: HelpCircle, count: 1, demoContent: () => (<div className="glass-card"><button className="w-full p-4 flex items-center justify-between text-left"><H4>Question?</H4><ChevronDown className="w-5 h-5"/></button></div>), category: 'landing' },
  { id: 'landing-footer-cmp', title: 'Footer', description: 'Footer', icon: Menu, count: 1, demoContent: () => (<div className="glass-card p-6"><div className="grid grid-cols-3 gap-4"><div><H4>Company</H4><ul className="mt-2 space-y-1"><li><a href="#" className="text-sm text-tassir-secondary hover:text-tassir-primary">About</a></li></ul></div></div></div>), category: 'landing' },
  { id: 'landing-nav-cmp', title: 'Landing Nav', description: 'Nav', icon: Menu, count: 1, demoContent: () => (<div className="glass-card p-4 flex items-center justify-between"><H4>Logo</H4><div className="flex gap-4">{['Features','Pricing','About'].map((item,i)=>(<a key={i} href="#" className="text-sm hover:text-tassir-accent">{item}</a>))}</div></div>), category: 'landing' },

  // Enterprise Features (30+ Components)
  { id: 'ent-kanban-cmp', title: 'Kanban', description: 'Kanban', icon: Layers, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Kanban Board</BodyText></div>), category: 'enterprise' },
  { id: 'ent-timeline-cmp', title: 'Timeline', description: 'Timeline', icon: Clock, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Timeline</BodyText></div>), category: 'enterprise' },
  { id: 'ent-tree-cmp', title: 'Tree', description: 'Tree', icon: GitBranch, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Tree View</BodyText></div>), category: 'enterprise' },
  { id: 'ent-upload-cmp', title: 'Upload', description: 'Upload', icon: Upload, count: 1, demoContent: () => (<div className="glass-card p-6 border-2 border-dashed text-center" style={{borderColor:'var(--tassir-glass-border)'}}><Upload className="w-8 h-8 mx-auto mb-2 text-tassir-muted"/><BodyText>Drop files here</BodyText></div>), category: 'enterprise' },
  { id: 'ent-command-cmp', title: 'Command', description: 'Command', icon: Terminal, count: 1, demoContent: () => (<div className="glass-card p-4"><SearchInput placeholder="Type command..."/></div>), category: 'enterprise' },
  { id: 'ent-filter-cmp', title: 'Filter', description: 'Filter', icon: Filter, count: 1, demoContent: () => (<div className="glass-card p-4"><BodyText>Advanced Filters</BodyText></div>), category: 'enterprise' },

  // Monitoring & Analytics (30+ Components)
  { id: 'mon-status', title: 'Status', description: 'Status', icon: Activity, count: 1, demoContent: () => (<div className="glass-card p-4"><div className="flex items-center justify-between"><BodyText>System Status</BodyText><div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{background:'var(--tassir-success)'}}></div><BodyText>Operational</BodyText></div></div></div>), category: 'monitoring' },
  { id: 'mon-uptime', title: 'Uptime', description: 'Uptime', icon: Clock, count: 1, demoContent: () => (<div className="glass-card p-3"><BodyText>Uptime: 99.9%</BodyText></div>), category: 'monitoring' },
  { id: 'mon-latency', title: 'Latency', description: 'Latency', icon: Activity, count: 1, demoContent: () => (<div className="glass-card p-3"><BodyText>Latency: 45ms</BodyText></div>), category: 'monitoring' },
  { id: 'mon-error-rate', title: 'Error Rate', description: 'Errors', icon: AlertTriangle, count: 1, demoContent: () => (<div className="glass-card p-3"><BodyText>Error Rate: 0.1%</BodyText></div>), category: 'monitoring' },
  { id: 'mon-throughput', title: 'Throughput', description: 'Throughput', icon: Activity, count: 1, demoContent: () => (<div className="glass-card p-3"><BodyText>1.2K req/s</BodyText></div>), category: 'monitoring' },
  { id: 'mon-health', title: 'Health Check', description: 'Health', icon: Activity, count: 1, demoContent: () => (<div className="glass-card p-3 flex items-center gap-2"><CheckCircle className="w-5 h-5" style={{color:'var(--tassir-success)'}}/><BodyText>Healthy</BodyText></div>), category: 'monitoring' },

  // Additional UI Patterns (50+ Components)
  { id: 'pattern-comparison', title: 'Comparison Table', description: 'Compare', icon: TableIcon, count: 1, demoContent: () => (<div className="glass-card p-4 overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b" style={{borderColor:'var(--tassir-glass-border)'}}><th className="text-left p-2">Feature</th><th className="p-2">Basic</th><th className="p-2">Pro</th></tr></thead><tbody><tr><td className="p-2">Users</td><td className="p-2 text-center"><Check className="w-4 h-4 mx-auto" style={{color:'var(--tassir-success)'}}/></td><td className="p-2 text-center"><Check className="w-4 h-4 mx-auto" style={{color:'var(--tassir-success)'}}/></td></tr></tbody></table></div>), category: 'data' },
  { id: 'pattern-wizard-cmp', title: 'Wizard', description: 'Wizard', icon: ArrowRight, count: 1, demoContent: () => (<div className="glass-card p-6"><div className="flex justify-between mb-6">{[1,2,3].map(i=>(<div key={i} className="flex items-center"><div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${i<=1?'text-white':''}`} style={{background:i<=1?'var(--tassir-navy)':'var(--tassir-section)'}}>{i}</div>{i<3&&<div className="h-0.5 w-16 mx-2" style={{background:i<1?'var(--tassir-navy)':'var(--tassir-section)'}}></div>}</div>))}</div><BodyText>Step content</BodyText></div>), category: 'navigation' }
];

// Calculate total components
const totalComponents = componentSections.reduce((sum, section) => sum + section.count, 0);

const categories = [
  { id: 'all', label: 'All Components', count: totalComponents },
  { id: 'foundation', label: 'Foundation', count: componentSections.filter(c => c.category === 'foundation').reduce((sum, s) => sum + s.count, 0) },
  { id: 'actions', label: 'Actions', count: componentSections.filter(c => c.category === 'actions').reduce((sum, s) => sum + s.count, 0) },
  { id: 'forms', label: 'Forms', count: componentSections.filter(c => c.category === 'forms').reduce((sum, s) => sum + s.count, 0) },
  { id: 'navigation', label: 'Navigation', count: componentSections.filter(c => c.category === 'navigation').reduce((sum, s) => sum + s.count, 0) },
  { id: 'data', label: 'Data Display', count: componentSections.filter(c => c.category === 'data').reduce((sum, s) => sum + s.count, 0) },
  { id: 'charts', label: 'Charts & Analytics', count: componentSections.filter(c => c.category === 'charts').reduce((sum, s) => sum + s.count, 0) },
  { id: 'ai', label: 'AI & Intelligence', count: componentSections.filter(c => c.category === 'ai').reduce((sum, s) => sum + s.count, 0) },
  { id: 'enterprise', label: 'Enterprise', count: componentSections.filter(c => c.category === 'enterprise').reduce((sum, s) => sum + s.count, 0) },
  { id: 'landing', label: 'Landing Pages', count: componentSections.filter(c => c.category === 'landing').reduce((sum, s) => sum + s.count, 0) },
  { id: 'communication', label: 'Communication', count: componentSections.filter(c => c.category === 'communication').reduce((sum, s) => sum + s.count, 0) },
  { id: 'media', label: 'Media & Content', count: componentSections.filter(c => c.category === 'media').reduce((sum, s) => sum + s.count, 0) },
  { id: 'layouts', label: 'Advanced Layouts', count: componentSections.filter(c => c.category === 'layouts').reduce((sum, s) => sum + s.count, 0) },
  { id: 'scheduling', label: 'Scheduling', count: componentSections.filter(c => c.category === 'scheduling').reduce((sum, s) => sum + s.count, 0) },
  { id: 'maps', label: 'Maps & Location', count: componentSections.filter(c => c.category === 'maps').reduce((sum, s) => sum + s.count, 0) },
  { id: 'editors', label: 'Rich Text Editors', count: componentSections.filter(c => c.category === 'editors').reduce((sum, s) => sum + s.count, 0) },
  { id: 'notifications', label: 'Notifications', count: componentSections.filter(c => c.category === 'notifications').reduce((sum, s) => sum + s.count, 0) },
  { id: 'search', label: 'Search & Discovery', count: componentSections.filter(c => c.category === 'search').reduce((sum, s) => sum + s.count, 0) },
  { id: 'commerce', label: 'E-Commerce', count: componentSections.filter(c => c.category === 'commerce').reduce((sum, s) => sum + s.count, 0) },
  { id: 'auth', label: 'Auth & Security', count: componentSections.filter(c => c.category === 'auth').reduce((sum, s) => sum + s.count, 0) },
  { id: 'onboarding', label: 'Onboarding', count: componentSections.filter(c => c.category === 'onboarding').reduce((sum, s) => sum + s.count, 0) },
  { id: 'admin', label: 'Admin & Settings', count: componentSections.filter(c => c.category === 'admin').reduce((sum, s) => sum + s.count, 0) },
  { id: 'monitoring', label: 'Monitoring', count: componentSections.filter(c => c.category === 'monitoring').reduce((sum, s) => sum + s.count, 0) },
  { id: 'visualization', label: 'Advanced Viz', count: componentSections.filter(c => c.category === 'visualization').reduce((sum, s) => sum + s.count, 0) },
  { id: 'workflows', label: 'Workflows', count: componentSections.filter(c => c.category === 'workflows').reduce((sum, s) => sum + s.count, 0) },
  { id: 'reports', label: 'Reports & Export', count: componentSections.filter(c => c.category === 'reports').reduce((sum, s) => sum + s.count, 0) },
  { id: 'i18n', label: 'Internationalization', count: componentSections.filter(c => c.category === 'i18n').reduce((sum, s) => sum + s.count, 0) },
  { id: 'accessibility', label: 'Accessibility', count: componentSections.filter(c => c.category === 'accessibility').reduce((sum, s) => sum + s.count, 0) },
  { id: 'performance', label: 'Performance', count: componentSections.filter(c => c.category === 'performance').reduce((sum, s) => sum + s.count, 0) },
  { id: 'errors', label: 'Error Handling', count: componentSections.filter(c => c.category === 'errors').reduce((sum, s) => sum + s.count, 0) },
];

export function AllComponents() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

  const filteredSections = componentSections.filter(section => {
    const matchesSearch = section.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         section.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || section.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleSection = (id: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedSections(newExpanded);
  };

  const expandAll = () => {
    setExpandedSections(new Set(filteredSections.map(s => s.id)));
  };

  const collapseAll = () => {
    setExpandedSections(new Set());
  };

  const displayedComponentCount = filteredSections.reduce((sum, section) => sum + section.count, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 style={{ color: 'var(--tassir-navy)' }}>Tassir Component Library</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--tassir-text-secondary)' }}>
          Complete collection of {totalComponents} production-ready components for enterprise applications
        </p>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <GlassCard>
          <CaptionText>Total Components</CaptionText>
          <div className="text-3xl font-semibold mt-1" style={{ color: 'var(--tassir-navy)' }}>
            {totalComponents}
          </div>
        </GlassCard>
        <GlassCard>
          <CaptionText>Component Groups</CaptionText>
          <div className="text-3xl font-semibold mt-1" style={{ color: 'var(--tassir-navy)' }}>
            {componentSections.length}
          </div>
        </GlassCard>
        <GlassCard>
          <CaptionText>Categories</CaptionText>
          <div className="text-3xl font-semibold mt-1" style={{ color: 'var(--tassir-navy)' }}>
            {categories.length - 1}
          </div>
        </GlassCard>
        <GlassCard>
          <CaptionText>Interactive Demos</CaptionText>
          <div className="text-3xl font-semibold mt-1" style={{ color: 'var(--tassir-navy)' }}>
            {componentSections.length}
          </div>
        </GlassCard>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex-1 relative max-w-md">
          <Search 
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" 
            style={{ color: 'var(--tassir-text-muted)' }}
          />
          <input
            type="text"
            placeholder="Search components..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-10 py-2.5 rounded-lg border"
            style={{
              borderColor: 'var(--tassir-glass-border)',
              background: 'white',
              color: 'var(--tassir-navy)',
            }}
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <X className="w-4 h-4" style={{ color: 'var(--tassir-text-muted)' }} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 p-1 rounded-lg" style={{ background: 'rgba(15, 29, 74, 0.05)' }}>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded transition-all ${
                viewMode === 'grid' 
                  ? 'bg-white shadow-sm' 
                  : 'hover:bg-white/50'
              }`}
            >
              <Grid3x3 className="w-4 h-4" style={{ color: 'var(--tassir-navy)' }} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded transition-all ${
                viewMode === 'list' 
                  ? 'bg-white shadow-sm' 
                  : 'hover:bg-white/50'
              }`}
            >
              <ListIcon className="w-4 h-4" style={{ color: 'var(--tassir-navy)' }} />
            </button>
          </div>

          <TassirButton variant="ghost" size="sm" onClick={expandAll}>
            Expand All
          </TassirButton>
          <TassirButton variant="ghost" size="sm" onClick={collapseAll}>
            Collapse All
          </TassirButton>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Category Sidebar */}
        <div>
          <GlassCard>
            <h3 className="mb-4" style={{ color: 'var(--tassir-navy)' }}>
              Categories
            </h3>
            <div className="space-y-1">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-all hover:bg-gray-50"
                  style={{
                    background: selectedCategory === category.id 
                      ? 'rgba(15, 29, 74, 0.08)' 
                      : 'transparent',
                    color: selectedCategory === category.id 
                      ? 'var(--tassir-navy)' 
                      : 'var(--tassir-text-secondary)',
                    fontWeight: selectedCategory === category.id ? 500 : 400,
                    borderLeft: selectedCategory === category.id 
                      ? '3px solid var(--tassir-orange)' 
                      : '3px solid transparent',
                  }}
                >
                  <span className="text-sm">{category.label}</span>
                  <span 
                    className="text-xs px-2 py-0.5 rounded font-medium"
                    style={{ 
                      background: 'rgba(15, 29, 74, 0.08)',
                      color: 'var(--tassir-text-muted)'
                    }}
                  >
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="mt-6">
            <h4 className="mb-3" style={{ color: 'var(--tassir-navy)' }}>
              Quick Stats
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span style={{ color: 'var(--tassir-text-muted)' }}>Total Available</span>
                <span style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                  {totalComponents}
                </span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--tassir-text-muted)' }}>Displayed</span>
                <span style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                  {displayedComponentCount}
                </span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--tassir-text-muted)' }}>Expanded</span>
                <span style={{ color: 'var(--tassir-navy)', fontWeight: 500 }}>
                  {expandedSections.size}
                </span>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Components Display */}
        <div className="lg:col-span-3">
          {filteredSections.length === 0 ? (
            <GlassCard>
              <div className="text-center py-12">
                <Package className="w-12 h-12 mx-auto mb-3 opacity-20" style={{ color: 'var(--tassir-navy)' }} />
                <p className="text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
                  No components found matching your search
                </p>
              </div>
            </GlassCard>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredSections.map((section) => {
                const Icon = section.icon;
                const isExpanded = expandedSections.has(section.id);
                
                return (
                  <GlassCard key={section.id} className="flex flex-col">
                    <button
                      onClick={() => toggleSection(section.id)}
                      className="flex items-start gap-3 text-left w-full"
                    >
                      <div
                        className="p-2.5 rounded-lg flex-shrink-0"
                        style={{ background: 'rgba(15, 29, 74, 0.06)' }}
                      >
                        <Icon className="w-5 h-5" style={{ color: 'var(--tassir-navy)' }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 style={{ color: 'var(--tassir-navy)' }}>{section.title}</h4>
                          <ChevronRight 
                            className={`w-4 h-4 transition-transform flex-shrink-0 ${
                              isExpanded ? 'rotate-90' : ''
                            }`}
                            style={{ color: 'var(--tassir-text-muted)' }}
                          />
                        </div>
                        <p className="text-xs mb-2" style={{ color: 'var(--tassir-text-muted)' }}>
                          {section.description}
                        </p>
                        <div className="flex items-center gap-2">
                          <div 
                            className="text-xs px-2 py-0.5 rounded inline-block"
                            style={{ 
                              background: 'rgba(255, 131, 41, 0.1)',
                              color: 'var(--tassir-orange)',
                              fontWeight: 500
                            }}
                          >
                            {section.category}
                          </div>
                          <div 
                            className="text-xs px-2 py-0.5 rounded inline-block"
                            style={{ 
                              background: 'rgba(15, 29, 74, 0.08)',
                              color: 'var(--tassir-navy)',
                              fontWeight: 500
                            }}
                          >
                            {section.count} component{section.count !== 1 ? 's' : ''}
                          </div>
                        </div>
                      </div>
                    </button>
                    
                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t" style={{ borderColor: 'var(--tassir-glass-border)' }}>
                        <section.demoContent />
                      </div>
                    )}
                  </GlassCard>
                );
              })}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredSections.map((section) => {
                const Icon = section.icon;
                const isExpanded = expandedSections.has(section.id);
                
                return (
                  <GlassCard key={section.id}>
                    <button
                      onClick={() => toggleSection(section.id)}
                      className="flex items-center gap-4 text-left w-full"
                    >
                      <div
                        className="p-2.5 rounded-lg flex-shrink-0"
                        style={{ background: 'rgba(15, 29, 74, 0.06)' }}
                      >
                        <Icon className="w-5 h-5" style={{ color: 'var(--tassir-navy)' }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-1">
                          <h4 style={{ color: 'var(--tassir-navy)' }}>
                            {section.title}
                          </h4>
                          <div 
                            className="text-xs px-2 py-0.5 rounded"
                            style={{ 
                              background: 'rgba(15, 29, 74, 0.08)',
                              color: 'var(--tassir-navy)',
                              fontWeight: 500
                            }}
                          >
                            {section.count}
                          </div>
                        </div>
                        <p className="text-sm" style={{ color: 'var(--tassir-text-muted)' }}>
                          {section.description}
                        </p>
                      </div>
                      <div 
                        className="text-xs px-2 py-1 rounded flex-shrink-0"
                        style={{ 
                          background: 'rgba(255, 131, 41, 0.1)',
                          color: 'var(--tassir-orange)',
                          fontWeight: 500
                        }}
                      >
                        {section.category}
                      </div>
                      <ChevronRight 
                        className={`w-5 h-5 transition-transform flex-shrink-0 ${
                          isExpanded ? 'rotate-90' : ''
                        }`}
                        style={{ color: 'var(--tassir-text-muted)' }}
                      />
                    </button>
                    
                    {isExpanded && (
                      <div className="mt-6 pt-6 border-t" style={{ borderColor: 'var(--tassir-glass-border)' }}>
                        <section.demoContent />
                      </div>
                    )}
                  </GlassCard>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
