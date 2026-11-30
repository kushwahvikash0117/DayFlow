import {createContext,useContext,useState} from 'react';import api from '../lib/api';
const AuthContext=createContext(null);
export function AuthProvider({children}){const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('dayflow_user'))}catch{return null}});const [loading,setLoading]=useState(false);
const login=async(email,password)=>{setLoading(true);try{const {data}=await api.post('/auth/login',{email,password});localStorage.setItem('dayflow_token',data.token);localStorage.setItem('dayflow_user',JSON.stringify(data.user));setUser(data.user);return data;}finally{setLoading(false)}};
const register=async(name,email,password)=>{setLoading(true);try{const {data}=await api.post('/auth/register',{name,email,password});localStorage.setItem('dayflow_token',data.token);localStorage.setItem('dayflow_user',JSON.stringify(data.user));setUser(data.user);return data;}finally{setLoading(false)}};
const logout=()=>{localStorage.removeItem('dayflow_token');localStorage.removeItem('dayflow_user');setUser(null)};
return <AuthContext.Provider value={{user,login,register,logout,loading}}>{children}</AuthContext.Provider>}
export const useAuth=()=>useContext(AuthContext);
