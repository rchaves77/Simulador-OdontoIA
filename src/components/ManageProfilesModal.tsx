import React, { useState } from 'react';
import { 
  Building2, 
  User, 
  Plus, 
  Trash2, 
  Edit3, 
  X, 
  Check, 
  ShieldCheck, 
  Sparkles, 
  Phone, 
  Mail, 
  MapPin, 
  UserPlus, 
  Building, 
  AlertCircle 
} from 'lucide-react';
import { Clinic, SecretaryProfile, AppUser } from '../types';

interface ManageProfilesModalProps {
  currentUser?: AppUser | null;
  isOpen: boolean;
  onClose: () => void;
  clinics: Clinic[];
  secretaries: SecretaryProfile[];
  activeClinicId: string;
  activeSecretaryId: string;
  onSelectClinicAndSecretary: (clinicId: string, secretaryId: string) => void;
  onAddClinic: (clinic: Omit<Clinic, 'id' | 'createdAt'>) => void;
  onUpdateClinic: (clinic: Clinic) => void;
  onDeleteClinic: (clinicId: string) => void;
  onAddSecretary: (secretary: Omit<SecretaryProfile, 'id' | 'completedScenarios' | 'totalScore' | 'level' | 'levelTitle' | 'badge' | 'ruleScores' | 'lastActive'>) => void;
  onUpdateSecretary: (secretary: SecretaryProfile) => void;
  onDeleteSecretary: (secretaryId: string) => void;
  onResetAllData?: () => void;
}

