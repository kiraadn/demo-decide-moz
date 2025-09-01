import React, { useState, useEffect } from 'react';
import { Activity, AlertTriangle, TrendingUp, Users, Bed, Pill, Heart, Clock, CheckCircle, AlertCircle, XCircle, BarChart3, Calendar, DollarSign, Stethoscope } from 'lucide-react';

const DecideMZDemo = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState('dashboard');
  const [alerts, setAlerts] = useState([
    { id: 1, type: 'critical', message: 'Ruptura de Oxigênio - 8 horas restantes', time: '14:32', department: 'UTI' },
    { id: 2, type: 'high', message: 'Ocupação UTI: 96% - Próximo ao limite crítico', time: '14:15', department: 'UTI' },
    { id: 3, type: 'high', message: 'Absentismo Enfermagem: 28% acima do normal', time: '13:45', department: 'Pediatria' },
    { id: 4, type: 'medium', message: 'Manutenção preventiva equipamento vencida', time: '12:30', department: 'Radiologia' }
  ]);

  const [simulationActive, setSimulationActive] = useState(false);
  const [choleraSim, setCholeraSim] = useState(false);

  // Dados do hospital em tempo real
  const [hospitalData, setHospitalData] = useState({
    occupancy: 87,
    waitingPatients: 23,
    availableBeds: 45,
    staffPresent: 94,
    medicineStock: 92,
    equipmentStatus: 89,
    budgetExecution: 76,
    patientSatisfaction: 4.2
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      // Simular mudanças nos dados em tempo real
      if (!choleraSim) {
        setHospitalData(prev => ({
          ...prev,
          waitingPatients: Math.max(15, prev.waitingPatients + Math.floor(Math.random() * 5) - 2),
          occupancy: Math.min(100, Math.max(75, prev.occupancy + Math.floor(Math.random() * 3) - 1))
        }));
      }
    }, 3000);

    return () => clearInterval(timer);
  }, [choleraSim]);

  const MetricCard = ({ title, value, unit, icon: Icon, trend, color = "blue" }) => {
    const colorClasses = {
      blue: "border-blue-500 text-blue-600 text-blue-500",
      yellow: "border-yellow-500 text-yellow-600 text-yellow-500", 
      green: "border-green-500 text-green-600 text-green-500",
      purple: "border-purple-500 text-purple-600 text-purple-500",
      red: "border-red-500 text-red-600 text-red-500"
    };

    return (
      <div className={`bg-white p-4 rounded-lg shadow-md border-l-4 ${colorClasses[color].split(' ')[0]}`}>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-medium text-gray-600">{title}</h3>
            <p className={`text-2xl font-bold ${colorClasses[color].split(' ')[1]}`}>
              {value}{unit}
            </p>
          </div>
          <Icon className={`h-8 w-8 ${colorClasses[color].split(' ')[2]}`} />
        </div>
        {trend && (
          <div className="mt-2 flex items-center">
            <TrendingUp className="h-4 w-4 text-green-500" />
            <span className="text-sm text-green-600 ml-1">{trend}</span>
          </div>
        )}
      </div>
    );
  };

  const AlertBadge = ({ type, message, time, department }) => {
    const colors = {
      critical: 'bg-red-100 text-red-800 border-red-300',
      high: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      medium: 'bg-blue-100 text-blue-800 border-blue-300'
    };
    
    const icons = {
      critical: XCircle,
      high: AlertCircle,
      medium: CheckCircle
    };
    
    const Icon = icons[type];
    
    return (
      <div className={`p-3 rounded-lg border ${colors[type]} mb-2 hover:shadow-md transition-shadow`}>
        <div className="flex items-start">
          <Icon className="h-5 w-5 mr-2 mt-0.5" />
          <div className="flex-1">
            <p className="font-medium">{message}</p>
            <div className="text-sm opacity-75 mt-1">
              {department} • {time}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const startCholeraSimulation = () => {
    setCholeraSim(true);
    setSimulationActive(true);
    
    // Simular impacto do surto
    const newAlerts = [
      { id: Date.now() + 1, type: 'critical', message: 'SURTO CÓLERA: 45 casos confirmados nas últimas 6h', time: currentTime.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' }), department: 'Emergência' },
      { id: Date.now() + 2, type: 'critical', message: 'Necessário: 25 leitos isolamento adicionais', time: currentTime.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' }), department: 'Internamento' },
      { id: Date.now() + 3, type: 'high', message: 'Soro fisiológico: Estoque crítico - 500L necessários', time: currentTime.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' }), department: 'Farmácia' }
    ];
    
    setAlerts(prev => [...newAlerts, ...prev]);

    setHospitalData(prev => ({
      ...prev,
      occupancy: 98,
      waitingPatients: 67,
      availableBeds: 12,
      medicineStock: 45
    }));
  };

  const resetSimulation = () => {
    setCholeraSim(false);
    setSimulationActive(false);
    
    // Remover alertas da simulação
    setAlerts(prev => prev.filter(alert => 
      !alert.message.includes('SURTO CÓLERA') && 
      !alert.message.includes('isolamento') &&
      !alert.message.includes('Soro fisiológico')
    ));
    
    // Resetar dados
    setHospitalData({
      occupancy: 87,
      waitingPatients: 23,
      availableBeds: 45,
      staffPresent: 94,
      medicineStock: 92,
      equipmentStatus: 89,
      budgetExecution: 76,
      patientSatisfaction: 4.2
    });
  };

  const departmentData = [
    { dept: 'Urgências', patients: 23, capacity: 30, status: 'normal' },
    { dept: 'UTI', patients: choleraSim ? 19 : 18, capacity: 20, status: choleraSim ? 'critical' : 'high' },
    { dept: 'Pediatria', patients: 34, capacity: 45, status: 'normal' },
    { dept: 'Cirurgia', patients: 28, capacity: 35, status: 'normal' },
    { dept: 'Medicina Interna', patients: choleraSim ? 58 : 56, capacity: 60, status: 'high' },
    { dept: 'Maternidade', patients: 24, capacity: 30, status: 'normal' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Framework DECIDE-MZ</h1>
              <p className="text-green-100 text-lg">Hospital Central de Maputo - Sistema Inteligente</p>
            </div>
            <div className="text-right">
              <p className="text-xl font-mono bg-white/10 px-3 py-1 rounded">
                {currentTime.toLocaleTimeString('pt-PT')}
              </p>
              <p className="text-sm text-green-100 mt-1">
                {currentTime.toLocaleDateString('pt-PT', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      {choleraSim && (
        <div className="bg-red-600 text-white px-4 py-2 text-center font-medium animate-pulse">
          🚨 SIMULAÇÃO ATIVA: Surto de Cólera - Protocolo de Emergência Ativado
        </div>
      )}

      {/* Navigation */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4">
          <nav className="flex space-x-6 overflow-x-auto">
            {[
              { id: 'dashboard', label: 'Dashboard Executivo', icon: Activity },
              { id: 'alerts', label: 'Centro de Alertas', icon: AlertTriangle },
              { id: 'decisions', label: 'Decisões Colaborativas', icon: CheckCircle },
              { id: 'simulation', label: 'Simulação Cenários', icon: BarChart3 }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`py-4 px-4 border-b-2 font-medium text-sm flex items-center space-x-2 whitespace-nowrap transition-colors ${
                  activeTab === id 
                    ? 'border-blue-500 text-blue-600' 
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Visão 360° - Operações Hospitalares</h2>
            
            {/* KPIs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricCard 
                title="Ocupação de Leitos" 
                value={hospitalData.occupancy} 
                unit="%" 
                icon={Bed}
                trend="+2% vs ontem"
                color={hospitalData.occupancy > 95 ? "red" : hospitalData.occupancy > 85 ? "yellow" : "blue"}
              />
              <MetricCard 
                title="Lista de Espera" 
                value={hospitalData.waitingPatients} 
                unit=" pac." 
                icon={Users}
                color={hospitalData.waitingPatients > 50 ? "red" : hospitalData.waitingPatients > 30 ? "yellow" : "blue"}
              />
              <MetricCard 
                title="Recursos Humanos" 
                value={hospitalData.staffPresent} 
                unit="%" 
                icon={Heart}
                trend="+5% vs semana"
                color="green"
              />
              <MetricCard 
                title="Medicamentos" 
                value={hospitalData.medicineStock} 
                unit="%" 
                icon={Pill}
                color={hospitalData.medicineStock < 50 ? "red" : hospitalData.medicineStock < 70 ? "yellow" : "purple"}
              />
            </div>

            {/* Departamentos Status */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center">
                <Stethoscope className="h-5 w-5 mr-2 text-blue-500" />
                Status por Departamento
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {departmentData.map(({ dept, patients, capacity, status }) => {
                  const percentage = Math.round((patients/capacity) * 100);
                  return (
                    <div key={dept} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <h4 className="font-medium">{dept}</h4>
                      <div className="mt-2">
                        <div className="flex justify-between text-sm">
                          <span>{patients}/{capacity} pacientes</span>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            status === 'critical' ? 'bg-red-100 text-red-800' :
                            status === 'high' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                          }`}>
                            {percentage}%
                          </span>
                        </div>
                        <div className="mt-2 bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full transition-all duration-500 ${
                              status === 'critical' ? 'bg-red-500' :
                              status === 'high' ? 'bg-yellow-500' : 'bg-green-500'
                            }`}
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Métricas Financeiras */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold mb-4 flex items-center">
                  <DollarSign className="h-5 w-5 mr-2 text-green-500" />
                  Performance Financeira
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Orçamento Executado</span>
                    <span className="font-bold text-blue-600">76%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Economia vs. Planeado</span>
                    <span className="font-bold text-green-600">+$18,400</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Horas-Extras (mês)</span>
                    <span className="font-bold text-yellow-600">-42%</span>
                  </div>
                  {choleraSim && (
                    <div className="flex justify-between border-t pt-2">
                      <span className="text-red-600">Custo Emergência</span>
                      <span className="font-bold text-red-600">+$18,500</span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold mb-4 flex items-center">
                  <Activity className="h-5 w-5 mr-2 text-purple-500" />
                  Qualidade Assistencial
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Satisfação Pacientes</span>
                    <span className="font-bold text-blue-600">4.2/5.0</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tempo Médio Espera</span>
                    <span className={`font-bold ${choleraSim ? 'text-red-600' : 'text-green-600'}`}>
                      {choleraSim ? '85 min' : '32 min'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Readmissões (30 dias)</span>
                    <span className="font-bold text-yellow-600">-22%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Alerts Tab */}
        {activeTab === 'alerts' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <h2 className="text-2xl font-bold text-gray-800">Centro de Alertas Inteligentes</h2>
              <div className="flex space-x-2 flex-wrap">
                <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">
                  {alerts.filter(a => a.type === 'critical').length} Crítico
                </span>
                <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                  {alerts.filter(a => a.type === 'high').length} Alto
                </span>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  {alerts.filter(a => a.type === 'medium').length} Médio
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Alertas Ativos</h3>
                <div className="max-h-96 overflow-y-auto space-y-2">
                  {alerts.map(alert => (
                    <AlertBadge key={alert.id} {...alert} />
                  ))}
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-medium mb-4">Ações Recomendadas</h3>
                <div className="space-y-4">
                  {choleraSim && (
                    <div className="border-l-4 border-red-500 pl-4 bg-red-50 p-3 rounded">
                      <h4 className="font-medium text-red-800">Surto Cólera - Protocolo Ativado</h4>
                      <p className="text-sm text-red-700 mt-1">Isolamento pacientes, requisição soros, contacto HCB para transferências.</p>
                      <button className="mt-2 px-4 py-2 bg-red-600 text-white rounded text-sm hover:bg-red-700 transition-colors">
                        Ver Protocolo Completo
                      </button>
                    </div>
                  )}
                  
                  <div className="border-l-4 border-red-500 pl-4">
                    <h4 className="font-medium text-red-800">Oxigênio - Ação Imediata</h4>
                    <p className="text-sm text-gray-600 mt-1">Contactar fornecedor urgente. Protocolo emergência ativado automaticamente.</p>
                    <button className="mt-2 px-4 py-2 bg-red-600 text-white rounded text-sm hover:bg-red-700 transition-colors">
                      Executar Protocolo
                    </button>
                  </div>
                  
                  <div className="border-l-4 border-yellow-500 pl-4">
                    <h4 className="font-medium text-yellow-800">UTI - Preparar Transferências</h4>
                    <p className="text-sm text-gray-600 mt-1">Contactar Hospital da Polana e HCB para transferências não-críticas.</p>
                    <button className="mt-2 px-4 py-2 bg-yellow-600 text-white rounded text-sm hover:bg-yellow-700 transition-colors">
                      Iniciar Transferências
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Decisions Tab */}
        {activeTab === 'decisions' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Centro de Decisões Colaborativas</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-medium mb-4 flex items-center">
                  <Clock className="h-5 w-5 mr-2 text-blue-500" />
                  Decisões Pendentes
                </h3>
                <div className="space-y-4">
                  {[
                    { title: 'Compra Equipamento Raio-X', value: '$45,000', status: 'review', priority: 'high' },
                    { title: 'Contratação 3 Enfermeiros Pediatria', value: '', status: 'approve', priority: 'medium' },
                    { title: 'Manutenção Elevadores', value: '$8,200', status: 'schedule', priority: 'low' },
                    { title: 'Renovação Contrato Limpeza', value: '$12,000/mês', status: 'negotiate', priority: 'medium' }
                  ].map((decision, idx) => (
                    <div key={idx} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium">{decision.title}</h4>
                          {decision.value && <p className="text-sm text-gray-600">{decision.value}</p>}
                        </div>
                        <div className="text-right ml-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            decision.priority === 'high' ? 'bg-red-100 text-red-800' :
                            decision.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {decision.priority === 'high' ? 'Alta' : decision.priority === 'medium' ? 'Média' : 'Baixa'}
                          </span>
                          <div className="mt-2">
                            <button className="px-3 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700 transition-colors">
                              {decision.status === 'review' ? 'Revisar' :
                               decision.status === 'approve' ? 'Aprovar' :
                               decision.status === 'schedule' ? 'Agendar' : 'Negociar'}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-medium mb-4">Workflow de Aprovações</h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-green-500 pl-4 bg-green-50 p-3 rounded">
                    <h4 className="font-medium text-green-800">Aprovado Hoje</h4>
                    <p className="text-sm text-green-700">Compra medicamentos urgência - $8,500</p>
                    <p className="text-xs text-green-600">Aprovado por: Dr. João Silva - 11:32</p>
                  </div>
                  
                  <div className="border-l-4 border-blue-500 pl-4 bg-blue-50 p-3 rounded">
                    <h4 className="font-medium text-blue-800">Em Análise</h4>
                    <p className="text-sm text-blue-700">Proposta telemedicina rural - $25,000</p>
                    <p className="text-xs text-blue-600">Enviado para: Conselho Administração</p>
                  </div>
                  
                  <div className="border-l-4 border-yellow-500 pl-4 bg-yellow-50 p-3 rounded">
                    <h4 className="font-medium text-yellow-800">Aguarda Informações</h4>
                    <p className="text-sm text-yellow-700">Renovação equipamento laboratório</p>
                    <p className="text-xs text-yellow-600">Pendente: Orçamentos adicionais</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Simulation Tab */}
        {activeTab === 'simulation' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Simulação de Cenários</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-medium mb-4">Cenários Disponíveis</h3>
                <div className="space-y-4">
                  <div className="border rounded-lg p-4">
                    <h4 className="font-medium">Surto de Cólera</h4>
                    <p className="text-sm text-gray-600 mt-1">Simular impacto de surto com 150 casos adicionais</p>
                    <button 
                      onClick={choleraSim ? resetSimulation : startCholeraSimulation}
                      className={`mt-3 px-4 py-2 rounded text-sm font-medium transition-colors ${
                        choleraSim 
                          ? 'bg-gray-600 text-white hover:bg-gray-700' 
                          : 'bg-red-600 text-white hover:bg-red-700'
                      }`}
                    >
                      {choleraSim ? 'Parar Simulação' : 'Iniciar Simulação'}
                    </button>
                  </div>
                  
                  <div className="border rounded-lg p-4">
                    <h4 className="font-medium">Redução Orçamento 15%</h4>
                    <p className="text-sm text-gray-600 mt-1">Analisar impacto de cortes orçamentários</p>
                    <button className="mt-3 px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors">
                      Simular Cenário
                    </button>
                  </div>
                  
                  <div className="border rounded-lg p-4">
                    <h4 className="font-medium">Implementação Telemedicina</h4>
                    <p className="text-sm text-gray-600 mt-1">Projetar benefícios de consultas remotas</p>
                    <button className="mt-3 px-4 py-2 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition-colors">
                      Simular Impacto
                    </button>
                  </div>
                </div>
              </div>

              {choleraSim && (
                <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
                  <h3 className="text-lg font-medium mb-4 text-red-800">SIMULAÇÃO ATIVA: Surto de Cólera</h3>
                  
                  <div className="space-y-4">
                    <div className="bg-red-50 p-4 rounded">
                      <h4 className="font-medium text-red-800">Recursos Necessários</h4>
                      <ul className="text-sm text-red-700 mt-2 space-y-1">
                        <li>• Leitos isolamento: 25 adicionais (atual: 8 disponíveis)</li>
                        <li>• Soro fisiológico: 500L extras (estoque: 200L)</li>
                        <li>• Profissionais: 12 enfermeiros (disponível: 6)</li>
                        <li>• Equipamentos: 15 bombas infusão</li>
                      </ul>
                    </div>
                    
                    <div className="bg-yellow-50 p-4 rounded">
                      <h4 className="font-medium text-yellow-800">Ações Recomendadas</h4>
                      <ol className="text-sm text-yellow-700 mt-2 space-y-1">
                        <li>1. Activar protocolo emergência [AUTOMÁTICO]</li>
                        <li>2. Contactar HCB para transferências</li>
                        <li>3. Requisição urgente: Soros + equipamentos</li>
                        <li>4. Convocar equipa de reserva</li>
                      </ol>
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded">
                      <h4 className="font-medium text-blue-800">Impacto Projetado</h4>
                      <div className="text-sm text-blue-700 mt-2 space-y-1">
                        <div className="flex justify-between">
                          <span>Custo adicional:</span>
                          <span className="font-bold">$18,500</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Tempo resposta:</span>
                          <span className="font-bold">4 horas</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Taxa ocupação:</span>
                          <span className="font-bold">98% → 85%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Pacientes tratados:</span>
                          <span className="font-bold">45 novos casos</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-gray-800 text-white py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg font-medium">
            Demo Framework DECIDE-MZ • Desenvolvido por Linda Vitória Gilberto • ISCISA 2025
          </p>
          <p className="text-sm text-gray-400 mt-2">
            Sistema de Apoio à Decisão para Hospitais Públicos Moçambicanos
          </p>
          <div className="mt-4 flex justify-center space-x-4 text-sm">
            <span>Real-time Analytics</span>
            <span>•</span>
            <span>Smart Alerts</span>
            <span>•</span>
            <span>Collaborative Decisions</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DecideMZDemo;