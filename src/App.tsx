/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  Store,
  LayoutDashboard,
  Sparkles,
  Package,
  TrendingUp,
  Palette,
  Megaphone,
  FileText,
  MessageSquare,
  Upload,
  Download,
  Search,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  DollarSign,
  ShoppingCart,
  Smartphone,
  Globe,
  Tag,
  ShieldCheck,
  RefreshCw,
  Send,
  Plus,
  Trash2,
  Edit,
  ExternalLink,
  HelpCircle,
  BarChart3,
  Layers
} from 'lucide-react';

interface Product {
  id: string;
  title: string;
  price: number;
  cost: number;
  stock: number;
  category: string;
  salesChannel: string;
  seoTitle?: string;
  metaDescription?: string;
  description?: string;
  tags?: string[];
}

interface ChannelSale {
  channel: string;
  revenue: number;
  orders: number;
  share: number;
  color: string;
}

const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    title: 'PulseBuds Pro Active Noise Canceling Earbuds',
    price: 129.99,
    cost: 38.00,
    stock: 142,
    category: 'Audio',
    salesChannel: 'Shopify Online Store',
    seoTitle: 'PulseBuds Pro Wireless ANC Earbuds | 40hr Battery',
    metaDescription: 'Experience immersive crystal clear sound with PulseBuds Pro. Active noise cancellation and waterproof IPX7 rating.',
    description: '<p>Engineered for audiophiles and active lifestyles. Features hybrid ANC and spatial audio.</p>',
    tags: ['wireless', 'earbuds', 'audio', 'anc', 'gadgets']
  },
  {
    id: 'prod-2',
    title: 'NovaGlow MagSafe 3-in-1 Charging Station',
    price: 79.99,
    cost: 22.50,
    stock: 18, // Low stock alert demo
    category: 'Power & Charging',
    salesChannel: 'TikTok Shop',
    seoTitle: 'NovaGlow 3-in-1 Fast Wireless Charger for Apple Devices',
    metaDescription: 'Declutter your desk with the sleek NovaGlow charging stand for iPhone, Apple Watch, and AirPods.',
    description: '<p>Fast 15W Qi wireless charging with sleek aluminum finish and LED ambient nightlight.</p>',
    tags: ['magsafe', 'charger', 'apple', 'desksetup']
  },
  {
    id: 'prod-3',
    title: 'ApexWatch Ultra Rugged Smartwatch',
    price: 249.99,
    cost: 85.00,
    stock: 64,
    category: 'Wearables',
    salesChannel: 'Amazon',
    seoTitle: 'ApexWatch Ultra Sports Smartwatch with GPS & ECG',
    metaDescription: 'Built for extreme outdoor adventures with dual-frequency GPS, sapphire glass, and 100m water resistance.',
    description: '<p>Aerospace-grade titanium case with up to 60 hours of battery in expedition mode.</p>',
    tags: ['smartwatch', 'fitness', 'gps', 'wearable']
  },
  {
    id: 'prod-4',
    title: 'CyberDeck Mechanical RGB Wireless Keyboard',
    price: 149.99,
    cost: 45.00,
    stock: 95,
    category: 'Accessories',
    salesChannel: 'Shopify Online Store',
    seoTitle: 'CyberDeck Hot-Swappable Mechanical Keyboard with RGB',
    metaDescription: 'Custom gasket-mounted mechanical keyboard with wireless tri-mode connectivity and custom switches.',
    description: '<p>Supreme typing acoustics, hot-swappable PCB, and vibrant per-key RGB lighting.</p>',
    tags: ['keyboard', 'gaming', 'rgb', 'desksetup']
  }
];

