/**
 * Tassir Design System - Component Exports
 * 
 * This file provides centralized exports for all Tassir components.
 * Import from this file to use components in other projects.
 * 
 * @example
 * // Import foundation UI components
 * import { Button, Card, Dialog } from '@/components/ui';
 * 
 * // Import Tassir-specific components  
 * import { GlassCard, TassirButton, Modal } from '@/components';
 * 
 * // Import enterprise components
 * import { DataTable, CommandPalette } from '@/components/enterprise';
 * 
 * // Import landing page components
 * import { LandingHero, LandingNav } from '@/components/landing';
 */

// ============================================
// TASSIR CUSTOM COMPONENTS
// ============================================
export { GlassCard } from './GlassCard';
export { GlassInput, GlassTextarea, GlassSelect } from './GlassInput';
export { GlassDropdown } from './GlassDropdown';
export { TassirButton } from './TassirButton';
export { Modal } from './Modal';
export { StatCard } from './StatCard';
export { RoleBadge } from './RoleBadge';
export { Sidebar as TassirSidebar } from './Sidebar';
export { ThemeToggle } from './ThemeToggle';
export { QuickActions } from './QuickActions';
export { ChatAgent } from './ChatAgent';
export { DrillDownPanel } from './DrillDownPanel';
export { ErrorBoundary } from './ErrorBoundary';
export { ComponentShowcase } from './ComponentShowcase';
export { TemplateEditorModal } from './TemplateEditorModal';

// ============================================
// FIGMA COMPONENTS
// ============================================
export { ImageWithFallback } from './figma/ImageWithFallback';

// ============================================
// RE-EXPORTS FOR CONVENIENCE
// Note: For foundation ui components, import directly from './ui'
// For enterprise components, import from './enterprise'
// For landing components, import from './landing'
// For forms, tables, navigation - import from their respective folders
// ============================================
