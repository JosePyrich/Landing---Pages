"use strict";
const React = require("react");
const jsxRuntime = require("react/jsx-runtime");
require("@vercel/analytics/react");
const lucideReact = require("lucide-react");
const fa = require("react-icons/fa");
const framerMotion = require("framer-motion");
const ScrollAnimation = ({
  children,
  delay = 0,
  direction = "up",
  duration = 0.6,
  blur = false,
  stagger = false
}) => {
  const variants = {
    hidden: {
      opacity: 0,
      y: direction === "up" ? 50 : direction === "down" ? -50 : 0,
      x: direction === "left" ? 50 : direction === "right" ? -50 : 0,
      scale: direction === "scale" ? 0.8 : 1,
      filter: blur ? "blur(10px)" : "blur(0px)"
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };
  return /* @__PURE__ */ jsxRuntime.jsx(
    framerMotion.motion.div,
    {
      initial: "hidden",
      whileInView: "visible",
      viewport: { once: true, amount: 0.2 },
      variants,
      children
    }
  );
};
const beatrizImage = "/assets/ee8b3e9d-5a03-453d-8e6d-7dfde1208d02_large-DPHBfRpF.jpg";
const IconStethoscope = React.memo(() => /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Stethoscope, { strokeWidth: 1.5 }));
const IconSnowflake = React.memo(() => /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Snowflake, { strokeWidth: 1.5 }));
const IconSyringe = React.memo(() => /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Syringe, { strokeWidth: 1.5 }));
const IconSprout = React.memo(() => /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Sprout, { strokeWidth: 1.5 }));
const IconUsersRound = React.memo(() => /* @__PURE__ */ jsxRuntime.jsx(lucideReact.UsersRound, { strokeWidth: 1.5 }));
IconStethoscope.displayName = "IconStethoscope";
IconSnowflake.displayName = "IconSnowflake";
IconSyringe.displayName = "IconSyringe";
IconSprout.displayName = "IconSprout";
IconUsersRound.displayName = "IconUsersRound";
const Modelo2 = () => {
  const [activeTreatment, setActiveTreatment] = React.useState(0);
  const tratamentos = React.useMemo(
    () => [
      {
        icon: /* @__PURE__ */ jsxRuntime.jsx(IconStethoscope, {}),
        title: "Investigação de infertilidade ",
        description: "Respostas claras para o desejo de engravidar. Quando a gestação não acontece naturalmente, o primeiro passo não é o tratamento, mas o diagnóstico preciso. Realizo uma investigação do casal, unindo exames de reserva ovariana, permeabilidade tubária e fator masculino. O objetivo é identificar a causa e traçar a estratégia mais eficaz e segura para o seu caso.",
        whatsappMessage: "Olá! Gostaria de agendar uma consulta para investigação de infertilidade."
      },
      {
        icon: /* @__PURE__ */ jsxRuntime.jsx(IconSnowflake, {}),
        title: "Preservação da fertilidade",
        description: "O seu futuro no seu tempo. A biologia tem um cronograma, mas a sua vida também. Por meio da técnica de vitrificação, preservo a qualidade dos seus óvulos hoje para que a decisão de ser mãe aconteça quando você se sentir pronta — seja por motivos de carreira, escolha pessoal ou saúde. O congelamento de óvulos é a liberdade de não precisar apressar os seus sonhos.",
        whatsappMessage: "Olá! Gostaria de agendar uma consulta sobre preservação da fertilidade."
      },
      {
        icon: /* @__PURE__ */ jsxRuntime.jsx(IconSyringe, {}),
        title: "Gestação em casais homoafetivos",
        description: "Novos caminhos para formar a sua família. A ciência existe para tornar possíveis todas as formas de amor. Através de protocolos personalizados para casais homoafetivos femininos (como a técnica ROPA) e masculinos (com doação de óvulos e útero de substituição), desenho o percurso necessário para que o sonho da parentalidade se torne realidade.",
        whatsappMessage: "Olá! Gostaria de agendar uma consulta sobre gestação em casais homoafetivos."
      },
      {
        icon: /* @__PURE__ */ jsxRuntime.jsx(IconUsersRound, {}),
        title: "Reprodução Assistida em Casais Homoafetivos",
        description: "Construindo famílias com acolhimento e ciência. Cada história de parentalidade é única, e a reprodução assistida oferece caminhos seguros para transformar esse sonho em realidade. Disponibilizo técnicas como a inseminação intrauterina (IIU), fertilização in vitro (FIV) e a técnica ROPA, que permite que casais femininos compartilhem a gestação de forma especial. Com um planejamento individualizado, desenvolvo o tratamento mais adequado para que o projeto da sua família aconteça com segurança, respeito e cuidado.",
        whatsappMessage: "Olá! Gostaria de agendar uma consulta sobre reprodução assistida para casais homoafetivos."
      }
    ],
    []
  );
  const handleTreatmentChange = React.useCallback((index) => {
    setActiveTreatment(index);
  }, []);
  const particles = React.useMemo(
    () => [...Array(12)].map((_, i) => /* @__PURE__ */ jsxRuntime.jsx(
      "div",
      {
        className: "particle",
        style: {
          left: `${i * 8.33 % 100}%`,
          top: `${i * 7.69 % 100}%`,
          animationDelay: `${i * 0.3}s`
        }
      },
      i
    )),
    []
  );
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "modelo2", children: [
    /* @__PURE__ */ jsxRuntime.jsx("header", { className: "header", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "container", children: [
      /* @__PURE__ */ jsxRuntime.jsx("div", { className: "logo", children: "Dra. Beatriz Pyrich" }),
      /* @__PURE__ */ jsxRuntime.jsxs("nav", { className: "nav", "aria-label": "Navegação principal", children: [
        /* @__PURE__ */ jsxRuntime.jsx("a", { href: "#home", "aria-label": "Ir para seção inicial", children: "Home" }),
        /* @__PURE__ */ jsxRuntime.jsx("a", { href: "#tratamentos", "aria-label": "Ver áreas de atuação", children: "Áreas de Atuação" }),
        /* @__PURE__ */ jsxRuntime.jsx("a", { href: "#depoimentos", "aria-label": "Ver depoimentos de pacientes", children: "Depoimentos" }),
        /* @__PURE__ */ jsxRuntime.jsx("a", { href: "#sobre", "aria-label": "Experiência da Dra. Beatriz Pyrich", children: "Experiência" }),
        /* @__PURE__ */ jsxRuntime.jsx("a", { href: "#contato", "aria-label": "Entre em contato", children: "Contato" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntime.jsxs("section", { id: "home", className: "hero", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "hero-background", children: [
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: "hero-overlay" }),
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: "hero-particles", "aria-hidden": "true", children: particles })
      ] }),
      /* @__PURE__ */ jsxRuntime.jsx("div", { className: "container", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "hero-grid", children: [
        /* @__PURE__ */ jsxRuntime.jsx(ScrollAnimation, { direction: "up", delay: 0.2, children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "hero-content", children: [
          /* @__PURE__ */ jsxRuntime.jsx("h1", { className: "hero-title", children: "Cuidando da sua saúde reprodutiva com ciência e acolhimento." }),
          /* @__PURE__ */ jsxRuntime.jsxs("p", { className: "hero-subtitle", children: [
            "A ",
            /* @__PURE__ */ jsxRuntime.jsx("strong", { children: "medicina reprodutiva" }),
            "  é, acima de tudo,",
            " ",
            "sobre dar às pessoas o ",
            /* @__PURE__ */ jsxRuntime.jsx("strong", { children: " poder de escolha" }),
            " ",
            "sobre a sua ",
            /* @__PURE__ */ jsxRuntime.jsx("strong", { children: "própria história" }),
            "."
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "hero-buttons", children: [
            /* @__PURE__ */ jsxRuntime.jsxs(
              framerMotion.motion.a,
              {
                href: "https://www.doctoralia.com.br/beatriz-pyrich-cavalheiro/ginecologista/curitiba",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "cta-button primary",
                whileHover: { scale: 1.05, y: -3 },
                whileTap: { scale: 0.95 },
                transition: { type: "spring", stiffness: 400, damping: 25 },
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx("span", { className: "button-text", children: "Agende uma consulta" }),
                  /* @__PURE__ */ jsxRuntime.jsx("span", { className: "button-shimmer" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs(
              framerMotion.motion.a,
              {
                href: "https://wa.me/554184319896",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "cta-button secondary",
                whileHover: { scale: 1.05, y: -3 },
                whileTap: { scale: 0.95 },
                transition: { type: "spring", stiffness: 400, damping: 25 },
                children: [
                  /* @__PURE__ */ jsxRuntime.jsx("span", { className: "button-text", children: "Entre em contato" }),
                  /* @__PURE__ */ jsxRuntime.jsx("span", { className: "button-shimmer" })
                ]
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntime.jsx(ScrollAnimation, { direction: "left", delay: 0.4, children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: "hero-image", children: /* @__PURE__ */ jsxRuntime.jsxs(
          framerMotion.motion.div,
          {
            className: "hero-image-wrapper",
            initial: { opacity: 0, scale: 0.9 },
            animate: { opacity: 1, scale: 1 },
            whileHover: { scale: 1.05, y: -10 },
            transition: {
              opacity: { duration: 0.8, delay: 0.5 },
              scale: { type: "spring", stiffness: 300, damping: 20 },
              y: { type: "spring", stiffness: 300, damping: 20 }
            },
            children: [
              /* @__PURE__ */ jsxRuntime.jsx(
                "img",
                {
                  src: beatrizImage,
                  alt: "Dra. Beatriz Pyrich Cavalheiro - Ginecologista e Obstetra",
                  className: "hero-img",
                  width: 500,
                  height: 600,
                  loading: "lazy",
                  decoding: "async",
                  onError: (e) => {
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "block";
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntime.jsx(
                framerMotion.motion.div,
                {
                  className: "hero-image-overlay",
                  initial: { opacity: 0 },
                  whileHover: { opacity: 1 },
                  transition: { duration: 0.3 }
                }
              ),
              /* @__PURE__ */ jsxRuntime.jsx(
                "div",
                {
                  className: "hero-image-placeholder",
                  style: { display: "none" },
                  children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: "placeholder-content", children: /* @__PURE__ */ jsxRuntime.jsx("p", { children: "Imagem da Dra. Beatriz Pyrich" }) })
                }
              )
            ]
          }
        ) }) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx("section", { id: "tratamentos", className: "tratamentos", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "container", children: [
      /* @__PURE__ */ jsxRuntime.jsx(ScrollAnimation, { direction: "up", delay: 0.1, children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "section-header", children: [
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "section-label", children: "Tratamentos Realizados" }),
        /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "section-title", children: "Áreas de Atuação" })
      ] }) }),
      /* @__PURE__ */ jsxRuntime.jsx(ScrollAnimation, { direction: "up", delay: 0.2, children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: "tratamentos-tabs", children: tratamentos.map((tratamento, index) => /* @__PURE__ */ jsxRuntime.jsxs(
        "button",
        {
          className: `tab-button ${activeTreatment === index ? "active" : ""}`,
          onClick: () => handleTreatmentChange(index),
          "aria-label": `Ver tratamento: ${tratamento.title}`,
          children: [
            /* @__PURE__ */ jsxRuntime.jsx("span", { className: "tab-icon", children: tratamento.icon }),
            /* @__PURE__ */ jsxRuntime.jsx("span", { className: "tab-title", children: tratamento.title })
          ]
        },
        index
      )) }) }),
      /* @__PURE__ */ jsxRuntime.jsx(ScrollAnimation, { direction: "up", delay: 0.3, children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "tratamento-detail", children: [
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "detail-content", children: [
          /* @__PURE__ */ jsxRuntime.jsx("h3", { children: tratamentos[activeTreatment].title }),
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "detail-description", children: tratamentos[activeTreatment].description }),
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "detail-full", children: tratamentos[activeTreatment].details }),
          /* @__PURE__ */ jsxRuntime.jsx(
            "a",
            {
              href: `https://wa.me/554184319896?text=${encodeURIComponent(
                `Olá! gostaria de agendar uma consulta sobre ${tratamentos[activeTreatment].title.toLowerCase()}. Poderiam me informar os horários disponíveis?`
              )}`,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "detail-button",
              children: "Agendar Minha Consulta"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: "detail-visual", children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: "visual-card", children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: "visual-icon", children: tratamentos[activeTreatment].icon }) }) })
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntime.jsx("section", { id: "depoimentos", className: "depoimentos", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "container", children: [
      /* @__PURE__ */ jsxRuntime.jsx(ScrollAnimation, { direction: "up", delay: 0.1, children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "section-header", children: [
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "section-label", children: "O que dizem os pacientes" }),
        /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "section-title", children: "Depoimentos" })
      ] }) }),
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "depoimentos-grid", children: [
        /* @__PURE__ */ jsxRuntime.jsx(ScrollAnimation, { direction: "right", delay: 0.3, children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "depoimento-card", children: [
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "depoimento-text", children: "Maravilhosa! Explicou tudo que eu precisava e foi extremamente delicada no exame." }),
          /* @__PURE__ */ jsxRuntime.jsxs("p", { className: "depoimento-author", children: [
            /* @__PURE__ */ jsxRuntime.jsx("span", { style: { color: "#FFB800", marginRight: "8px" }, children: "★★★★★" }),
            "Mariana"
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntime.jsx(ScrollAnimation, { direction: "left", delay: 0.1, children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "depoimento-card", children: [
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "depoimento-text", children: "Excelente médica...me senti acolhida...e fui bem esclarecida nas dúvidas que levei...e sai com os exames que necessito na rotina.." }),
          /* @__PURE__ */ jsxRuntime.jsxs("p", { className: "depoimento-author", children: [
            /* @__PURE__ */ jsxRuntime.jsx("span", { style: { color: "#FFB800", marginRight: "8px" }, children: "★★★★★" }),
            "Celia Regina"
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntime.jsx(ScrollAnimation, { direction: "up", delay: 0.2, children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "depoimento-card", children: [
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "depoimento-text", children: "Profissional excepcional! A Dra. Beatriz combina conhecimento A Dra é maravilhosa...atenciosa...ética tirou todas as minhas dúvidas ...me orientou.. fiquei muito aliviada e satisfeita com a consulta" }),
          /* @__PURE__ */ jsxRuntime.jsxs("p", { className: "depoimento-author", children: [
            /* @__PURE__ */ jsxRuntime.jsx("span", { style: { color: "#FFB800", marginRight: "8px" }, children: "★★★★★" }),
            "Rosana sabino"
          ] })
        ] }) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntime.jsx("section", { id: "sobre", className: "sobre", children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: "container", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "sobre-grid", children: [
      /* @__PURE__ */ jsxRuntime.jsx(ScrollAnimation, { direction: "right", delay: 0.1, children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: "sobre-visual", children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: "visual-box", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "visual-content", children: [
        /* @__PURE__ */ jsxRuntime.jsx("h3", { children: "Experiência" }),
        /* @__PURE__ */ jsxRuntime.jsx("p", { children: "Ginecologista formada pelo Hospital de Clínicas da UFPR e com pós-graduação em Reprodução Humana pelo Hospital Sírio-Libanês, dedico a minha carreira a duas grandes missões: ajudar mulheres a preservarem a sua fertilidade para que o tempo não seja um limite aos seus sonhos, e guiar casais através da ciência avançada para superar os desafios da infertilidade." })
      ] }) }) }) }),
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "sobre-content", children: [
        /* @__PURE__ */ jsxRuntime.jsx(ScrollAnimation, { direction: "up", delay: 0.1, children: /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "section-title", children: "Dra. Beatriz Pyrich Cavalheiro" }) }),
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "qualificacoes-list", children: [
          /* @__PURE__ */ jsxRuntime.jsx(ScrollAnimation, { direction: "left", delay: 0.2, children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "qualificacao-card", children: [
            /* @__PURE__ */ jsxRuntime.jsx("h4", { children: "Formação Acadêmica" }),
            /* @__PURE__ */ jsxRuntime.jsxs("p", { className: "since", children: [
              /* @__PURE__ */ jsxRuntime.jsx(jsxRuntime.Fragment, {}),
              "Graduação em Medicina - Faculdades Pequeno Príncipe"
            ] }),
            /* @__PURE__ */ jsxRuntime.jsx("p", { className: "since", children: "Residência Médica em Ginecologia e Obstetrícia - Hospital de Clínicas (UFPR)" }),
            /* @__PURE__ */ jsxRuntime.jsx("p", { className: "since", children: "Pós-graduação em Infertilidade e Reprodução Assistida - Hospital Sírio Libanês" })
          ] }) }),
          /* @__PURE__ */ jsxRuntime.jsx(ScrollAnimation, { direction: "right", delay: 0.3, children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "qualificacao-card", children: [
            /* @__PURE__ */ jsxRuntime.jsx("h4", { children: "Registro Profissional" }),
            /* @__PURE__ */ jsxRuntime.jsx("p", { children: "CRM-PR 47192" }),
            /* @__PURE__ */ jsxRuntime.jsx("p", { children: "RQE 36055" })
          ] }) }),
          /* @__PURE__ */ jsxRuntime.jsx(ScrollAnimation, { direction: "left", delay: 0.4, children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "qualificacao-card", children: [
            /* @__PURE__ */ jsxRuntime.jsx("h4", { children: "Local de Atendimento" }),
            /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "local-atendimento", children: [
              /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "local-conteudo", children: [
                /* @__PURE__ */ jsxRuntime.jsx("strong", { children: "Centro Médico do Park Shopping Barigui" }),
                /* @__PURE__ */ jsxRuntime.jsxs("p", { children: [
                  "R. Prof. Pedro Viriato Parigot de Souza, 600, Piso L3",
                  /* @__PURE__ */ jsxRuntime.jsx("br", {}),
                  "Mossunguê, Curitiba-PR"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntime.jsx("div", { className: "local-mapa", children: /* @__PURE__ */ jsxRuntime.jsx(
                "iframe",
                {
                  title: "Centro Médico Park Shopping Barigui",
                  src: "https://www.google.com/maps?q=Park+Shopping+Barigui+Curitiba&output=embed",
                  loading: "lazy",
                  allowFullScreen: true
                }
              ) })
            ] }),
            /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "local-atendimento", children: [
              /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "local-conteudo", children: [
                /* @__PURE__ */ jsxRuntime.jsx("strong", { children: "ECO Medical Center" }),
                /* @__PURE__ */ jsxRuntime.jsxs("p", { children: [
                  "R. Goiás, 70, 5º andar",
                  /* @__PURE__ */ jsxRuntime.jsx("br", {}),
                  "Água Verde, Curitiba-PR"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntime.jsx("div", { className: "local-mapa", children: /* @__PURE__ */ jsxRuntime.jsx(
                "iframe",
                {
                  title: "ECO Medical Center",
                  src: "https://www.google.com/maps?q=ECO+Medical+Center+Curitiba&output=embed",
                  loading: "lazy",
                  allowFullScreen: true
                }
              ) })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntime.jsx(ScrollAnimation, { direction: "right", delay: 0.5, children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "qualificacao-card", children: [
            /* @__PURE__ */ jsxRuntime.jsx("h4", { children: "Áreas de Atuação" }),
            /* @__PURE__ */ jsxRuntime.jsxs("ul", { children: [
              /* @__PURE__ */ jsxRuntime.jsx("li", { children: "Infertilidade e Infertilidade Feminina" }),
              /* @__PURE__ */ jsxRuntime.jsx("li", { children: "Reprodução Humana Assistida" }),
              /* @__PURE__ */ jsxRuntime.jsx("li", { children: "Abortamento de Repetição" }),
              /* @__PURE__ */ jsxRuntime.jsx("li", { children: "Síndrome do Ovário Policístico (SOP)" }),
              /* @__PURE__ */ jsxRuntime.jsx("li", { children: "Endometriose" }),
              /* @__PURE__ */ jsxRuntime.jsx("li", { children: "Consulta Pré-concepcional" })
            ] })
          ] }) })
        ] })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntime.jsx("footer", { id: "contato", className: "footer", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "container", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "footer-content", children: [
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "footer-main", children: [
          /* @__PURE__ */ jsxRuntime.jsx("h3", { children: "Dra. Beatriz Pyrich Cavalheiro" }),
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "footer-credentials", children: "CRM-PR 47192 | RQE 36055" })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "footer-contact", children: [
          /* @__PURE__ */ jsxRuntime.jsxs(
            framerMotion.motion.a,
            {
              href: "https://wa.me/554184319896",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "whatsapp-button",
              whileHover: { scale: 1.05, y: -3 },
              whileTap: { scale: 0.95 },
              transition: { type: "spring", stiffness: 400, damping: 25 },
              children: [
                /* @__PURE__ */ jsxRuntime.jsx("span", { className: "whatsapp-icon", children: /* @__PURE__ */ jsxRuntime.jsx(fa.FaWhatsapp, {}) }),
                "Entre em contato"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "footer-note", children: "Agende sua consulta via WhatsApp" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntime.jsx("div", { className: "footer-bottom", children: /* @__PURE__ */ jsxRuntime.jsx("p", { children: "Copyright © 2025 Jose Pyrich. Todos os direitos reservados." }) })
    ] }) })
  ] });
};
module.exports = Modelo2;
