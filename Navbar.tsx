import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, UserRole } from '../types';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { INITIAL_PROFILES } from '../lib/initialData';

interface AuthContextType {
  user: UserProfile | null;
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  signUp: (data: { email: string; pass: string; fullName: string; phone: string }) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<void>;
  isAdmin: boolean;
  isSuperAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const LOCAL_USER_KEY = 'dollarflow_current_user';
const LOCAL_PROFILES_KEY = 'dollarflow_all_profiles';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize profiles list in localStorage if not exists
  useEffect(() => {
    const existing = localStorage.getItem(LOCAL_PROFILES_KEY);
    if (!existing) {
      localStorage.setItem(LOCAL_PROFILES_KEY, JSON.stringify(INITIAL_PROFILES));
    }
    
    // Check saved local session
    const savedUser = localStorage.getItem(LOCAL_USER_KEY);
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        // Force admin check for special email
        if (parsed.email?.toLowerCase() === 'irfandeveloperbd@gmail.com') {
          parsed.role = 'super_admin';
        }
        setUser(parsed);
      } catch (e) {
        console.error('Failed parsing saved user', e);
      }
    } else {
      setUser(null);
    }

    if (isSupabaseConfigured && supabase) {
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session?.user) {
          fetchSupabaseProfile(session.user.id, session.user.email || '');
        }
      });

      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          fetchSupabaseProfile(session.user.id, session.user.email || '');
        } else {
          // Keep current local user or null
        }
      });

      return () => subscription.unsubscribe();
    }

    setIsLoading(false);
  }, []);

  const fetchSupabaseProfile = async (uid: string, email: string) => {
    if (!supabase) return;
    try {
      const { data, error } = await supabase.from('profiles').select('*').eq('id', uid).single();
      if (data) {
        let prof: UserProfile = data;
        if (email.toLowerCase() === 'irfandeveloperbd@gmail.com') {
          prof.role = 'super_admin';
        }
        setUser(prof);
        localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(prof));
      } else if (error) {
        console.error('Error loading Supabase profile:', error);
      }
    } catch (e) {
      console.error('Supabase profile fetch error:', e);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, pass: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    const cleanEmail = email.trim().toLowerCase();

    // 1. Try Supabase if configured
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password: pass,
      });

      if (error) {
        setIsLoading(false);
        return { success: false, error: error.message };
      }

      if (data.user) {
        await fetchSupabaseProfile(data.user.id, cleanEmail);
        setIsLoading(false);
        return { success: true };
      }
    }

    // 2. Local fallback login
    const profiles: UserProfile[] = JSON.parse(localStorage.getItem(LOCAL_PROFILES_KEY) || '[]');
    let target = profiles.find((p) => p.email.toLowerCase() === cleanEmail);

    if (!target) {
      // Auto-create user if first time logging in or registering locally
      const isSpecialAdmin = cleanEmail === 'irfandeveloperbd@gmail.com';
      target = {
        id: `user-${Date.now()}`,
        email: cleanEmail,
        full_name: isSpecialAdmin ? 'Irfan (Super Admin)' : cleanEmail.split('@')[0],
        phone: isSpecialAdmin ? '01616828106' : '01700000000',
        role: isSpecialAdmin ? 'super_admin' : 'user',
        account_status: 'active',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      profiles.push(target);
      localStorage.setItem(LOCAL_PROFILES_KEY, JSON.stringify(profiles));
    } else {
      if (cleanEmail === 'irfandeveloperbd@gmail.com') {
        target.role = 'super_admin';
      }
    }

    setUser(target);
    localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(target));
    setIsLoading(false);
    return { success: true };
  };

  const signUp = async (data: { email: string; pass: string; fullName: string; phone: string }): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    const cleanEmail = data.email.trim().toLowerCase();
    const isSpecialAdmin = cleanEmail === 'irfandeveloperbd@gmail.com';

    if (isSupabaseConfigured && supabase) {
      const { data: res, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password: data.pass,
        options: {
          data: {
            full_name: data.fullName,
            phone: data.phone,
          },
        },
      });

      if (error) {
        setIsLoading(false);
        return { success: false, error: error.message };
      }

      if (res.user) {
        const newProf: UserProfile = {
          id: res.user.id,
          email: cleanEmail,
          full_name: data.fullName,
          phone: data.phone,
          role: isSpecialAdmin ? 'super_admin' : 'user',
          account_status: 'active',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        setUser(newProf);
        localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(newProf));
        setIsLoading(false);
        return { success: true };
      }
    }

    // Local signup fallback
    const profiles: UserProfile[] = JSON.parse(localStorage.getItem(LOCAL_PROFILES_KEY) || '[]');
    if (profiles.some((p) => p.email.toLowerCase() === cleanEmail)) {
      setIsLoading(false);
      return { success: false, error: 'An account with this email already exists.' };
    }

    const newProf: UserProfile = {
      id: `user-${Date.now()}`,
      email: cleanEmail,
      full_name: data.fullName,
      phone: data.phone,
      role: isSpecialAdmin ? 'super_admin' : 'user',
      account_status: 'active',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    profiles.push(newProf);
    localStorage.setItem(LOCAL_PROFILES_KEY, JSON.stringify(profiles));
    setUser(newProf);
    localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(newProf));
    setIsLoading(false);
    return { success: true };
  };

  const logout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    localStorage.removeItem(LOCAL_USER_KEY);
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!user) return;
    const updated = { ...user, ...updates, updated_at: new Date().toISOString() };
    
    // Ensure special admin stays super_admin
    if (updated.email?.toLowerCase() === 'irfandeveloperbd@gmail.com') {
      updated.role = 'super_admin';
    }

    setUser(updated);
    localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(updated));

    // Update profiles list
    const profiles: UserProfile[] = JSON.parse(localStorage.getItem(LOCAL_PROFILES_KEY) || '[]');
    const idx = profiles.findIndex((p) => p.id === user.id);
    if (idx !== -1) {
      profiles[idx] = updated;
      localStorage.setItem(LOCAL_PROFILES_KEY, JSON.stringify(profiles));
    }

    if (isSupabaseConfigured && supabase) {
      await supabase.from('profiles').update(updates).eq('id', user.id);
    }
  };

  const isAdmin = Boolean(user && ['super_admin', 'admin', 'support_agent'].includes(user.role));
  const isSuperAdmin = Boolean(user && ['super_admin', 'admin'].includes(user.role));

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        signUp,
        logout,
        updateProfile,
        isAdmin,
        isSuperAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
