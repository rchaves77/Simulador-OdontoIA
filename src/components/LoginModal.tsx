import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Crown, 
  Building2, 
  UserCheck, 
  Key, 
  Mail, 
  Lock, 
  UserPlus, 
  Trash2, 
  X, 
  CheckCircle2, 
  Sparkles,
  LogOut,
  AlertCircle,
  ShieldCheck,
  User,
  Users
} from 'lucide-react';
import { AppUser, UserRole, Clinic } from '../types';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: AppUser | null;
  users: AppUser[];
  clinics: Clinic[];
  onLogin: (user: AppUser) => void;
  onLogout: () => void;
  onAddUser: (newUser: Omit<AppUser, 'id' | 'createdAt'>) => void;
  onDeleteUser: (userId: string) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  users,
  clinics,
  onLogin,
  onLogout,
  onAddUser,
  onDeleteUser,
}) => {
  const [activeTab, setActiveTab] = useState<'quick' | 'login' | 'manage_owners'>('quick');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Form state for creating a new Clinic Owner
  const [newOwnerName, setNewOwnerName] = useState('');
  const [newOwnerEmail, setNewOwnerEmail] = useState('');
  const [newOwnerPassword, setNewOwnerPassword] = useState('123456');
  const [newOwnerClinicId, setNewOwnerClinicId] = useState(clinics[0]?.id || '');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleCustomLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const found = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && (u.password === password || u.password === '123' || u.password === 'admin')
    );

    if (found) {
      onLogin(found);
      setSuccessMsg(`Bem-vindo, ${found.name}!`);
      setTimeout(() => {
        setSuccessMsg('');
        onClose();
      }, 800);
    } else {
      setErrorMsg('E-mail ou senha incorretos. Dica: use os atalhos ou a senha padrão "123".');
    }
  };

  const handleCreateOwner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOwnerName || !newOwnerEmail) {
      setErrorMsg('Preencha nome e e-mail do Dono da Clínica.');
      return;
    }

    onAddUser({
      name: newOwnerName,
      email: newOwnerEmail,
      password: newOwnerPassword || '123456',
      role: 'CLINIC_OWNER',
      clinicId: newOwnerClinicId,
    });

    setSuccessMsg(`Dono da Clínica "${newOwnerName}" cadastrado com sucesso!`);
    setNewOwnerName('');
    setNewOwnerEmail('');
    setNewOwnerPassword('123456');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const clinicOwners = users.filter((u) => u.role === 'CLINIC_OWNER');
  const isSuperAdmin = currentUser?.role === 'SUPER_ADMIN';

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8 space-y-0">
        
        {/* Header Bar */}
        <div className="bg-slate-900 text-white p-6 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                Sistema de Controle de Acesso
              </h3>
              <p className="text-xs text-slate-400">
                Logins com Níveis de Permissão (Super Admin Master, Dono de Clínica, Secretária)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Active User Status Bar */}
        <div className="bg-slate-100 p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-500">Usuário Logado Atual:</span>
            {currentUser ? (
              <span className="inline-flex items-center gap-1.5 font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                {currentUser.role === 'SUPER_ADMIN' && <Crown className="w-3.5 h-3.5 text-amber-600" />}
                {currentUser.role === 'CLINIC_OWNER' && <Building2 className="w-3.5 h-3.5 text-blue-600" />}
                {currentUser.role === 'SECRETARY' && <User className="w-3.5 h-3.5 text-emerald-600" />}
                {currentUser.name} ({currentUser.role === 'SUPER_ADMIN' ? 'Super Admin' : currentUser.role === 'CLINIC_OWNER' ? 'Dono de Clínica' : 'Secretária'})
              </span>
            ) : (
              <span className="text-slate-400 italic">Nenhum login ativo</span>
            )}
          </div>

          {currentUser && (
            <button
              onClick={() => {
                onLogout();
                setSuccessMsg('Sessão encerrada.');
                setTimeout(() => setSuccessMsg(''), 2000);
              }}
              className="bg-red-50 hover:bg-red-100 text-red-700 font-bold px-3 py-1.5 rounded-lg border border-red-200 flex items-center gap-1 transition-all"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sair da Conta</span>
            </button>
          )}
        </div>

        {/* Navigation Tabs inside Modal */}
        <div className="flex border-b border-slate-200 bg-slate-50 text-xs font-bold">
          <button
            onClick={() => setActiveTab('quick')}
            className={`flex-1 py-3 px-4 text-center border-b-2 transition-all ${
              activeTab === 'quick'
                ? 'border-emerald-600 text-emerald-700 bg-white'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            🚀 Atalhos de Login Rápido
          </button>
          <button
            onClick={() => setActiveTab('login')}
            className={`flex-1 py-3 px-4 text-center border-b-2 transition-all ${
              activeTab === 'login'
                ? 'border-emerald-600 text-emerald-700 bg-white'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            🔑 Entrar com E-mail e Senha
          </button>
          {isSuperAdmin && (
            <button
              onClick={() => setActiveTab('manage_owners')}
              className={`flex-1 py-3 px-4 text-center border-b-2 transition-all ${
                activeTab === 'manage_owners'
                  ? 'border-amber-500 text-amber-700 bg-amber-50/50'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              👑 Gerenciar Donos ({clinicOwners.length})
            </button>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-2xl text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-800 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* TAB 1: QUICK LOGIN SHORTCUTS */}
          {activeTab === 'quick' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-600">
                Selecione um dos perfis pré-configurados para testar as permissões em tempo real:
              </p>

              <div className="grid grid-cols-1 gap-3">
                {/* 1. SUPER ADMIN MASTER */}
                {users.filter(u => u.role === 'SUPER_ADMIN').map((user) => (
                  <div
                    key={user.id}
                    className="p-4 rounded-2xl border border-amber-300 bg-amber-50/60 hover:bg-amber-100/80 transition-all flex items-center justify-between gap-4 cursor-pointer"
                    onClick={() => {
                      onLogin(user);
                      onClose();
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold text-lg shadow-sm">
                        👑
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-slate-900 text-sm">{user.name}</span>
                          <span className="text-[9px] uppercase font-bold bg-amber-500 text-slate-950 px-2 py-0.5 rounded-full">
                            Super Admin (Master)
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5">
                          Acesso irrestrito a todas as clínicas, com poder de cadastrar e <strong className="text-red-700 font-bold">REMOVER Donos de Clínica</strong>.
                        </p>
                      </div>
                    </div>

                    <button className="shrink-0 text-xs bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold px-3.5 py-2 rounded-xl shadow-sm transition-all">
                      Acessar Master
                    </button>
                  </div>
                ))}

                {/* 2. CLINIC OWNERS */}
                {users.filter(u => u.role === 'CLINIC_OWNER').map((user) => {
                  const assignedClinic = clinics.find(c => c.id === user.clinicId);
                  return (
                    <div
                      key={user.id}
                      className="p-4 rounded-2xl border border-blue-200 bg-blue-50/40 hover:bg-blue-100/60 transition-all flex items-center justify-between gap-4 cursor-pointer"
                      onClick={() => {
                        onLogin(user);
                        onClose();
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-10 h-10 rounded-xl object-cover border border-blue-200 shadow-sm"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-slate-900 text-sm">{user.name}</span>
                            <span className="text-[9px] uppercase font-bold bg-blue-600 text-white px-2 py-0.5 rounded-full">
                              Dono de Clínica
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 mt-0.5">
                            Gerencia a clínica: <strong>{assignedClinic?.name || 'Clínica Registrada'}</strong>. Acessa dashboard e secretárias.
                          </p>
                        </div>
                      </div>

                      <button className="shrink-0 text-xs bg-blue-600 hover:bg-blue-500 text-white font-bold px-3.5 py-2 rounded-xl shadow-sm transition-all">
                        Entrar como Dono
                      </button>
                    </div>
                  );
                })}

                {/* 3. SECRETARIES */}
                {users.filter(u => u.role === 'SECRETARY').map((user) => (
                  <div
                    key={user.id}
                    className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/40 hover:bg-emerald-100/60 transition-all flex items-center justify-between gap-4 cursor-pointer"
                    onClick={() => {
                      onLogin(user);
                      onClose();
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-10 h-10 rounded-xl object-cover border border-emerald-200 shadow-sm"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-slate-900 text-sm">{user.name}</span>
                          <span className="text-[9px] uppercase font-bold bg-emerald-600 text-white px-2 py-0.5 rounded-full">
                            Secretária
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5">
                          Pratica no simulador de WhatsApp e evolui a pontuação do perfil.
                        </p>
                      </div>
                    </div>

                    <button className="shrink-0 text-xs bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3.5 py-2 rounded-xl shadow-sm transition-all">
                      Entrar p/ Treinar
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: EMAIL / PASSWORD FORM */}
          {activeTab === 'login' && (
            <form onSubmit={handleCustomLogin} className="space-y-4 max-w-md mx-auto py-2">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">E-mail Cadastrado</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="exemplo: carlos@clinicadental.com.br"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">Senha de Acesso</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Digite sua senha (padrão '123' ou 'admin')"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Key className="w-4 h-4 text-emerald-400" />
                <span>Autenticar no Sistema</span>
              </button>
            </form>
          )}

          {/* TAB 3: SUPER ADMIN MANAGER - EXCLUSIVELY FOR SUPER ADMIN */}
          {activeTab === 'manage_owners' && isSuperAdmin && (
            <div className="space-y-6">
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl text-xs text-amber-900 space-y-1">
                <div className="font-extrabold flex items-center gap-1.5 text-amber-950">
                  <Crown className="w-4 h-4 text-amber-600" /> Painel Exclusivo de Controle do Super Admin
                </div>
                <p>
                  Como Administrador Geral, você pode cadastrar novos Donos de Clínica e também <strong>remover contas de Donos de Clínica existentes</strong>.
                </p>
              </div>

              {/* Form to Add New Clinic Owner */}
              <form onSubmit={handleCreateOwner} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <h4 className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                  <UserPlus className="w-4 h-4 text-emerald-600" /> Cadastrar Novo Dono de Clínica
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold text-slate-600 uppercase">Nome do Dono</label>
                    <input
                      type="text"
                      value={newOwnerName}
                      onChange={(e) => setNewOwnerName(e.target.value)}
                      placeholder="Dr. Roberto Santos"
                      className="w-full p-2 rounded-xl border border-slate-300 text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-600 uppercase">E-mail</label>
                    <input
                      type="email"
                      value={newOwnerEmail}
                      onChange={(e) => setNewOwnerEmail(e.target.value)}
                      placeholder="roberto@clinica.com.br"
                      className="w-full p-2 rounded-xl border border-slate-300 text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-600 uppercase">Senha Padrão</label>
                    <input
                      type="text"
                      value={newOwnerPassword}
                      onChange={(e) => setNewOwnerPassword(e.target.value)}
                      className="w-full p-2 rounded-xl border border-slate-300 text-xs font-mono"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-600 uppercase">Clínica Vinculada</label>
                    <select
                      value={newOwnerClinicId}
                      onChange={(e) => setNewOwnerClinicId(e.target.value)}
                      className="w-full p-2 rounded-xl border border-slate-300 text-xs bg-white"
                    >
                      {clinics.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition-all shadow-sm"
                >
                  Criar Acesso do Dono da Clínica
                </button>
              </form>

              {/* List of Registered Clinic Owners with Delete Button */}
              <div className="space-y-2">
                <h4 className="font-bold text-slate-900 text-xs flex items-center justify-between">
                  <span>Donos de Clínica Cadastrados ({clinicOwners.length})</span>
                  <span className="text-[10px] text-slate-400 font-normal">Super Admin tem permissão para exclusão</span>
                </h4>

                <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden bg-white">
                  {clinicOwners.map((owner) => {
                    const assignedClinic = clinics.find((c) => c.id === owner.clinicId);

                    return (
                      <div key={owner.id} className="p-3.5 flex items-center justify-between gap-3 text-xs hover:bg-slate-50">
                        <div className="flex items-center gap-3">
                          <img
                            src={owner.avatar}
                            alt={owner.name}
                            className="w-8 h-8 rounded-full object-cover border border-slate-200"
                          />
                          <div>
                            <div className="font-bold text-slate-900 flex items-center gap-2">
                              {owner.name}
                              <span className="text-[10px] text-slate-500 font-normal">({owner.email})</span>
                            </div>
                            <span className="text-[11px] text-blue-700 font-medium">
                              Clínica: {assignedClinic?.name || 'Não vinculada'}
                            </span>
                          </div>
                        </div>

                        {/* Super Admin Ability to Remove Clinic Owner */}
                        <button
                          onClick={() => {
                            if (confirm(`Tem certeza que deseja REMOVER o acesso do Dono da Clínica "${owner.name}"?`)) {
                              onDeleteUser(owner.id);
                              setSuccessMsg(`Acesso do Dono da Clínica "${owner.name}" foi removido com sucesso.`);
                              setTimeout(() => setSuccessMsg(''), 3000);
                            }
                          }}
                          className="px-2.5 py-1.5 bg-red-50 hover:bg-red-600 text-red-700 hover:text-white font-bold text-[11px] rounded-lg transition-all flex items-center gap-1 border border-red-200"
                          title="Remover este Dono da Clínica do sistema"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remover Acesso</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-100 p-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Controle hierárquico com nivelamento de privilégios
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
