import { Section, Headline, Subheadline, Button, FadeIn } from '../components/UI';
import { SERVICES, BRAND } from '../constants';
import { Link } from 'react-router-dom';
import { Star, ChevronRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect } from 'react';
import { SEO_DATA } from '../seo';

export default function ServicesList() {
  useEffect(() => {
    document.title = SEO_DATA.services.title;
  }, []);
  return (
    <div className="bg-black text-white">
      <Section className="pt-40 pb-20 bg-zinc-950">
        <div className="text-center max-w-4xl mx-auto">
          <span className="text-[#9012A1] font-bold uppercase tracking-widest mb-4 block">Excelência em cada detalhe</span>
          <Headline>NOSSOS PROCEDIMENTOS</Headline>
          <Subheadline className="mx-auto">
            Combinamos as tecnologias mais avançadas do mundo com técnicas exclusivas para entregar resultados que superam expectativas.
          </Subheadline>
        </div>
      </Section>

      <Section>
        <div className="grid md:grid-cols-2 gap-8">
          {SERVICES.map((service) => (
            <FadeIn key={service.id}>
              <motion.div
                whileHover={{ 
                  scale: 1.01,
                  borderColor: 'rgba(144, 18, 161, 0.3)',
                  boxShadow: "0 20px 40px -15px rgba(144, 18, 161, 0.15)"
                }}
                className="bg-zinc-900 rounded-3xl border border-white/5 overflow-hidden flex flex-col md:flex-row group transition-all h-full"
              >
              <div className="md:w-1/3 aspect-square md:aspect-auto relative overflow-hidden">
                <img 
                  src={`https://picsum.photos/seed/service-${service.id}/400/600`} 
                  alt={service.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden"></div>
              </div>
              <div className="p-8 md:w-2/3 flex flex-col justify-center">
                <h3 className="text-2xl font-bold mb-4 group-hover:text-[#9012A1] transition-colors">{service.name}</h3>
                <p className="text-zinc-400 mb-6 line-clamp-2">{service.shortDescription}</p>
                <div className="space-y-2 mb-8">
                  {service.benefits.slice(0, 2).map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-[#9012A1]" /> {benefit}
                    </div>
                  ))}
                </div>
                <div className="mt-auto flex items-center justify-between">
                  <Link to={`/servicos/${service.slug}`} className="font-bold flex items-center gap-2 hover:gap-3 transition-all">
                    VER DETALHES <ChevronRight className="w-4 h-4" />
                  </Link>
                  <Button variant="outline" className="py-2 px-4 text-sm" href={`https://wa.me/${BRAND.whatsapp}`}>
                    AGENDAR
                  </Button>
                </div>
              </div>
            </motion.div>
          </FadeIn>
        ))}
      </div>
    </Section>

      <Section className="bg-zinc-950 text-center">
        <Headline>NÃO ENCONTROU O QUE PROCURAVA?</Headline>
        <Subheadline className="mx-auto">
          Temos outros protocolos e combinações personalizadas. Fale com nossa equipe para um diagnóstico completo.
        </Subheadline>
        <Button href={`https://wa.me/${BRAND.whatsapp}`}>
          CONSULTAR ESPECIALISTA
        </Button>
      </Section>
    </div>
  );
}
