import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Card } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import { 
  FileText, 
  Presentation, 
  Mail, 
  Table, 
  Download, 
  Copy, 
  Eye,
  FileDown,
  CheckCircle2,
  Star,
  Clock,
  Filter,
  Search,
  Sparkles,
  Edit,
  Wand2,
  Plus,
  Save,
  Eye as EyeIcon,
  EyeOff,
  Code
} from "lucide-react";
import { toast } from "sonner";
import { TemplateEditorModal, TemplateType, TemplateData } from "../components/TemplateEditorModal";

// Simple showcase wrapper component
function TemplateSection({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`space-y-6 ${className}`}>
      <div>
        <h2 className="text-2xl font-semibold mb-2" style={{ color: 'var(--tassir-navy)' }}>{title}</h2>
      </div>
      {children}
    </section>
  );
}

// Fallback copy function that works without Clipboard API
function copyToClipboard(text: string): boolean {
  // Fallback method using textarea (more reliable across browsers)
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

export default function TemplatesPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<TemplateType>("word");

  const handleOpenBuilder = (type: TemplateType) => {
    setModalType(type);
    setModalOpen(true);
  };

  const handleSaveTemplate = (data: TemplateData) => {
    console.log("Template saved:", data);
    setModalOpen(false);
    toast.success("Template saved successfully! You can now export it.");
  };

  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <h1 className="mb-4">Document Templates</h1>
        <p className="text-lg opacity-80 max-w-3xl">
          Professional, reusable templates for Word documents, PowerPoint presentations, emails, and Excel spreadsheets. 
          All templates follow Tassir brand guidelines and are ready for government and enterprise use.
        </p>
      </div>

      {/* Quick Builder Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card 
          className="p-6 cursor-pointer hover:shadow-xl transition-all border-2 hover:border-[#0F1D4A] group"
          onClick={() => handleOpenBuilder("word")}
        >
          <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform" style={{ background: 'var(--tassir-navy)' }}>
            <Wand2 className="w-7 h-7 text-white" />
          </div>
          <h3 className="font-semibold text-lg mb-2">Build Word Template</h3>
          <p className="text-sm opacity-70 mb-4">Create custom Word documents with the advanced builder</p>
          <Badge className="gap-1" style={{ background: 'var(--tassir-purple)' }}>
            <Sparkles className="w-3 h-3" />
            Advanced Builder
          </Badge>
        </Card>

        <Card 
          className="p-6 cursor-pointer hover:shadow-xl transition-all border-2 hover:border-[#4200A6] group"
          onClick={() => handleOpenBuilder("powerpoint")}
        >
          <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform" style={{ background: 'var(--tassir-purple)' }}>
            <Wand2 className="w-7 h-7 text-white" />
          </div>
          <h3 className="font-semibold text-lg mb-2">Build PowerPoint</h3>
          <p className="text-sm opacity-70 mb-4">Design presentations with live preview</p>
          <Badge className="gap-1" style={{ background: 'var(--tassir-orange)' }}>
            <Sparkles className="w-3 h-3" />
            Advanced Builder
          </Badge>
        </Card>

        <Card 
          className="p-6 cursor-pointer hover:shadow-xl transition-all border-2 hover:border-[#FF8329] group"
          onClick={() => handleOpenBuilder("email")}
        >
          <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform" style={{ background: 'var(--tassir-orange)' }}>
            <Wand2 className="w-7 h-7 text-white" />
          </div>
          <h3 className="font-semibold text-lg mb-2">Build Email Template</h3>
          <p className="text-sm opacity-70 mb-4">Craft professional email templates</p>
          <Badge className="gap-1" style={{ background: 'var(--tassir-navy)' }}>
            <Sparkles className="w-3 h-3" />
            Advanced Builder
          </Badge>
        </Card>

        <Card 
          className="p-6 cursor-pointer hover:shadow-xl transition-all border-2 hover:border-[#0F1D4A] group"
          onClick={() => handleOpenBuilder("excel")}
        >
          <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform" style={{ background: 'linear-gradient(135deg, var(--tassir-navy) 0%, var(--tassir-purple) 100%)' }}>
            <Wand2 className="w-7 h-7 text-white" />
          </div>
          <h3 className="font-semibold text-lg mb-2">Build Excel Template</h3>
          <p className="text-sm opacity-70 mb-4">Create data-driven spreadsheets</p>
          <Badge className="gap-1" style={{ background: 'var(--tassir-purple)' }}>
            <Sparkles className="w-3 h-3" />
            Advanced Builder
          </Badge>
        </Card>
      </div>

      {/* Template Categories */}
      <Tabs defaultValue="builder" className="w-full">
        <TabsList className="grid w-full grid-cols-6 max-w-4xl">
          <TabsTrigger value="builder" className="gap-2">
            <Wand2 className="w-4 h-4" />
            Builder
          </TabsTrigger>
          <TabsTrigger value="word" className="gap-2">
            <FileText className="w-4 h-4" />
            Word
          </TabsTrigger>
          <TabsTrigger value="powerpoint" className="gap-2">
            <Presentation className="w-4 h-4" />
            PowerPoint
          </TabsTrigger>
          <TabsTrigger value="email" className="gap-2">
            <Mail className="w-4 h-4" />
            Email
          </TabsTrigger>
          <TabsTrigger value="excel" className="gap-2">
            <Table className="w-4 h-4" />
            Excel
          </TabsTrigger>
          <TabsTrigger value="saved" className="gap-2">
            <Star className="w-4 h-4" />
            Saved
          </TabsTrigger>
        </TabsList>

        <TabsContent value="builder" className="mt-8">
          <TemplateBuilder />
        </TabsContent>

        <TabsContent value="word" className="mt-8">
          <WordTemplates />
        </TabsContent>

        <TabsContent value="powerpoint" className="mt-8">
          <PowerPointTemplates />
        </TabsContent>

        <TabsContent value="email" className="mt-8">
          <EmailTemplates />
        </TabsContent>

        <TabsContent value="excel" className="mt-8">
          <ExcelTemplates />
        </TabsContent>

        <TabsContent value="saved" className="mt-8">
          <SavedTemplates onOpenBuilder={handleOpenBuilder} />
        </TabsContent>
      </Tabs>

      {/* Template Editor Modal */}
      <TemplateEditorModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        templateType={modalType}
        onSave={handleSaveTemplate}
      />
    </div>
  );
}

