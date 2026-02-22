import { Section, Headline, Subheadline, Button } from '../components/UI';
import { FAQS, BRAND } from '../constants';
import { ChevronRight, MessageCircle, HelpCircle } from 'lucide-react';
import { useEffect } from 'react';
import { SEO_DATA } from '../seo';

export default function FAQ() {
  useEffect(() => {
    document.title = SEO_DATA.faq.title;
  }, []);
  return (
    <div className="bg-black text-white">
      <Section className="pt-40 pb-20 bg-zinc-950">
        <div className="text-center max-w-4xl mx-auto">
          <HelpCircle className="w-16 h-16 text-[#9012A1] mx-auto mb-6" />
          <Headline>CENTRAL DE DÚVIDAS</Headline>
          <Subheadline className="mx-auto">
            Tudo o que você precisa saber para realizar seu procedimento com total tranquilidade e segurança.
          </Subheadline>
        </div>
      </Section>

      <Section>
        <div className="max-w-4xl mx-auto grid gap-6">
          {FAQS.map((faq, i) => (
            <details key={i} className="group bg-zinc-900 rounded-3xl border border-white/5 overflow-hidden transition-all hover:border-[#9012A1]/30">
              <summary className="p-8 cursor-pointer flex items-center justify-between font-bold text-xl list-none">
                {faq.question}
                <div className="bg-white/5 p-2 rounded-full group-open:rotate-90 transition-transform">
                  <ChevronRight className="w-6 h-6 text-[#9012A1]" />
                </div>
              </summary>
              <div className="px-8 pb-8 text-zinc-400 text-lg leading-relaxed">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </Section>

      <Section className="bg-[#9012A1] text-center">
        <h2 className="text-4xl md:text-5xl font-black mb-8">AINDA TEM ALGUMA DÚVIDA?</h2>
        <p className="text-xl mb-12 opacity-90 max-w-2xl mx-auto">
          Nossa equipe técnica está à disposição para conversar com você e esclarecer todos os detalhes sobre nossos protocolos.
        </p>
        <Button variant="secondary" className="px-12 py-6 text-xl" href={`https://wa.me/${BRAND.whatsapp}`}>
          <MessageCircle className="w-6 h-6" /> FALAR COM A EQUIPE AGORA
        </Button>
      </Section>
    </div>
  );
}
