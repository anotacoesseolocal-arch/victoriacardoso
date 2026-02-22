import { motion } from 'motion/react';
import { MessageCircle, Star, Shield, Clock, MapPin, Menu, X, ChevronRight, Instagram } from 'lucide-react';
import { useState, useEffect } from 'react';
import { BRAND, SERVICES, FAQS, TESTIMONIALS } from '../constants';
import { Button, Section, Headline, Subheadline, FadeIn } from '../components/UI';
import { Link } from 'react-router-dom';
import { SEO_DATA, generateSchema } from '../seo';

export default function Home() {
  useEffect(() => {
    document.title = SEO_DATA.home.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', SEO_DATA.home.description);

    const { localBusiness, faq } = generateSchema();
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify([localBusiness, faq]);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);
  return (
    <div className="bg-black text-white overflow-x-hidden">
      {/* Hero Section */}
      <Section className="min-h-[100svh] flex items-center pt-24 pb-12 md:pt-32 md:pb-20 relative overflow-hidden">
        {/* Decorative Blobs - Moved behind */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-[-1] opacity-20 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[#9012A1] rounded-full blur-[80px] md:blur-[150px]"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[200px] md:w-[400px] h-[200px] md:h-[400px] bg-[#9012A1] rounded-full blur-[60px] md:blur-[120px] opacity-50"></div>
        </div>

        {/* Background Image - GitHub RAW */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://raw.githubusercontent.com/anotacoesseolocal-arch/sal-o/main/Screenshot_38.png" 
            alt="Victória Cardoso Estética" 
            className="w-full h-full object-cover object-[center_top] md:object-center"
            referrerPolicy="no-referrer"
          />
          {/* Subtle overlay for mobile readability if needed, but keeping it minimal as requested before */}
          <div className="absolute inset-0 bg-black/20 md:bg-transparent"></div>
        </div>

        <div className="relative z-10 flex flex-col items-start max-w-4xl w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full"
          >
            <div className="inline-flex items-center gap-2 bg-black/40 backdrop-blur-sm md:bg-white/10 px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-semibold mb-4 md:mb-6 border border-white/10 text-[#9012A1]">
              <Star className="w-3 h-3 md:w-4 md:h-4 text-[#9012A1] fill-[#9012A1]" />
              <span>Referência em Estética em {BRAND.city}</span>
            </div>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1] md:leading-[0.9] mb-6 md:mb-8 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
            >
              RECUPERE SUA <span className="text-[#9012A1]">AUTOESTIMA</span> SEM PERDER SUA ESSÊNCIA.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-2xl text-zinc-100 mb-8 md:mb-10 max-w-xl leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
            >
              Protocolos exclusivos e tecnologia de ponta para resultados naturais, seguros e sofisticados.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full sm:w-auto"
            >
              <Button href={`https://wa.me/${BRAND.whatsapp}`} className="px-6 py-4 md:px-10 md:py-5 text-lg md:text-xl w-full sm:w-auto justify-center">
                <MessageCircle className="w-5 h-5 md:w-6 md:h-6" /> AGENDAR AVALIAÇÃO
              </Button>
              <Button variant="outline" href="#servicos" className="px-6 py-4 md:px-10 md:py-5 text-lg md:text-xl w-full sm:w-auto justify-center bg-black/20 backdrop-blur-sm md:bg-transparent">
                VER PROCEDIMENTOS
              </Button>
            </motion.div>
            <div className="mt-12 flex items-center gap-6 opacity-60 grayscale hover:grayscale-0 transition-all">
              <div className="flex flex-col">
                <span className="text-2xl font-bold">+1.500</span>
                <span className="text-xs uppercase tracking-widest">Clientes Satisfeitos</span>
              </div>
              <div className="w-px h-10 bg-white/20"></div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold">100%</span>
                <span className="text-xs uppercase tracking-widest">Segurança ANVISA</span>
              </div>
              <div className="w-px h-10 bg-white/20"></div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold">5.0</span>
                <span className="text-xs uppercase tracking-widest">Nota no Google</span>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Social Proof Bar */}
      <div className="bg-zinc-900 py-8 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-12 md:gap-24 items-center opacity-50">
          <span className="font-bold tracking-widest uppercase text-sm">Tecnologia de Ponta</span>
          <span className="font-bold tracking-widest uppercase text-sm">Protocolos Exclusivos</span>
          <span className="font-bold tracking-widest uppercase text-sm">Ambiente Premium</span>
          <span className="font-bold tracking-widest uppercase text-sm">Equipe Especializada</span>
        </div>
      </div>

      {/* Problem -> Solution */}
      <Section className="relative overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-[#9012A1] font-bold uppercase tracking-widest mb-4 block">Para quem busca excelência</span>
            <Headline>VOCÊ SENTE QUE O TEMPO ESTÁ PASSANDO RÁPIDO DEMAIS NO ESPELHO?</Headline>
            <Subheadline>
              Sabemos que o incômodo com a flacidez, manchas ou aquela gordurinha localizada afeta muito mais que a aparência — afeta sua confiança.
            </Subheadline>
            
            <div className="space-y-6 mb-10">
              {[
                "Medo de resultados artificiais e exagerados",
                "Insegurança com procedimentos invasivos e dolorosos",
                "Falta de tempo para recuperações longas",
                "Busca por um atendimento humano e personalizado"
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="mt-1 bg-[#9012A1]/20 p-1 rounded-full">
                    <X className="w-4 h-4 text-[#9012A1]" />
                  </div>
                  <p className="text-lg text-zinc-300">{item}</p>
                </div>
              ))}
            </div>

            <div className="p-8 bg-zinc-900 rounded-3xl border border-white/10">
              <h4 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <Shield className="text-[#9012A1]" /> NOSSA PROMESSA REALISTA
              </h4>
              <p className="text-zinc-400">
                Não prometemos milagres. Prometemos ciência, técnica apurada e um plano de tratamento desenhado exclusivamente para a sua anatomia e objetivos. Resultados graduais, seguros e que respeitam sua identidade.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden aspect-square">
                <img src="https://picsum.photos/seed/skin1/400/400" alt="Pele" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[3/4]">
                <img src="https://picsum.photos/seed/skin2/400/533" alt="Pele" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
            <div className="space-y-4 pt-12">
              <div className="rounded-2xl overflow-hidden aspect-[3/4]">
                <img src="https://picsum.photos/seed/skin3/400/533" alt="Pele" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-square">
                <img src="https://picsum.photos/seed/skin4/400/400" alt="Pele" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Services Highlight */}
      <Section id="servicos" className="bg-zinc-950">
        <div className="text-center mb-16">
          <span className="text-[#9012A1] font-bold uppercase tracking-widest mb-4 block">Nossos Procedimentos</span>
          <Headline>TRANSFORMAÇÃO COM CIÊNCIA</Headline>
          <Subheadline className="mx-auto">
            Escolha o cuidado ideal para o seu momento. Todos os nossos serviços incluem avaliação técnica detalhada.
          </Subheadline>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.slice(0, 4).map((service) => (
            <FadeIn key={service.id}>
              <motion.div
                whileHover={{ 
                  y: -10, 
                  scale: 1.02,
                  borderColor: 'rgba(144, 18, 161, 0.5)',
                  boxShadow: "0 20px 40px -10px rgba(144, 18, 161, 0.2)"
                }}
                className="bg-zinc-900 p-8 rounded-3xl border border-white/5 transition-all group h-full"
              >
                <div className="w-14 h-14 bg-[#9012A1]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#9012A1] transition-colors">
                  <Star className="w-8 h-8 text-[#9012A1] group-hover:text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.name}</h3>
                <p className="text-zinc-400 mb-6">{service.shortDescription}</p>
                <Link to={`/servicos/${service.slug}`} className="text-[#9012A1] font-bold flex items-center gap-2 hover:gap-4 transition-all">
                  SAIBA MAIS <ChevronRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </FadeIn>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Button variant="outline" href="/servicos">VER TODOS OS SERVIÇOS</Button>
        </div>
      </Section>

      {/* Method / Process */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
             <div className="relative">
                <div className="absolute -inset-4 bg-[#9012A1]/20 blur-2xl rounded-full"></div>
                <div className="relative space-y-8">
                  {[
                    { step: "01", title: "Avaliação Diagnóstica", desc: "Análise profunda da sua pele, queixas e histórico para um plano seguro." },
                    { step: "02", title: "Plano Individualizado", desc: "Nada de pacotes prontos. Criamos a combinação exata para o seu objetivo." },
                    { step: "03", title: "Procedimento Premium", desc: "Execução técnica com os melhores produtos e tecnologias do mercado." },
                    { step: "04", title: "Acompanhamento Pós", desc: "Suporte total e orientações para garantir que o resultado seja duradouro." }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-6 items-start">
                      <span className="text-5xl font-black text-white/10 leading-none">{item.step}</span>
                      <div>
                        <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                        <p className="text-zinc-400">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
             </div>
          </div>
          <div className="order-1 lg:order-2">
            <span className="text-[#9012A1] font-bold uppercase tracking-widest mb-4 block">Como trabalhamos</span>
            <Headline>O MÉTODO MÍDIAWEB LOCAL DE CUIDADO</Headline>
            <Subheadline>
              Não acreditamos em "receita de bolo". Cada rosto e cada corpo contam uma história diferente, e nosso método respeita cada detalhe.
            </Subheadline>
            <Button href={`https://wa.me/${BRAND.whatsapp}`}>
              QUERO MINHA AVALIAÇÃO
            </Button>
          </div>
        </div>
      </Section>

      {/* Entry Offer */}
      <Section className="bg-[#9012A1] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-black/10 skew-x-12 translate-x-1/2"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <div className="inline-block bg-black text-white px-6 py-2 rounded-full text-sm font-bold mb-8 uppercase tracking-widest">
            Oferta Exclusiva para Novos Pacientes
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-8 leading-none">
            DÊ O PRIMEIRO PASSO PARA SUA MELHOR VERSÃO.
          </h2>
          <p className="text-2xl mb-12 opacity-90">
            Agende sua <strong>Avaliação Diagnóstica</strong> hoje e receba um plano de tratamento completo + um diagnóstico facial computadorizado.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Button variant="secondary" className="px-12 py-6 text-2xl" href={`https://wa.me/${BRAND.whatsapp}`}>
              GARANTIR MINHA VAGA
            </Button>
          </div>
          <p className="mt-8 text-sm font-medium opacity-70 flex items-center justify-center gap-2">
            <Clock className="w-4 h-4" /> Vagas limitadas para esta semana devido à alta demanda da agenda.
          </p>
        </div>
      </Section>

      {/* Before & After */}
      <Section className="bg-zinc-950">
        <div className="text-center mb-16">
          <span className="text-[#9012A1] font-bold uppercase tracking-widest mb-4 block">Resultados Reais</span>
          <Headline>TRANSFORMAÇÕES QUE INSPIRAM</Headline>
          <Subheadline className="mx-auto">
            Imagens autorizadas por nossos pacientes. Lembre-se: os resultados são individuais e variam conforme cada organismo.
          </Subheadline>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="group relative rounded-3xl overflow-hidden border border-white/10">
              <div className="flex">
                <div className="w-1/2 relative">
                  <img src={`https://picsum.photos/seed/before-${i}/400/600`} alt="Antes" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                  <span className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Antes</span>
                </div>
                <div className="w-1/2 relative">
                  <img src={`https://picsum.photos/seed/after-${i}/400/600`} alt="Depois" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <span className="absolute top-4 right-4 bg-[#9012A1] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Depois</span>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <p className="text-sm font-bold">Procedimento: {SERVICES[i-1].name}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center mt-8 text-zinc-500 text-sm italic">
          *Imagens autorizadas; resultados variam.
        </p>
      </Section>

      {/* Depoimentos */}
      <Section>
        <div className="text-center mb-16">
          <Headline>O QUE DIZEM NOSSOS PACIENTES</Headline>
          <Subheadline className="mx-auto">A satisfação de quem confia em nosso trabalho é nossa maior recompensa.</Subheadline>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.slice(0, 6).map((testimonial) => (
            <FadeIn key={testimonial.id}>
              <motion.div 
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-zinc-900 p-8 rounded-3xl border border-white/5 flex flex-col h-full"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-zinc-300 italic mb-6 flex-grow">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#9012A1]/20 rounded-full flex items-center justify-center font-bold text-[#9012A1]">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <p className="font-bold">{testimonial.name}</p>
                    <p className="text-xs text-zinc-500 uppercase tracking-widest">{testimonial.location}</p>
                  </div>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* Instagram Section */}
      <Section className="bg-zinc-950">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-[#9012A1] mb-4">
            <Instagram className="w-6 h-6" />
            <span className="font-bold tracking-widest uppercase">@vicardosoestetica</span>
          </div>
          <Headline>NOSSO INSTAGRAM</Headline>
          <Subheadline className="mx-auto">Acompanhe nossos resultados e bastidores em tempo real.</Subheadline>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {[
            'DJ5AKKtJ6_K',
            'DKkum2zp7ss',
            'DSDrZtIjwsm',
            'DU9ERsrD9sL',
            'DUtoa1_j2ru',
            'DUTGnOljRWT'
          ].map((shortcode) => (
            <FadeIn key={shortcode}>
              <div className="group relative aspect-square rounded-2xl overflow-hidden border border-white/5 bg-zinc-900">
                <iframe 
                  src={`https://www.instagram.com/p/${shortcode}/embed/`}
                  className="w-full h-full"
                  style={{ border: 0 }}
                  loading="lazy"
                  allow="encrypted-media"
                  title={`Instagram post ${shortcode}`}
                ></iframe>
                <a 
                  href={`https://www.instagram.com/vicardosoestetica/p/${shortcode}/`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="absolute inset-0 z-10"
                  aria-label={`Ver post ${shortcode} no Instagram`}
                >
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                    <Instagram className="w-8 h-8 text-white" />
                  </div>
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Button 
            variant="outline" 
            href="https://www.instagram.com/vicardosoestetica/"
            className="border-[#9012A1] text-[#9012A1] hover:bg-[#9012A1] hover:text-white"
          >
            VER PERFIL COMPLETO
          </Button>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section id="faq">
        <div className="text-center mb-16">
          <Headline>DÚVIDAS FREQUENTES</Headline>
          <Subheadline className="mx-auto">Transparência total para sua segurança.</Subheadline>
        </div>
        <div className="max-w-3xl mx-auto space-y-4">
          {FAQS.slice(0, 6).map((faq, i) => (
            <details key={i} className="group bg-zinc-900 rounded-2xl border border-white/5 overflow-hidden">
              <summary className="p-6 cursor-pointer flex items-center justify-between font-bold text-lg list-none">
                {faq.question}
                <ChevronRight className="w-5 h-5 text-[#9012A1] group-open:rotate-90 transition-transform" />
              </summary>
              <div className="px-6 pb-6 text-zinc-400 leading-relaxed">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/faq" className="text-[#9012A1] font-bold hover:underline">VER TODAS AS PERGUNTAS</Link>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="text-center border-t border-white/5">
        <Headline>PRONTA PARA SE SENTIR INCRÍVEL?</Headline>
        <Subheadline className="mx-auto mb-12">
          Não deixe para amanhã o cuidado que você pode começar hoje. Nossa equipe está pronta para te receber.
        </Subheadline>
        <div className="flex flex-col items-center gap-8">
          <Button href={`https://wa.me/${BRAND.whatsapp}`} className="px-12 py-6 text-2xl">
            FALAR COM ESPECIALISTA NO WHATSAPP
          </Button>
          <div className="flex flex-col md:flex-row gap-8 text-zinc-400">
            <div className="flex items-center gap-2">
              <MapPin className="text-[#9012A1]" /> {BRAND.address}
            </div>
            <div className="flex items-center gap-2">
              <Clock className="text-[#9012A1]" /> {BRAND.hours}
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-black py-12 px-6 border-t border-white/5 text-center">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-2xl font-black mb-6 text-[#9012A1]">{BRAND.name}</h3>
          <p className="text-zinc-500 text-sm mb-8 max-w-2xl mx-auto">
            {BRAND.responsible} | Todos os direitos reservados. <br />
            As imagens de antes e depois são autorizadas pelos pacientes. Os resultados podem variar de pessoa para pessoa.
          </p>
          <div className="flex justify-center gap-8 text-sm font-bold text-zinc-400">
            <Link to="/politica-de-privacidade" className="hover:text-white">Privacidade</Link>
            <Link to="/termos" className="hover:text-white">Termos de Uso</Link>
            <Link to="/sobre" className="hover:text-white">Sobre Nós</Link>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a 
        href={`https://wa.me/${BRAND.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
      >
        <MessageCircle className="w-8 h-8 text-white fill-white" />
        <span className="absolute -top-2 -left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full animate-bounce">1</span>
      </a>
    </div>
  );
}