// Template Builder - Unified inline editor
function TemplateBuilder() {
  const [selectedType, setSelectedType] = useState<TemplateType>("word");
  const [showPreview, setShowPreview] = useState(true);
  
  // Word state
  const [wordTitle, setWordTitle] = useState("Quarterly Report - Q1 2026");
  const [wordAuthor, setWordAuthor] = useState("Department of Transportation");
  const [wordContent, setWordContent] = useState("This document outlines the key findings and recommendations for the first quarter of 2026.\n\nExecutive Summary:\nOur department has successfully completed 95% of scheduled projects while maintaining compliance with all federal regulations.");
  
  // PowerPoint state
  const [pptTitle, setPptTitle] = useState("Strategic Initiative Presentation");
  const [pptSubtitle, setPptSubtitle] = useState("Q1 2026 Overview");
  const [pptSlides, setPptSlides] = useState([
    { title: "Introduction", content: "Overview of strategic objectives and key initiatives" },
    { title: "Key Metrics", content: "Performance indicators showing 15% improvement over previous quarter" },
    { title: "Recommendations", content: "Proposed action items for Q2 implementation" },
  ]);
  
  // Email state
  const [emailSubject, setEmailSubject] = useState("Important Announcement: System Update");
  const [emailPreheader, setEmailPreheader] = useState("Scheduled maintenance on February 15th");
  const [emailHeading, setEmailHeading] = useState("System Maintenance Notice");
  const [emailBody, setEmailBody] = useState("We will be performing scheduled maintenance on our systems this weekend. Please plan accordingly and save your work before 6:00 PM on Friday.");
  const [emailCtaText, setEmailCtaText] = useState("View Details");
  const [emailCtaUrl, setEmailCtaUrl] = useState("https://example.gov/maintenance");
  
  // Excel state
  const [excelTableName, setExcelTableName] = useState("Budget Report FY2026");
  const [excelTemplate, setExcelTemplate] = useState("budget");
  
  const excelTemplates = {
    budget: {
      name: "Budget Tracker",
      headers: ["Category", "Q1", "Q2", "Q3", "Q4", "Total", "Variance"],
      data: [
        ["Personnel", "$250,000", "$250,000", "$260,000", "$260,000", "$1,020,000", "+2%"],
        ["Operations", "$150,000", "$145,000", "$150,000", "$155,000", "$600,000", "-1%"],
        ["Technology", "$80,000", "$85,000", "$90,000", "$95,000", "$350,000", "+5%"],
      ]
    },
    metrics: {
      name: "KPI Dashboard",
      headers: ["Metric", "Target", "Actual", "Status", "Trend", "Notes"],
      data: [
        ["Response Time", "< 24hrs", "18hrs", "On Track", "↑", "Improving"],
        ["Customer Satisfaction", "> 90%", "92%", "Exceeds", "↑", "Strong"],
      ]
    }
  };

  const currentExcelTemplate = excelTemplates[excelTemplate as keyof typeof excelTemplates];

  const generateWordHTML = () => {
    return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>${wordTitle}</title>
<style>body{font-family:'Calibri',Arial,sans-serif;font-size:11pt;line-height:1.6;color:#0F1D4A;max-width:21cm;margin:0 auto;padding:2.54cm}
.logo-area{background:linear-gradient(135deg,#0F1D4A 0%,#1a2d6b 100%);color:white;padding:20px;margin-bottom:20px;border-radius:4px}
.title{font-size:24pt;font-weight:bold;color:#0F1D4A;margin:0 0 10px}.accent-bar{width:60px;height:4px;background:#FF8329;margin:15px 0}
.meta{font-size:10pt;color:#666;margin:5px 0}.content{margin:30px 0;text-align:justify}</style>
</head><body>
<div class="logo-area"><div style="font-size:20pt;font-weight:bold">TASSIR</div>
<div style="font-size:10pt;opacity:0.9">Government Document System</div></div>
<div class="header"><div class="title">${wordTitle}</div><div class="accent-bar"></div>
<div class="meta">Author: ${wordAuthor}</div><div class="meta">Date: ${new Date().toLocaleDateString()}</div></div>
<div class="content">${wordContent.split('\n').map(p => `<p>${p}</p>`).join('')}</div>
</body></html>`;
  };

  const generatePPTHTML = () => {
    return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${pptTitle}</title>
<style>body{margin:0;padding:20px;font-family:Calibri,Arial;background:#f0f0f0}
.slide{width:960px;height:540px;margin:20px auto;background:white;box-shadow:0 10px 40px rgba(0,0,0,0.2);position:relative;overflow:hidden}
.title-slide{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;background:linear-gradient(135deg,#0F1D4A,#FF8329);color:white}
.title-slide h1{font-size:60pt;font-weight:bold;margin:0 0 30px}.title-slide h2{font-size:32pt;margin:0;opacity:0.9}
.slide-header{background:linear-gradient(135deg,#0F1D4A,#1a2d6b);color:white;padding:40px 60px}
.slide-content{padding:60px;font-size:20pt;line-height:1.6;color:#333}</style>
</head><body><div class="slide title-slide"><h1>${pptTitle}</h1><h2>${pptSubtitle}</h2></div>
${pptSlides.map(s => `<div class="slide"><div class="slide-header"><h2 style="margin:0;font-size:36pt">${s.title}</h2></div>
<div class="slide-content"><p>${s.content}</p></div></div>`).join('')}</body></html>`;
  };

  const generateEmailHTML = () => {
    return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${emailSubject}</title>
<style>body{margin:0;padding:0;font-family:Arial;background:#F7F9FF}
.email-container{max-width:600px;margin:40px auto;background:white;border-radius:8px;overflow:hidden;box-shadow:0 4px 20px rgba(15,29,74,0.1)}
.email-header{background:linear-gradient(135deg,#0F1D4A,#1a2d6b);color:white;padding:40px;text-align:center}
.logo{font-size:32px;font-weight:bold;margin-bottom:10px;letter-spacing:2px}
.email-body{padding:40px}.heading{font-size:24px;font-weight:bold;color:#0F1D4A;margin:0 0 20px}
.accent-bar{width:60px;height:4px;background:#FF8329;margin:0 0 25px}
.cta-button{display:inline-block;padding:14px 32px;background:#FF8329;color:white;text-decoration:none;border-radius:6px;font-weight:bold}</style>
</head><body><div class="email-container"><div class="email-header"><div class="logo">TASSIR</div></div>
<div class="email-body"><h1 class="heading">${emailHeading}</h1><div class="accent-bar"></div>
<div class="content">${emailBody.split('\n').map(p => `<p>${p}</p>`).join('')}</div>
${emailCtaText ? `<div style="text-align:center;margin:35px 0"><a href="${emailCtaUrl}" class="cta-button">${emailCtaText}</a></div>` : ''}
</div></div></body></html>`;
  };

  const generateExcelHTML = () => {
    return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${excelTableName}</title>
<style>body{font-family:Calibri,Arial;padding:30px;background:#f5f5f5}
.excel-header{background:#0F1D4A;color:white;padding:20px 30px;margin-bottom:20px;border-radius:6px 6px 0 0}
table{width:100%;border-collapse:collapse;background:white;box-shadow:0 2px 10px rgba(0,0,0,0.1)}
th{background:linear-gradient(135deg,#0F1D4A,#1a2d6b);color:white;padding:15px;text-align:left;font-weight:bold;border:1px solid #0F1D4A}
td{padding:12px 15px;border:1px solid #ddd;color:#333}tr:nth-child(even){background:#F7F9FF}</style>
</head><body><div class="excel-header"><div style="font-size:20pt;font-weight:bold">TASSIR - ${excelTableName}</div></div>
<table><thead><tr>${currentExcelTemplate.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
<tbody>${currentExcelTemplate.data.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
</table></body></html>`;
  };

  const downloadTemplate = () => {
    let html = "";
    let filename = "";
    let mimeType = "";

    switch (selectedType) {
      case "word":
        html = generateWordHTML();
        filename = `${wordTitle.replace(/[^a-z0-9]/gi, '_')}.doc`;
        mimeType = 'application/msword';
        break;
      case "powerpoint":
        html = generatePPTHTML();
        filename = `${pptTitle.replace(/[^a-z0-9]/gi, '_')}.ppt`;
        mimeType = 'application/vnd.ms-powerpoint';
        break;
      case "email":
        html = generateEmailHTML();
        filename = `${emailSubject.replace(/[^a-z0-9]/gi, '_')}.html`;
        mimeType = 'text/html';
        break;
      case "excel":
        html = generateExcelHTML();
        filename = `${excelTableName.replace(/[^a-z0-9]/gi, '_')}.xls`;
        mimeType = 'application/vnd.ms-excel';
        break;
    }

    const blob = new Blob([html], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success(`${selectedType.toUpperCase()} template downloaded successfully!`);
  };

  const copyCode = () => {
    let html = "";
    switch (selectedType) {
      case "word": html = generateWordHTML(); break;
      case "powerpoint": html = generatePPTHTML(); break;
      case "email": html = generateEmailHTML(); break;
      case "excel": html = generateExcelHTML(); break;
    }
    
    const success = copyToClipboard(html);
    if (success) {
      toast.success("Code copied to clipboard!");
    } else {
      toast.error("Failed to copy. Please try again.");
    }
  };

  const saveTemplate = () => {
    toast.success("Template saved to your library!");
  };

  const renderPreview = () => {
    let content = "";
    switch (selectedType) {
      case "word": content = generateWordHTML(); break;
      case "powerpoint": 
        content = `<div style="transform:scale(0.5);transform-origin:top left;width:200%">${generatePPTHTML()}</div>`;
        break;
      case "email": 
        return <iframe srcDoc={generateEmailHTML()} style={{ width: '100%', height: '700px', border: 'none', background: 'white', borderRadius: '8px' }} title="Preview" />;
      case "excel": content = generateExcelHTML(); break;
    }
    return <div dangerouslySetInnerHTML={{ __html: content }} />;
  };

  return (
    <TemplateSection title="Template Builder" className="space-y-6">
      {/* Type Selector */}
      <Card className="p-6 bg-gradient-to-br from-[#F7F9FF] to-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-semibold mb-2">Build Your Template</h3>
            <p className="text-sm text-muted-foreground">Select a template type and customize it with live preview</p>
          </div>
          <Badge className="gap-1" style={{ background: 'var(--tassir-purple)' }}>
            <Sparkles className="w-3 h-3" />
            Inline Editor
          </Badge>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {[
            { type: "word" as TemplateType, icon: FileText, label: "Word Document", color: "#0F1D4A" },
            { type: "powerpoint" as TemplateType, icon: Presentation, label: "PowerPoint", color: "#4200A6" },
            { type: "email" as TemplateType, icon: Mail, label: "Email", color: "#FF8329" },
            { type: "excel" as TemplateType, icon: Table, label: "Excel", color: "#0F1D4A" },
          ].map(item => (
            <Card
              key={item.type}
              className={`p-4 cursor-pointer transition-all border-2 ${
                selectedType === item.type ? 'border-[#0F1D4A] bg-[#F7F9FF] shadow-md' : 'hover:border-[#0F1D4A]'
              }`}
              onClick={() => setSelectedType(item.type)}
            >
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3" style={{ background: item.color }}>
                <item.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-sm font-semibold text-center">{item.label}</div>
            </Card>
          ))}
        </div>
      </Card>

      {/* Editor and Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Editor Panel */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Edit Content</h3>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={saveTemplate} className="gap-2">
                <Save className="w-4 h-4" />
                Save
              </Button>
              <Button size="sm" variant="outline" onClick={() => setShowPreview(!showPreview)} className="gap-2">
                {showPreview ? <EyeOff className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
              </Button>
            </div>
          </div>

          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
            {selectedType === "word" && (
              <>
                <div>
                  <Label>Document Title</Label>
                  <Input value={wordTitle} onChange={(e) => setWordTitle(e.target.value)} className="mt-2" />
                </div>
                <div>
                  <Label>Author / Department</Label>
                  <Input value={wordAuthor} onChange={(e) => setWordAuthor(e.target.value)} className="mt-2" />
                </div>
                <div>
                  <Label>Content</Label>
                  <Textarea value={wordContent} onChange={(e) => setWordContent(e.target.value)} className="mt-2 min-h-[300px]" />
                </div>
              </>
            )}

            {selectedType === "powerpoint" && (
              <>
                <div>
                  <Label>Presentation Title</Label>
                  <Input value={pptTitle} onChange={(e) => setPptTitle(e.target.value)} className="mt-2" />
                </div>
                <div>
                  <Label>Subtitle</Label>
                  <Input value={pptSubtitle} onChange={(e) => setPptSubtitle(e.target.value)} className="mt-2" />
                </div>
                <div>
                  <Label>Slides ({pptSlides.length})</Label>
                  <div className="space-y-3 mt-2">
                    {pptSlides.map((slide, index) => (
                      <Card key={index} className="p-3 bg-[#F7F9FF]">
                        <Input
                          value={slide.title}
                          onChange={(e) => {
                            const newSlides = [...pptSlides];
                            newSlides[index].title = e.target.value;
                            setPptSlides(newSlides);
                          }}
                          className="mb-2"
                          placeholder="Slide title"
                        />
                        <Textarea
                          value={slide.content}
                          onChange={(e) => {
                            const newSlides = [...pptSlides];
                            newSlides[index].content = e.target.value;
                            setPptSlides(newSlides);
                          }}
                          rows={2}
                          placeholder="Slide content"
                        />
                      </Card>
                    ))}
                  </div>
                  <Button
                    onClick={() => setPptSlides([...pptSlides, { title: "New Slide", content: "Add content..." }])}
                    variant="outline"
                    size="sm"
                    className="mt-3 w-full gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add Slide
                  </Button>
                </div>
              </>
            )}

            {selectedType === "email" && (
              <>
                <div>
                  <Label>Subject Line</Label>
                  <Input value={emailSubject} onChange={(e) => setEmailSubject(e.target.value)} className="mt-2" />
                </div>
                <div>
                  <Label>Preheader Text</Label>
                  <Input value={emailPreheader} onChange={(e) => setEmailPreheader(e.target.value)} className="mt-2" />
                </div>
                <div>
                  <Label>Email Heading</Label>
                  <Input value={emailHeading} onChange={(e) => setEmailHeading(e.target.value)} className="mt-2" />
                </div>
                <div>
                  <Label>Body Content</Label>
                  <Textarea value={emailBody} onChange={(e) => setEmailBody(e.target.value)} className="mt-2 min-h-[200px]" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>CTA Button</Label>
                    <Input value={emailCtaText} onChange={(e) => setEmailCtaText(e.target.value)} className="mt-2" placeholder="Optional" />
                  </div>
                  <div>
                    <Label>CTA URL</Label>
                    <Input value={emailCtaUrl} onChange={(e) => setEmailCtaUrl(e.target.value)} className="mt-2" placeholder="https://..." />
                  </div>
                </div>
              </>
            )}

            {selectedType === "excel" && (
              <>
                <div>
                  <Label>Table Name</Label>
                  <Input value={excelTableName} onChange={(e) => setExcelTableName(e.target.value)} className="mt-2" />
                </div>
                <div>
                  <Label>Template Type</Label>
                  <Select value={excelTemplate} onValueChange={setExcelTemplate}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="budget">Budget Tracker</SelectItem>
                      <SelectItem value="metrics">KPI Dashboard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Card className="p-4 bg-[#F7F9FF]">
                  <h4 className="font-semibold mb-2 text-sm">Preview Info</h4>
                  <div className="text-xs space-y-1">
                    <div><strong>Columns:</strong> {currentExcelTemplate.headers.length}</div>
                    <div><strong>Rows:</strong> {currentExcelTemplate.data.length}</div>
                  </div>
                </Card>
              </>
            )}
          </div>

          <Separator className="my-6" />

          <div className="flex gap-3 flex-wrap">
            <Button onClick={downloadTemplate} className="gap-2">
              <Download className="w-4 h-4" />
              Download
            </Button>
            <Button onClick={copyCode} variant="outline" className="gap-2">
              <Copy className="w-4 h-4" />
              Copy Code
            </Button>
          </div>
        </Card>

        {/* Preview Panel */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Live Preview</h3>
            <Badge variant="outline" className="gap-1">
              <Eye className="w-3 h-3" />
              Real-time
            </Badge>
          </div>

          {showPreview ? (
            <div className="bg-white border rounded-lg overflow-auto max-h-[600px] p-4">
              {renderPreview()}
            </div>
          ) : (
            <div className="bg-gradient-to-br from-[#F7F9FF] to-white border-2 border-dashed rounded-lg p-12 text-center">
              <EyeOff className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <p className="text-sm text-muted-foreground">Preview hidden. Click the eye icon to show.</p>
            </div>
          )}
        </Card>
      </div>
    </TemplateSection>
  );
}

// Word Document Templates
function WordTemplates() {
  const [selectedTemplate, setSelectedTemplate] = useState("memo");
  const [title, setTitle] = useState("Quarterly Report - Q1 2026");
  const [author, setAuthor] = useState("Department of Transportation");
  const [content, setContent] = useState("This document outlines the key findings and recommendations...");
  const [showPreview, setShowPreview] = useState(false);

  const templates = [
    { id: "memo", name: "Official Memo", icon: FileText, description: "Internal communication and announcements", tags: ["Communication", "Official"] },
    { id: "report", name: "Executive Report", icon: FileText, description: "Comprehensive reports for leadership", tags: ["Report", "Executive"] },
    { id: "policy", name: "Policy Document", icon: FileText, description: "Official policies and procedures", tags: ["Policy", "Compliance"] },
    { id: "briefing", name: "Briefing Paper", icon: FileText, description: "Quick briefings and summaries", tags: ["Brief", "Summary"] },
    { id: "proposal", name: "Project Proposal", icon: FileText, description: "Funding and project proposals", tags: ["Proposal", "Planning"] },
    { id: "contract", name: "Contract Template", icon: FileText, description: "Legal agreements and contracts", tags: ["Legal", "Contract"] },
    { id: "minutes", name: "Meeting Minutes", icon: FileText, description: "Official meeting documentation", tags: ["Meeting", "Documentation"] },
    { id: "sop", name: "Standard Operating Procedure", icon: FileText, description: "SOPs and process documentation", tags: ["Process", "SOP"] },
  ];

  const generateWordHTML = () => {
    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${title}</title>
  <style>
    @page {
      size: A4;
      margin: 2.54cm;
    }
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
      border-bottom: 3px solid #0F1D4A;
      padding-bottom: 20px;
      margin-bottom: 30px;
    }
    .logo-area {
      background: linear-gradient(135deg, #0F1D4A 0%, #1a2d6b 100%);
      color: white;
      padding: 20px;
      margin-bottom: 20px;
      border-radius: 4px;
    }
    .title {
      font-size: 24pt;
      font-weight: bold;
      color: #0F1D4A;
      margin: 0 0 10px 0;
    }
    .meta {
      font-size: 10pt;
      color: #666;
      margin: 5px 0;
    }
    .content {
      margin: 30px 0;
      text-align: justify;
    }
    .footer {
      border-top: 2px solid #F7F9FF;
      padding-top: 20px;
      margin-top: 50px;
      font-size: 9pt;
      color: #666;
      text-align: center;
    }
    h1, h2, h3 {
      color: #0F1D4A;
      font-weight: bold;
    }
    h1 { font-size: 18pt; margin: 25px 0 15px 0; }
    h2 { font-size: 14pt; margin: 20px 0 12px 0; }
    h3 { font-size: 12pt; margin: 15px 0 10px 0; }
    .accent-bar {
      width: 60px;
      height: 4px;
      background: #FF8329;
      margin: 15px 0;
    }
  </style>
</head>
<body>
  <div class="logo-area">
    <div style="font-size: 20pt; font-weight: bold;">TASSIR</div>
    <div style="font-size: 10pt; opacity: 0.9;">Government Document System</div>
  </div>
  
  <div class="header">
    <div class="title">${title}</div>
    <div class="accent-bar"></div>
    <div class="meta">Author: ${author}</div>
    <div class="meta">Date: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
    <div class="meta">Document Type: ${templates.find(t => t.id === selectedTemplate)?.name || 'Official Document'}</div>
  </div>
  
  <div class="content">
    ${content.split('\n').map(p => `<p>${p}</p>`).join('\n    ')}
  </div>
  
  <div class="footer">
    <div>This document is generated using the Tassir Design System</div>
    <div style="margin-top: 5px;">© ${new Date().getFullYear()} - Confidential and Proprietary</div>
  </div>
</body>
</html>`;
  };

  const downloadWord = () => {
    const html = generateWordHTML();
    const blob = new Blob([html], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.replace(/[^a-z0-9]/gi, '_')}.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Word document downloaded successfully!");
  };

  const copyHTML = () => {
    const success = copyToClipboard(generateWordHTML());
    if (success) {
      toast.success("HTML code copied to clipboard!");
    } else {
      toast.error("Failed to copy to clipboard. Please try again.");
    }
  };

  return (
    <TemplateSection title="Word Document Templates" className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Template Builder */}
        <div className="space-y-6">
          <div>
            <Label>Template Type</Label>
            <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
              <SelectTrigger className="mt-2">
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

          <div>
            <Label>Document Title</Label>
            <Input 
              className="mt-2"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter document title"
            />
          </div>

          <div>
            <Label>Author / Department</Label>
            <Input 
              className="mt-2"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Enter author or department name"
            />
          </div>

          <div>
            <Label>Content</Label>
            <Textarea 
              className="mt-2 min-h-[200px]"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Enter your document content..."
            />
          </div>

          <div className="flex gap-3 flex-wrap">
            <Button onClick={downloadWord} className="gap-2">
              <Download className="w-4 h-4" />
              Download .DOC
            </Button>
            <Button variant="outline" onClick={() => setShowPreview(!showPreview)} className="gap-2">
              <Eye className="w-4 h-4" />
              {showPreview ? 'Hide' : 'Show'} Preview
            </Button>
            <Button variant="outline" onClick={copyHTML} className="gap-2">
              <Copy className="w-4 h-4" />
              Copy HTML
            </Button>
          </div>
        </div>

        {/* Preview */}
        <div>
          {showPreview ? (
            <Card className="p-6 bg-white shadow-lg overflow-auto max-h-[600px]">
              <div dangerouslySetInnerHTML={{ __html: generateWordHTML() }} />
            </Card>
          ) : (
            <Card className="p-8 bg-gradient-to-br from-[#F7F9FF] to-white border-2 border-dashed">
              <div className="text-center text-muted-foreground">
                <FileText className="w-16 h-16 mx-auto mb-4 opacity-30" />
                <p className="text-sm">Click "Show Preview" to see your document</p>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Pre-made Templates */}
      <div className="mt-12">
        <h3 className="text-xl font-semibold mb-4">Pre-made Templates</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {templates.map(template => (
            <Card 
              key={template.id}
              className={`p-6 cursor-pointer hover:shadow-lg transition-all ${
                selectedTemplate === template.id 
                  ? 'border-[#0F1D4A] border-2 bg-[#F7F9FF]' 
                  : 'hover:border-[#0F1D4A]'
              }`}
              onClick={() => setSelectedTemplate(template.id)}
            >
              <template.icon className="w-8 h-8 mb-3 text-[#0F1D4A]" />
              <h4 className="font-semibold mb-2">{template.name}</h4>
              <p className="text-sm opacity-70 mb-3">{template.description}</p>
              <div className="flex flex-wrap gap-2">
                {template.tags.map(tag => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </TemplateSection>
  );
}

// PowerPoint Templates
function PowerPointTemplates() {
  const [selectedTemplate, setSelectedTemplate] = useState("executive");
  const [presentationTitle, setPresentationTitle] = useState("Strategic Initiative Presentation");
  const [subtitle, setSubtitle] = useState("Q1 2026 Overview");
  const [slides, setSlides] = useState([
    { title: "Introduction", content: "Overview of strategic objectives" },
    { title: "Key Metrics", content: "Performance indicators and KPIs" },
    { title: "Recommendations", content: "Action items and next steps" },
  ]);
  const [showPreview, setShowPreview] = useState(false);

  const templates = [
    { id: "executive", name: "Executive Briefing", color: "#0F1D4A" },
    { id: "data", name: "Data Presentation", color: "#4200A6" },
    { id: "status", name: "Status Update", color: "#FF8329" },
    { id: "training", name: "Training Deck", color: "#0F1D4A" },
  ];

  const generatePowerPointHTML = () => {
    const templateColors = {
      executive: { primary: "#0F1D4A", secondary: "#FF8329" },
      data: { primary: "#4200A6", secondary: "#FF8329" },
      status: { primary: "#FF8329", secondary: "#0F1D4A" },
      training: { primary: "#0F1D4A", secondary: "#4200A6" },
    };
    
    const colors = templateColors[selectedTemplate as keyof typeof templateColors];

    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${presentationTitle}</title>
  <style>
    body {
      margin: 0;
      padding: 20px;
      font-family: 'Calibri', 'Arial', sans-serif;
      background: #f0f0f0;
    }
    .slide {
      width: 960px;
      height: 540px;
      margin: 20px auto;
      background: white;
      box-shadow: 0 10px 40px rgba(0,0,0,0.2);
      position: relative;
      page-break-after: always;
      overflow: hidden;
    }
    .slide-header {
      background: linear-gradient(135deg, ${colors.primary} 0%, ${colors.primary}dd 100%);
      color: white;
      padding: 40px 60px;
      min-height: 100px;
    }
    .slide-title {
      font-size: 48pt;
      font-weight: bold;
      margin: 0;
    }
    .slide-subtitle {
      font-size: 24pt;
      margin: 15px 0 0 0;
      opacity: 0.9;
    }
    .slide-content {
      padding: 60px;
      font-size: 20pt;
      line-height: 1.6;
      color: #333;
    }
    .slide-footer {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      padding: 20px 60px;
      background: ${colors.secondary};
      color: white;
      font-size: 14pt;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .accent-bar {
      width: 100px;
      height: 6px;
      background: ${colors.secondary};
      margin: 20px 0;
    }
    .title-slide {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      background: linear-gradient(135deg, ${colors.primary} 0%, ${colors.primary}cc 50%, ${colors.secondary} 100%);
      color: white;
    }
    .title-slide h1 {
      font-size: 60pt;
      font-weight: bold;
      margin: 0 0 30px 0;
    }
    .title-slide h2 {
      font-size: 32pt;
      margin: 0;
      opacity: 0.9;
    }
    .logo {
      position: absolute;
      top: 30px;
      right: 60px;
      font-size: 24pt;
      font-weight: bold;
      color: white;
    }
  </style>
</head>
<body>
  <!-- Title Slide -->
  <div class="slide title-slide">
    <div class="logo">TASSIR</div>
    <div>
      <h1>${presentationTitle}</h1>
      <h2>${subtitle}</h2>
      <div class="accent-bar" style="margin: 40px auto; background: white;"></div>
      <p style="font-size: 18pt; margin: 0;">${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
    </div>
  </div>

  ${slides.map((slide, index) => `
  <!-- Slide ${index + 2} -->
  <div class="slide">
    <div class="slide-header">
      <h2 style="margin: 0; font-size: 36pt;">${slide.title}</h2>
      <div class="accent-bar"></div>
    </div>
    <div class="slide-content">
      ${slide.content.split('\n').map(p => `<p style="margin: 0 0 20px 0;">${p}</p>`).join('\n      ')}
    </div>
    <div class="slide-footer">
      <span>${presentationTitle}</span>
      <span>Slide ${index + 2} of ${slides.length + 1}</span>
    </div>
  </div>
  `).join('\n\n')}
</body>
</html>`;
  };

  const downloadPowerPoint = () => {
    const html = generatePowerPointHTML();
    const blob = new Blob([html], { type: 'application/vnd.ms-powerpoint' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${presentationTitle.replace(/[^a-z0-9]/gi, '_')}.ppt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("PowerPoint presentation downloaded successfully!");
  };

  const addSlide = () => {
    setSlides([...slides, { title: "New Slide", content: "Add your content here" }]);
    toast.success("New slide added!");
  };

  return (
    <TemplateSection title="PowerPoint Templates" className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Template Builder */}
        <div className="space-y-6">
          <div>
            <Label>Template Style</Label>
            <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
              <SelectTrigger className="mt-2">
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

          <div>
            <Label>Presentation Title</Label>
            <Input 
              className="mt-2"
              value={presentationTitle}
              onChange={(e) => setPresentationTitle(e.target.value)}
            />
          </div>

          <div>
            <Label>Subtitle</Label>
            <Input 
              className="mt-2"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
            />
          </div>

          <div>
            <Label>Slides ({slides.length})</Label>
            <div className="mt-2 space-y-3 max-h-[300px] overflow-auto">
              {slides.map((slide, index) => (
                <Card key={index} className="p-4">
                  <Input 
                    className="mb-2"
                    value={slide.title}
                    onChange={(e) => {
                      const newSlides = [...slides];
                      newSlides[index].title = e.target.value;
                      setSlides(newSlides);
                    }}
                    placeholder="Slide title"
                  />
                  <Textarea 
                    value={slide.content}
                    onChange={(e) => {
                      const newSlides = [...slides];
                      newSlides[index].content = e.target.value;
                      setSlides(newSlides);
                    }}
                    placeholder="Slide content"
                    rows={2}
                  />
                </Card>
              ))}
            </div>
            <Button onClick={addSlide} variant="outline" className="mt-3 w-full">
              Add Slide
            </Button>
          </div>

          <div className="flex gap-3 flex-wrap">
            <Button onClick={downloadPowerPoint} className="gap-2">
              <Download className="w-4 h-4" />
              Download .PPT
            </Button>
            <Button variant="outline" onClick={() => setShowPreview(!showPreview)} className="gap-2">
              <Eye className="w-4 h-4" />
              {showPreview ? 'Hide' : 'Show'} Preview
            </Button>
          </div>
        </div>

        {/* Preview */}
        <div>
          {showPreview ? (
            <Card className="p-6 bg-white shadow-lg overflow-auto max-h-[600px]">
              <div style={{ transform: 'scale(0.5)', transformOrigin: 'top left', width: '200%' }}>
                <div dangerouslySetInnerHTML={{ __html: generatePowerPointHTML() }} />
              </div>
            </Card>
          ) : (
            <Card className="p-8 bg-gradient-to-br from-[#F7F9FF] to-white border-2 border-dashed">
              <div className="text-center text-muted-foreground">
                <Presentation className="w-16 h-16 mx-auto mb-4 opacity-30" />
                <p className="text-sm">Click "Show Preview" to see your presentation</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </TemplateSection>
  );
}

// Email Templates
function EmailTemplates() {
  const [selectedTemplate, setSelectedTemplate] = useState("announcement");
  const [subject, setSubject] = useState("Important Announcement: System Update");
  const [preheader, setPreheader] = useState("Scheduled maintenance on February 15th");
  const [heading, setHeading] = useState("System Maintenance Notice");
  const [bodyContent, setBodyContent] = useState("We will be performing scheduled maintenance on our systems. Please plan accordingly.");
  const [ctaText, setCtaText] = useState("View Details");
  const [ctaUrl, setCtaUrl] = useState("https://example.gov/maintenance");
  const [showPreview, setShowPreview] = useState(false);

  const templates = [
    { id: "announcement", name: "Announcement", icon: Mail },
    { id: "newsletter", name: "Newsletter", icon: Mail },
    { id: "alert", name: "Alert/Warning", icon: Mail },
    { id: "confirmation", name: "Confirmation", icon: CheckCircle2 },
  ];

  const generateEmailHTML = () => {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      font-family: 'Arial', 'Helvetica', sans-serif;
      background-color: #F7F9FF;
    }
    .email-container {
      max-width: 600px;
      margin: 40px auto;
      background: white;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(15, 29, 74, 0.1);
    }
    .email-header {
      background: linear-gradient(135deg, #0F1D4A 0%, #1a2d6b 100%);
      color: white;
      padding: 40px 40px 30px 40px;
      text-align: center;
    }
    .logo {
      font-size: 32px;
      font-weight: bold;
      margin-bottom: 10px;
      letter-spacing: 2px;
    }
    .tagline {
      font-size: 12px;
      opacity: 0.9;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .email-body {
      padding: 40px;
    }
    .heading {
      font-size: 24px;
      font-weight: bold;
      color: #0F1D4A;
      margin: 0 0 20px 0;
    }
    .accent-bar {
      width: 60px;
      height: 4px;
      background: #FF8329;
      margin: 0 0 25px 0;
    }
    .content {
      font-size: 16px;
      line-height: 1.6;
      color: #333;
      margin-bottom: 30px;
    }
    .cta-button {
      display: inline-block;
      padding: 14px 32px;
      background: #FF8329;
      color: white;
      text-decoration: none;
      border-radius: 6px;
      font-weight: bold;
      font-size: 16px;
      transition: background 0.3s;
    }
    .cta-button:hover {
      background: #e6741f;
    }
    .email-footer {
      background: #F7F9FF;
      padding: 30px 40px;
      text-align: center;
      font-size: 13px;
      color: #666;
      border-top: 1px solid #e5e5e5;
    }
    .footer-links {
      margin: 15px 0;
    }
    .footer-links a {
      color: #0F1D4A;
      text-decoration: none;
      margin: 0 10px;
    }
  </style>
</head>
<body>
  <div style="display: none; max-height: 0; overflow: hidden;">
    ${preheader}
  </div>
  
  <div class="email-container">
    <div class="email-header">
      <div class="logo">TASSIR</div>
      <div class="tagline">Government Communication System</div>
    </div>
    
    <div class="email-body">
      <h1 class="heading">${heading}</h1>
      <div class="accent-bar"></div>
      
      <div class="content">
        ${bodyContent.split('\n').map(p => `<p style="margin: 0 0 15px 0;">${p}</p>`).join('\n        ')}
      </div>
      
      ${ctaText ? `
      <div style="text-align: center; margin: 35px 0;">
        <a href="${ctaUrl}" class="cta-button">${ctaText}</a>
      </div>
      ` : ''}
    </div>
    
    <div class="email-footer">
      <div>This is an official communication from the Tassir System</div>
      <div class="footer-links">
        <a href="#">Unsubscribe</a> | 
        <a href="#">Privacy Policy</a> | 
        <a href="#">Contact Us</a>
      </div>
      <div style="margin-top: 15px; font-size: 12px; color: #999;">
        © ${new Date().getFullYear()} Tassir. All rights reserved.
      </div>
    </div>
  </div>
</body>
</html>`;
  };

  const downloadEmail = () => {
    const html = generateEmailHTML();
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${subject.replace(/[^a-z0-9]/gi, '_')}_email.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Email template downloaded successfully!");
  };

  const copyEmailHTML = () => {
    const success = copyToClipboard(generateEmailHTML());
    if (success) {
      toast.success("Email HTML copied to clipboard!");
    } else {
      toast.error("Failed to copy to clipboard. Please try again.");
    }
  };

  return (
    <TemplateSection title="Email Templates" className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Template Builder */}
        <div className="space-y-6">
          <div>
            <Label>Template Type</Label>
            <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
              <SelectTrigger className="mt-2">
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

          <div>
            <Label>Subject Line</Label>
            <Input 
              className="mt-2"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>

          <div>
            <Label>Preheader Text</Label>
            <Input 
              className="mt-2"
              value={preheader}
              onChange={(e) => setPreheader(e.target.value)}
              placeholder="Brief preview text"
            />
          </div>

          <div>
            <Label>Email Heading</Label>
            <Input 
              className="mt-2"
              value={heading}
              onChange={(e) => setHeading(e.target.value)}
            />
          </div>

          <div>
            <Label>Body Content</Label>
            <Textarea 
              className="mt-2 min-h-[150px]"
              value={bodyContent}
              onChange={(e) => setBodyContent(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>CTA Button Text</Label>
              <Input 
                className="mt-2"
                value={ctaText}
                onChange={(e) => setCtaText(e.target.value)}
                placeholder="Optional"
              />
            </div>
            <div>
              <Label>CTA URL</Label>
              <Input 
                className="mt-2"
                value={ctaUrl}
                onChange={(e) => setCtaUrl(e.target.value)}
                placeholder="https://..."
              />
            </div>
          </div>

          <div className="flex gap-3 flex-wrap">
            <Button onClick={downloadEmail} className="gap-2">
              <Download className="w-4 h-4" />
              Download HTML
            </Button>
            <Button variant="outline" onClick={() => setShowPreview(!showPreview)} className="gap-2">
              <Eye className="w-4 h-4" />
              {showPreview ? 'Hide' : 'Show'} Preview
            </Button>
            <Button variant="outline" onClick={copyEmailHTML} className="gap-2">
              <Copy className="w-4 h-4" />
              Copy HTML
            </Button>
          </div>
        </div>

        {/* Preview */}
        <div>
          {showPreview ? (
            <div className="bg-[#F7F9FF] p-4 rounded-lg overflow-auto max-h-[600px]">
              <iframe 
                srcDoc={generateEmailHTML()}
                style={{ 
                  width: '100%', 
                  height: '600px', 
                  border: 'none',
                  background: 'white',
                  borderRadius: '8px'
                }}
                title="Email Preview"
              />
            </div>
          ) : (
            <Card className="p-8 bg-gradient-to-br from-[#F7F9FF] to-white border-2 border-dashed">
              <div className="text-center text-muted-foreground">
                <Mail className="w-16 h-16 mx-auto mb-4 opacity-30" />
                <p className="text-sm">Click "Show Preview" to see your email</p>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Quick Templates */}
      <div className="mt-12">
        <h3 className="text-xl font-semibold mb-4">Quick Start Templates</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {templates.map(template => (
            <Card 
              key={template.id}
              className="p-6 cursor-pointer hover:shadow-lg transition-all hover:border-[#0F1D4A]"
              onClick={() => setSelectedTemplate(template.id)}
            >
              <template.icon className="w-8 h-8 mb-3 text-[#0F1D4A]" />
              <h4 className="font-semibold mb-2">{template.name}</h4>
              <p className="text-sm opacity-70">Ready-to-use {template.name.toLowerCase()} template</p>
            </Card>
          ))}
        </div>
      </div>
    </TemplateSection>
  );
}

// Excel Templates
function ExcelTemplates() {
  const [selectedTemplate, setSelectedTemplate] = useState("budget");
  const [tableName, setTableName] = useState("Budget Report FY2026");
  const [showPreview, setShowPreview] = useState(false);

  const templates = {
    budget: {
      name: "Budget Tracker",
      description: "Track quarterly budgets and spending",
      headers: ["Category", "Q1", "Q2", "Q3", "Q4", "Total", "Variance"],
      data: [
        ["Personnel", "$250,000", "$250,000", "$260,000", "$260,000", "$1,020,000", "+2%"],
        ["Operations", "$150,000", "$145,000", "$150,000", "$155,000", "$600,000", "-1%"],
        ["Technology", "$80,000", "$85,000", "$90,000", "$95,000", "$350,000", "+5%"],
        ["Facilities", "$120,000", "$120,000", "$125,000", "$125,000", "$490,000", "+1%"],
      ]
    },
    metrics: {
      name: "KPI Dashboard",
      description: "Monitor key performance indicators",
      headers: ["Metric", "Target", "Actual", "Status", "Trend", "Notes"],
      data: [
        ["Response Time", "< 24hrs", "18hrs", "On Track", "↑", "Improving"],
        ["Customer Satisfaction", "> 90%", "92%", "Exceeds", "↑", "Strong performance"],
        ["Processing Time", "< 5 days", "6 days", "At Risk", "→", "Needs attention"],
        ["Accuracy Rate", "> 98%", "99.2%", "Exceeds", "↑", "Excellent"],
      ]
    },
    inventory: {
      name: "Asset Inventory",
      description: "Track physical and digital assets",
      headers: ["Asset ID", "Description", "Location", "Condition", "Last Inspection", "Value"],
      data: [
        ["A-001", "Desktop Computer", "Building A, Room 101", "Good", "2026-01-15", "$1,200"],
        ["A-002", "Printer", "Building A, Room 105", "Fair", "2026-01-20", "$800"],
        ["A-003", "Server Rack", "Data Center", "Excellent", "2026-02-01", "$15,000"],
        ["A-004", "Network Switch", "Building B", "Good", "2026-01-25", "$2,500"],
      ]
    },
    schedule: {
      name: "Project Schedule",
      description: "Plan and track project timelines",
      headers: ["Task", "Owner", "Start Date", "End Date", "Status", "Progress"],
      data: [
        ["Requirements Analysis", "John Smith", "2026-02-01", "2026-02-15", "Completed", "100%"],
        ["Design Phase", "Sarah Jones", "2026-02-16", "2026-03-15", "In Progress", "60%"],
        ["Development", "Dev Team", "2026-03-01", "2026-05-01", "Not Started", "0%"],
        ["Testing", "QA Team", "2026-05-01", "2026-05-30", "Not Started", "0%"],
      ]
    },
    attendance: {
      name: "Attendance Tracker",
      description: "Employee attendance and leave management",
      headers: ["Employee", "Department", "Present", "Absent", "Leave", "Late", "Attendance %"],
      data: [
        ["Alice Johnson", "IT", "20", "1", "2", "1", "95%"],
        ["Bob Williams", "Finance", "22", "0", "1", "0", "100%"],
        ["Carol Davis", "HR", "21", "1", "1", "2", "91%"],
        ["David Brown", "Operations", "19", "2", "2", "1", "86%"],
      ]
    },
    expenses: {
      name: "Expense Report",
      description: "Track business expenses and reimbursements",
      headers: ["Date", "Description", "Category", "Amount", "Payment Method", "Status"],
      data: [
        ["2026-02-01", "Client Dinner", "Meals", "$125", "Corporate Card", "Approved"],
        ["2026-02-03", "Travel - NYC", "Transportation", "$450", "Personal Card", "Pending"],
        ["2026-02-05", "Office Supplies", "Materials", "$85", "Corporate Card", "Approved"],
        ["2026-02-06", "Conference Fee", "Training", "$500", "Personal Card", "Approved"],
      ]
    },
    contacts: {
      name: "Contact List",
      description: "Manage stakeholder contact information",
      headers: ["Name", "Title", "Organization", "Email", "Phone", "Category"],
      data: [
        ["Jane Smith", "Director", "Agency A", "jane.smith@agencya.gov", "(555) 123-4567", "Partner"],
        ["Michael Lee", "Manager", "Vendor Corp", "mlee@vendor.com", "(555) 234-5678", "Vendor"],
        ["Sarah Wilson", "Coordinator", "Agency B", "s.wilson@agencyb.gov", "(555) 345-6789", "Partner"],
        ["Tom Harris", "CEO", "Contractor Inc", "tharris@contractor.com", "(555) 456-7890", "Contractor"],
      ]
    },
    riskregister: {
      name: "Risk Register",
      description: "Identify and track project risks",
      headers: ["Risk ID", "Description", "Probability", "Impact", "Severity", "Mitigation"],
      data: [
        ["R-001", "Budget overrun", "Medium", "High", "High", "Monthly budget reviews"],
        ["R-002", "Resource shortage", "Low", "Medium", "Medium", "Cross-training staff"],
        ["R-003", "Technology failure", "Low", "High", "Medium", "Backup systems in place"],
        ["R-004", "Scope creep", "High", "Medium", "High", "Change control process"],
      ]
    }
  };

  const currentTemplate = templates[selectedTemplate as keyof typeof templates];

  const generateCSV = () => {
    const rows = [
      [tableName],
      [`Generated: ${new Date().toLocaleDateString()}`],
      [],
      currentTemplate.headers,
      ...currentTemplate.data
    ];
    
    return rows.map(row => row.join(',')).join('\n');
  };

  const generateExcelHTML = () => {
    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${tableName}</title>
  <style>
    body {
      font-family: 'Calibri', 'Arial', sans-serif;
      padding: 30px;
      background: #f5f5f5;
    }
    .excel-header {
      background: #0F1D4A;
      color: white;
      padding: 20px 30px;
      margin-bottom: 20px;
      border-radius: 6px 6px 0 0;
    }
    .excel-title {
      font-size: 20pt;
      font-weight: bold;
      margin: 0;
    }
    .excel-meta {
      font-size: 10pt;
      opacity: 0.9;
      margin-top: 5px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      background: white;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    th {
      background: linear-gradient(135deg, #0F1D4A 0%, #1a2d6b 100%);
      color: white;
      padding: 15px;
      text-align: left;
      font-weight: bold;
      border: 1px solid #0F1D4A;
    }
    td {
      padding: 12px 15px;
      border: 1px solid #ddd;
      color: #333;
    }
    tr:nth-child(even) {
      background-color: #F7F9FF;
    }
    tr:hover {
      background-color: #e8ecff;
    }
    .total-row {
      background: #FFF5ED !important;
      font-weight: bold;
    }
    .status-on-track { color: #22c55e; font-weight: bold; }
    .status-at-risk { color: #FF8329; font-weight: bold; }
    .status-exceeds { color: #0F1D4A; font-weight: bold; }
  </style>
</head>
<body>
  <div class="excel-header">
    <div class="excel-title">TASSIR - ${tableName}</div>
    <div class="excel-meta">Generated: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
  </div>
  
  <table>
    <thead>
      <tr>
        ${currentTemplate.headers.map(header => `<th>${header}</th>`).join('\n        ')}
      </tr>
    </thead>
    <tbody>
      ${currentTemplate.data.map(row => `
      <tr>
        ${row.map(cell => `<td>${cell}</td>`).join('\n        ')}
      </tr>`).join('\n      ')}
    </tbody>
  </table>
</body>
</html>`;
  };

  const downloadCSV = () => {
    const csv = generateCSV();
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${tableName.replace(/[^a-z0-9]/gi, '_')}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("CSV file downloaded successfully!");
  };

  const downloadExcel = () => {
    const html = generateExcelHTML();
    const blob = new Blob([html], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${tableName.replace(/[^a-z0-9]/gi, '_')}.xls`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Excel file downloaded successfully!");
  };

  const copyCSV = () => {
    const success = copyToClipboard(generateCSV());
    if (success) {
      toast.success("CSV data copied to clipboard!");
    } else {
      toast.error("Failed to copy to clipboard. Please try again.");
    }
  };

  return (
    <TemplateSection title="Excel & Spreadsheet Templates" className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Template Builder */}
        <div className="space-y-6">
          <div>
            <Label>Template Type</Label>
            <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(templates).map(([id, template]) => (
                  <SelectItem key={id} value={id}>
                    {template.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Table Name</Label>
            <Input 
              className="mt-2"
              value={tableName}
              onChange={(e) => setTableName(e.target.value)}
            />
          </div>

          <Card className="p-4 bg-[#F7F9FF]">
            <h4 className="font-semibold mb-3">Template Preview</h4>
            <div className="text-sm space-y-1">
              <div><strong>Columns:</strong> {currentTemplate.headers.length}</div>
              <div><strong>Rows:</strong> {currentTemplate.data.length}</div>
              <div><strong>Headers:</strong> {currentTemplate.headers.slice(0, 3).join(', ')}...</div>
            </div>
          </Card>

          <div className="flex gap-3 flex-wrap">
            <Button onClick={downloadExcel} className="gap-2">
              <Download className="w-4 h-4" />
              Download .XLS
            </Button>
            <Button onClick={downloadCSV} variant="outline" className="gap-2">
              <FileDown className="w-4 h-4" />
              Download .CSV
            </Button>
            <Button variant="outline" onClick={() => setShowPreview(!showPreview)} className="gap-2">
              <Eye className="w-4 h-4" />
              {showPreview ? 'Hide' : 'Show'} Preview
            </Button>
            <Button variant="outline" onClick={copyCSV} className="gap-2">
              <Copy className="w-4 h-4" />
              Copy CSV
            </Button>
          </div>
        </div>

        {/* Preview */}
        <div>
          {showPreview ? (
            <Card className="p-6 bg-white shadow-lg overflow-auto max-h-[600px]">
              <div dangerouslySetInnerHTML={{ __html: generateExcelHTML() }} />
            </Card>
          ) : (
            <Card className="p-8 bg-gradient-to-br from-[#F7F9FF] to-white border-2 border-dashed">
              <div className="text-center text-muted-foreground">
                <Table className="w-16 h-16 mx-auto mb-4 opacity-30" />
                <p className="text-sm">Click "Show Preview" to see your spreadsheet</p>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Template Gallery */}
      <div className="mt-12">
        <h3 className="text-xl font-semibold mb-4">Available Templates ({Object.keys(templates).length})</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(templates).map(([id, template]) => (
            <Card 
              key={id}
              className={`p-6 cursor-pointer hover:shadow-lg transition-all ${
                selectedTemplate === id 
                  ? 'border-[#0F1D4A] border-2 bg-[#F7F9FF]' 
                  : 'hover:border-[#0F1D4A]'
              }`}
              onClick={() => setSelectedTemplate(id)}
            >
              <Table className="w-8 h-8 mb-3 text-[#0F1D4A]" />
              <h4 className="font-semibold mb-2">{template.name}</h4>
              <p className="text-sm opacity-70 mb-2">{template.description}</p>
              <div className="text-xs opacity-60">
                {template.headers.length} columns • {template.data.length} rows
              </div>
            </Card>
          ))}
        </div>
      </div>
    </TemplateSection>
  );
}

// Saved Templates
function SavedTemplates({ onOpenBuilder }: { onOpenBuilder: (type: TemplateType) => void }) {
  interface SavedTemplate {
    type: TemplateType;
    title: string;
    author: string;
    content: string;
    date: string;
    tags: string[];
  }

  const [savedTemplates] = useState<SavedTemplate[]>([
    {
      type: "word",
      title: "Annual Report Template",
      author: "Department of Finance",
      content: "This document outlines the annual financial performance and key metrics...",
      date: new Date().toISOString(),
      tags: ["Finance", "Annual Report"]
    },
    {
      type: "powerpoint",
      title: "Project Presentation Template",
      author: "Project Management Team",
      content: "This presentation template includes slides for project overview, milestones, and risks...",
      date: new Date().toISOString(),
      tags: ["Project Management", "Presentation"]
    },
    {
      type: "email",
      title: "Meeting Reminder Template",
      author: "IT Support",
      content: "This email template is used to send reminders about upcoming meetings...",
      date: new Date().toISOString(),
      tags: ["Communication", "Email"]
    },
    {
      type: "excel",
      title: "Inventory Tracking Template",
      author: "Procurement Department",
      content: "This spreadsheet template helps track inventory levels and reorder points...",
      date: new Date().toISOString(),
      tags: ["Procurement", "Excel"]
    },
    {
      type: "word",
      title: "Policy Document Template",
      author: "Legal Department",
      content: "Standard template for creating official policy documents and procedures...",
      date: new Date().toISOString(),
      tags: ["Legal", "Policy"]
    },
    {
      type: "powerpoint",
      title: "Training Presentation",
      author: "HR Department",
      content: "Employee training presentation with onboarding slides and best practices...",
      date: new Date().toISOString(),
      tags: ["HR", "Training"]
    }
  ]);

  const getIcon = (type: TemplateType) => {
    switch (type) {
      case "word": return FileText;
      case "powerpoint": return Presentation;
      case "email": return Mail;
      case "excel": return Table;
    }
  };

  const getColor = (type: TemplateType) => {
    switch (type) {
      case "word": return "#0F1D4A";
      case "powerpoint": return "#4200A6";
      case "email": return "#FF8329";
      case "excel": return "#0F1D4A";
    }
  };

  return (
    <TemplateSection title="Saved Templates" className="space-y-8">
      <div className="flex items-center justify-between mb-6">
        <p className="text-muted-foreground">
          Your saved and favorite templates. Click to edit or use as a starting point.
        </p>
        <Badge variant="outline" className="gap-1">
          <Star className="w-3 h-3" />
          {savedTemplates.length} Templates
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {savedTemplates.map((template, index) => {
          const Icon = getIcon(template.type);
          const color = getColor(template.type);
          
          return (
            <Card 
              key={index}
              className="p-6 cursor-pointer hover:shadow-xl transition-all border-2 hover:border-[#0F1D4A] group"
              onClick={() => onOpenBuilder(template.type)}
            >
              <div className="flex items-start justify-between mb-4">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform"
                  style={{ background: color }}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <Badge variant="secondary" className="text-xs">
                  {template.type.toUpperCase()}
                </Badge>
              </div>
              
              <h4 className="font-semibold text-lg mb-2">{template.title}</h4>
              <p className="text-sm opacity-70 mb-3 line-clamp-2">{template.content}</p>
              
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                <Clock className="w-3 h-3" />
                <span>{new Date(template.date).toLocaleDateString()}</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {template.tags.map(tag => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t flex gap-2">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="flex-1 gap-2"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenBuilder(template.type);
                  }}
                >
                  <Edit className="w-3 h-3" />
                  Edit
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={(e) => {
                    e.stopPropagation();
                    toast.success("Template duplicated!");
                  }}
                >
                  <Copy className="w-3 h-3" />
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Empty State if no templates */}
      {savedTemplates.length === 0 && (
        <Card className="p-12 text-center">
          <Star className="w-16 h-16 mx-auto mb-4 opacity-30" />
          <h3 className="text-xl font-semibold mb-2">No Saved Templates</h3>
          <p className="text-muted-foreground mb-6">
            Start creating templates and save them here for quick access.
          </p>
          <Button className="gap-2">
            <Sparkles className="w-4 h-4" />
            Create Your First Template
          </Button>
        </Card>
      )}
    </TemplateSection>
  );
}