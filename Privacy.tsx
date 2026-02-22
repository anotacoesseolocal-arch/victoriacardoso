import { useParams, Navigate, Link } from 'react-router-dom';
import { SERVICES, BRAND } from '../constants';
import { Section, Headline, Subheadline, Button } from '../components/UI';
import { CheckCircle2, XCircle, Clock, Calendar, ShieldCheck, ArrowLeft, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect } from 'react';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = SERVICES.find(s => s.slug === slug);

  useEffect(() => {
    if (service) {
      document.title = `${service.name} | ${BRAND.name}`;
    }
  }, [service]);

  if (!service) return <Navigate to="/servicos" />;

  return (
    <div className="bg-black text-white">
      {/* Hero */}
      <div className="relative h-[60vh] min-h-[400px] flex items-end">
        <div className="absolute inset-0 z-0">
          <img 
            src={`https://picsum.photos/seed/${service.slug}/1920/1080`} 
            alt={service.name} 
            className="w-full h-full object-cover opacity-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-12 w-full">
          <Link to="/servicos" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft size={20} /> VOLTAR PARA SERVIÇOS
          </Link>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-4">{service.name}</h1>
          <p className="text-2xl text-[#9012A1] font-bold uppercase tracking-widest">{service.promise}</p>
        </div>
      </div>

      {/* Content */}
      <Section>
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-3xl font-bold mb-6 border-b border-white/10 pb-4">Sobre o Procedimento</h2>
              <p className="text-xl text-zinc-400 leading-relaxed">{service.fullDescription}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-zinc-900 p-8 rounded-3xl border border-white/5">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <CheckCircle2 className="text-emerald-500" /> PARA QUEM É
                </h3>
                <ul className="space-y-4">
                  {service.forWho.map((item, i) => (
                    <li key={i} className="text-zinc-400 flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#9012A1] mt-2 shrink-0"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-zinc-900 p-8 rounded-3xl border border-white/5">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <XCircle className="text-red-500" /> PARA QUEM NÃO É
                </h3>
                <ul className="space-y-4">
                  {service.notForWho.map((item, i) => (
                    <li key={i} className="text-zinc-400 flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-zinc-600 mt-2 shrink-0"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-8 border-b border-white/10 pb-4">Benefícios Reais</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {service.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl">
                    <div className="bg-[#9012A1] p-2 rounded-lg">
                      <CheckCircle2 className="text-white w-5 h-5" />
                    </div>
                    <span className="font-bold">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-8 border-b border-white/10 pb-4">Como Funciona</h2>
              <div className="space-y-6">
                {service.howItWorks.map((step, i) => (
                  <div key={i} className="flex gap-6">
                    <span className="text-4xl font-black text-white/10">{i + 1}</span>
                    <p className="text-lg text-zinc-400 pt-1">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-8">
            <div className="bg-[#9012A1] p-8 rounded-3xl sticky top-32">
              <h3 className="text-2xl font-bold mb-8">Informações Técnicas</h3>
              <div className="space-y-6 mb-10">
                <div className="flex items-center gap-4">
                  <Clock className="w-6 h-6 opacity-70" />
                  <div>
                    <p className="text-xs uppercase tracking-widest opacity-70">Duração</p>
                    <p className="font-bold">{service.duration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Calendar className="w-6 h-6 opacity-70" />
                  <div>
                    <p className="text-xs uppercase tracking-widest opacity-70">Sessões Recomendadas</p>
                    <p className="font-bold">{service.sessions}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <ShieldCheck className="w-6 h-6 opacity-70" />
                  <div>
                    <p className="text-xs uppercase tracking-widest opacity-70">Segurança</p>
                    <p className="font-bold">Protocolo ANVISA</p>
                  </div>
                </div>
              </div>
              <Button variant="secondary" className="w-full" href={`https://wa.me/${BRAND.whatsapp}`}>
                <MessageCircle size={20} /> AGENDAR AGORA
              </Button>
              <p className="text-center mt-4 text-xs opacity-70">Resposta em até 15 minutos</p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-3xl border border-white/5">
              <h4 className="font-bold mb-4">Cuidados & Contraindicações</h4>
              <div className="space-y-4 text-sm text-zinc-400">
                <div>
                  <p className="text-white font-bold mb-1">Pós-procedimento:</p>
                  <ul className="list-disc list-inside">
                    {service.care.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="text-white font-bold mb-1">Contraindicações:</p>
                  <ul className="list-disc list-inside">
                    {service.contraindications.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