export const ManageProfilesModal: React.FC<ManageProfilesModalProps> = ({
  currentUser,
  isOpen,
  onClose,
  clinics,
  secretaries,
  activeClinicId,
  activeSecretaryId,
  onSelectClinicAndSecretary,
  onAddClinic,
  onUpdateClinic,
  onDeleteClinic,
  onAddSecretary,
  onUpdateSecretary,
  onDeleteSecretary,
  onResetAllData,
}) => {
  const isSuperAdmin = currentUser?.role === 'SUPER_ADMIN';
  const userClinicId = currentUser?.clinicId || activeClinicId;

  const [activeTab, setActiveTab] = useState<'secretaries' | 'clinics'>('secretaries');
  const [selectedClinicFilter, setSelectedClinicFilter] = useState<string>(() => {
    if (!isSuperAdmin && userClinicId) return userClinicId;
    return activeClinicId || clinics[0]?.id || 'all';
  });

  const effectiveClinicFilter = (!isSuperAdmin && userClinicId)
    ? userClinicId
    : selectedClinicFilter;

  // Form states for Clinic (Add/Edit)
  const [isAddingClinic, setIsAddingClinic] = useState(false);
  const [editingClinic, setEditingClinic] = useState<Clinic | null>(null);
  const [clinicForm, setClinicForm] = useState({
    name: '',
    city: '',
    ownerName: '',
    ownerEmail: '',
    phone: '',
  });

  // Form states for Secretary (Add/Edit)
  const [isAddingSecretary, setIsAddingSecretary] = useState(false);
  const [editingSecretary, setEditingSecretary] = useState<SecretaryProfile | null>(null);
  const [secretaryForm, setSecretaryForm] = useState({
    clinicId: activeClinicId || clinics[0]?.id || '',
    name: '',
    role: 'Secretária Principal',
    email: '',
    phone: '',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    status: 'Em Treinamento' as SecretaryProfile['status'],
  });

  if (!isOpen) return null;

  // Filtered secretaries
  const filteredSecretaries = effectiveClinicFilter === 'all'
    ? secretaries
    : secretaries.filter((s) => s.clinicId === effectiveClinicFilter);

  // Avatar presets
  const AVATAR_PRESETS = [
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  ];

  // Submit Clinic Form
  const handleSaveClinic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clinicForm.name.trim()) return;

    if (editingClinic) {
      onUpdateClinic({
        ...editingClinic,
        name: clinicForm.name,
        city: clinicForm.city,
        ownerName: clinicForm.ownerName,
        ownerEmail: clinicForm.ownerEmail,
        phone: clinicForm.phone,
      });
      setEditingClinic(null);
    } else {
      onAddClinic({
        name: clinicForm.name,
        city: clinicForm.city || 'São Paulo - SP',
        ownerName: clinicForm.ownerName || 'Dono / Administrador',
        ownerEmail: clinicForm.ownerEmail || 'contato@clinica.com.br',
        phone: clinicForm.phone || '(11) 99999-8888',
      });
      setIsAddingClinic(false);
    }

    setClinicForm({ name: '', city: '', ownerName: '', ownerEmail: '', phone: '' });
  };

  // Submit Secretary Form
  const handleSaveSecretary = (e: React.FormEvent) => {
    e.preventDefault();
    if (!secretaryForm.name.trim()) return;

    if (editingSecretary) {
      onUpdateSecretary({
        ...editingSecretary,
        clinicId: secretaryForm.clinicId,
        name: secretaryForm.name,
        role: secretaryForm.role,
        email: secretaryForm.email,
        phone: secretaryForm.phone,
        avatar: secretaryForm.avatar,
        status: secretaryForm.status,
      });
      setEditingSecretary(null);
    } else {
      onAddSecretary({
        clinicId: secretaryForm.clinicId || clinics[0]?.id || 'c1',
        name: secretaryForm.name,
        role: secretaryForm.role || 'Secretária',
        email: secretaryForm.email,
        phone: secretaryForm.phone,
        avatar: secretaryForm.avatar,
        status: secretaryForm.status,
      });
      setIsAddingSecretary(false);
    }

    setSecretaryForm({
      clinicId: activeClinicId || clinics[0]?.id || '',
      name: '',
      role: 'Secretária Principal',
      email: '',
      phone: '',
      avatar: AVATAR_PRESETS[0],
      status: 'Em Treinamento',
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full border border-slate-200 shadow-2xl my-auto overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header Modal */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Gestão Multiclínica & Secretárias</h3>
              <p className="text-xs text-slate-400">
                Cadastre, edite ou altere perfis de clínicas e atendantes em tempo real
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white bg-slate-800 p-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection Navigation */}
        <div className="bg-slate-100 border-b border-slate-200 px-5 py-2 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('secretaries')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeTab === 'secretaries'
                  ? 'bg-white text-emerald-700 shadow-sm border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Perfis de Secretárias ({secretaries.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('clinics')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeTab === 'clinics'
                  ? 'bg-white text-emerald-700 shadow-sm border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Clínicas Cadastradas ({clinics.length})</span>
            </button>
          </div>

          {/* Quick Add Button */}
          {activeTab === 'secretaries' ? (
            <button
              onClick={() => {
                setIsAddingSecretary(true);
                setEditingSecretary(null);
              }}
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm transition-all"
            >
              <UserPlus className="w-4 h-4" />
              <span>Nova Secretária</span>
            </button>
          ) : (
            <button
              onClick={() => {
                setIsAddingClinic(true);
                setEditingClinic(null);
              }}
              className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm transition-all"
            >
              <Building className="w-4 h-4" />
              <span>Nova Clínica</span>
            </button>
          )}
        </div>

        {/* Modal Scrollable Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* TAB 1: SECRETARIES LIST & CRUD */}
          {activeTab === 'secretaries' && (
            <div className="space-y-4">
              {/* Filter by Clinic */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
                <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-slate-500" />
                  Filtrar por Clínica:
                </span>
                <select
                  value={selectedClinicFilter}
                  onChange={(e) => setSelectedClinicFilter(e.target.value)}
                  className="bg-white border border-slate-300 text-slate-900 text-xs rounded-lg px-3 py-1.5 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="all">Todas as Clínicas ({secretaries.length})</option>
                  {clinics.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Form Add / Edit Secretary Overlay */}
              {(isAddingSecretary || editingSecretary) && (
                <form
                  onSubmit={handleSaveSecretary}
                  className="bg-emerald-50/80 border border-emerald-300 rounded-2xl p-5 space-y-4 shadow-sm animate-fadeIn"
                >
                  <div className="flex items-center justify-between border-b border-emerald-200 pb-2">
                    <h4 className="text-sm font-bold text-emerald-950 flex items-center gap-2">
                      <UserPlus className="w-4 h-4 text-emerald-700" />
                      {editingSecretary ? 'Editar Secretária' : 'Cadastrar Nova Secretária'}
                    </h4>
                    <button
                      type="button"
                      onClick={() => {
                        setIsAddingSecretary(false);
                        setEditingSecretary(null);
                      }}
                      className="text-slate-400 hover:text-slate-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Clínica Pertencente:
                      </label>
                      <select
                        value={secretaryForm.clinicId}
                        onChange={(e) =>
                          setSecretaryForm({ ...secretaryForm, clinicId: e.target.value })
                        }
                        className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs font-medium"
                      >
                        {clinics.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Nome da Secretária:
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Amanda Souza"
                        value={secretaryForm.name}
                        onChange={(e) =>
                          setSecretaryForm({ ...secretaryForm, name: e.target.value })
                        }
                        className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs font-medium"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Cargo / Função:
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: Atendente WhatsApp ou Recepção"
                        value={secretaryForm.role}
                        onChange={(e) =>
                          setSecretaryForm({ ...secretaryForm, role: e.target.value })
                        }
                        className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs font-medium"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Status de Prontidão:
                      </label>
                      <select
                        value={secretaryForm.status}
                        onChange={(e) =>
                          setSecretaryForm({
                            ...secretaryForm,
                            status: e.target.value as SecretaryProfile['status'],
                          })
                        }
                        className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs font-medium"
                      >
                        <option value="Em Treinamento">Em Treinamento</option>
                        <option value="Pronta">Pronta para Atender</option>
                        <option value="Precisa Atenção">Precisa Atenção / Reciclagem</option>
                      </select>
                    </div>
                  </div>

                  {/* Avatar Picker */}
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Foto de Perfil Avatar:
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {AVATAR_PRESETS.map((url, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setSecretaryForm({ ...secretaryForm, avatar: url })}
                          className={`relative rounded-full overflow-hidden border-2 transition-all ${
                            secretaryForm.avatar === url
                              ? 'border-emerald-600 ring-2 ring-emerald-500/40 scale-105'
                              : 'border-slate-200 opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img src={url} alt={`Avatar ${i}`} className="w-10 h-10 object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsAddingSecretary(false);
                        setEditingSecretary(null);
                      }}
                      className="text-xs font-semibold px-4 py-2 text-slate-600 hover:text-slate-900"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-5 py-2 rounded-xl shadow-md"
                    >
                      Salvar Secretária
                    </button>
                  </div>
                </form>
              )}

              {/* Grid of Secretaries Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredSecretaries.map((sec) => {
                  const isCurrentActive = sec.id === activeSecretaryId;
                  const secClinic = clinics.find((c) => c.id === sec.clinicId);

                  return (
                    <div
                      key={sec.id}
                      className={`p-4 rounded-2xl border transition-all ${
                        isCurrentActive
                          ? 'bg-emerald-50/70 border-emerald-500 shadow-md ring-2 ring-emerald-500/20'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={sec.avatar}
                            alt={sec.name}
                            className="w-12 h-12 rounded-full object-cover border-2 border-slate-200 shadow-sm"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <h5 className="font-bold text-slate-900 text-sm">{sec.name}</h5>
                              {isCurrentActive && (
                                <span className="bg-emerald-500 text-white text-[9px] font-bold px-2 py-0.2 rounded-full">
                                  Ativa
                                </span>
                              )}
                            </div>
                            <span className="text-xs text-slate-500 block">{sec.role}</span>
                            <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                              <Building2 className="w-3 h-3 text-emerald-600" />
                              {secClinic?.name || 'Clínica'}
                            </span>
                          </div>
                        </div>

                        {/* Actions Dropdown */}
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => {
                              setEditingSecretary(sec);
                              setIsAddingSecretary(false);
                              setSecretaryForm({
                                clinicId: sec.clinicId,
                                name: sec.name,
                                role: sec.role,
                                email: sec.email || '',
                                phone: sec.phone || '',
                                avatar: sec.avatar,
                                status: sec.status,
                              });
                            }}
                            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg"
                            title="Editar Secretária"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (secretaries.length <= 1) {
                                alert('Você precisa manter pelo menos 1 secretária cadastrada.');
                                return;
                              }
                              if (confirm(`Excluir a secretária ${sec.name}?`)) {
                                onDeleteSecretary(sec.id);
                              }
                            }}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                            title="Excluir Secretária"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Stats Overview */}
                      <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                        <div>
                          <span className="text-slate-400 block text-[10px]">Pontuação:</span>
                          <span className="font-bold text-slate-900">{sec.totalScore} pts</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[10px]">Status:</span>
                          <span
                            className={`font-bold text-[10px] px-2 py-0.5 rounded-full ${
                              sec.status === 'Pronta'
                                ? 'bg-emerald-100 text-emerald-800'
                                : sec.status === 'Precisa Atenção'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {sec.status}
                          </span>
                        </div>

                        <button
                          onClick={() => {
                            onSelectClinicAndSecretary(sec.clinicId, sec.id);
                            onClose();
                          }}
                          className={`px-3 py-1.5 rounded-lg font-bold text-xs flex items-center gap-1 transition-all ${
                            isCurrentActive
                              ? 'bg-slate-200 text-slate-700 cursor-default'
                              : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm'
                          }`}
                        >
                          {isCurrentActive ? (
                            <span>Em Uso</span>
                          ) : (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Ativar para Treino</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: CLINICS LIST & CRUD */}
          {activeTab === 'clinics' && (
            <div className="space-y-4">
              {/* Form Add / Edit Clinic */}
              {(isAddingClinic || editingClinic) && (
                <form
                  onSubmit={handleSaveClinic}
                  className="bg-blue-50/80 border border-blue-300 rounded-2xl p-5 space-y-4 shadow-sm animate-fadeIn"
                >
                  <div className="flex items-center justify-between border-b border-blue-200 pb-2">
                    <h4 className="text-sm font-bold text-blue-950 flex items-center gap-2">
                      <Building className="w-4 h-4 text-blue-700" />
                      {editingClinic ? 'Editar Clínica' : 'Cadastrar Nova Clínica'}
                    </h4>
                    <button
                      type="button"
                      onClick={() => {
                        setIsAddingClinic(false);
                        setEditingClinic(null);
                      }}
                      className="text-slate-400 hover:text-slate-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Nome da Clínica:
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Clínica Odonto Premium"
                        value={clinicForm.name}
                        onChange={(e) => setClinicForm({ ...clinicForm, name: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs font-medium"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Cidade / Estado:
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: Campinas - SP"
                        value={clinicForm.city}
                        onChange={(e) => setClinicForm({ ...clinicForm, city: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs font-medium"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Nome do Dono / Doutor:
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: Dr. Ricardo Santos"
                        value={clinicForm.ownerName}
                        onChange={(e) => setClinicForm({ ...clinicForm, ownerName: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs font-medium"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        E-mail do Gestor:
                      </label>
                      <input
                        type="email"
                        placeholder="ricardo@odontopremium.com.br"
                        value={clinicForm.ownerEmail}
                        onChange={(e) => setClinicForm({ ...clinicForm, ownerEmail: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs font-medium"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsAddingClinic(false);
                        setEditingClinic(null);
                      }}
                      className="text-xs font-semibold px-4 py-2 text-slate-600 hover:text-slate-900"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-5 py-2 rounded-xl shadow-md"
                    >
                      Salvar Clínica
                    </button>
                  </div>
                </form>
              )}

              {/* Grid of Clinics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {clinics.map((c) => {
                  const isCurrentActive = c.id === activeClinicId;
                  const clinicSecs = secretaries.filter((s) => s.clinicId === c.id);

                  return (
                    <div
                      key={c.id}
                      className={`p-5 rounded-2xl border transition-all ${
                        isCurrentActive
                          ? 'bg-blue-50/70 border-blue-500 shadow-md ring-2 ring-blue-500/20'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h5 className="font-bold text-slate-900 text-base">{c.name}</h5>
                            {isCurrentActive && (
                              <span className="bg-blue-600 text-white text-[9px] font-bold px-2 py-0.2 rounded-full">
                                Clínica Ativa
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" />
                            {c.city}
                          </p>
                          <p className="text-xs text-slate-600 font-semibold">
                            Gestor: {c.ownerName}
                          </p>
                        </div>

                        {/* Edit / Delete Buttons */}
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => {
                              setEditingClinic(c);
                              setIsAddingClinic(false);
                              setClinicForm({
                                name: c.name,
                                city: c.city,
                                ownerName: c.ownerName,
                                ownerEmail: c.ownerEmail,
                                phone: c.phone,
                              });
                            }}
                            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg"
                            title="Editar Clínica"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (clinics.length <= 1) {
                                alert('Você precisa manter pelo menos 1 clínica cadastrada.');
                                return;
                              }
                              if (confirm(`Excluir a clínica ${c.name} e suas secretárias?`)) {
                                onDeleteClinic(c.id);
                              }
                            }}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                            title="Excluir Clínica"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                        <span className="text-slate-600 font-medium">
                          👥 {clinicSecs.length} Secretária(s) Vinculada(s)
                        </span>

                        <button
                          onClick={() => {
                            const firstSec = clinicSecs[0] || secretaries[0];
                            if (firstSec) {
                              onSelectClinicAndSecretary(c.id, firstSec.id);
                              onClose();
                            }
                          }}
                          className={`px-3 py-1.5 rounded-lg font-bold text-xs ${
                            isCurrentActive
                              ? 'bg-slate-200 text-slate-700 cursor-default'
                              : 'bg-blue-600 hover:bg-blue-500 text-white shadow-sm'
                          }`}
                        >
                          {isCurrentActive ? 'Selecionada' : 'Selecionar Clínica'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-100 border-t border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 shrink-0">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            Cadastre quantas clínicas e secretárias precisar!
          </span>

          <div className="flex items-center gap-2">
            {onResetAllData && (
              <button
                type="button"
                onClick={() => {
                  if (confirm('Deseja zerar os dados e iniciar um treinamento do zero para uma nova secretária?')) {
                    onResetAllData();
                    onClose();
                  }
                }}
                className="bg-red-50 hover:bg-red-100 text-red-700 font-bold px-3.5 py-2 rounded-xl border border-red-200 transition-all flex items-center gap-1.5"
              >
                <span>Zerar / Limpar Histórico</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-5 py-2 rounded-xl"
            >
              Concluído
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
