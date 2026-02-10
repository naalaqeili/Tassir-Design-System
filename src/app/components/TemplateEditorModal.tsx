import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import { 
  Eye, 
  EyeOff, 
  Download, 
  Copy, 
  Save, 
  X, 
  Plus, 
  Minus,
  FileText,
  Presentation,
  Mail,
  Table,
  Sparkles,
  Palette,
  Type,
  Layout,
  Settings,
  Code,
  CheckCircle2,
  Share2,
  FileDown,
  Link,
  QrCode,
  FileCode
} from "lucide-react";
import { toast } from "sonner";

// Template Types
export type TemplateType = "word" | "powerpoint" | "email" | "excel";

export interface WordTemplateData {
  templateId: string;
  title: string;
  author: string;
  content: string;
  style?: {
    primaryColor?: string;
    accentColor?: string;
    fontSize?: number;
  };
}

export interface PowerPointTemplateData {
  templateId: string;
  title: string;
  subtitle: string;
  slides: Array<{ title: string; content: string }>;
  style?: {
    primaryColor?: string;
    secondaryColor?: string;
  };
}

export interface EmailTemplateData {
  templateId: string;
  subject: string;
  preheader: string;
  heading: string;
  bodyContent: string;
  ctaText: string;
  ctaUrl: string;
  style?: {
    headerBg?: string;
    accentColor?: string;
  };
}

export interface ExcelTemplateData {
  templateId: string;
  tableName: string;
  headers: string[];
  data: string[][];
  style?: {
    headerBg?: string;
    alternateRows?: boolean;
  };
}

export type TemplateData = WordTemplateData | PowerPointTemplateData | EmailTemplateData | ExcelTemplateData;

interface TemplateEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  templateType: TemplateType;
  initialData?: TemplateData | null;
  onSave: (data: TemplateData) => void;
}

// Fallback copy function
function copyToClipboard(text: string): boolean {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    
    const successful = document.execCommand('copy');
    document.body.removeChild(textarea);
    
    return successful;
  } catch (err) {
    console.error('Failed to copy text: ', err);
    return false;
  }
}

