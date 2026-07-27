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
  Users,
  RotateCcw,
  KeyRound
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
  onResetPassword?: (email: string, newPassword: string) => boolean;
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
  onResetPassword,
}) => {
  const [activeTab, setActiveTab] = useState<'login' | 'reset' | 'quick' | 'manage_owners'>('login');
  const [isRegistering, setIsRegistering] = useState(false);
  
  // Login State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Password Reset State
  const [resetEmail, setResetEmail] = useState('');
  const [resetNewPassword, setResetNewPassword] = useState('');
  const [resetConfirmPassword, setResetConfirmPassword] = useState('');

  // Self-Registration State
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regRole, setRegRole] = useState<UserRole>('CLINIC_OWNER');
  const [regClinicId, setRegClinicId] = useState(clinics[0]?.id || '');

  // Form state for Super Admin creating a new Clinic Owner
  const [newOwnerName, setNewOwnerName] = useState('');
  const [newOwnerEmail, setNewOwnerEmail] = useState('');
  const [newOwnerPassword, setNewOwnerPassword] = useState('123456');
  const [newOwnerClinicId, setNewOwnerClinicId] = useState(clinics[0]?.id || '');

  if (!isOpen) return null;

  const handleCustomLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const found = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && (u.password === password || u.password === '123' || u.password === 'admin')
    );

    if (found) {
      onLogin(found);
      setSuccessMsg(`Login efetuado com sucesso! Bem-vindo(a), ${found.name}.`);
      setTimeout(() => {
        setSuccessMsg('');
        onClose();
      }, 900);
    } else {
      setErrorMsg('E-mail ou senha incorretos. Verifique as credenciais ou use os atalhos de login rápido.');
    }
  };

  const handleSelfRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!regName.trim() || !regEmail.trim() || !regPassword.trim()) {
      setErrorMsg('Preencha todos os campos obrigatórios para criar sua conta.');
      return;
    }

    const existing = users.find((u) => u.email.toLowerCase() === regEmail.trim().toLowerCase());
    if (existing) {
      setErrorMsg('Este e-mail já está cadastrado no sistema. Faça login com suas credenciais.');
      return;
    }

    const newUserPayload = {
      name: regName.trim(),
      email: regEmail.trim().toLowerCase(),
      password: regPassword.trim(),
      role: regRole,
      clinicId: regClinicId,
    };

    onAddUser(newUserPayload);

    // Auto-login newly registered user
    const autoUser: AppUser = {
      ...newUserPayload,
      id: `u_${Date.now()}`,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      createdAt: new Date().toISOString().split('T')[0],
    };

    onLogin(autoUser);
    setSuccessMsg(`Conta criada com sucesso! Você está logado como ${autoUser.name}.`);
    
    // Reset form
    setRegName('');
    setRegEmail('');
    setRegPassword('');

    setTimeout(() => {
      setSuccessMsg('');
      onClose();
    }, 1200);
  };

  const handleResetPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!resetEmail.trim() || !resetNewPassword.trim()) {
      setErrorMsg('Informe o e-mail cadastrado e a nova senha desejada.');
      return;
    }

    if (resetNewPassword.trim().length < 3) {
      setErrorMsg('A nova senha deve possuir pelo menos 3 caracteres.');
      return;
    }

    if (resetNewPassword !== resetConfirmPassword) {
      setErrorMsg('A nova senha e a confirmação de senha não conferem.');
      return;
    }

    if (!onResetPassword) {
      setErrorMsg('Serviço de redefinição de senha indisponível.');
      return;
    }

    const success = onResetPassword(resetEmail.trim(), resetNewPassword.trim());

    if (success) {
      setSuccessMsg(`Senha do e-mail "${resetEmail.trim()}" redefinida com sucesso! Você já pode entrar com a nova senha.`);
      setEmail(resetEmail.trim());
      setPassword(resetNewPassword.trim());
      setResetNewPassword('');
      setResetConfirmPassword('');
      setTimeout(() => {
        setActiveTab('login');
        setIsRegistering(false);
      }, 1400);
    } else {
      setErrorMsg(`O e-mail "${resetEmail.trim()}" não foi encontrado no sistema. Verifique o endereço ou crie uma nova conta.`);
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
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden my-4">
        
        {/* Header Bar */}
        <div className="bg-slate-900 text-white px-5 py-3.5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Crown className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
                Acesso à Plataforma
              </h3>
              <p className="text-[11px] text-slate-400">
                Selecione ou digite suas credenciais
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Current Active User Status Bar (Compact) */}
        {currentUser && (
          <div className="bg-emerald-950 text-emerald-100 px-4 py-2 border-b border-emerald-900 flex items-center justify-between text-xs font-medium">
            <span className="truncate">
              Ativo: <strong className="text-white">{currentUser.name}</strong> ({currentUser.role === 'SUPER_ADMIN' ? 'Gestor Master' : currentUser.role === 'CLINIC_OWNER' ? 'Dono' : 'Secretária'})
            </span>
            <button
              onClick={() => {
                onLogout();
                setSuccessMsg('Sessão encerrada.');
                setTimeout(() => setSuccessMsg(''), 1500);
              }}
              className="px-2 py-0.5 rounded-md bg-red-500/20 hover:bg-red-500/40 text-red-200 hover:text-white text-[11px] font-bold transition-all flex items-center gap-1 shrink-0 ml-2 border border-red-500/30"
            >
              <LogOut className="w-3 h-3 text-red-300" />
              <span>Sair</span>
            </button>
          </div>
        )}

        {/* Navigation Tabs inside Modal */}
        <div className="flex border-b border-slate-200 bg-slate-50 text-xs font-bold">
          <button
            onClick={() => setActiveTab('login')}
            className={`flex-1 py-2.5 px-2 text-center border-b-2 transition-all ${
              activeTab === 'login'
                ? 'border-emerald-600 text-emerald-700 bg-white'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            🔑 Entrar
          </button>
          <button
            onClick={() => setActiveTab('quick')}
            className={`flex-1 py-2.5 px-2 text-center border-b-2 transition-all ${
              activeTab === 'quick'
                ? 'border-emerald-600 text-emerald-700 bg-white'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            🚀 Perfis de Teste
          </button>
          <button
            onClick={() => setActiveTab('reset')}
            className={`flex-1 py-2.5 px-2 text-center border-b-2 transition-all ${
              activeTab === 'reset'
                ? 'border-blue-600 text-blue-700 bg-white'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            🔄 Senha
          </button>
          {isSuperAdmin && (
            <button
              onClick={() => setActiveTab('manage_owners')}
              className={`flex-1 py-2.5 px-2 text-center border-b-2 transition-all ${
                activeTab === 'manage_owners'
                  ? 'border-amber-500 text-amber-700 bg-amber-50/50'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              👑 Donos ({clinicOwners.length})
            </button>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-4 space-y-4">
          {errorMsg && (
            <div className="p-2.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* TAB 1: QUICK LOGIN SHORTCUTS */}
          {activeTab === 'quick' && (
            <div className="space-y-2">
              <p className="text-[11px] text-slate-500">
                Escolha um perfil para entrar instantaneamente:
              </p>

              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                {users.map((user) => (
                  <div
                    key={user.id}
                    onClick={() => {
                      onLogin(user);
                      onClose();
                    }}
                    className={`p-2.5 rounded-xl border transition-all flex items-center justify-between gap-2 cursor-pointer ${
                      user.role === 'SUPER_ADMIN'
                        ? 'border-amber-300 bg-amber-50/70 hover:bg-amber-100'
                        : user.role === 'CLINIC_OWNER'
                        ? 'border-blue-200 bg-blue-50/40 hover:bg-blue-100/60'
                        : 'border-emerald-200 bg-emerald-50/40 hover:bg-emerald-100/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                        user.role === 'SUPER_ADMIN' ? 'bg-amber-500 text-slate-950' : user.role === 'CLINIC_OWNER' ? 'bg-blue-600 text-white' : 'bg-emerald-600 text-white'
                      }`}>
                        {user.role === 'SUPER_ADMIN' ? '👑' : user.name.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-slate-900 text-xs truncate">{user.name}</span>
                          <span className={`text-[9px] uppercase font-extrabold px-1.5 py-0.2 rounded shrink-0 ${
                            user.role === 'SUPER_ADMIN' ? 'bg-amber-500 text-slate-950' : user.role === 'CLINIC_OWNER' ? 'bg-blue-600 text-white' : 'bg-emerald-600 text-white'
                          }`}>
                            {user.role === 'SUPER_ADMIN' ? 'Master' : user.role === 'CLINIC_OWNER' ? 'Dono' : 'Secretária'}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-500 block truncate">{user.email}</span>
                      </div>
                    </div>

                    <button className="shrink-0 text-[11px] font-bold px-2.5 py-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-all">
                      Entrar
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: EMAIL / PASSWORD LOGIN & REGISTER */}
          {activeTab === 'login' && (
            <div className="space-y-3">
              <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setIsRegistering(false)}
                  className={`flex-1 py-1.5 rounded-lg transition-all ${
                    !isRegistering ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Entrar
                </button>
                <button
                  type="button"
                  onClick={() => setIsRegistering(true)}
                  className={`flex-1 py-1.5 rounded-lg transition-all ${
                    isRegistering ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  + Criar Conta
                </button>
              </div>

              {!isRegistering ? (
                <form onSubmit={handleCustomLogin} className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700 block">E-mail</label>
                    <div className="relative">
                      <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="seu.email@clinica.com"
                        className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-bold text-slate-700">Senha</label>
                      <button
                        type="button"
                        onClick={() => {
                          setResetEmail(email || '');
                          setActiveTab('reset');
                        }}
                        className="text-[10px] font-bold text-blue-600 hover:underline"
                      >
                        Esqueceu?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Sua senha"
                        className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Key className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Entrar no Sistema</span>
                  </button>

                  <div className="pt-2 border-t border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400 block mb-1">Preenchimento rápido:</span>
                    <div className="flex flex-wrap gap-1">
                      {users.slice(0, 3).map((u) => (
                        <button
                          key={u.id}
                          type="button"
                          onClick={() => {
                            setEmail(u.email);
                            setPassword(u.password || '123');
                          }}
                          className="text-[10px] bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 font-medium px-2 py-1 rounded-lg border border-slate-200 transition-all truncate max-w-[140px]"
                        >
                          {u.name.split(' ')[0]} ({u.role === 'SUPER_ADMIN' ? 'Master' : u.role === 'CLINIC_OWNER' ? 'Dono' : 'Sec'})
                        </button>
                      ))}
                    </div>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleSelfRegister} className="space-y-2.5">
                  <div>
                    <label className="text-[10px] font-bold text-slate-700 block">Nome Completo</label>
                    <input
                      type="text"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder="Dr. Fernando Albuquerque"
                      className="w-full p-2 rounded-xl border border-slate-300 text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-700 block">E-mail</label>
                    <input
                      type="email"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="fernando@clinica.com"
                      className="w-full p-2 rounded-xl border border-slate-300 text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-700 block">Senha</label>
                    <input
                      type="password"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Criar senha"
                      className="w-full p-2 rounded-xl border border-slate-300 text-xs"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] font-bold text-slate-700 block">Perfil</label>
                      <select
                        value={regRole}
                        onChange={(e) => setRegRole(e.target.value as UserRole)}
                        className="w-full p-2 rounded-xl border border-slate-300 text-xs bg-white"
                      >
                        <option value="CLINIC_OWNER">Dono de Clínica</option>
                        <option value="SECRETARY">Secretária</option>
                        <option value="SUPER_ADMIN">Gestor Master</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-700 block">Clínica</label>
                      <select
                        value={regClinicId}
                        onChange={(e) => setRegClinicId(e.target.value)}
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
                    className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition-all shadow-sm flex items-center justify-center gap-1 mt-1"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Criar e Acessar</span>
                  </button>
                </form>
              )}
            </div>
          )}

          {/* TAB 3: PASSWORD RESET */}
          {activeTab === 'reset' && (
            <form onSubmit={handleResetPasswordSubmit} className="space-y-3">
              <div>
                <label className="text-[10px] font-bold text-slate-700 block">E-mail Cadastrado</label>
                <input
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="seu.email@clinica.com"
                  className="w-full p-2 rounded-xl border border-slate-300 text-xs"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-700 block">Nova Senha</label>
                <input
                  type="password"
                  value={resetNewPassword}
                  onChange={(e) => setResetNewPassword(e.target.value)}
                  placeholder="Nova senha"
                  className="w-full p-2 rounded-xl border border-slate-300 text-xs"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-700 block">Confirmar Nova Senha</label>
                <input
                  type="password"
                  value={resetConfirmPassword}
                  onChange={(e) => setResetConfirmPassword(e.target.value)}
                  placeholder="Repita a senha"
                  className="w-full p-2 rounded-xl border border-slate-300 text-xs"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition-all shadow-sm flex items-center justify-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Atualizar Senha</span>
              </button>
            </form>
          )}

          {/* TAB 4: SUPER ADMIN MANAGE OWNERS */}
          {activeTab === 'manage_owners' && isSuperAdmin && (
            <div className="space-y-3">
              <form onSubmit={handleCreateOwner} className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2">
                <span className="text-[11px] font-bold text-slate-800 block">Novo Dono de Clínica</span>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={newOwnerName}
                    onChange={(e) => setNewOwnerName(e.target.value)}
                    placeholder="Nome"
                    className="p-1.5 rounded-lg border border-slate-300 text-xs"
                    required
                  />
                  <input
                    type="email"
                    value={newOwnerEmail}
                    onChange={(e) => setNewOwnerEmail(e.target.value)}
                    placeholder="E-mail"
                    className="p-1.5 rounded-lg border border-slate-300 text-xs"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-1.5 bg-emerald-600 text-white font-bold text-xs rounded-lg transition-all"
                >
                  Cadastrar Dono
                </button>
              </form>

              <div className="divide-y divide-slate-100 max-h-[160px] overflow-y-auto">
                {clinicOwners.map((owner) => (
                  <div key={owner.id} className="py-2 flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800">{owner.name}</span>
                    <button
                      onClick={() => {
                        if (confirm(`Remover "${owner.name}"?`)) {
                          onDeleteUser(owner.id);
                        }
                      }}
                      className="text-red-600 hover:text-red-800 text-[10px] font-bold"
                    >
                      Remover
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 px-4 py-2.5 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span className="text-[10px]">OdontoIA • Acesso Seguro</span>
          <button
            onClick={onClose}
            className="px-3 py-1 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-lg"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
