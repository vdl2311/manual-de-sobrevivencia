/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight, 
  TrendingUp, 
  Users, 
  Wallet, 
  FileText, 
  HelpCircle,
  Clock,
  Briefcase,
  Target,
  Mail,
  Lock,
  Star,
  Check
} from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemScale = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1 }
};

import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import PrivacyPolicy from "./components/PrivacyPolicy";
import TermsOfUse from "./components/TermsOfUse";
import Contact from "./components/Contact";

const ROUTE_META: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Reforma Tributária 2026 — Manual de Adaptação e Preparação",
    description:
      "Entenda a Reforma Tributária 2026: IBS, CBS, Split Payment e crédito B2B. Manual prático em PDF para pequenas empresas protegerem margem e fluxo de caixa.",
  },
  "/privacidade": {
    title: "Política de Privacidade — Reforma Tributária 2026",
    description:
      "Saiba como seus dados pessoais são coletados, usados e protegidos conforme a LGPD.",
  },
  "/termos": {
    title: "Termos de Uso — Reforma Tributária 2026",
    description:
      "Leia os termos de uso, licença e isenção de responsabilidade do Manual Reforma Tributária 2026.",
  },
  "/contato": {
    title: "Contato e Suporte — Reforma Tributária 2026",
    description:
      "Canal oficial de suporte e atendimento ao cliente do Manual Reforma Tributária 2026.",
  },
};

function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = ROUTE_META[pathname] ? pathname : "/";
    const meta = ROUTE_META[normalizedPath];
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${normalizedPath === "/" ? "/" : normalizedPath}`;
    const absoluteImageUrl = `${origin}/mockup.png`;

    document.title = meta.title;

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    const setMeta = (attr: "name" | "property", key: string, value: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", value);
    };

    setMeta("name", "description", meta.description);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:title", meta.title);
    setMeta("property", "og:description", meta.description);
    setMeta("property", "og:image", absoluteImageUrl);
    setMeta("name", "twitter:url", canonicalUrl);
    setMeta("name", "twitter:title", meta.title);
    setMeta("name", "twitter:description", meta.description);
    setMeta("name", "twitter:image", absoluteImageUrl);
  }, [pathname]);

  return null;
}

function AppRoutes() {
  const navigate = useNavigate();

  const setPage = (page: string) => {
    const map: Record<string, string> = {
      home: "/",
      privacy: "/privacidade",
      terms: "/termos",
      contact: "/contato",
    };
    const target = map[page] || "/";
    navigate(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onBack = () => setPage("home");

  return (
    <div className="min-h-screen">
      <SeoManager />
      <Routes>
        <Route path="/" element={<LandingPage setPage={setPage} />} />
        <Route path="/privacidade" element={<PrivacyPolicy onBack={onBack} />} />
        <Route path="/termos" element={<TermsOfUse onBack={onBack} />} />
        <Route path="/contato" element={<Contact onBack={onBack} />} />
        <Route path="*" element={<LandingPage setPage={setPage} />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}