export function TemplateEditorModal({ 
  isOpen, 
  onClose, 
  templateType, 
  initialData,
  onSave 
}: TemplateEditorModalProps) {
  const [activeTab, setActiveTab] = useState("edit");
  const [showPreview, setShowPreview] = useState(true);
  
  // Word Template State
  const [wordData, setWordData] = useState<WordTemplateData>({
    templateId: "memo",
    title: "Quarterly Report - Q1 2026",
    author: "Department of Transportation",
    content: "This document outlines the key findings and recommendations...",
    style: {
      primaryColor: "#0F1D4A",
      accentColor: "#FF8329",
      fontSize: 11
    }
  });

  // PowerPoint Template State
  const [pptData, setPptData] = useState<PowerPointTemplateData>({
    templateId: "executive",
    title: "Strategic Initiative Presentation",
    subtitle: "Q1 2026 Overview",
    slides: [
      { title: "Introduction", content: "Overview of strategic objectives" },
      { title: "Key Metrics", content: "Performance indicators and KPIs" },
      { title: "Recommendations", content: "Action items and next steps" },
    ],
    style: {
      primaryColor: "#0F1D4A",
      secondaryColor: "#FF8329"
    }
  });

  // Email Template State
  const [emailData, setEmailData] = useState<EmailTemplateData>({
    templateId: "announcement",
    subject: "Important Announcement: System Update",
    preheader: "Scheduled maintenance on February 15th",
    heading: "System Maintenance Notice",
    bodyContent: "We will be performing scheduled maintenance on our systems. Please plan accordingly.",
    ctaText: "View Details",
    ctaUrl: "https://example.gov/maintenance",
    style: {
      headerBg: "#0F1D4A",
      accentColor: "#FF8329"
    }
  });

  // Excel Template State
  const [excelData, setExcelData] = useState<ExcelTemplateData>({
    templateId: "budget",
    tableName: "Budget Report FY2026",
    headers: ["Category", "Q1", "Q2", "Q3", "Q4", "Total", "Variance"],
    data: [
      ["Personnel", "$250,000", "$250,000", "$260,000", "$260,000", "$1,020,000", "+2%"],
      ["Operations", "$150,000", "$145,000", "$150,000", "$155,000", "$600,000", "-1%"],
      ["Technology", "$80,000", "$85,000", "$90,000", "$95,000", "$350,000", "+5%"],
    ],
    style: {
      headerBg: "#0F1D4A",
      alternateRows: true
    }
  });

  // Load initial data if provided
  useEffect(() => {
    if (initialData) {
      switch (templateType) {
        case "word":
          setWordData(initialData as WordTemplateData);
          break;
        case "powerpoint":
          setPptData(initialData as PowerPointTemplateData);
          break;
        case "email":
          setEmailData(initialData as EmailTemplateData);
          break;
        case "excel":
          setExcelData(initialData as ExcelTemplateData);
          break;
      }
    }
  }, [initialData, templateType]);

  const handleSave = () => {
    let dataToSave: TemplateData;
    
    switch (templateType) {
      case "word":
        dataToSave = wordData;
        break;
      case "powerpoint":
        dataToSave = pptData;
        break;
      case "email":
        dataToSave = emailData;
        break;
      case "excel":
        dataToSave = excelData;
        break;
    }
    
    onSave(dataToSave);
    toast.success("Template saved successfully!");
  };

  const renderEditor = () => {
    switch (templateType) {
      case "word":
        return <WordEditor data={wordData} onChange={setWordData} />;
      case "powerpoint":
        return <PowerPointEditor data={pptData} onChange={setPptData} />;
      case "email":
        return <EmailEditor data={emailData} onChange={setEmailData} />;
      case "excel":
        return <ExcelEditor data={excelData} onChange={setExcelData} />;
    }
  };

  const renderPreview = () => {
    switch (templateType) {
      case "word":
        return <WordPreview data={wordData} />;
      case "powerpoint":
        return <PowerPointPreview data={pptData} />;
      case "email":
        return <EmailPreview data={emailData} />;
      case "excel":
        return <ExcelPreview data={excelData} />;
    }
  };

  const getIcon = () => {
    switch (templateType) {
      case "word": return FileText;
      case "powerpoint": return Presentation;
      case "email": return Mail;
      case "excel": return Table;
    }
  };

  const Icon = getIcon();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[95vw] max-h-[95vh] w-[1400px] h-[900px] p-0 gap-0 overflow-hidden bg-gradient-to-br from-[#F7F9FF] to-white border-2" style={{ borderColor: 'var(--tassir-navy)' }}>
        {/* Header */}
        <DialogHeader className="p-6 pb-4 border-b" style={{ borderColor: 'var(--tassir-glass-border)' }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ background: 'var(--tassir-navy)' }}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <DialogTitle className="text-2xl flex items-center gap-2">
                  <Sparkles className="w-5 h-5" style={{ color: 'var(--tassir-purple)' }} />
                  Template Builder
                </DialogTitle>
                <DialogDescription className="text-sm mt-1">
                  Create and customize your {templateType} template with live preview
                </DialogDescription>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowPreview(!showPreview)}
                className="gap-2"
              >
                {showPreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {showPreview ? 'Hide' : 'Show'} Preview
              </Button>
              <Button variant="outline" size="icon" onClick={onClose}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
            <div className="px-6 pt-4 border-b" style={{ borderColor: 'var(--tassir-glass-border)' }}>
              <TabsList className="grid w-full max-w-2xl grid-cols-4">
                <TabsTrigger value="edit" className="gap-2">
                  <Type className="w-4 h-4" />
                  Edit
                </TabsTrigger>
                <TabsTrigger value="style" className="gap-2">
                  <Palette className="w-4 h-4" />
                  Style
                </TabsTrigger>
                <TabsTrigger value="export" className="gap-2">
                  <Share2 className="w-4 h-4" />
                  Export
                </TabsTrigger>
                <TabsTrigger value="settings" className="gap-2">
                  <Settings className="w-4 h-4" />
                  Settings
                </TabsTrigger>
              </TabsList>
            </div>

            <div className="flex-1 overflow-hidden flex">
              {/* Editor Pane */}
              <div className={`${showPreview ? 'w-1/2' : 'w-full'} border-r overflow-hidden flex flex-col`} style={{ borderColor: 'var(--tassir-glass-border)' }}>
                <ScrollArea className="flex-1 p-6">
                  <TabsContent value="edit" className="mt-0 space-y-6">
                    {renderEditor()}
                  </TabsContent>

                  <TabsContent value="style" className="mt-0">
                    <StyleEditor templateType={templateType} />
                  </TabsContent>

                  <TabsContent value="export" className="mt-0">
                    <ExportEditor templateType={templateType} data={templateType === 'word' ? wordData : templateType === 'powerpoint' ? pptData : templateType === 'email' ? emailData : excelData} />
                  </TabsContent>

                  <TabsContent value="settings" className="mt-0">
                    <SettingsEditor templateType={templateType} />
                  </TabsContent>
                </ScrollArea>
              </div>

              {/* Preview Pane */}
              {showPreview && (
                <div className="w-1/2 overflow-hidden flex flex-col bg-gradient-to-br from-white to-[#F7F9FF]">
                  <div className="p-4 border-b flex items-center justify-between" style={{ borderColor: 'var(--tassir-glass-border)' }}>
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4" style={{ color: 'var(--tassir-purple)' }} />
                      <span className="font-semibold text-sm">Live Preview</span>
                      <Badge variant="secondary" className="text-xs">Real-time</Badge>
                    </div>
                  </div>
                  <ScrollArea className="flex-1 p-6">
                    {renderPreview()}
                  </ScrollArea>
                </div>
              )}
            </div>
          </Tabs>
        </div>

        {/* Footer */}
        <DialogFooter className="p-6 pt-4 border-t" style={{ borderColor: 'var(--tassir-glass-border)', background: 'var(--tassir-glass-bg)' }}>
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="gap-1">
                <CheckCircle2 className="w-3 h-3" />
                Auto-saved
              </Badge>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button onClick={handleSave} className="gap-2" style={{ background: 'var(--tassir-navy)' }}>
                <Save className="w-4 h-4" />
                Save Template
              </Button>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Word Document Editor
function WordEditor({ data, onChange }: { data: WordTemplateData; onChange: (data: WordTemplateData) => void }) {
  const templates = [
    { id: "memo", name: "Official Memo" },
    { id: "report", name: "Executive Report" },
    { id: "policy", name: "Policy Document" },
    { id: "briefing", name: "Briefing Paper" },
    { id: "proposal", name: "Project Proposal" },
    { id: "contract", name: "Contract Template" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <Label className="flex items-center gap-2 mb-2">
          <Layout className="w-4 h-4" />
          Template Type
        </Label>
        <Select value={data.templateId} onValueChange={(value) => onChange({ ...data, templateId: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {templates.map(template => (
              <SelectItem key={template.id} value={template.id}>
                {template.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Separator />

      <div>
        <Label>Document Title</Label>
        <Input 
          className="mt-2"
          value={data.title}
          onChange={(e) => onChange({ ...data, title: e.target.value })}
          placeholder="Enter document title"
        />
      </div>

      <div>
        <Label>Author / Department</Label>
        <Input 
          className="mt-2"
          value={data.author}
          onChange={(e) => onChange({ ...data, author: e.target.value })}
          placeholder="Enter author or department name"
        />
      </div>

      <div>
        <Label>Content</Label>
        <Textarea 
          className="mt-2 min-h-[300px] font-mono text-sm"
          value={data.content}
          onChange={(e) => onChange({ ...data, content: e.target.value })}
          placeholder="Enter your document content..."
        />
        <p className="text-xs text-muted-foreground mt-2">
          {data.content.split(' ').length} words • {data.content.length} characters
        </p>
      </div>
    </div>
  );
}

// PowerPoint Editor
function PowerPointEditor({ data, onChange }: { data: PowerPointTemplateData; onChange: (data: PowerPointTemplateData) => void }) {
  const addSlide = () => {
    onChange({
      ...data,
      slides: [...data.slides, { title: "New Slide", content: "Add your content here" }]
    });
  };

  const removeSlide = (index: number) => {
    onChange({
      ...data,
      slides: data.slides.filter((_, i) => i !== index)
    });
  };

  const updateSlide = (index: number, field: 'title' | 'content', value: string) => {
    const newSlides = [...data.slides];
    newSlides[index][field] = value;
    onChange({ ...data, slides: newSlides });
  };

  return (
    <div className="space-y-6">
      <div>
        <Label>Presentation Title</Label>
        <Input 
          className="mt-2"
          value={data.title}
          onChange={(e) => onChange({ ...data, title: e.target.value })}
        />
      </div>

      <div>
        <Label>Subtitle</Label>
        <Input 
          className="mt-2"
          value={data.subtitle}
          onChange={(e) => onChange({ ...data, subtitle: e.target.value })}
        />
      </div>

      <Separator />

      <div>
        <div className="flex items-center justify-between mb-3">
          <Label>Slides ({data.slides.length})</Label>
          <Button onClick={addSlide} size="sm" variant="outline" className="gap-2">
            <Plus className="w-4 h-4" />
            Add Slide
          </Button>
        </div>
        
        <div className="space-y-4">
          {data.slides.map((slide, index) => (
            <Card key={index} className="p-4 relative">
              <div className="absolute top-2 right-2">
                <Button 
                  onClick={() => removeSlide(index)} 
                  size="sm" 
                  variant="ghost"
                  disabled={data.slides.length === 1}
                >
                  <Minus className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="space-y-3 pr-10">
                <div>
                  <Label className="text-xs">Slide {index + 1} Title</Label>
                  <Input 
                    className="mt-1"
                    value={slide.title}
                    onChange={(e) => updateSlide(index, 'title', e.target.value)}
                    placeholder="Slide title"
                  />
                </div>
                <div>
                  <Label className="text-xs">Content</Label>
                  <Textarea 
                    value={slide.content}
                    onChange={(e) => updateSlide(index, 'content', e.target.value)}
                    placeholder="Slide content"
                    rows={3}
                    className="mt-1"
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

// Email Editor
function EmailEditor({ data, onChange }: { data: EmailTemplateData; onChange: (data: EmailTemplateData) => void }) {
  return (
    <div className="space-y-6">
      <div>
        <Label>Subject Line</Label>
        <Input 
          className="mt-2"
          value={data.subject}
          onChange={(e) => onChange({ ...data, subject: e.target.value })}
        />
      </div>

      <div>
        <Label>Preheader Text</Label>
        <Input 
          className="mt-2"
          value={data.preheader}
          onChange={(e) => onChange({ ...data, preheader: e.target.value })}
          placeholder="Brief preview text"
        />
      </div>

      <Separator />

      <div>
        <Label>Email Heading</Label>
        <Input 
          className="mt-2"
          value={data.heading}
          onChange={(e) => onChange({ ...data, heading: e.target.value })}
        />
      </div>

      <div>
        <Label>Body Content</Label>
        <Textarea 
          className="mt-2 min-h-[200px]"
          value={data.bodyContent}
          onChange={(e) => onChange({ ...data, bodyContent: e.target.value })}
        />
      </div>

      <Separator />

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>CTA Button Text</Label>
          <Input 
            className="mt-2"
            value={data.ctaText}
            onChange={(e) => onChange({ ...data, ctaText: e.target.value })}
            placeholder="Optional"
          />
        </div>
        <div>
          <Label>CTA URL</Label>
          <Input 
            className="mt-2"
            value={data.ctaUrl}
            onChange={(e) => onChange({ ...data, ctaUrl: e.target.value })}
            placeholder="https://..."
          />
        </div>
      </div>
    </div>
  );
}

// Excel Editor
function ExcelEditor({ data, onChange }: { data: ExcelTemplateData; onChange: (data: ExcelTemplateData) => void }) {
  const addRow = () => {
    onChange({
      ...data,
      data: [...data.data, Array(data.headers.length).fill("")]
    });
  };

  const addColumn = () => {
    onChange({
      ...data,
      headers: [...data.headers, "New Column"],
      data: data.data.map(row => [...row, ""])
    });
  };

  const updateHeader = (index: number, value: string) => {
    const newHeaders = [...data.headers];
    newHeaders[index] = value;
    onChange({ ...data, headers: newHeaders });
  };

  const updateCell = (rowIndex: number, colIndex: number, value: string) => {
    const newData = [...data.data];
    newData[rowIndex][colIndex] = value;
    onChange({ ...data, data: newData });
  };

  return (
    <div className="space-y-6">
      <div>
        <Label>Table Name</Label>
        <Input 
          className="mt-2"
          value={data.tableName}
          onChange={(e) => onChange({ ...data, tableName: e.target.value })}
        />
      </div>

      <Separator />

      <div>
        <div className="flex items-center justify-between mb-3">
          <Label>Table Data</Label>
          <div className="flex gap-2">
            <Button onClick={addRow} size="sm" variant="outline" className="gap-2">
              <Plus className="w-4 h-4" />
              Row
            </Button>
            <Button onClick={addColumn} size="sm" variant="outline" className="gap-2">
              <Plus className="w-4 h-4" />
              Column
            </Button>
          </div>
        </div>

        <div className="border rounded-lg overflow-auto max-h-[400px]">
          <table className="w-full text-sm">
            <thead className="sticky top-0 z-10" style={{ background: 'var(--tassir-navy)' }}>
              <tr>
                {data.headers.map((header, index) => (
                  <th key={index} className="p-2 text-left text-white">
                    <Input 
                      value={header}
                      onChange={(e) => updateHeader(index, e.target.value)}
                      className="h-8 text-xs bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.data.map((row, rowIndex) => (
                <tr key={rowIndex} className={rowIndex % 2 === 0 ? 'bg-[#F7F9FF]' : 'bg-white'}>
                  {row.map((cell, colIndex) => (
                    <td key={colIndex} className="p-2">
                      <Input 
                        value={cell}
                        onChange={(e) => updateCell(rowIndex, colIndex, e.target.value)}
                        className="h-8 text-xs"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Style Editor
function StyleEditor({ templateType }: { templateType: TemplateType }) {
  return (
    <div className="space-y-6 max-w-2xl">
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Palette className="w-5 h-5" style={{ color: 'var(--tassir-purple)' }} />
          <h3 className="font-semibold">Brand Colors</h3>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          <div>
            <Label className="text-xs mb-2 block">Navy</Label>
            <div className="w-full h-16 rounded-lg border-2" style={{ background: '#0F1D4A', borderColor: 'var(--tassir-glass-border)' }}></div>
            <p className="text-xs text-center mt-1 font-mono">#0F1D4A</p>
          </div>
          <div>
            <Label className="text-xs mb-2 block">Orange</Label>
            <div className="w-full h-16 rounded-lg border-2" style={{ background: '#FF8329', borderColor: 'var(--tassir-glass-border)' }}></div>
            <p className="text-xs text-center mt-1 font-mono">#FF8329</p>
          </div>
          <div>
            <Label className="text-xs mb-2 block">AI Purple</Label>
            <div className="w-full h-16 rounded-lg border-2" style={{ background: '#4200A6', borderColor: 'var(--tassir-glass-border)' }}></div>
            <p className="text-xs text-center mt-1 font-mono">#4200A6</p>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Type className="w-5 h-5" style={{ color: 'var(--tassir-purple)' }} />
          <h3 className="font-semibold">Typography</h3>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-[#F7F9FF] rounded-lg">
            <span className="text-sm">Font Family</span>
            <span className="text-sm font-mono">Calibri, Arial, sans-serif</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-[#F7F9FF] rounded-lg">
            <span className="text-sm">Base Size</span>
            <span className="text-sm font-mono">11pt</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-[#F7F9FF] rounded-lg">
            <span className="text-sm">Line Height</span>
            <span className="text-sm font-mono">1.6</span>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="w-5 h-5" style={{ color: 'var(--tassir-purple)' }} />
          <h3 className="font-semibold">WCAG 2.1 AA Compliant</h3>
        </div>
        <p className="text-sm text-muted-foreground">
          All color combinations meet accessibility standards for government and enterprise use.
        </p>
      </Card>
    </div>
  );
}

// Settings Editor
function SettingsEditor({ templateType }: { templateType: TemplateType }) {
  return (
    <div className="space-y-6 max-w-2xl">
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Settings className="w-5 h-5" style={{ color: 'var(--tassir-purple)' }} />
          <h3 className="font-semibold">Export Settings</h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Page Size</Label>
              <p className="text-xs text-muted-foreground">Standard letter (8.5" x 11")</p>
            </div>
            <Badge>A4 / Letter</Badge>
          </div>
          
          <Separator />
          
          <div className="flex items-center justify-between">
            <div>
              <Label>Margins</Label>
              <p className="text-xs text-muted-foreground">2.54cm (1 inch) all sides</p>
            </div>
            <Badge>Standard</Badge>
          </div>
          
          <Separator />
          
          <div className="flex items-center justify-between">
            <div>
              <Label>Format</Label>
              <p className="text-xs text-muted-foreground">Microsoft Office compatible</p>
            </div>
            <Badge variant="secondary">HTML</Badge>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Code className="w-5 h-5" style={{ color: 'var(--tassir-purple)' }} />
          <h3 className="font-semibold">Advanced Options</h3>
        </div>
        
        <div className="space-y-3">
          <Button variant="outline" className="w-full justify-start gap-2">
            <Download className="w-4 h-4" />
            Export as HTML
          </Button>
          <Button variant="outline" className="w-full justify-start gap-2">
            <Copy className="w-4 h-4" />
            Copy to Clipboard
          </Button>
          <Button variant="outline" className="w-full justify-start gap-2">
            <Code className="w-4 h-4" />
            View Source Code
          </Button>
        </div>
      </Card>
    </div>
  );
}

// Export Editor
function ExportEditor({ templateType, data }: { templateType: TemplateType; data: TemplateData }) {
  const handleExport = () => {
    let content: string;
    let filename: string;

    switch (templateType) {
      case "word":
        content = generateWordHTML(data as WordTemplateData);
        filename = "document.html";
        break;
      case "powerpoint":
        content = generatePowerPointHTML(data as PowerPointTemplateData);
        filename = "presentation.html";
        break;
      case "email":
        content = generateEmailHTML(data as EmailTemplateData);
        filename = "email.html";
        break;
      case "excel":
        content = generateExcelHTML(data as ExcelTemplateData);
        filename = "table.html";
        break;
    }

    const blob = new Blob([content], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const generateWordHTML = (data: WordTemplateData) => {
    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${data.title}</title>
  <style>
    body {
      font-family: 'Calibri', 'Arial', sans-serif;
      font-size: 11pt;
      line-height: 1.6;
      color: #0F1D4A;
      background: #FFFFFF;
      max-width: 21cm;
      margin: 0 auto;
      padding: 2.54cm;
    }
    .header {
      border-bottom: 3px solid ${data.style?.primaryColor || '#0F1D4A'};
      padding-bottom: 20px;
      margin-bottom: 30px;
    }
    .logo-area {
      background: linear-gradient(135deg, ${data.style?.primaryColor || '#0F1D4A'} 0%, #1a2d6b 100%);
      color: white;
      padding: 20px;
      margin-bottom: 20px;
      border-radius: 4px;
    }
    .title {
      font-size: 24pt;
      font-weight: bold;
      color: ${data.style?.primaryColor || '#0F1D4A'};
      margin: 0 0 10px 0;
    }
    .accent-bar {
      width: 60px;
      height: 4px;
      background: ${data.style?.accentColor || '#FF8329'};
      margin: 15px 0;
    }
    .content {
      margin: 30px 0;
      text-align: justify;
    }
  </style>
</head>
<body>
  <div class="logo-area">
    <div style="font-size: 20pt; font-weight: bold;">TASSIR</div>
    <div style="font-size: 10pt; opacity: 0.9;">Government Document System</div>
  </div>
  
  <div class="header">
    <div class="title">${data.title}</div>
    <div class="accent-bar"></div>
    <div class="meta">Author: ${data.author}</div>
    <div class="meta">Date: ${new Date().toLocaleDateString()}</div>
  </div>
  
  <div class="content">
    ${data.content.split('\n').map(p => `<p>${p}</p>`).join('\n')}
  </div>
</body>
</html>`;
  };

  const generatePowerPointHTML = (data: PowerPointTemplateData) => {
    return `
      <div style="max-width: 800px; margin: 0 auto; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 20px rgba(15, 29, 74, 0.1);">
        <div style="background: linear-gradient(135deg, ${data.style?.primaryColor || '#0F1D4A'} 0%, ${data.style?.secondaryColor || '#FF8329'} 100%); color: white; padding: 40px; text-align: center;">
          <div style="font-size: 32px; font-weight: bold; margin-bottom: 10px;">TASSIR</div>
          <div style="font-size: 12px; opacity: 0.9;">Government Communication System</div>
        </div>
        
        <div style="padding: 40px;">
          <h1 style="font-size: 24px; font-weight: bold; color: ${data.style?.primaryColor || '#0F1D4A'}; margin: 0 0 20px 0;">${data.title}</h1>
          <div style="width: 60px; height: 4px; background: ${data.style?.secondaryColor || '#FF8329'}; margin: 0 0 25px 0;"></div>
          
          <div style="font-size: 16px; line-height: 1.6; color: #333; margin-bottom: 30px;">
            ${data.slides.map(slide => `<p style="margin: 0 0 15px 0;"><strong>${slide.title}</strong>: ${slide.content}</p>`).join('')}
          </div>
        </div>
        
        <div style="background: #F7F9FF; padding: 30px; text-align: center; font-size: 13px; color: #666; border-top: 1px solid #e5e5e5;">
          <div>This is an official communication from the Tassir System</div>
          <div style="margin-top: 15px; font-size: 12px; color: #999;">© ${new Date().getFullYear()} Tassir. All rights reserved.</div>
        </div>
      </div>
    `;
  };

  const generateEmailHTML = (data: EmailTemplateData) => {
    return `
      <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 20px rgba(15, 29, 74, 0.1);">
        <div style="background: linear-gradient(135deg, ${data.style?.headerBg || '#0F1D4A'} 0%, #1a2d6b 100%); color: white; padding: 40px; text-align: center;">
          <div style="font-size: 32px; font-weight: bold; margin-bottom: 10px;">TASSIR</div>
          <div style="font-size: 12px; opacity: 0.9;">Government Communication System</div>
        </div>
        
        <div style="padding: 40px;">
          <h1 style="font-size: 24px; font-weight: bold; color: ${data.style?.headerBg || '#0F1D4A'}; margin: 0 0 20px 0;">${data.heading}</h1>
          <div style="width: 60px; height: 4px; background: ${data.style?.accentColor || '#FF8329'}; margin: 0 0 25px 0;"></div>
          
          <div style="font-size: 16px; line-height: 1.6; color: #333; margin-bottom: 30px;">
            ${data.bodyContent.split('\n').map(p => `<p style="margin: 0 0 15px 0;">${p}</p>`).join('')}
          </div>
          
          ${data.ctaText ? `
            <div style="text-align: center; margin: 35px 0;">
              <a href="${data.ctaUrl}" style="display: inline-block; padding: 14px 32px; background: ${data.style?.accentColor || '#FF8329'}; color: white; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">${data.ctaText}</a>
            </div>
          ` : ''}
        </div>
        
        <div style="background: #F7F9FF; padding: 30px; text-align: center; font-size: 13px; color: #666; border-top: 1px solid #e5e5e5;">
          <div>This is an official communication from the Tassir System</div>
          <div style="margin-top: 15px; font-size: 12px; color: #999;">© ${new Date().getFullYear()} Tassir. All rights reserved.</div>
        </div>
      </div>
    `;
  };

  const generateExcelHTML = (data: ExcelTemplateData) => {
    return `
      <div style="max-width: 800px; margin: 0 auto; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 20px rgba(15, 29, 74, 0.1);">
        <div style="background: linear-gradient(135deg, ${data.style?.headerBg || '#0F1D4A'} 0%, #1a2d6b 100%); color: white; padding: 40px; text-align: center;">
          <div style="font-size: 32px; font-weight: bold; margin-bottom: 10px;">TASSIR</div>
          <div style="font-size: 12px; opacity: 0.9;">Government Communication System</div>
        </div>
        
        <div style="padding: 40px;">
          <h1 style="font-size: 24px; font-weight: bold; color: ${data.style?.headerBg || '#0F1D4A'}; margin: 0 0 20px 0;">${data.tableName}</h1>
          <div style="width: 60px; height: 4px; background: ${data.style?.headerBg || '#FF8329'}; margin: 0 0 25px 0;"></div>
          
          <div style="font-size: 16px; line-height: 1.6; color: #333; margin-bottom: 30px;">
            <table style="width: 100%; border-collapse: collapse;">
              <thead>
                <tr>
                  ${data.headers.map(header => `<th style="background: ${data.style?.headerBg || '#0F1D4A'}; color: white; padding: 10px; text-align: left; border: 1px solid #ddd;">${header}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${data.data.map(row => `
                  <tr>
                    ${row.map(cell => `<td style="padding: 10px; text-align: left; border: 1px solid #ddd;">${cell}</td>`).join('')}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
        
        <div style="background: #F7F9FF; padding: 30px; text-align: center; font-size: 13px; color: #666; border-top: 1px solid #e5e5e5;">
          <div>This is an official communication from the Tassir System</div>
          <div style="margin-top: 15px; font-size: 12px; color: #999;">© ${new Date().getFullYear()} Tassir. All rights reserved.</div>
        </div>
      </div>
    `;
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Share2 className="w-5 h-5" style={{ color: 'var(--tassir-purple)' }} />
          <h3 className="font-semibold">Export Template</h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Format</Label>
              <p className="text-xs text-muted-foreground">HTML</p>
            </div>
            <Badge variant="secondary">HTML</Badge>
          </div>
          
          <Separator />
          
          <div className="flex items-center justify-between">
            <div>
              <Label>File Name</Label>
              <p className="text-xs text-muted-foreground">Based on template type</p>
            </div>
            <Badge>Auto-generated</Badge>
          </div>
          
          <Separator />
          
          <div className="flex items-center justify-between">
            <div>
              <Label>Content</Label>
              <p className="text-xs text-muted-foreground">Template data</p>
            </div>
            <Badge>Template Data</Badge>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Code className="w-5 h-5" style={{ color: 'var(--tassir-purple)' }} />
          <h3 className="font-semibold">Advanced Options</h3>
        </div>
        
        <div className="space-y-3">
          <Button variant="outline" className="w-full justify-start gap-2" onClick={handleExport}>
            <Download className="w-4 h-4" />
            Export as HTML
          </Button>
          <Button variant="outline" className="w-full justify-start gap-2">
            <Copy className="w-4 h-4" />
            Copy to Clipboard
          </Button>
          <Button variant="outline" className="w-full justify-start gap-2">
            <Code className="w-4 h-4" />
            View Source Code
          </Button>
        </div>
      </Card>
    </div>
  );
}

// Preview Components
function WordPreview({ data }: { data: WordTemplateData }) {
  const generateHTML = () => {
    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${data.title}</title>
  <style>
    body {
      font-family: 'Calibri', 'Arial', sans-serif;
      font-size: 11pt;
      line-height: 1.6;
      color: #0F1D4A;
      background: #FFFFFF;
      max-width: 21cm;
      margin: 0 auto;
      padding: 2.54cm;
    }
    .header {
      border-bottom: 3px solid ${data.style?.primaryColor || '#0F1D4A'};
      padding-bottom: 20px;
      margin-bottom: 30px;
    }
    .logo-area {
      background: linear-gradient(135deg, ${data.style?.primaryColor || '#0F1D4A'} 0%, #1a2d6b 100%);
      color: white;
      padding: 20px;
      margin-bottom: 20px;
      border-radius: 4px;
    }
    .title {
      font-size: 24pt;
      font-weight: bold;
      color: ${data.style?.primaryColor || '#0F1D4A'};
      margin: 0 0 10px 0;
    }
    .accent-bar {
      width: 60px;
      height: 4px;
      background: ${data.style?.accentColor || '#FF8329'};
      margin: 15px 0;
    }
    .content {
      margin: 30px 0;
      text-align: justify;
    }
  </style>
</head>
<body>
  <div class="logo-area">
    <div style="font-size: 20pt; font-weight: bold;">TASSIR</div>
    <div style="font-size: 10pt; opacity: 0.9;">Government Document System</div>
  </div>
  
  <div class="header">
    <div class="title">${data.title}</div>
    <div class="accent-bar"></div>
    <div class="meta">Author: ${data.author}</div>
    <div class="meta">Date: ${new Date().toLocaleDateString()}</div>
  </div>
  
  <div class="content">
    ${data.content.split('\n').map(p => `<p>${p}</p>`).join('\n')}
  </div>
</body>
</html>`;
  };

  return (
    <Card className="p-6 bg-white shadow-lg">
      <div dangerouslySetInnerHTML={{ __html: generateHTML() }} />
    </Card>
  );
}

function PowerPointPreview({ data }: { data: PowerPointTemplateData }) {
  return (
    <div className="space-y-4">
      {/* Title Slide */}
      <Card className="aspect-video bg-gradient-to-br p-8 flex flex-col items-center justify-center text-center text-white" style={{ background: `linear-gradient(135deg, ${data.style?.primaryColor || '#0F1D4A'} 0%, ${data.style?.secondaryColor || '#FF8329'} 100%)` }}>
        <h1 className="text-3xl font-bold mb-4">{data.title}</h1>
        <h2 className="text-xl opacity-90">{data.subtitle}</h2>
      </Card>
      
      {/* Content Slides */}
      {data.slides.slice(0, 2).map((slide, index) => (
        <Card key={index} className="aspect-video bg-white p-8">
          <div className="h-full flex flex-col">
            <div className="pb-4 border-b-4 mb-6" style={{ borderColor: data.style?.primaryColor || '#0F1D4A' }}>
              <h3 className="text-2xl font-bold" style={{ color: data.style?.primaryColor || '#0F1D4A' }}>{slide.title}</h3>
            </div>
            <p className="text-lg">{slide.content}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}

function EmailPreview({ data }: { data: EmailTemplateData }) {
  const generateHTML = () => {
    return `
      <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 20px rgba(15, 29, 74, 0.1);">
        <div style="background: linear-gradient(135deg, ${data.style?.headerBg || '#0F1D4A'} 0%, #1a2d6b 100%); color: white; padding: 40px; text-align: center;">
          <div style="font-size: 32px; font-weight: bold; margin-bottom: 10px;">TASSIR</div>
          <div style="font-size: 12px; opacity: 0.9;">Government Communication System</div>
        </div>
        
        <div style="padding: 40px;">
          <h1 style="font-size: 24px; font-weight: bold; color: ${data.style?.headerBg || '#0F1D4A'}; margin: 0 0 20px 0;">${data.heading}</h1>
          <div style="width: 60px; height: 4px; background: ${data.style?.accentColor || '#FF8329'}; margin: 0 0 25px 0;"></div>
          
          <div style="font-size: 16px; line-height: 1.6; color: #333; margin-bottom: 30px;">
            ${data.bodyContent.split('\n').map(p => `<p style="margin: 0 0 15px 0;">${p}</p>`).join('')}
          </div>
          
          ${data.ctaText ? `
            <div style="text-align: center; margin: 35px 0;">
              <a href="${data.ctaUrl}" style="display: inline-block; padding: 14px 32px; background: ${data.style?.accentColor || '#FF8329'}; color: white; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">${data.ctaText}</a>
            </div>
          ` : ''}
        </div>
        
        <div style="background: #F7F9FF; padding: 30px; text-align: center; font-size: 13px; color: #666; border-top: 1px solid #e5e5e5;">
          <div>This is an official communication from the Tassir System</div>
          <div style="margin-top: 15px; font-size: 12px; color: #999;">© ${new Date().getFullYear()} Tassir. All rights reserved.</div>
        </div>
      </div>
    `;
  };

  return (
    <div className="bg-[#F7F9FF] p-4 rounded-lg">
      <div dangerouslySetInnerHTML={{ __html: generateHTML() }} />
    </div>
  );
}

function ExcelPreview({ data }: { data: ExcelTemplateData }) {
  return (
    <Card className="p-6 bg-white shadow-lg overflow-auto">
      <div className="mb-4 p-4 rounded-lg" style={{ background: 'var(--tassir-navy)', color: 'white' }}>
        <h3 className="font-bold text-lg">TASSIR - {data.tableName}</h3>
        <p className="text-sm opacity-90">Generated: {new Date().toLocaleDateString()}</p>
      </div>
      
      <div className="overflow-auto border rounded-lg">
        <table className="w-full text-sm">
          <thead>
            <tr>
              {data.headers.map((header, index) => (
                <th key={index} className="p-3 text-left text-white font-bold" style={{ background: 'var(--tassir-navy)' }}>
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.data.map((row, rowIndex) => (
              <tr key={rowIndex} className={rowIndex % 2 === 0 ? 'bg-[#F7F9FF]' : 'bg-white'}>
                {row.map((cell, colIndex) => (
                  <td key={colIndex} className="p-3 border-b">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}