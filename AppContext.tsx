import React, {createContext,useContext,useEffect,useMemo,useState} from 'react';
import bn from '../translations/bn.json'; import en from '../translations/en.json';
type Lang='bn'|'en'; type Theme='dark'|'light';
type Ctx={lang:Lang;theme:Theme;t:(key:string)=>string;setLang:(v:Lang)=>void;setTheme:(v:Theme)=>void};
const Context=createContext<Ctx|null>(null);
export function AppProvider({children}:{children:React.ReactNode}){
 const [lang,setLang]=useState<Lang>(()=>(localStorage.getItem('xt-lang') as Lang)||'bn');
 const [theme,setTheme]=useState<Theme>(()=>(localStorage.getItem('xt-theme') as Theme)|| (matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'));
 useEffect(()=>{localStorage.setItem('xt-lang',lang);document.documentElement.lang=lang},[lang]);
 useEffect(()=>{localStorage.setItem('xt-theme',theme);document.documentElement.dataset.theme=theme},[theme]);
 const dict=lang==='bn'?bn:en;
 const value=useMemo(()=>({lang,theme,setLang,setTheme,t:(k:string)=>(dict as Record<string,string>)[k]||k}),[lang,theme]);
 return <Context.Provider value={value}>{children}</Context.Provider>;
}
export const useApp=()=>{const v=useContext(Context);if(!v)throw new Error('AppProvider missing');return v};