const CHANNEL_DATA: ChannelSale[] = [
  { channel: 'Shopify Online Store', revenue: 42850, orders: 412, share: 55, color: '#10b981' },
  { channel: 'TikTok Shop', revenue: 18400, orders: 245, share: 24, color: '#ec4899' },
  { channel: 'Amazon Marketplace', revenue: 11200, orders: 128, share: 15, color: '#f59e0b' },
  { channel: 'Point of Sale (POS)', revenue: 4500, orders: 62, share: 6, color: '#6366f1' }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'optimizer' | 'inventory' | 'ux' | 'campaigns' | 'files' | 'chat' | 'dropshipping'>('dashboard');
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('shopify_products');
    return saved ? JSON.parse(saved) : DEFAULT_PRODUCTS;
  });

  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0]);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizedResult, setOptimizedResult] = useState<any>(null);

  // Competitor state
  const [competitorQuery, setCompetitorQuery] = useState('PulseBuds Pro Active Noise Canceling Earbuds');
  const [competitorData, setCompetitorData] = useState<any>(null);
  const [isSearchingCompetitor, setIsSearchingCompetitor] = useState(false);

  // UX Audit state
  const [uxResult, setUxResult] = useState<any>(null);
  const [isAuditingUx, setIsAuditingUx] = useState(false);

  // Campaign state
  const [campaignType, setCampaignType] = useState('Flash Sale');
  const [campaignGoal, setCampaignGoal] = useState('Clear low inventory and boost weekend revenue by 30%');
  const [campaignResult, setCampaignResult] = useState<any>(null);
  const [isGeneratingCampaign, setIsGeneratingCampaign] = useState(false);

  // File analysis state
  const [fileText, setFileText] = useState('');
  const [fileName, setFileName] = useState('');
  const [fileAnalysis, setFileAnalysis] = useState<any>(null);
  const [isAnalyzingFile, setIsAnalyzingFile] = useState(false);

  // Dropshipping intelligence state
  const [dropshippingData, setDropshippingData] = useState<any>(null);
  const [isLoadingDropshipping, setIsLoadingDropshipping] = useState(false);

  const fetchDropshippingTrends = async () => {
    setIsLoadingDropshipping(true);
    try {
      const res = await fetch('/api/dropshipping-trends', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ niche: 'Electronics and Gadgets' })
      });
      const data = await res.json();
      setDropshippingData(data);
      showToast('Dropshipping market intelligence report loaded!');
    } catch (err) {
      showToast('Failed to fetch dropshipping trends');
    } finally {
      setIsLoadingDropshipping(false);
    }
  };

  // Chat state
  const [chatMessages, setChatMessages] = useState<Array<{ role: string; text: string }>>([
    { role: 'model', text: 'Hello! I am your Shopify AI Master & Store COO. How can I help you optimize your electronics store, boost conversion rates, or analyze your multi-channel sales today?' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatting, setIsChatting] = useState(false);

  // Toast notification
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('shopify_products', JSON.stringify(products));
  }, [products]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  // CSV Import / Export
  const handleCsvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (!text) return;
      try {
        const lines = text.split('\n');
        const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
        const newProducts: Product[] = [];

        for (let i = 1; i < lines.length; i++) {
          const row = lines[i].split(',');
          if (row.length >= headers.length && row[0].trim()) {
            newProducts.push({
              id: `csv-${Date.now()}-${i}`,
              title: row[0]?.trim() || 'Untitled Product',
              price: parseFloat(row[1]) || 49.99,
              cost: parseFloat(row[2]) || 15.00,
              stock: parseInt(row[3]) || 50,
              category: row[4]?.trim() || 'Electronics',
              salesChannel: 'Shopify Online Store'
            });
          }
        }
        if (newProducts.length > 0) {
          setProducts(prev => [...prev, ...newProducts]);
          showToast(`Successfully imported ${newProducts.length} products from CSV!`);
        } else {
          showToast('Could not parse CSV format. Please check columns: Title, Price, Cost, Stock, Category');
        }
      } catch (err) {
        showToast('Error parsing CSV file');
      }
    };
    reader.readAsText(file);
  };

  const exportCsv = () => {
    const headers = ['Title', 'Price', 'Cost', 'Stock', 'Category', 'SalesChannel'];
    const rows = products.map(p => [
      `"${p.title.replace(/"/g, '""')}"`,
      p.price,
      p.cost,
      p.stock,
      `"${p.category}"`,
      `"${p.salesChannel}"`
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `shopify_store_products_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Store catalog exported as CSV successfully!');
  };

  // AI Listing Optimizer
  const runOptimizeListing = async () => {
    setIsOptimizing(true);
    try {
      const res = await fetch('/api/optimize-listing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: selectedProduct.title,
          description: selectedProduct.description || selectedProduct.title,
          category: selectedProduct.category,
          price: selectedProduct.price
        })
      });
      const data = await res.json();
      setOptimizedResult(data);
      showToast('Listing optimized successfully with AI!');
    } catch (err) {
      showToast('Failed to connect to AI optimizer');
    } finally {
      setIsOptimizing(false);
    }
  };

  const applyOptimizedListing = () => {
    if (!optimizedResult) return;
    setProducts(prev => prev.map(p => {
      if (p.id === selectedProduct.id) {
        return {
          ...p,
          title: optimizedResult.seoTitle || p.title,
          seoTitle: optimizedResult.seoTitle,
          metaDescription: optimizedResult.metaDescription,
          description: optimizedResult.htmlDescription,
          tags: optimizedResult.suggestedTags || p.tags
        };
      }
      return p;
    }));
    showToast('Optimized listing applied to store product!');
  };

  // Competitor Pricing
  const runCompetitorSearch = async () => {
    setIsSearchingCompetitor(true);
    try {
      const res = await fetch('/api/competitor-price', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productName: competitorQuery,
          ourPrice: selectedProduct.price
        })
      });
      const data = await res.json();
      setCompetitorData(data);
      showToast('Competitor price intelligence gathered!');
    } catch (err) {
      showToast('Failed to fetch competitor pricing');
    } finally {
      setIsSearchingCompetitor(false);
    }
  };

  // UX Auditor
  const runUxAudit = async () => {
    setIsAuditingUx(true);
    try {
      const res = await fetch('/api/audit-ux', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          storeName: 'TechPulse Gadgets Store',
          conversionRate: 1.84,
          averageOrderValue: 88.50,
          notes: 'Focus on mobile checkout speed, sticky cart drawer, and trust badge placement.'
        })
      });
      const data = await res.json();
      setUxResult(data);
      showToast('UX & Checkout audit completed!');
    } catch (err) {
      showToast('Failed to run UX audit');
    } finally {
      setIsAuditingUx(false);
    }
  };

  // Campaign Generator
  const runGenerateCampaign = async () => {
    setIsGeneratingCampaign(true);
    try {
      const res = await fetch('/api/generate-campaign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          campaignType,
          goal: campaignGoal,
          targetAudience: 'Tech & Gadget Enthusiasts (Ages 18-45)',
          budget: '$500 / week',
          products: products.slice(0, 3)
        })
      });
      const data = await res.json();
      setCampaignResult(data);
      showToast('Marketing campaign generated successfully!');
    } catch (err) {
      showToast('Failed to generate campaign');
    } finally {
      setIsGeneratingCampaign(false);
    }
  };

  // File Analysis
  const runFileAnalysis = async () => {
    if (!fileText.trim()) {
      showToast('Please paste or upload file content first.');
      return;
    }
    setIsAnalyzingFile(true);
    try {
      const res = await fetch('/api/analyze-file', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileContent: fileText,
          fileName: fileName || 'Supplier_Catalog_Report.csv',
          fileType: 'text/csv'
        })
      });
      const data = await res.json();
      setFileAnalysis(data);
      showToast('Document analyzed successfully!');
    } catch (err) {
      showToast('Failed to analyze document');
    } finally {
      setIsAnalyzingFile(false);
    }
  };

  // Chat Agent
  const sendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isChatting) return;
    const userMsg = chatInput;
    setChatInput('');
    const newHistory = [...chatMessages, { role: 'user', text: userMsg }];
    setChatMessages(newHistory);
    setIsChatting(true);

    try {
      const res = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          history: newHistory.slice(0, -1)
        })
      });
      const data = await res.json();
      setChatMessages([...newHistory, { role: 'model', text: data.reply }]);
    } catch (err) {
      setChatMessages([...newHistory, { role: 'model', text: 'Sorry, I encountered an error connecting to the Shopify AI Master.' }]);
    } finally {
      setIsChatting(false);
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-emerald-400 animate-bounce">
          <CheckCircle2 className="w-5 h-5" />
          <span className="font-medium text-sm">{toast}</span>
        </div>
      )}

      {/* Sidebar */}
      <aside className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col justify-between hidden md:flex">
        <div>
          <div className="p-6 border-b border-slate-800 flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
              <Store className="w-6 h-6 text-slate-950 font-bold" />
            </div>
            <div>
              <h1 className="font-bold text-base leading-tight tracking-tight">Shopify AI Master</h1>
              <span className="text-xs text-emerald-400 font-medium flex items-center gap-1 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                TechPulse Store Live
              </span>
            </div>
          </div>

          <nav className="p-4 space-y-1.5">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-emerald-600/10 text-emerald-400 border border-emerald-500/20 shadow-inner'
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              }`}
            >
              <LayoutDashboard className="w-5 h-5" />
              Multi-Channel Dashboard
            </button>
            <button
              onClick={() => setActiveTab('optimizer')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                activeTab === 'optimizer'
                  ? 'bg-emerald-600/10 text-emerald-400 border border-emerald-500/20 shadow-inner'
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              }`}
            >
              <Sparkles className="w-5 h-5 text-amber-400" />
              AI Listing Optimizer
            </button>
            <button
              onClick={() => setActiveTab('inventory')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                activeTab === 'inventory'
                  ? 'bg-emerald-600/10 text-emerald-400 border border-emerald-500/20 shadow-inner'
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              }`}
            >
              <Package className="w-5 h-5" />
              Inventory & Competitors
            </button>
            <button
              onClick={() => setActiveTab('ux')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                activeTab === 'ux'
                  ? 'bg-emerald-600/10 text-emerald-400 border border-emerald-500/20 shadow-inner'
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              }`}
            >
              <Palette className="w-5 h-5 text-indigo-400" />
              UX & Checkout Auditor
            </button>
            <button
              onClick={() => setActiveTab('campaigns')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                activeTab === 'campaigns'
                  ? 'bg-emerald-600/10 text-emerald-400 border border-emerald-500/20 shadow-inner'
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              }`}
            >
              <Megaphone className="w-5 h-5 text-pink-400" />
              Campaign Generator
            </button>
            <button
              onClick={() => setActiveTab('files')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                activeTab === 'files'
                  ? 'bg-emerald-600/10 text-emerald-400 border border-emerald-500/20 shadow-inner'
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              }`}
            >
              <FileText className="w-5 h-5 text-cyan-400" />
              Doc & Catalog Analyst
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                activeTab === 'chat'
                  ? 'bg-emerald-600/10 text-emerald-400 border border-emerald-500/20 shadow-inner'
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              }`}
            >
              <MessageSquare className="w-5 h-5 text-purple-400" />
              AI Master COO Chat
            </button>
            <button
              onClick={() => setActiveTab('dropshipping')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                activeTab === 'dropshipping'
                  ? 'bg-emerald-600/10 text-emerald-400 border border-emerald-500/20 shadow-inner'
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              }`}
            >
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              Dropshipping Intelligence
            </button>
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800 m-4 bg-slate-950/60 rounded-2xl">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">
              AI
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-200">Gemini 2.5 Flash</p>
              <p className="text-[10px] text-slate-400">Autonomous Store Intelligence</p>
            </div>
          </div>
          <div className="flex gap-2 mt-3">
            <label className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 bg-slate-800 hover:bg-slate-700 text-xs font-medium rounded-xl cursor-pointer transition">
              <Upload className="w-3.5 h-3.5 text-emerald-400" />
              Import CSV
              <input type="file" accept=".csv" onChange={handleCsvUpload} className="hidden" />
            </label>
            <button
              onClick={exportCsv}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 bg-slate-800 hover:bg-slate-700 text-xs font-medium rounded-xl transition"
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              Export
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto bg-slate-950">
        {/* Top Header */}
        <header className="h-16 border-b border-slate-800 bg-slate-900/60 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <div className="md:hidden flex items-center gap-2">
              <Store className="w-6 h-6 text-emerald-400" />
              <span className="font-bold text-sm">Shopify AI Master</span>
            </div>
            <div className="hidden md:flex items-center gap-2 text-sm text-slate-400">
              <span className="text-slate-200 font-semibold">TechPulse Electronics</span>
              <span>/</span>
              <span className="capitalize text-emerald-400 font-medium">{activeTab.replace('-', ' ')}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-slate-800/80 px-3 py-1.5 rounded-full text-xs text-slate-300 border border-slate-700">
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              <span>shopify.com/techpulse</span>
            </div>
            <div className="w-9 h-9 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center shadow-lg shadow-emerald-600/30">
              TP
            </div>
          </div>
        </header>

        {/* Tab Contents */}
        <div className="p-8 max-w-7xl mx-auto w-full">
          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              {/* Welcome banner */}
              <div className="bg-gradient-to-r from-emerald-900/40 via-slate-900 to-slate-900 border border-emerald-500/20 rounded-3xl p-8 relative overflow-hidden shadow-2xl">
                <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
                <div className="relative z-10 max-w-2xl">
                  <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-semibold rounded-full border border-emerald-500/30">
                    AI Store Assistant Active
                  </span>
                  <h2 className="text-3xl font-extrabold tracking-tight mt-3 mb-2">
                    Welcome back, Store Owner! 🚀
                  </h2>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    Your electronics store is performing strongly across 4 integrated sales channels. Multi-channel revenue is up <span className="text-emerald-400 font-semibold">+18.4%</span> this week. TikTok Shop sales spiked by 34%.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <button
                      onClick={() => setActiveTab('optimizer')}
                      className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-sm rounded-xl shadow-lg shadow-emerald-600/20 transition flex items-center gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      Optimize Listings Now
                    </button>
                    <button
                      onClick={() => setActiveTab('ux')}
                      className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm rounded-xl transition flex items-center gap-2 border border-slate-700"
                    >
                      <Palette className="w-4 h-4 text-indigo-400" />
                      Run UX & Checkout Audit
                    </button>
                  </div>
                </div>
              </div>

              {/* KPI Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">Total Revenue</span>
                    <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                      <DollarSign className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-3xl font-extrabold mb-1">$76,950.00</div>
                  <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold">
                    <ArrowUpRight className="w-4 h-4" />
                    <span>+18.4% vs last week</span>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">Conversion Rate</span>
                    <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-3xl font-extrabold mb-1">2.42%</div>
                  <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold">
                    <ArrowUpRight className="w-4 h-4" />
                    <span>+0.35% from UX tweaks</span>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">Active Products</span>
                    <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                      <Package className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-3xl font-extrabold mb-1">{products.length} SKUs</div>
                  <div className="flex items-center gap-1.5 text-amber-400 text-xs font-semibold">
                    <AlertTriangle className="w-4 h-4" />
                    <span>1 low stock warning</span>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">Average Order Value</span>
                    <div className="w-10 h-10 rounded-2xl bg-pink-500/10 flex items-center justify-center text-pink-400">
                      <ShoppingCart className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="text-3xl font-extrabold mb-1">$92.80</div>
                  <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold">
                    <ArrowUpRight className="w-4 h-4" />
                    <span>+$4.20 bundled offer</span>
                  </div>
                </div>
              </div>

              {/* Multi-Channel Breakdown & AI Insights */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Sales Channels */}
                <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-lg flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="font-bold text-lg">Multi-Channel Sales Breakdown</h3>
                        <p className="text-xs text-slate-400">Revenue contribution across all connected sales channels</p>
                      </div>
                      <BarChart3 className="w-5 h-5 text-emerald-400" />
                    </div>

                    <div className="space-y-4">
                      {CHANNEL_DATA.map((ch, idx) => (
                        <div key={idx} className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80">
                          <div className="flex items-center justify-between mb-2 text-sm font-semibold">
                            <div className="flex items-center gap-2">
                              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: ch.color }}></span>
                              <span>{ch.channel}</span>
                            </div>
                            <span className="text-emerald-400">${ch.revenue.toLocaleString()} <span className="text-slate-400 text-xs font-normal">({ch.orders} orders)</span></span>
                          </div>
                          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                            <div className="h-full rounded-full" style={{ width: `${ch.share}%`, backgroundColor: ch.color }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                    <span>Sync Status: All channels synchronized 2 mins ago</span>
                    <button onClick={() => showToast('Channels re-synced successfully!')} className="text-emerald-400 hover:underline flex items-center gap-1 font-medium">
                      <RefreshCw className="w-3 h-3" /> Sync Now
                    </button>
                  </div>
                </div>

                {/* AI Actionable Insights */}
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-lg flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Sparkles className="w-5 h-5 text-amber-400" />
                      <h3 className="font-bold text-lg">AI Actionable Insights</h3>
                    </div>

                    <div className="space-y-3.5">
                      <div className="bg-slate-950 p-4 rounded-2xl border border-amber-500/20">
                        <div className="flex items-center gap-2 font-semibold text-amber-400 text-xs mb-1">
                          <AlertTriangle className="w-4 h-4" /> Inventory Alert
                        </div>
                        <p className="text-xs text-slate-300">
                          <span className="font-semibold text-white">NovaGlow Charging Station</span> has only 18 units left. At current TikTok Shop velocity, stock will deplete in 3 days. Reorder now.
                        </p>
                      </div>

                      <div className="bg-slate-950 p-4 rounded-2xl border border-emerald-500/20">
                        <div className="flex items-center gap-2 font-semibold text-emerald-400 text-xs mb-1">
                          <TrendingUp className="w-4 h-4" /> Pricing Opportunity
                        </div>
                        <p className="text-xs text-slate-300">
                          Competitors raised prices on ANC Earbuds by 10%. You can safely increase price by $10 to capture an extra $1,400 monthly margin.
                        </p>
                      </div>

                      <div className="bg-slate-950 p-4 rounded-2xl border border-indigo-500/20">
                        <div className="flex items-center gap-2 font-semibold text-indigo-400 text-xs mb-1">
                          <Palette className="w-4 h-4" /> Checkout UX
                        </div>
                        <p className="text-xs text-slate-300">
                          Mobile checkout drop-off reduced by 2.4% after applying the unified brand CSS color palette.
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('campaigns')}
                    className="w-full mt-6 py-3 bg-slate-800 hover:bg-slate-700 font-semibold text-xs rounded-xl transition border border-slate-700 flex items-center justify-center gap-2"
                  >
                    Launch Boost Campaign <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: AI LISTING OPTIMIZER */}
          {activeTab === 'optimizer' && (
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight flex items-center gap-2">
                    <Sparkles className="w-6 h-6 text-amber-400" /> AI Listing Optimizer & Copywriter
                  </h2>
                  <p className="text-slate-400 text-sm">Select a product and let Gemini generate SEO titles, meta descriptions, and conversion-optimized copy.</p>
                </div>

                <div className="flex items-center gap-3">
                  <select
                    value={selectedProduct.id}
                    onChange={(e) => {
                      const found = products.find(p => p.id === e.target.value);
                      if (found) setSelectedProduct(found);
                      setOptimizedResult(null);
                    }}
                    className="bg-slate-900 border border-slate-700 text-slate-100 text-sm rounded-xl px-4 py-2.5 outline-none focus:border-emerald-500"
                  >
                    {products.map(p => (
                      <option key={p.id} value={p.id}>{p.title} (${p.price})</option>
                    ))}
                  </select>
                  <button
                    onClick={runOptimizeListing}
                    disabled={isOptimizing}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-sm rounded-xl shadow-lg shadow-emerald-600/20 transition flex items-center gap-2 disabled:opacity-50"
                  >
                    {isOptimizing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    {isOptimizing ? 'Optimizing...' : 'Optimize Listing with AI'}
                  </button>
                </div>
              </div>

              {/* Product Info & Comparison Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Current Product */}
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <h3 className="font-bold text-lg text-slate-200">Current Listing</h3>
                    <span className="px-3 py-1 bg-slate-800 text-slate-300 text-xs font-semibold rounded-full">
                      {selectedProduct.category}
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">Product Title</label>
                      <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-sm font-medium">
                        {selectedProduct.title}
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">SEO Meta Description</label>
                      <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-sm text-slate-300">
                        {selectedProduct.metaDescription || 'No meta description set.'}
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">HTML Description</label>
                      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-sm text-slate-300 max-h-40 overflow-y-auto">
                        <div dangerouslySetInnerHTML={{ __html: selectedProduct.description || '<p>No description</p>' }} />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">Tags</label>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProduct.tags?.map((tag, idx) => (
                          <span key={idx} className="px-2.5 py-1 bg-slate-800 text-slate-300 text-xs rounded-lg font-medium">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* AI Optimized Result */}
                <div className="bg-slate-900 border border-emerald-500/30 p-6 rounded-3xl space-y-6 relative overflow-hidden shadow-2xl">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

                  <div className="flex items-center justify-between border-b border-slate-800 pb-4 relative z-10">
                    <h3 className="font-bold text-lg text-emerald-400 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-amber-400" /> AI Optimized Version
                    </h3>
                    {optimizedResult && (
                      <button
                        onClick={applyOptimizedListing}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs rounded-xl shadow transition"
                      >
                        Apply to Store
                      </button>
                    )}
                  </div>

                  {optimizedResult ? (
                    <div className="space-y-4 relative z-10">
                      <div>
                        <label className="text-xs font-semibold text-emerald-400 uppercase tracking-wider block mb-1">Optimized SEO Title (Max Conversion)</label>
                        <div className="bg-slate-950 p-3.5 rounded-xl border border-emerald-500/30 text-sm font-semibold text-emerald-200">
                          {optimizedResult.seoTitle}
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-emerald-400 uppercase tracking-wider block mb-1">High-Converting Meta Description</label>
                        <div className="bg-slate-950 p-3.5 rounded-xl border border-emerald-500/30 text-sm text-slate-200">
                          {optimizedResult.metaDescription}
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-emerald-400 uppercase tracking-wider block mb-1">Benefit Bullet Points</label>
                        <ul className="bg-slate-950 p-4 rounded-xl border border-emerald-500/30 space-y-2 text-sm text-slate-200 list-disc list-inside">
                          {optimizedResult.bulletPoints?.map((bp: string, i: number) => (
                            <li key={i}>{bp}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-emerald-400 uppercase tracking-wider block mb-1">Suggested Tags</label>
                        <div className="flex flex-wrap gap-1.5">
                          {optimizedResult.suggestedTags?.map((tag: string, idx: number) => (
                            <span key={idx} className="px-2.5 py-1 bg-emerald-950 text-emerald-300 text-xs rounded-lg font-medium border border-emerald-500/30">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="h-72 flex flex-col items-center justify-center text-center p-6 text-slate-400 relative z-10">
                      <Sparkles className="w-12 h-12 text-amber-400/50 mb-3 animate-pulse" />
                      <p className="font-semibold text-slate-200 mb-1">Click "Optimize Listing with AI"</p>
                      <p className="text-xs text-slate-400 max-w-xs">
                        Gemini will rewrite your product titles, description, and tags to maximize search ranking and sales conversions.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: INVENTORY & COMPETITOR PRICING */}
          {activeTab === 'inventory' && (
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight flex items-center gap-2">
                    <Package className="w-6 h-6 text-emerald-400" /> Inventory & Competitor Pricing Tracker
                  </h2>
                  <p className="text-slate-400 text-sm">Monitor stock levels, profit margins, and real-time competitor prices using Google Search grounding.</p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      const newTitle = prompt('Enter product title to add:', 'MagSafe Power Bank 10000mAh');
                      if (newTitle) {
                        const newP: Product = {
                          id: `prod-${Date.now()}`,
                          title: newTitle,
                          price: 59.99,
                          cost: 18.00,
                          stock: 120,
                          category: 'Power & Charging',
                          salesChannel: 'Shopify Online Store'
                        };
                        setProducts(prev => [newP, ...prev]);
                        showToast('New product added successfully!');
                      }
                    }}
                    className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs rounded-xl shadow flex items-center gap-2 transition"
                  >
                    <Plus className="w-4 h-4" /> Add Product
                  </button>
                </div>
              </div>

              {/* Competitor Price Intelligence Tool */}
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-lg space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Search className="w-5 h-5 text-emerald-400" />
                    <h3 className="font-bold text-lg">Real-Time Competitor Pricing Tracker</h3>
                  </div>
                  <span className="text-xs text-slate-400 bg-slate-800 px-3 py-1 rounded-full">Google Search Grounded</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={competitorQuery}
                    onChange={(e) => setCompetitorQuery(e.target.value)}
                    placeholder="Enter product name to track on Amazon, Best Buy..."
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-100 outline-none focus:border-emerald-500"
                  />
                  <button
                    onClick={runCompetitorSearch}
                    disabled={isSearchingCompetitor}
                    className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-sm rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-emerald-600/20"
                  >
                    {isSearchingCompetitor ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                    {isSearchingCompetitor ? 'Searching Web...' : 'Analyze Competitors'}
                  </button>
                </div>

                {competitorData && (
                  <div className="bg-slate-950 p-6 rounded-2xl border border-emerald-500/20 space-y-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <h4 className="font-bold text-base text-white">{competitorData.productName}</h4>
                        <p className="text-xs text-slate-400">Market Average: <span className="text-emerald-400 font-bold">${competitorData.averageMarketPrice}</span></p>
                      </div>
                      <div className="bg-emerald-500/10 border border-emerald-500/30 px-4 py-2 rounded-xl">
                        <span className="text-xs text-emerald-400 font-semibold block">AI Pricing Strategy</span>
                        <span className="text-xs text-slate-200">{competitorData.pricingRecommendation}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                      {competitorData.competitors?.map((comp: any, i: number) => (
                        <div key={i} className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                          <div>
                            <span className="text-xs font-semibold text-slate-300 block">{comp.name}</span>
                            <span className="text-[10px] text-slate-400">Shipping: {comp.shipping}</span>
                          </div>
                          <span className="font-extrabold text-emerald-400 text-base">${comp.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Product Inventory Table */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-lg">
                <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-lg">Store Catalog & Inventory Stock</h3>
                    <p className="text-xs text-slate-400">Manage SKUs, margins, and sales channel allocation</p>
                  </div>
                  <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                    {products.length} Items Total
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-950/60 border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase">
                        <th className="p-4">Product Title</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Price</th>
                        <th className="p-4">Cost</th>
                        <th className="p-4">Margin</th>
                        <th className="p-4">Stock Level</th>
                        <th className="p-4">Channel</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-sm">
                      {products.map((p) => {
                        const margin = Math.round(((p.price - p.cost) / p.price) * 100);
                        const isLowStock = p.stock < 25;
                        return (
                          <tr key={p.id} className="hover:bg-slate-800/40 transition">
                            <td className="p-4 font-semibold text-slate-100 max-w-xs truncate">{p.title}</td>
                            <td className="p-4 text-slate-300">
                              <span className="px-2.5 py-1 bg-slate-800 text-xs rounded-lg">{p.category}</span>
                            </td>
                            <td className="p-4 font-bold text-emerald-400">${p.price.toFixed(2)}</td>
                            <td className="p-4 text-slate-400">${p.cost.toFixed(2)}</td>
                            <td className="p-4">
                              <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 font-bold text-xs rounded-lg">
                                {margin}%
                              </span>
                            </td>
                            <td className="p-4">
                              <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 w-fit ${
                                isLowStock
                                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                                  : 'bg-slate-800 text-slate-300'
                              }`}>
                                {isLowStock && <AlertTriangle className="w-3.5 h-3.5" />}
                                {p.stock} units
                              </span>
                            </td>
                            <td className="p-4 text-xs text-slate-400">{p.salesChannel}</td>
                            <td className="p-4 text-right">
                              <button
                                onClick={() => {
                                  setSelectedProduct(p);
                                  setActiveTab('optimizer');
                                }}
                                className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl transition text-xs font-medium inline-flex items-center gap-1"
                              >
                                <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Optimize
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: UX & CHECKOUT AUDITOR */}
          {activeTab === 'ux' && (
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight flex items-center gap-2">
                    <Palette className="w-6 h-6 text-indigo-400" /> UX Store & Checkout Flow Auditor
                  </h2>
                  <p className="text-slate-400 text-sm">Analyze store layout friction, mobile responsiveness, and generate uniform brand CSS for all pages.</p>
                </div>

                <button
                  onClick={runUxAudit}
                  disabled={isAuditingUx}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-600/20 transition flex items-center gap-2 disabled:opacity-50"
                >
                  {isAuditingUx ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                  {isAuditingUx ? 'Analyzing UX...' : 'Run Comprehensive UX Audit'}
                </button>
              </div>

              {uxResult ? (
                <div className="space-y-8">
                  {/* Score & Summary */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-lg flex flex-col items-center justify-center text-center">
                      <div className="w-28 h-28 rounded-full border-4 border-indigo-500 flex items-center justify-center text-4xl font-black text-indigo-400 bg-indigo-500/10 mb-4 shadow-xl">
                        {uxResult.overallScore}%
                      </div>
                      <h3 className="font-bold text-lg mb-1">UX Health Score</h3>
                      <p className="text-xs text-slate-400">Excellent mobile responsiveness and checkout optimization.</p>
                    </div>

                    <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-lg space-y-4">
                      <h3 className="font-bold text-lg">Executive Summary & Key Findings</h3>
                      <p className="text-sm text-slate-300 leading-relaxed">{uxResult.summary}</p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        <div className="bg-slate-950 p-4 rounded-2xl border border-emerald-500/20">
                          <h4 className="font-semibold text-emerald-400 text-xs mb-2 flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4" /> Store Strengths
                          </h4>
                          <ul className="space-y-1 text-xs text-slate-300 list-disc list-inside">
                            {uxResult.strengths?.map((s: string, i: number) => <li key={i}>{s}</li>)}
                          </ul>
                        </div>

                        <div className="bg-slate-950 p-4 rounded-2xl border border-amber-500/20">
                          <h4 className="font-semibold text-amber-400 text-xs mb-2 flex items-center gap-1.5">
                            <AlertTriangle className="w-4 h-4" /> Critical UX Friction
                          </h4>
                          <ul className="space-y-1 text-xs text-slate-300 list-disc list-inside">
                            {uxResult.criticalIssues?.map((c: string, i: number) => <li key={i}>{c}</li>)}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Uniform Brand CSS Snippet */}
                  <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-lg space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-lg">Uniform Brand CSS for Seamless Styling</h3>
                        <p className="text-xs text-slate-400">Paste this CSS into your Shopify Theme.liquid to ensure seamless branding across all pages.</p>
                      </div>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(uxResult.uniformCssSnippet);
                          showToast('Uniform CSS copied to clipboard!');
                        }}
                        className="px-4 py-2 bg-slate-800 hover:bg-slate-700 font-semibold text-xs rounded-xl transition border border-slate-700"
                      >
                        Copy CSS Snippet
                      </button>
                    </div>

                    <pre className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs text-indigo-300 font-mono overflow-x-auto">
                      {uxResult.uniformCssSnippet}
                    </pre>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-900 border border-slate-800 p-12 rounded-3xl text-center space-y-4">
                  <Palette className="w-16 h-16 text-indigo-400/50 mx-auto animate-pulse" />
                  <h3 className="text-xl font-bold">Ready to Audit Your Store Layout & Checkout</h3>
                  <p className="text-sm text-slate-400 max-w-md mx-auto">
                    Click "Run Comprehensive UX Audit" above to analyze your conversion bottlenecks, speed, and brand consistency.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* TAB 5: CAMPAIGN GENERATOR */}
          {activeTab === 'campaigns' && (
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight flex items-center gap-2">
                    <Megaphone className="w-6 h-6 text-pink-400" /> Campaign & Marketing Strategy Generator
                  </h2>
                  <p className="text-slate-400 text-sm">Boost sales with AI-suggested campaigns, TikTok/Meta ad hooks, and high-converting email sequences.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Configuration form */}
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-lg space-y-6">
                  <h3 className="font-bold text-lg">Campaign Parameters</h3>

                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">Campaign Type</label>
                      <select
                        value={campaignType}
                        onChange={(e) => setCampaignType(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-100 outline-none focus:border-pink-500"
                      >
                        <option value="Flash Sale">⚡ Weekend Flash Sale</option>
                        <option value="TikTok Viral Ad">🎬 TikTok Viral Video Ad Hook</option>
                        <option value="Email Blast">✉️ VIP Email Retention Blast</option>
                        <option value="Meta Retargeting">🎯 Meta Retargeting Bundle Offer</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">Campaign Goal</label>
                      <textarea
                        value={campaignGoal}
                        onChange={(e) => setCampaignGoal(e.target.value)}
                        rows={3}
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 text-sm text-slate-100 outline-none focus:border-pink-500 resize-none"
                      />
                    </div>

                    <button
                      onClick={runGenerateCampaign}
                      disabled={isGeneratingCampaign}
                      className="w-full py-3 bg-pink-600 hover:bg-pink-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-pink-600/20 transition flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {isGeneratingCampaign ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                      {isGeneratingCampaign ? 'Generating Campaign...' : 'Generate AI Campaign'}
                    </button>
                  </div>
                </div>

                {/* Campaign Output */}
                <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-lg space-y-6">
                  {campaignResult ? (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                        <div>
                          <span className="text-xs text-pink-400 font-semibold uppercase tracking-wider">Generated Strategy</span>
                          <h3 className="font-extrabold text-xl text-white">{campaignResult.campaignName}</h3>
                        </div>
                        <span className="px-3 py-1 bg-pink-500/10 text-pink-400 text-xs font-bold rounded-full border border-pink-500/20">
                          {campaignResult.discountOffer}
                        </span>
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">Strategy Overview & ROI</label>
                        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-sm text-slate-300">
                          {campaignResult.strategySummary}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">Ad Copy / Hook</label>
                          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-sm text-slate-300 h-36 overflow-y-auto font-mono">
                            {campaignResult.adCopy}
                          </div>
                        </div>

                        <div>
                          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">Email Subject Lines</label>
                          <ul className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-sm text-slate-300 list-disc list-inside h-36 overflow-y-auto">
                            {campaignResult.emailSubjectLines?.map((sub: string, i: number) => (
                              <li key={i}>{sub}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">Step-by-Step Execution Checklist</label>
                        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                          {campaignResult.actionSteps?.map((step: string, i: number) => (
                            <div key={i} className="flex items-center gap-2 text-sm text-slate-200">
                              <CheckCircle2 className="w-4 h-4 text-pink-400 flex-shrink-0" />
                              <span>{step}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="h-full min-h-[350px] flex flex-col items-center justify-center text-center p-6 text-slate-400">
                      <Megaphone className="w-16 h-16 text-pink-400/40 mb-3 animate-pulse" />
                      <h3 className="font-bold text-lg text-slate-200 mb-1">Generate High-Converting Marketing Campaigns</h3>
                      <p className="text-xs text-slate-400 max-w-sm">
                        Select your campaign goal on the left and let our AI growth marketer create ready-to-launch ad copy, email blasts, and discount strategies.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: FILE & CATALOG ANALYST */}
          {activeTab === 'files' && (
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight flex items-center gap-2">
                    <FileText className="w-6 h-6 text-cyan-400" /> Document & Catalog Analyst
                  </h2>
                  <p className="text-slate-400 text-sm">Upload or paste supplier catalogs, inventory PDFs, or sales reports for AI insights and structured data extraction.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Input area */}
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-lg space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg">Input Catalog / Document Text</h3>
                    <label className="text-xs font-medium text-cyan-400 bg-cyan-500/10 px-3 py-1.5 rounded-xl cursor-pointer border border-cyan-500/20 hover:bg-cyan-500/20 transition flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5" /> Upload File (.csv/.txt/.pdf)
                      <input
                        type="file"
                        accept=".csv,.txt,.json"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          setFileName(f.name);
                          const reader = new FileReader();
                          reader.onload = (ev) => {
                            setFileText(ev.target?.result as string || '');
                          };
                          reader.readAsText(f);
                        }}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <input
                    type="text"
                    value={fileName}
                    onChange={(e) => setFileName(e.target.value)}
                    placeholder="Document Name (e.g. Q4_Supplier_Pricing.csv)"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-100 outline-none focus:border-cyan-500"
                  />

                  <textarea
                    value={fileText}
                    onChange={(e) => setFileText(e.target.value)}
                    rows={8}
                    placeholder="Paste supplier inventory list, product descriptions, or financial reports here..."
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 text-sm text-slate-100 outline-none focus:border-cyan-500 font-mono resize-none"
                  />

                  <button
                    onClick={runFileAnalysis}
                    disabled={isAnalyzingFile}
                    className="w-full py-3 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-sm rounded-xl shadow-lg shadow-cyan-600/20 transition flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isAnalyzingFile ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    {isAnalyzingFile ? 'Analyzing Document...' : 'Analyze Document with AI'}
                  </button>
                </div>

                {/* Analysis Output */}
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-lg space-y-6">
                  <h3 className="font-bold text-lg">AI Document Analysis Results</h3>

                  {fileAnalysis ? (
                    <div className="space-y-4">
                      <div>
                        <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider block mb-1">Executive Summary</span>
                        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-sm text-slate-300">
                          {fileAnalysis.executiveSummary}
                        </div>
                      </div>

                      {fileAnalysis.keyMetrics && fileAnalysis.keyMetrics.length > 0 && (
                        <div>
                          <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider block mb-2">Key Extracted Metrics</span>
                          <div className="grid grid-cols-2 gap-3">
                            {fileAnalysis.keyMetrics.map((km: any, i: number) => (
                              <div key={i} className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                                <span className="text-[10px] text-slate-400 block">{km.label}</span>
                                <span className="font-bold text-cyan-400 text-base">{km.value}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div>
                        <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider block mb-2">Actionable Recommendations</span>
                        <ul className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-sm text-slate-300 list-disc list-inside">
                          {fileAnalysis.actionableRecommendations?.map((rec: string, i: number) => (
                            <li key={i}>{rec}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <div className="h-64 flex flex-col items-center justify-center text-center p-6 text-slate-400">
                      <FileText className="w-12 h-12 text-cyan-400/40 mb-3 animate-pulse" />
                      <p className="font-semibold text-slate-200 mb-1">No document analyzed yet</p>
                      <p className="text-xs text-slate-400">Upload or paste supplier catalogs or reports on the left to extract structured insights.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: AI CHAT AGENT */}
          {activeTab === 'chat' && (
            <div className="h-[calc(100vh-10rem)] flex flex-col bg-slate-900 border border-slate-800 rounded-3xl shadow-xl overflow-hidden">
              <div className="p-4 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">Shopify AI Master COO</h3>
                    <p className="text-[10px] text-slate-400">Ask about inventory, pricing strategies, sales growth, or SEO</p>
                  </div>
                </div>
                <span className="text-xs bg-purple-500/10 text-purple-400 px-3 py-1 rounded-full border border-purple-500/20 font-medium">
                  Gemini 2.5 Flash Active
                </span>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {chatMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex gap-3 max-w-2xl ${
                      msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 ${
                      msg.role === 'user' ? 'bg-emerald-600 text-white' : 'bg-purple-600 text-white'
                    }`}>
                      {msg.role === 'user' ? 'U' : 'AI'}
                    </div>
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-emerald-600 text-white rounded-tr-none'
                        : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tl-none'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isChatting && (
                  <div className="flex gap-3 max-w-xl">
                    <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-xs">
                      AI
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-slate-400 text-sm flex items-center gap-2">
                      <RefreshCw className="w-4 h-4 animate-spin text-purple-400" />
                      Thinking and analyzing store data...
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <form onSubmit={sendChatMessage} className="p-4 border-t border-slate-800 bg-slate-950/80 flex gap-3">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask your Shopify AI Master anything (e.g. 'How can I boost my TikTok Shop conversion rate?')..."
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-100 outline-none focus:border-purple-500"
                />
                <button
                  type="submit"
                  disabled={isChatting || !chatInput.trim()}
                  className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm rounded-xl transition flex items-center gap-2 disabled:opacity-50 shadow-lg shadow-purple-600/20"
                >
                  <Send className="w-4 h-4" /> Send
                </button>
              </form>
            </div>
          )}

          {/* TAB 8: DROPSHIPPING & MARKET TRENDS DEEP DIVE */}
          {activeTab === 'dropshipping' && (
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight flex items-center gap-2">
                    <TrendingUp className="w-6 h-6 text-emerald-400" /> Dropshipping & Market Trends Deep Dive
                  </h2>
                  <p className="text-slate-400 text-sm">Comprehensive market intelligence on what works, what fails, and winning electronic products.</p>
                </div>

                <button
                  onClick={fetchDropshippingTrends}
                  disabled={isLoadingDropshipping}
                  className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-sm rounded-xl shadow-lg shadow-emerald-600/20 transition flex items-center gap-2 disabled:opacity-50"
                >
                  {isLoadingDropshipping ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  {isLoadingDropshipping ? 'Analyzing Trends...' : 'Fetch Live Market Intelligence'}
                </button>
              </div>

              {dropshippingData ? (
                <div className="space-y-8">
                  {/* Overview Card */}
                  <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-lg relative overflow-hidden">
                    <div className="absolute right-0 top-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
                    <h3 className="font-bold text-lg mb-2 text-emerald-400">Market Overview & Demand Analysis</h3>
                    <p className="text-slate-200 text-sm leading-relaxed">{dropshippingData.marketOverview}</p>
                  </div>

                  {/* What Works vs What Does Not Work */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* What Works */}
                    <div className="bg-slate-900 border border-emerald-500/30 p-6 rounded-3xl shadow-lg space-y-4">
                      <div className="flex items-center gap-2 text-emerald-400 font-bold text-lg border-b border-slate-800 pb-3">
                        <CheckCircle2 className="w-5 h-5" /> What Works in Modern Dropshipping
                      </div>
                      <div className="space-y-4">
                        {dropshippingData.whatWorks?.map((item: any, i: number) => (
                          <div key={i} className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                            <h4 className="font-bold text-white text-sm mb-1">{item.title}</h4>
                            <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* What Doesn't Work */}
                    <div className="bg-slate-900 border border-rose-500/30 p-6 rounded-3xl shadow-lg space-y-4">
                      <div className="flex items-center gap-2 text-rose-400 font-bold text-lg border-b border-slate-800 pb-3">
                        <AlertTriangle className="w-5 h-5" /> What Fails / Pitfalls to Avoid
                      </div>
                      <div className="space-y-4">
                        {dropshippingData.whatDoesNotWork?.map((item: any, i: number) => (
                          <div key={i} className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                            <h4 className="font-bold text-white text-sm mb-1">{item.title}</h4>
                            <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Top Winning Products & Supplier Vetting */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-lg space-y-4">
                      <h3 className="font-bold text-lg">Top Winning Electronics Products Right Now</h3>
                      <div className="space-y-3">
                        {dropshippingData.topWinningProducts?.map((wp: any, i: number) => (
                          <div key={i} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
                            <div>
                              <span className="font-bold text-sm text-slate-100 block">{wp.product}</span>
                              <span className="text-xs text-emerald-400">Trend: {wp.trend}</span>
                            </div>
                            <span className="px-3 py-1.5 bg-emerald-500/10 text-emerald-400 font-bold text-xs rounded-xl border border-emerald-500/30">
                              Margin: {wp.margin}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-lg space-y-4">
                      <h3 className="font-bold text-lg">Supplier Vetting Guidelines</h3>
                      <ul className="space-y-3">
                        {dropshippingData.supplierVettingTips?.map((tip: string, i: number) => (
                          <li key={i} className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 text-xs text-slate-300 flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-900 border border-slate-800 p-16 rounded-3xl text-center space-y-4">
                  <TrendingUp className="w-16 h-16 text-emerald-400/50 mx-auto animate-pulse" />
                  <h3 className="text-xl font-bold">Deep Dive Into Dropshipping & Market Trends</h3>
                  <p className="text-sm text-slate-400 max-w-md mx-auto">
                    Click "Fetch Live Market Intelligence" above to generate a comprehensive breakdown of what works, what fails, and top profitable products in the electronics niche.
                  </p>
                  <button
                    onClick={fetchDropshippingTrends}
                    className="mt-4 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-sm rounded-xl shadow transition inline-flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" /> Load Intelligence Report
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
