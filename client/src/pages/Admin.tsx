import { useQuery, useMutation } from "@tanstack/react-query";
import { type Supporter, type Activity, type News, type Proposal, type HomeContent } from "@shared/schema";
import { Trash2, Upload, Pencil, Search, Filter, TrendingUp, UserCheck, UserMinus, Users as UsersIcon, Home } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { Loader2, LogOut, Download, Users, Calendar, Newspaper, Lightbulb, Plus, Palette, Settings } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertActivitySchema, insertNewsSchema, insertProposalSchema, insertHomeContentSchema } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState, useEffect, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

export default function Admin() {
  const { user, logoutMutation } = useAuth();
  const { toast } = useToast();
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "colorado");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterNeighborhood, setFilterNeighborhood] = useState("all");
  const [filterAge, setFilterAge] = useState("all");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const { data: homeContent } = useQuery<HomeContent>({
    queryKey: ["/api/home-content"],
  });

  const { data: supporters, isLoading: loadingSupporters } = useQuery<Supporter[]>({
    queryKey: ["/api/supporters"],
  });

  const { data: activities, isLoading: loadingActivities } = useQuery<Activity[]>({
    queryKey: ["/api/activities"],
  });

  const { data: news, isLoading: loadingNews } = useQuery<News[]>({
    queryKey: ["/api/news"],
  });

  const { data: proposals, isLoading: loadingProposals } = useQuery<Proposal[]>({
    queryKey: ["/api/proposals"],
  });

  const updateHomeContentMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/home-content", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/home-content"] });
      toast({ title: "Éxito", description: "Contenido actualizado" });
    },
  });

  const createActivityMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/activities", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/activities"] });
      toast({ title: "Éxito", description: "Actividad creada correctamente" });
    },
  });

  const createNewsMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/news", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/news"] });
      toast({ title: "Éxito", description: "Noticia publicada correctamente" });
    },
  });

  const createProposalMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/proposals", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/proposals"] });
      toast({ title: "Éxito", description: "Propuesta añadida correctamente" });
    },
  });

  const updateActivityMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number, data: any }) => {
      const res = await apiRequest("PATCH", `/api/activities/${id}`, data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/activities"] });
      toast({ title: "Éxito", description: "Actividad actualizada" });
    },
  });

  const updateNewsMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number, data: any }) => {
      const res = await apiRequest("PATCH", `/api/news/${id}`, data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/news"] });
      toast({ title: "Éxito", description: "Noticia actualizada" });
    },
  });

  const updateProposalMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number, data: any }) => {
      const res = await apiRequest("PATCH", `/api/proposals/${id}`, data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/proposals"] });
      toast({ title: "Éxito", description: "Propuesta actualizada" });
    },
  });

  const deleteActivityMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/activities/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/activities"] });
      toast({ title: "Éxito", description: "Actividad eliminada" });
    },
  });

  const deleteNewsMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/news/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/news"] });
      toast({ title: "Éxito", description: "Noticia eliminada" });
    },
  });

  const deleteProposalMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/proposals/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/proposals"] });
      toast({ title: "Éxito", description: "Propuesta eliminada" });
    },
  });

  const homeForm = useForm({
    resolver: zodResolver(insertHomeContentSchema),
    values: homeContent ? {
      heroTitle: homeContent.heroTitle,
      heroSubtitle: homeContent.heroSubtitle,
      heroImage: homeContent.heroImage || "",
      allianceName: homeContent.allianceName || "ALIANZA POR EL CAMBIO",
      allianceMovement: homeContent.allianceMovement || "ALIANZA POR EL PROGRESO 2026",
      candidateName: homeContent.candidateName || "Candidato Lista 1",
      candidateRole: homeContent.candidateRole || "Opción a Concejal Municipal",
      candidateImage: homeContent.candidateImage || "",
      candidateListNumber: homeContent.candidateListNumber || "AL",
      theme: homeContent.theme || "colorado",
      transparencyText: homeContent.transparencyText || "Publicaremos informes trimestrales de gestión accesibles a todos los vecinos.",
    } : { 
      heroTitle: "", 
      heroSubtitle: "", 
      heroImage: "",
      allianceName: "",
      allianceMovement: "",
      candidateName: "",
      candidateRole: "",
      candidateImage: "",
      candidateListNumber: "AL",
      theme: "colorado",
      transparencyText: "Publicaremos informes trimestrales de gestión accesibles a todos los vecinos.",
    },
  });

  const activityForm = useForm({
    resolver: zodResolver(insertActivitySchema),
    defaultValues: { title: "", description: "", date: new Date().toISOString().split("T")[0], imageUrl: "" },
  });

  const newsForm = useForm({
    resolver: zodResolver(insertNewsSchema),
    defaultValues: { title: "", content: "", imageUrl: "" },
  });

  const proposalForm = useForm({
    resolver: zodResolver(insertProposalSchema),
    defaultValues: { title: "", problem: "", solution: "", category: "Salud" },
  });

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Upload failed");
      const { url } = await res.json();
      callback(url);
      toast({ title: "Éxito", description: "Imagen subida correctamente" });
    } catch (err) {
      toast({ title: "Error", description: "Error al subir imagen", variant: "destructive" });
    }
  };

  const exportToExcel = () => {
    if (!supporters) return;
    const headers = "Nombre,Barrio,Tipo de Zona,Teléfono,Cédula,Edad,Familia,Mensaje,Fecha\n";
    const csvContent = "data:text/csv;charset=utf-8," + 
      headers + 
      supporters.map(s => `"${s.name}","${s.neighborhood}","${s.neighborhoodType}","${s.phone}","${s.cedula}","${s.ageRange}","${s.familySize}","${(s.message || "").replace(/"/g, '""')}","${s.createdAt}"`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `simpatizantes_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const stats = useMemo(() => {
    if (!supporters) return null;

    const byNeighborhood: Record<string, number> = {};
    let over18 = 0;
    let under18 = 0;
    let totalFamilySize = 0;
    let familyCount = 0;

    supporters.forEach(s => {
      // Neighborhood stats
      byNeighborhood[s.neighborhood] = (byNeighborhood[s.neighborhood] || 0) + 1;
      
      // Age stats
      if (s.ageRange === "16–17") {
        under18++;
      } else {
        over18++;
      }

      // Family size stats
      const sizeMap: Record<string, number> = { "1–2": 1.5, "3–4": 3.5, "5–6": 5.5, "7+": 8 };
      if (s.familySize && sizeMap[s.familySize]) {
        totalFamilySize += sizeMap[s.familySize];
        familyCount++;
      }
    });

    const neighborhoodData = Object.entries(byNeighborhood)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    return {
      neighborhoodData,
      over18,
      under18,
      avgFamilySize: familyCount > 0 ? (totalFamilySize / familyCount).toFixed(1) : 0,
      topNeighborhoods: neighborhoodData.slice(0, 5)
    };
  }, [supporters]);

  const filteredSupporters = useMemo(() => {
    if (!supporters) return [];
    return supporters.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           s.neighborhood.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           s.phone.includes(searchTerm);
      const matchesNeighborhood = filterNeighborhood === "all" || s.neighborhood === filterNeighborhood;
      const matchesAge = filterAge === "all" || s.ageRange === filterAge;
      return matchesSearch && matchesNeighborhood && matchesAge;
    });
  }, [supporters, searchTerm, filterNeighborhood, filterAge]);

  const uniqueNeighborhoods = useMemo(() => {
    if (!supporters) return [];
    return Array.from(new Set(supporters.map(s => s.neighborhood))).sort();
  }, [supporters]);

  if (loadingSupporters || loadingActivities || loadingNews || loadingProposals) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-red-700" />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shadow-xl z-20">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              <TrendingUp className="h-5 w-5" />
            </div>
            <h1 className="text-lg font-bold text-white tracking-tight">Electoral Pro</h1>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {[
            { id: 'overview', label: 'Panel General', icon: Home },
            { id: 'supporters', label: 'Simpatizantes', icon: UsersIcon },
            { id: 'content', label: 'Gestión Contenido', icon: Newspaper },
            { id: 'settings', label: 'Configuración', icon: Settings },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                const tabsList = document.querySelector('[role="tablist"]');
                const trigger = tabsList?.querySelector(`[value="${item.id}"]`) as HTMLButtonElement;
                trigger?.click();
              }}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all duration-200 hover:bg-slate-800 hover:text-white group"
            >
              <item.icon className="h-5 w-5 group-hover:scale-110 transition-transform" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto border-t border-slate-800">
          <div className="bg-slate-800/50 rounded-xl p-4 mb-4">
            <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-1">Usuario</p>
            <p className="text-sm font-semibold text-white truncate">{user?.username}</p>
          </div>
          <Button 
            variant="ghost" 
            onClick={() => logoutMutation.mutate()} 
            className="w-full justify-start text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-xl"
          >
            <LogOut className="h-5 w-5 mr-3" /> Salir del Sistema
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-10">
          <h2 className="text-xl font-bold text-slate-800">Panel de Control Electoral</h2>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 px-4 py-2 bg-slate-50 rounded-full border border-slate-100">
              <Palette className="h-4 w-4 text-slate-400" />
              <Select value={theme} onValueChange={setTheme}>
                <SelectTrigger className="border-none bg-transparent shadow-none focus:ring-0 w-[140px] h-auto p-0 text-sm font-medium">
                  <SelectValue placeholder="Estilo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="colorado">Colorado (Rojo)</SelectItem>
                  <SelectItem value="alianza">Alianza (Naranja)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold border-2 border-white shadow-sm">
              {user?.username?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="hidden">
              <TabsTrigger value="overview">Resumen</TabsTrigger>
              <TabsTrigger value="supporters">Simpatizantes</TabsTrigger>
              <TabsTrigger value="content">Contenido</TabsTrigger>
              <TabsTrigger value="settings">Ajustes Web</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-0 space-y-8">
              {/* Existing modernized statistics section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card className="bg-white shadow-md hover:shadow-lg transition-all duration-300 border-none rounded-xl overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Total Simpatizantes</p>
                      <h3 className="text-4xl font-bold text-slate-900">{supporters?.length || 0}</h3>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <Users className="h-6 w-6 text-blue-600"/>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center text-sm">
                    <span className="flex items-center text-green-600 font-medium">
                      <TrendingUp className="h-4 w-4 mr-1" /> +12%
                    </span>
                    <span className="text-slate-400 ml-2">vs mes anterior</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white shadow-md hover:shadow-lg transition-all duration-300 border-none rounded-xl overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Habilitados (+18)</p>
                      <h3 className="text-4xl font-bold text-slate-900">{stats?.over18 || 0}</h3>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg">
                      <UserCheck className="h-6 w-6 text-green-600"/>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-green-500 h-full rounded-full" 
                        style={{ width: `${supporters?.length ? ((stats?.over18 || 0) / supporters.length * 100) : 0}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-slate-400 mt-2">Padrón potencial: {supporters?.length ? Math.round((stats?.over18 || 0) / supporters.length * 100) : 0}%</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white shadow-md hover:shadow-lg transition-all duration-300 border-none rounded-xl overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Futuros Votantes</p>
                      <h3 className="text-4xl font-bold text-slate-900">{stats?.under18 || 0}</h3>
                    </div>
                    <div className="p-3 bg-orange-50 rounded-lg">
                      <UserMinus className="h-6 w-6 text-orange-600"/>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm text-slate-600">Jóvenes de 16-17 años con interés en la campaña.</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white shadow-md hover:shadow-lg transition-all duration-300 border-none rounded-xl overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Alcance Familiar</p>
                      <h3 className="text-4xl font-bold text-slate-900">{stats?.avgFamilySize || 0}</h3>
                    </div>
                    <div className="p-3 bg-purple-50 rounded-lg">
                      <Home className="h-6 w-6 text-purple-600"/>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center text-sm text-slate-500">
                    <UsersIcon className="h-4 w-4 mr-1 text-purple-400" />
                    <span>Promedio de personas por hogar</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              <Card className="lg:col-span-2 bg-white shadow-md border-none rounded-xl overflow-hidden">
                <CardHeader className="border-b border-slate-50 pb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-xl font-bold text-slate-800">Simpatizantes por Barrio</CardTitle>
                      <CardDescription className="text-slate-500">Distribución geográfica detallada del apoyo electoral</CardDescription>
                    </div>
                    <div className="hidden sm:block">
                      <Button variant="outline" size="sm" className="text-xs font-semibold uppercase tracking-wider text-slate-500 border-slate-200">
                        Ver Reporte Completo
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-8">
                  <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart 
                        data={stats?.neighborhoodData || []} 
                        margin={{ top: 10, right: 30, left: 0, bottom: 60 }}
                        barSize={40}
                      >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis 
                          dataKey="name" 
                          angle={-45} 
                          textAnchor="end" 
                          interval={0} 
                          height={80} 
                          tick={{fontSize: 12, fill: '#64748b', fontWeight: 500}}
                          axisLine={{stroke: '#e2e8f0'}}
                        />
                        <YAxis 
                          tick={{fontSize: 12, fill: '#64748b'}} 
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            borderRadius: '12px', 
                            border: 'none', 
                            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)',
                            padding: '12px'
                          }}
                          cursor={{fill: '#f8fafc'}}
                        />
                        <Bar 
                          dataKey="value" 
                          name="Simpatizantes" 
                          radius={[6, 6, 0, 0]}
                          animationDuration={1500}
                          animationEasing="ease-out"
                          label={{ position: 'top', fill: '#64748b', fontSize: 12, fontWeight: 600, offset: 10 }}
                        >
                          {stats?.neighborhoodData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index % 2 === 0 ? "#2563eb" : "#3b82f6"} fillOpacity={0.8 + (index % 3) * 0.1} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 gap-8">
                <Card className="bg-white shadow-md border-none rounded-xl overflow-hidden">
                  <CardHeader className="border-b border-slate-50 pb-4">
                    <CardTitle className="text-xl font-bold text-slate-800">Distribución por Edad</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="h-[260px] w-full flex items-center justify-center">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={[
                              { name: 'Mayores de 18', value: stats?.over18 || 0 },
                              { name: 'Menores de 18', value: stats?.under18 || 0 }
                            ]}
                            cx="50%"
                            cy="50%"
                            innerRadius={70}
                            outerRadius={100}
                            paddingAngle={8}
                            dataKey="value"
                            animationDuration={1500}
                          >
                            <Cell fill="#2563eb" stroke="none" />
                            <Cell fill="#f97316" stroke="none" />
                          </Pie>
                          <Tooltip 
                            contentStyle={{ 
                              borderRadius: '12px', 
                              border: 'none', 
                              boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' 
                            }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="absolute flex flex-col items-center justify-center">
                        <span className="text-3xl font-bold text-slate-800">{supporters?.length || 0}</span>
                        <span className="text-xs font-medium text-slate-400 uppercase">Total</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="flex flex-col items-center p-3 bg-blue-50 rounded-xl">
                        <div className="flex items-center text-xs font-bold text-blue-600 mb-1">
                          <div className="w-2 h-2 rounded-full bg-blue-600 mr-2" />
                          VOTANTES
                        </div>
                        <span className="text-lg font-bold text-slate-800">{stats?.over18 || 0}</span>
                        <span className="text-[10px] text-slate-400">{supporters?.length ? Math.round((stats?.over18 || 0) / supporters.length * 100) : 0}%</span>
                      </div>
                      <div className="flex flex-col items-center p-3 bg-orange-50 rounded-xl">
                        <div className="flex items-center text-xs font-bold text-orange-600 mb-1">
                          <div className="w-2 h-2 rounded-full bg-orange-600 mr-2" />
                          JÓVENES
                        </div>
                        <span className="text-lg font-bold text-slate-800">{stats?.under18 || 0}</span>
                        <span className="text-[10px] text-slate-400">{supporters?.length ? Math.round((stats?.under18 || 0) / supporters.length * 100) : 0}%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white shadow-md border-none rounded-xl overflow-hidden">
                  <CardHeader className="border-b border-slate-50 pb-4">
                    <CardTitle className="text-xl font-bold text-slate-800">Top Barrios</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      {stats?.topNeighborhoods.map((n, i) => (
                        <div key={n.name} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors">
                          <div className="flex items-center gap-4">
                            <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                              i === 0 ? 'bg-yellow-400 text-white shadow-sm' : 
                              i === 1 ? 'bg-slate-300 text-white shadow-sm' : 
                              i === 2 ? 'bg-amber-600 text-white shadow-sm' : 
                              'bg-slate-100 text-slate-400'
                            }`}>
                              {i + 1}
                            </span>
                            <div className="flex flex-col">
                              <span className="text-sm font-bold text-slate-700">{n.name}</span>
                              <div className="w-32 bg-slate-100 h-1 rounded-full mt-1.5 overflow-hidden">
                                <div 
                                  className="bg-blue-500 h-full rounded-full" 
                                  style={{ width: `${(n.value / (stats?.topNeighborhoods[0]?.value || 1)) * 100}%` }}
                                ></div>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-lg font-bold text-blue-600">{n.value}</span>
                            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">Personas</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="supporters">
            <Card className="shadow-sm">
              <CardHeader className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-2xl font-bold">Gestión de Simpatizantes</CardTitle>
                  <CardDescription>Visualiza y filtra los datos territoriales de la campaña.</CardDescription>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button onClick={exportToExcel} variant="outline" className="border-blue-200 hover:bg-blue-50">
                    <Download className="h-4 w-4 mr-2 text-blue-600" /> Exportar CSV
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="Buscar por nombre, barrio o teléfono..." 
                      className="pl-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <Select value={filterNeighborhood} onValueChange={setFilterNeighborhood}>
                    <SelectTrigger className="w-full md:w-[200px]">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Filtrar por Barrio" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos los Barrios</SelectItem>
                      {uniqueNeighborhoods.map(n => (
                        <SelectItem key={n} value={n}>{n}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={filterAge} onValueChange={setFilterAge}>
                    <SelectTrigger className="w-full md:w-[150px]">
                      <SelectValue placeholder="Edad" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todas las edades</SelectItem>
                      <SelectItem value="16–17">16–17 años</SelectItem>
                      <SelectItem value="18–25">18–25 años</SelectItem>
                      <SelectItem value="26–40">26–40 años</SelectItem>
                      <SelectItem value="41–60">41–60 años</SelectItem>
                      <SelectItem value="60+">60+ años</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="rounded-md border">
                  <Table>
                    <TableHeader className="bg-gray-50">
                      <TableRow>
                        <TableHead className="font-bold">Nombre</TableHead>
                        <TableHead className="font-bold">Barrio</TableHead>
                        <TableHead className="font-bold">Zona</TableHead>
                        <TableHead className="font-bold">Teléfono</TableHead>
                        <TableHead className="font-bold">Cédula</TableHead>
                        <TableHead className="font-bold text-center">Edad</TableHead>
                        <TableHead className="font-bold text-center">Familia</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredSupporters.length > 0 ? (
                        filteredSupporters.map((s) => (
                          <TableRow key={s.id} className="hover:bg-gray-50/50">
                            <TableCell className="font-medium">{s.name}</TableCell>
                            <TableCell>{s.neighborhood}</TableCell>
                            <TableCell>
                              <span className="px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-blue-700">
                                {s.neighborhoodType}
                              </span>
                            </TableCell>
                            <TableCell>{s.phone}</TableCell>
                            <TableCell className="font-mono text-xs">{s.cedula}</TableCell>
                            <TableCell className="text-center">
                              <span className={`px-2 py-1 rounded-md text-xs ${s.ageRange === '16–17' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>
                                {s.ageRange}
                              </span>
                            </TableCell>
                            <TableCell className="text-center font-bold text-muted-foreground">{s.familySize}</TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                            No se encontraron simpatizantes con los filtros aplicados.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
                <div className="mt-4 text-sm text-muted-foreground">
                  Mostrando {filteredSupporters.length} de {supporters?.length} registros
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="content">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div><CardTitle>En los Barrios (Actividades)</CardTitle><CardDescription>Gestiona las actividades territoriales.</CardDescription></div>
                  <Dialog>
                    <DialogTrigger asChild><Button size="sm"><Plus className="h-4 w-4 mr-2"/> Nueva Actividad</Button></DialogTrigger>
                    <DialogContent>
                      <DialogHeader><DialogTitle>Crear Actividad</DialogTitle></DialogHeader>
                      <Form {...activityForm}><form onSubmit={activityForm.handleSubmit(data => createActivityMutation.mutate(data))} className="space-y-4">
                        <FormField control={activityForm.control} name="title" render={({field}) => (<FormItem><FormLabel>Título</FormLabel><FormControl><Input {...field}/></FormControl></FormItem>)}/>
                        <FormField control={activityForm.control} name="description" render={({field}) => (<FormItem><FormLabel>Descripción</FormLabel><FormControl><Textarea {...field}/></FormControl></FormItem>)}/>
                        <FormField control={activityForm.control} name="date" render={({field}) => (
                          <FormItem>
                            <FormLabel>Fecha</FormLabel>
                            <FormControl>
                              <Input 
                                type="date" 
                                {...field} 
                                value={field.value ? (typeof field.value === 'string' ? field.value.split('T')[0] : (field.value instanceof Date ? field.value.toISOString().split('T')[0] : new Date(field.value).toISOString().split('T')[0])) : ''} 
                                onChange={(e) => {
                                  // Ensure we store it as a string YYYY-MM-DD for the form state
                                  // The backend z.coerce.date() will handle the conversion to Date object
                                  field.onChange(e.target.value);
                                }}
                              />
                            </FormControl>
                          </FormItem>
                        )}/>
                        <FormField control={activityForm.control} name="imageUrl" render={({field}) => (<FormItem><FormLabel>Imagen URL</FormLabel><FormControl><Input {...field}/></FormControl></FormItem>)}/>
                        <div className="flex gap-2">
                          <Input type="file" onChange={(e) => handleFileUpload(e, (url) => activityForm.setValue("imageUrl", url))} />
                        </div>
                        <Button type="submit" className="w-full" disabled={createActivityMutation.isPending}>Crear</Button>
                      </form></Form>
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {activities?.map(a => (
                      <div key={a.id} className="p-3 border rounded-lg flex justify-between items-center">
                        <div>
                          <p className="font-medium">{a.title}</p>
                          <p className="text-xs text-muted-foreground">{new Date(a.date).toLocaleDateString()}</p>
                        </div>
                        <div className="flex gap-1">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="sm" onClick={() => {
                                activityForm.reset({
                                  title: a.title,
                                  description: a.description,
                                  date: new Date(a.date).toISOString().split("T")[0],
                                  imageUrl: a.imageUrl || ""
                                });
                              }}>
                                <Pencil className="h-4 w-4 text-primary" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader><DialogTitle>Editar Actividad</DialogTitle></DialogHeader>
                              <Form {...activityForm}><form onSubmit={activityForm.handleSubmit(data => updateActivityMutation.mutate({ id: a.id, data }))} className="space-y-4">
                                <FormField control={activityForm.control} name="title" render={({field}) => (<FormItem><FormLabel>Título</FormLabel><FormControl><Input {...field}/></FormControl></FormItem>)}/>
                                <FormField control={activityForm.control} name="description" render={({field}) => (<FormItem><FormLabel>Descripción</FormLabel><FormControl><Textarea {...field}/></FormControl></FormItem>)}/>
                                <FormField control={activityForm.control} name="date" render={({field}) => (
                                  <FormItem>
                                    <FormLabel>Fecha</FormLabel>
                                    <FormControl>
                                      <Input 
                                        type="date" 
                                        {...field} 
                                        value={field.value ? (field.value instanceof Date ? field.value.toISOString().split('T')[0] : (typeof field.value === 'string' && field.value.includes('T') ? field.value.split('T')[0] : field.value)) : ''} 
                                        onChange={(e) => field.onChange(e.target.value)}
                                      />
                                    </FormControl>
                                  </FormItem>
                                )}/>
                                <FormField control={activityForm.control} name="imageUrl" render={({field}) => (<FormItem><FormLabel>Imagen URL</FormLabel><FormControl><Input {...field}/></FormControl></FormItem>)}/>
                                <div className="flex gap-2">
                                  <Input type="file" onChange={(e) => handleFileUpload(e, (url) => activityForm.setValue("imageUrl", url))} />
                                </div>
                                <Button type="submit" className="w-full" disabled={updateActivityMutation.isPending}>Actualizar</Button>
                              </form></Form>
                            </DialogContent>
                          </Dialog>
                          <Button variant="ghost" size="sm" onClick={() => deleteActivityMutation.mutate(a.id)} disabled={deleteActivityMutation.isPending}>
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div><CardTitle>Noticias y Blog</CardTitle><CardDescription>Gestiona las publicaciones de la campaña.</CardDescription></div>
                  <Dialog>
                    <DialogTrigger asChild><Button size="sm"><Plus className="h-4 w-4 mr-2"/> Nueva Noticia</Button></DialogTrigger>
                    <DialogContent>
                      <DialogHeader><DialogTitle>Publicar Noticia</DialogTitle></DialogHeader>
                      <Form {...newsForm}><form onSubmit={newsForm.handleSubmit(data => createNewsMutation.mutate(data))} className="space-y-4">
                        <FormField control={newsForm.control} name="title" render={({field}) => (<FormItem><FormLabel>Título</FormLabel><FormControl><Input {...field}/></FormControl></FormItem>)}/>
                        <FormField control={newsForm.control} name="content" render={({field}) => (<FormItem><FormLabel>Contenido</FormLabel><FormControl><Textarea {...field}/></FormControl></FormItem>)}/>
                        <FormField control={newsForm.control} name="imageUrl" render={({field}) => (<FormItem><FormLabel>Imagen URL</FormLabel><FormControl><Input {...field}/></FormControl></FormItem>)}/>
                        <div className="flex gap-2">
                          <Input type="file" onChange={(e) => handleFileUpload(e, (url) => newsForm.setValue("imageUrl", url))} />
                        </div>
                        <Button type="submit" className="w-full" disabled={createNewsMutation.isPending}>Publicar</Button>
                      </form></Form>
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {news?.map(n => (
                      <div key={n.id} className="p-3 border rounded-lg flex justify-between items-center">
                        <div>
                          <p className="font-medium">{n.title}</p>
                          <p className="text-xs text-muted-foreground">{new Date(n.date).toLocaleDateString()}</p>
                        </div>
                        <div className="flex gap-1">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="sm" onClick={() => {
                                newsForm.reset({
                                  title: n.title,
                                  content: n.content,
                                  imageUrl: n.imageUrl || ""
                                });
                              }}>
                                <Pencil className="h-4 w-4 text-primary" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader><DialogTitle>Editar Noticia</DialogTitle></DialogHeader>
                              <Form {...newsForm}><form onSubmit={newsForm.handleSubmit(data => updateNewsMutation.mutate({ id: n.id, data }))} className="space-y-4">
                                <FormField control={newsForm.control} name="title" render={({field}) => (<FormItem><FormLabel>Título</FormLabel><FormControl><Input {...field}/></FormControl></FormItem>)}/>
                                <FormField control={newsForm.control} name="content" render={({field}) => (<FormItem><FormLabel>Contenido</FormLabel><FormControl><Textarea {...field}/></FormControl></FormItem>)}/>
                                <FormField control={newsForm.control} name="imageUrl" render={({field}) => (<FormItem><FormLabel>Imagen URL</FormLabel><FormControl><Input {...field}/></FormControl></FormItem>)}/>
                                <div className="flex gap-2">
                                  <Input type="file" onChange={(e) => handleFileUpload(e, (url) => newsForm.setValue("imageUrl", url))} />
                                </div>
                                <Button type="submit" className="w-full" disabled={updateNewsMutation.isPending}>Actualizar</Button>
                              </form></Form>
                            </DialogContent>
                          </Dialog>
                          <Button variant="ghost" size="sm" onClick={() => deleteNewsMutation.mutate(n.id)} disabled={deleteNewsMutation.isPending}>
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="md:col-span-2">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div><CardTitle>Propuestas</CardTitle><CardDescription>Plan de gobierno segmentado.</CardDescription></div>
                  <Dialog>
                    <DialogTrigger asChild><Button size="sm"><Plus className="h-4 w-4 mr-2"/> Nueva Propuesta</Button></DialogTrigger>
                    <DialogContent>
                      <DialogHeader><DialogTitle>Añadir Propuesta</DialogTitle></DialogHeader>
                      <Form {...proposalForm}><form onSubmit={proposalForm.handleSubmit(data => createProposalMutation.mutate(data))} className="space-y-4">
                        <FormField control={proposalForm.control} name="title" render={({field}) => (<FormItem><FormLabel>Título</FormLabel><FormControl><Input {...field}/></FormControl></FormItem>)}/>
                        <FormField control={proposalForm.control} name="problem" render={({field}) => (<FormItem><FormLabel>El Problema</FormLabel><FormControl><Textarea {...field}/></FormControl></FormItem>)}/>
                        <FormField control={proposalForm.control} name="solution" render={({field}) => (<FormItem><FormLabel>Nuestra Solución</FormLabel><FormControl><Textarea {...field}/></FormControl></FormItem>)}/>
                        <FormField control={proposalForm.control} name="category" render={({field}) => (
                          <FormItem><FormLabel>Categoría</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Selecciona una categoría"/></SelectTrigger></FormControl>
                              <SelectContent><SelectItem value="Salud">Salud</SelectItem><SelectItem value="Educación">Educación</SelectItem><SelectItem value="Infraestructura">Infraestructura</SelectItem><SelectItem value="Seguridad">Seguridad</SelectItem></SelectContent>
                            </Select>
                          </FormItem>
                        )}/>
                        <Button type="submit" className="w-full" disabled={createProposalMutation.isPending}>Añadir</Button>
                      </form></Form>
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {proposals?.map(p => (
                      <div key={p.id} className="p-3 border rounded-lg flex justify-between items-center">
                        <div>
                          <p className="font-medium">{p.title}</p>
                          <p className="text-xs bg-gray-100 px-2 py-1 rounded-full inline-block mt-1">{p.category}</p>
                        </div>
                        <div className="flex gap-1">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="sm" onClick={() => {
                                proposalForm.reset({
                                  title: p.title,
                                  problem: p.problem,
                                  solution: p.solution,
                                  category: p.category
                                });
                              }}>
                                <Pencil className="h-4 w-4 text-primary" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader><DialogTitle>Editar Propuesta</DialogTitle></DialogHeader>
                              <Form {...proposalForm}><form onSubmit={proposalForm.handleSubmit(data => updateProposalMutation.mutate({ id: p.id, data }))} className="space-y-4">
                                <FormField control={proposalForm.control} name="title" render={({field}) => (<FormItem><FormLabel>Título</FormLabel><FormControl><Input {...field}/></FormControl></FormItem>)}/>
                                <FormField control={proposalForm.control} name="problem" render={({field}) => (<FormItem><FormLabel>El Problema</FormLabel><FormControl><Textarea {...field}/></FormControl></FormItem>)}/>
                                <FormField control={proposalForm.control} name="solution" render={({field}) => (<FormItem><FormLabel>Nuestra Solución</FormLabel><FormControl><Textarea {...field}/></FormControl></FormItem>)}/>
                                <FormField control={proposalForm.control} name="category" render={({field}) => (
                                  <FormItem><FormLabel>Categoría</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Selecciona una categoría"/></SelectTrigger></FormControl>
                                      <SelectContent><SelectItem value="Salud">Salud</SelectItem><SelectItem value="Educación">Educación</SelectItem><SelectItem value="Infraestructura">Infraestructura</SelectItem><SelectItem value="Seguridad">Seguridad</SelectItem></SelectContent>
                                    </Select>
                                  </FormItem>
                                )}/>
                                <Button type="submit" className="w-full" disabled={updateProposalMutation.isPending}>Actualizar</Button>
                              </form></Form>
                            </DialogContent>
                          </Dialog>
                          <Button variant="ghost" size="sm" onClick={() => deleteProposalMutation.mutate(p.id)} disabled={deleteProposalMutation.isPending}>
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Ajustes de la Página de Inicio</CardTitle>
                <CardDescription>Edita el contenido visual de la sección Hero.</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...homeForm}>
                  <form onSubmit={homeForm.handleSubmit(data => updateHomeContentMutation.mutate(data))} className="space-y-6">
                    <FormField
                      control={homeForm.control}
                      name="heroTitle"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Título Hero</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={homeForm.control}
                      name="heroSubtitle"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Subtítulo Hero</FormLabel>
                          <FormControl>
                            <Textarea {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={homeForm.control}
                      name="heroImage"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Imagen Hero (Fondo de toda la sección)</FormLabel>
                          <FormControl>
                            <div className="space-y-2">
                              <Input {...field} placeholder="URL de la imagen" />
                              <div className="flex items-center gap-4">
                                <Input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, (url) => homeForm.setValue("heroImage", url))} />
                                <Upload className="h-4 w-4 text-muted-foreground" />
                              </div>
                            </div>
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={homeForm.control}
                        name="allianceName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nombre del Partido</FormLabel>
                            <FormControl>
                              <Input {...field} />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={homeForm.control}
                        name="allianceMovement"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Movimiento Político</FormLabel>
                            <FormControl>
                              <Input {...field} />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={homeForm.control}
                        name="theme"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Color de la Web</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Selecciona un color" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="colorado">Colorado (Rojo)</SelectItem>
                                <SelectItem value="alianza">Alianza (Naranja)</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={homeForm.control}
                        name="candidateName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nombre del Candidato</FormLabel>
                            <FormControl>
                              <Input {...field} />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={homeForm.control}
                        name="candidateRole"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Cargo del Candidato</FormLabel>
                            <FormControl>
                              <Input {...field} />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={homeForm.control}
                        name="candidateListNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Número de Lista (Eje: LISTA 1)</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="AL" />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={homeForm.control}
                      name="candidateImage"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Imagen del Candidato (Foto en primer plano)</FormLabel>
                          <FormControl>
                            <div className="space-y-2">
                              <Input {...field} placeholder="URL de la imagen" />
                              <div className="flex items-center gap-4">
                                <Input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, (url) => homeForm.setValue("candidateImage", url))} />
                                <Upload className="h-4 w-4 text-muted-foreground" />
                              </div>
                            </div>
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={homeForm.control}
                      name="transparencyText"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Texto de Transparencia (Rendición de Cuentas)</FormLabel>
                          <FormControl>
                            <Textarea {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <Button type="submit" className="w-full bg-red-700" disabled={updateHomeContentMutation.isPending}>
                      {updateHomeContentMutation.isPending ? "Guardando..." : "Guardar Cambios"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
