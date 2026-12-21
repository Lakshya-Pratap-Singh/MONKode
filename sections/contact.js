// Section: Contact Section (DJ)
// Contains CSS, JS, and HTML/JSX for this section.
var EJ = [{
  label: `Website`, icon: ``
},
{
  label: `E-Commerce Store`, icon: ``
},
{
  label: `Web Application`, icon: ``
},
{
  label: `Mobile App`, icon: ``
},
{
  label: `Business System`, icon: ``
},
{
  label: `SEO & Marketing`, icon: ``
},
{
  label: `Not sure yet`, icon: ``
}];
function DJ() {
  let {
    ref: e, inView: t
  }
   = Uq({
    triggerOnce: !0, threshold: .08
  }),
  [n, r] = (0, w.useState)({
    name: ``, email: ``, service: ``, message: ``
  }),
  [i, a] = (0, w.useState)(`idle`),
  [o, s] = (0, w.useState)(null), c = e => r(t =>  ({
     ... t,
    [e.target.name]: e.target.value
  })), l = async e =>  {
    e.preventDefault(), a(`loading`);
    try {
      let msg = `Hello MONKode,%0A%0AName: ` + encodeURIComponent(n.name) + `%0AEmail: ` + encodeURIComponent(n.email) + `%0AService: ` + encodeURIComponent(n.service || `-`) + `%0A%0AMessage:%0A` + encodeURIComponent(n.message);
      window.open(`https://wa.me/917973458081?text=` + msg, `_blank`, `noopener`);
      a(`success`), r({
        name: ``, email: ``, service: ``, message: ``
      })
    } catch {
      a(`error`)
    }
  },
  u = e =>  ({
    width: `100%`, padding: `11px 14px`, background: o === e ? `rgba(249,115,22,0.04)`: `rgba(255,255,255,0.03)`, border: `1.5px solid ${o===e?`var(--orange)`:`rgba(255,255,255,0.08)`}`, borderRadius: 12, color: `var(--text)`, fontSize: 14, outline: `none`, fontFamily: `Inter, sans-serif`, transition: `all 0.3s cubic-bezier(0.4, 0, 0.2, 1)`, boxShadow: o === e ? `0 0 0 3px rgba(249,115,22,0.08)`: `none`
  }), d = {
    fontSize: 11, fontWeight: 700, color: `var(--text3)`, display: `block`, marginBottom: 6, textTransform: `uppercase`, letterSpacing: `0.08em`
  },
  f = [{
    icon: (0, B.jsx)(Ld,
    {
      size: 15
    }), label: `Email`, value: `ilovesoftoi@gmail.com`, color: `var(--orange)`
  },
  {
    icon: (0, B.jsx)(Pd,
    {
      size: 15
    }), label: `Phone`, value: `+91 79734 58081`, color: `#22C55E`
  },
  {
    icon: (0, B.jsx)(Bd,
    {
      size: 15
    }), label: `Response`, value: `Within 24 hours`, color: `#60A5FA`
  },
  {
    icon: (0, B.jsx)(Id,
    {
      size: 15
    }), label: `Location`, value: `Available worldwide`, color: `#A78BFA`
  }];
  return (0, B.jsxs)(`section`,
  {
    id: `contact`, className: `section`, style: {
      background: `var(--bg2)`, position: `relative`, overflow: `hidden`, padding: `72px 0`
    },
    children: [(0, B.jsx)(`div`,
    {
      className: `orange-glow`, style: {
        width: 700, height: 700, top: `-25%`, left: `50%`, transform: `translateX(-50%)`, opacity: .4
      }
    }), (0, B.jsx)(`div`,
    {
      style: {
        position: `absolute`, inset: 0, backgroundImage: `radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)`, backgroundSize: `40px 40px`, pointerEvents: `none`, opacity: .4
      }
    }), (0, B.jsxs)(`div`,
    {
      className: `container`, ref: e, style: {
        position: `relative`, zIndex: 1
      },
      children: [(0, B.jsxs)(G.div,
      {
        initial: {
          opacity: 0, y: 20
        },
        animate: t ? {
          opacity: 1, y: 0
        }
        : {

        },
        transition: {
          duration: .6
        },
        style: {
          textAlign: `center`, marginBottom: 44
        },
        children: [(0, B.jsxs)(`div`,
        {
          className: `pill`, style: {
            margin: `0 auto 18px`, display: `inline-flex`, alignItems: `center`, gap: 6, fontSize: 12
          },
          children: [(0, B.jsx)(jd,
          {
            size: 10, style: {
              color: `var(--orange)`
            }
          }), ` Start Your Product`]
        }), (0, B.jsxs)(`h2`,
        {
          style: {
            fontSize: `clamp(1.6rem, 3.5vw, 2.6rem)`, maxWidth: 520, margin: `0 auto 12px`, lineHeight: 1.2, fontWeight: 800
          },
          children: [`Let's Build Something`, ` `, (0, B.jsx)(`span`,
          {
            style: {
              background: `linear-gradient(135deg, var(--orange), var(--orange2), #FBBF24)`, WebkitBackgroundClip: `text`, WebkitTextFillColor: `transparent`
            },
            children: `Extraordinary`
          })]
        }), (0, B.jsx)(`p`,
        {
          style: {
            color: `var(--text2)`, fontSize: `0.95rem`, maxWidth: 440, margin: `0 auto`, lineHeight: 1.6
          },
          children: `Share your vision and we'll craft a solution that exceeds expectations.`
        })]
      }), (0, B.jsxs)(`div`,
      {
        style: {
          display: `grid`, gridTemplateColumns: `1fr 1.5fr`, gap: 40, alignItems: `start`
        },
        className: `contact-grid`, children: [(0, B.jsxs)(G.div,
        {
          initial: {
            opacity: 0, x: -28
          },
          animate: t ? {
            opacity: 1, x: 0
          }
          : {

          },
          transition: {
            duration: .7, ease: [.22, 1, .36, 1]
          },
          children: [(0, B.jsxs)(`div`,
          {
            style: {
              background: `linear-gradient(135deg, rgba(249,115,22,0.08), rgba(249,115,22,0.02))`, border: `1px solid rgba(249,115,22,0.15)`, borderRadius: 16, padding: `20px`, marginBottom: 20, position: `relative`, overflow: `hidden`
            },
            children: [(0, B.jsxs)(`div`,
            {
              style: {
                display: `flex`, alignItems: `center`, gap: 8, marginBottom: 10
              },
              children: [(0, B.jsx)(`div`,
              {
                style: {
                  display: `flex`, gap: 1
                },
                children: [ ... [, , , , ,]].map((e, t) =>  (0, B.jsx)(jd,
                {
                  size: 11, style: {
                    color: `var(--orange)`, fill: `var(--orange)`
                  }
                },
                t))
              }), (0, B.jsx)(`span`,
              {
                style: {
                  fontSize: 11, color: `var(--text2)`, fontWeight: 600
                },
                children: `5.0`
              })]
            }), (0, B.jsx)(`p`,
            {
              style: {
                fontSize: 13, color: `var(--text2)`, lineHeight: 1.6, margin: `0 0 12px`, fontStyle: `italic`
              },
              children: `"MONKode transformed our vision into reality. Unmatched expertise."`
            }), (0, B.jsxs)(`div`,
            {
              style: {
                display: `flex`, alignItems: `center`, gap: 8
              },
              children: [(0, B.jsx)(`div`,
              {
                style: {
                  width: 26, height: 26, borderRadius: `50%`, background: `linear-gradient(135deg, var(--orange), var(--orange2))`, display: `flex`, alignItems: `center`, justifyContent: `center`, color: `white`, fontSize: 11, fontWeight: 700
                },
                children: `J`
              }), (0, B.jsxs)(`div`,
              {
                children: [(0, B.jsx)(`div`,
                {
                  style: {
                    fontSize: 12, fontWeight: 700, color: `white`
                  },
                  children: `Softoi`
                }), (0, B.jsx)(`div`,
                {
                  style: {
                    fontSize: 10, color: `var(--text3)`
                  },
                  children: `E-commerce Platform`
                })]
              })]
            })]
          }), (0, B.jsx)(`div`,
          {
            style: {
              display: `flex`, flexDirection: `column`, gap: 8
            },
            children: f.map((e, n) =>  (0, B.jsxs)(G.div,
            {
              initial: {
                opacity: 0, x: -16
              },
              animate: t ? {
                opacity: 1, x: 0
              }
              : {

              },
              transition: {
                duration: .4, delay: .3 + n * .06
              },
              style: {
                display: `flex`, alignItems: `center`, gap: 12, padding: `12px 14px`, background: `rgba(255,255,255,0.02)`, border: `1px solid rgba(255,255,255,0.06)`, borderRadius: 12, transition: `all 0.3s ease`
              },
              children: [(0, B.jsx)(`div`,
              {
                style: {
                  width: 36, height: 36, borderRadius: 10, background: `${e.color}10`, border: `1px solid ${e.color}20`, display: `flex`, alignItems: `center`, justifyContent: `center`, color: e.color, flexShrink: 0
                },
                children: e.icon
              }), (0, B.jsxs)(`div`,
              {
                children: [(0, B.jsx)(`div`,
                {
                  style: {
                    fontSize: 10, color: `var(--text3)`, fontWeight: 700, letterSpacing: `0.06em`, textTransform: `uppercase`
                  },
                  children: e.label
                }), (0, B.jsx)(`div`,
                {
                  style: {
                    fontSize: 13, fontWeight: 600, color: `white`
                  },
                  children: e.value
                })]
              })]
            },
            e.label))
          }), (0, B.jsx)(`div`,
          {
            style: {
              display: `grid`, gridTemplateColumns: `repeat(3, 1fr)`, gap: 8, marginTop: 20
            },
            children: [{
              num: `3+`, label: `Products`
            },
            {
              num: `98%`, label: `Satisfaction`
            },
            {
              num: `24h`, label: `Response`
            }].map((e, n) =>  (0, B.jsxs)(G.div,
            {
              initial: {
                opacity: 0, y: 12
              },
              animate: t ? {
                opacity: 1, y: 0
              }
              : {

              },
              transition: {
                duration: .4, delay: .5 + n * .08
              },
              style: {
                textAlign: `center`, padding: `14px 6px`, borderRadius: 12, background: `rgba(255,255,255,0.02)`, border: `1px solid rgba(255,255,255,0.06)`
              },
              children: [(0, B.jsx)(`div`,
              {
                style: {
                  fontSize: 18, fontWeight: 800, color: `var(--orange)`, marginBottom: 2
                },
                children: e.num
              }), (0, B.jsx)(`div`,
              {
                style: {
                  fontSize: 10, color: `var(--text3)`, fontWeight: 600, textTransform: `uppercase`, letterSpacing: `0.05em`
                },
                children: e.label
              })]
            },
            e.label))
          })]
        }), (0, B.jsx)(G.div,
        {
          initial: {
            opacity: 0, x: 28
          },
          animate: t ? {
            opacity: 1, x: 0
          }
          : {

          },
          transition: {
            duration: .7, delay: .12, ease: [.22, 1, .36, 1]
          },
          children: (0, B.jsxs)(`div`,
          {
            style: {
              background: `linear-gradient(145deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))`, backdropFilter: `blur(20px)`, border: `1px solid rgba(255,255,255,0.08)`, borderRadius: 22, padding: `28px 28px`, position: `relative`, overflow: `hidden`, boxShadow: `0 6px 40px rgba(0,0,0,0.15), 0 0 30px rgba(249,115,22,0.03)`
            },
            children: [(0, B.jsx)(`div`,
            {
              style: {
                position: `absolute`, top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, var(--orange), var(--orange2), transparent)`, opacity: .7
              }
            }), (0, B.jsx)(V,
            {
              mode: `wait`, children: i === `success` ? (0, B.jsxs)(G.div,
              {
                initial: {
                  opacity: 0, scale: .9
                },
                animate: {
                  opacity: 1, scale: 1
                },
                exit: {
                  opacity: 0
                },
                style: {
                  textAlign: `center`, padding: `28px 0`
                },
                children: [(0, B.jsx)(G.div,
                {
                  initial: {
                    scale: 0
                  },
                  animate: {
                    scale: 1
                  },
                  transition: {
                    type: `spring`, stiffness: 200, damping: 15, delay: .15
                  },
                  style: {
                    width: 60, height: 60, borderRadius: `50%`, background: `rgba(249,115,22,0.12)`, border: `2px solid rgba(249,115,22,0.3)`, display: `flex`, alignItems: `center`, justifyContent: `center`, margin: `0 auto 16px`, boxShadow: `0 0 30px rgba(249,115,22,0.12)`
                  },
                  children: (0, B.jsx)(Vd,
                  {
                    size: 28, color: `var(--orange)`, strokeWidth: 3
                  })
                }), (0, B.jsx)(`h3`,
                {
                  style: {
                    fontSize: `1.3rem`, marginBottom: 8, fontWeight: 800
                  },
                  children: `Message Sent! `
                }), (0, B.jsx)(`p`,
                {
                  style: {
                    color: `var(--text2)`, fontSize: 13, marginBottom: 20, lineHeight: 1.6
                  },
                  children: `We'll get back to you within one business day.`
                }), (0, B.jsx)(`button`,
                {
                  onClick: () => a(`idle`), className: `btn btn-dark`, style: {
                    fontSize: 13, padding: `10px 22px`, borderRadius: 12
                  },
                  children: `Send another`
                })]
              },
              `success`): (0, B.jsxs)(G.form,
              {
                onSubmit: l, initial: {
                  opacity: 0
                },
                animate: {
                  opacity: 1
                },
                exit: {
                  opacity: 0
                },
                children: [(0, B.jsxs)(`div`,
                {
                  style: {
                    marginBottom: 20
                  },
                  children: [(0, B.jsx)(`h3`,
                  {
                    style: {
                      fontSize: `1.1rem`, fontWeight: 800, marginBottom: 4, color: `white`
                    },
                    children: `Tell us about your product`
                  }), (0, B.jsx)(`p`,
                  {
                    style: {
                      color: `var(--text3)`, fontSize: 13, margin: 0
                    },
                    children: `We'll get back to you shortly.`
                  })]
                }), (0, B.jsx)(`div`,
                {
                  style: {
                    display: `grid`, gridTemplateColumns: `1fr 1fr`, gap: 14, marginBottom: 16
                  },
                  children: [{
                    name: `name`, label: `Full Name`, placeholder: ``, type: `text`
                  },
                  {
                    name: `email`, label: `Email`, placeholder: ``, type: `email`
                  }].map(e =>  (0, B.jsxs)(`div`,
                  {
                    children: [(0, B.jsxs)(`label`,
                    {
                      style: d, children: [e.label, ` `]
                    }), (0, B.jsx)(`input`,
                    {
                      name: e.name, value: n[e.name],
                      onChange: c, required: !0, type: e.type, placeholder: e.placeholder, style: u(e.name), onFocus: () => s(e.name), onBlur: () => s(null)
                    })]
                  },
                  e.name))
                }), (0, B.jsxs)(`div`,
                {
                  style: {
                    marginBottom: 16
                  },
                  children: [(0, B.jsxs)(`label`,
                  {
                    style: d, children: [`What do you need?`]
                  }), (0, B.jsx)(`div`,
                  {
                    style: {
                      display: `flex`, flexWrap: `wrap`, gap: 7
                    },
                    children: EJ.map(e =>  {
                      let t = n.service === e.label; return (0, B.jsxs)(G.button,
                      {
                        type: `button`, onClick: () => r(t =>  ({
                           ... t, service: e.label
                        })), whileHover: {
                          scale: 1.03
                        },
                        whileTap: {
                          scale: .97
                        },
                        style: {
                          padding: `6px 12px`, borderRadius: 10, cursor: `pointer`, border: `1.5px solid`, fontFamily: `Inter, sans-serif`, borderColor: t ? `var(--orange)`: `rgba(255,255,255,0.08)`, background: t ? `rgba(249,115,22,0.12)`: `rgba(255,255,255,0.02)`, color: t ? `var(--orange)`: `var(--text3)`, fontSize: 12, fontWeight: 600, transition: `all 0.2s ease`, display: `flex`, alignItems: `center`, gap: 5, boxShadow: t ? `0 0 16px rgba(249,115,22,0.08)`: `none`
                        },
                        children: [(0, B.jsx)(`span`,
                        {
                          style: {
                            fontSize: 12
                          },
                          children: e.icon
                        }), e.label]
                      },
                      e.label)
                    })
                  })]
                }), (0, B.jsxs)(`div`,
                {
                  style: {
                    marginBottom: 20
                  },
                  children: [(0, B.jsxs)(`label`,
                  {
                    style: d, children: [`Product Details`]
                  }), (0, B.jsx)(`textarea`,
                  {
                    name: `message`, value: n.message, onChange: c, required: !0, placeholder: ``, rows: 4, style: {
                       ... u(`message`), resize: `vertical`, minHeight: 100, lineHeight: 1.6
                    },
                    onFocus: () => s(`message`), onBlur: () => s(null)
                  })]
                }), (0, B.jsxs)(G.button,
                {
                  type: `submit`, disabled: i === `loading`, whileHover: {
                    scale: 1.015, boxShadow: `0 6px 32px rgba(249,115,22,0.25)`
                  },
                  whileTap: {
                    scale: .985
                  },
                  style: {
                    width: `100%`, display: `flex`, alignItems: `center`, justifyContent: `center`, gap: 8, fontSize: 14, fontWeight: 700, padding: `14px 24px`, borderRadius: 14, border: `none`, cursor: i === `loading` ? `wait`: `pointer`, fontFamily: `Inter, sans-serif`, background: `linear-gradient(135deg, var(--orange), var(--orange2))`, color: `white`, position: `relative`, overflow: `hidden`, boxShadow: `0 4px 20px rgba(249,115,22,0.18)`
                  },
                  children: [(0, B.jsx)(`div`,
                  {
                    style: {
                      position: `absolute`, top: 0, left: `-100%`, width: `100%`, height: `100%`, background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)`, animation: `shimmer 3s infinite`
                    }
                  }), i === `loading` ? (0, B.jsxs)(B.Fragment,
                  {
                    children: [(0, B.jsx)(G.div,
                    {
                      animate: {
                        rotate: 360
                      },
                      transition: {
                        duration: 1, repeat: 1 / 0, ease: `linear`
                      },
                      style: {
                        width: 16, height: 16, border: `2px solid rgba(255,255,255,0.3)`, borderTopColor: `white`, borderRadius: `50%`
                      }
                    }), `Sending...`]
                  }): (0, B.jsxs)(B.Fragment,
                  {
                    children: [(0, B.jsx)(Md,
                    {
                      size: 15
                    }), ` Send Message`]
                  })]
                }), (0, B.jsx)(V,
                {
                  children: i === `error` && (0, B.jsx)(G.div,
                  {
                    initial: {
                      opacity: 0, y: 6
                    },
                    animate: {
                      opacity: 1, y: 0
                    },
                    exit: {
                      opacity: 0
                    },
                    style: {
                      marginTop: 12, padding: `10px 14px`, borderRadius: 10, background: `rgba(239,68,68,0.08)`, border: `1px solid rgba(239,68,68,0.2)`, fontSize: 12, color: `#EF4444`
                    },
                    children: ` Something went wrong. Email us at ilovesoftoi@gmail.com`
                  })
                }), (0, B.jsx)(`p`,
                {
                  style: {
                    textAlign: `center`, fontSize: 11, color: `var(--text3)`, marginTop: 14
                  },
                  children: ` Your info is secure and never shared.`
                })]
              },
              `form`)
            })]
          })
        })]
      })]
    }), (0, B.jsx)(`style`,
    {
      children: `
        @keyframes shimmer { 0% { left: -100%; } 100% { left: 200%; } }
        @media(max-width:860px) { .contact-grid { grid-template-columns: 1fr !important; gap: 32px !important; } }
        @media(max-width:560px) { .contact-grid form > div:nth-child(2) { grid-template-columns: 1fr !important; } }
      `
    })]
  })
}
