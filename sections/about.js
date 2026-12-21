// Section: About Section (eJ)
// Contains CSS, JS, and HTML/JSX for this section.
(function() {
  var s = document.createElement('style'); s.setAttribute('data-section', 'about'); s.textContent = `.ab-glass-tag {
  background: transparent !important;
  border: none !important;
  border-radius: 0 !important;
  padding: 0 !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  box-shadow: none !important;
  letter-spacing: 0.08em !important;
  text-transform: uppercase !important;
}`; document.head.appendChild(s);
})();
var qq = `https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1000&q=85`, Jq = `https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&q=80`, Yq = `https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=700&q=80`, abImg4 = `https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=700&q=80`, abImg5 = `https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=700&q=80`, Xq = [`Digital Partner`, `Growth Engine`, `Tech Backbone`], Zq = [{
  year: `2020`, text: `Started with 2 developers and a dream to make tech accessible`, color: `var(--orange)`
},
{
  year: `2022`, text: `Crossed 100 products — from startups to enterprise clients`, color: `#22C55E`
},
{
  year: `2024`, text: `Team of 25+ experts delivering globally with 99% on-time record`, color: `#60A5FA`
},
{
  year: `Now`, text: `Building the future — AI-powered solutions and beyond`, color: `var(--orange)`
}], Qq = [{
  title: `You Own Everything`, desc: `Code, domain, data — it's all yours. No lock-in, ever.`, Icon: () =>  (0, B.jsxs)(`svg`,
  {
    width: `20`, height: `20`, viewBox: `0 0 24 24`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.8`, strokeLinecap: `round`, strokeLinejoin: `round`, children: [(0, B.jsx)(`circle`,
    {
      cx: `7.5`, cy: `15.5`, r: `5.5`
    }), (0, B.jsx)(`path`,
    {
      d: `M21 2l-9.6 9.6`
    }), (0, B.jsx)(`path`,
    {
      d: `M15.5 7.5l3 3L21 8l-3-3`
    })]
  }), color: `var(--orange)`
},
{
  title: `Weekly Updates`, desc: `Agile delivery with demos every week so you're always in the loop.`, Icon: () =>  (0, B.jsxs)(`svg`,
  {
    width: `20`, height: `20`, viewBox: `0 0 24 24`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.8`, strokeLinecap: `round`, strokeLinejoin: `round`, children: [(0, B.jsx)(`path`,
    {
      d: `M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8`
    }), (0, B.jsx)(`path`,
    {
      d: `M21 3v5h-5`
    }), (0, B.jsx)(`path`,
    {
      d: `M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16`
    }), (0, B.jsx)(`path`,
    {
      d: `M8 16H3v5`
    })]
  }), color: `#60A5FA`
},
{
  title: `Built to Perform`, desc: `We don't just design pretty — we engineer fast, scalable products.`, Icon: () =>  (0, B.jsx)(`svg`,
  {
    width: `20`, height: `20`, viewBox: `0 0 24 24`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.8`, strokeLinecap: `round`, strokeLinejoin: `round`, children: (0, B.jsx)(`polygon`,
    {
      points: `13 2 3 14 12 14 11 22 21 10 12 10 13 2`
    })
  }), color: `#F59E0B`
},
{
  title: `Support Included`, desc: `Post-launch support comes standard. We don't disappear after delivery.`, Icon: () =>  (0, B.jsx)(`svg`,
  {
    width: `20`, height: `20`, viewBox: `0 0 24 24`, fill: `none`, stroke: `currentColor`, strokeWidth: `1.8`, strokeLinecap: `round`, strokeLinejoin: `round`, children: (0, B.jsx)(`path`,
    {
      d: `M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z`
    })
  }), color: `#22C55E`
}], $q = ({
  size: e, left: t, delay: n, duration: r, color: i
}) =>  (0, B.jsx)(G.div,
{
  style: {
    position: `absolute`, bottom: -30, width: e, height: e, left: `${t}%`, borderRadius: `50%`, background: i || `rgba(249,115,22,0.05)`, border: `1px solid ${i?i.replace(`0.05`,`0.08`):`rgba(249,115,22,0.07)`}`, backdropFilter: `blur(2px)`, pointerEvents: `none`
  },
  initial: {
    y: `110vh`, opacity: 0, scale: .3
  },
  animate: {
    y: `-10vh`, opacity: [0, .7, .7, 0],
    scale: [.3, 1, 1, .5]
  },
  transition: {
    duration: r || 16, delay: n || 0, repeat: 1 / 0, ease: `linear`
  }
});
function eJ() {
  let {
    ref: e, inView: t
  }
   = Uq({
    triggerOnce: !0, threshold: .06
  }),
  [n, r] = (0, w.useState)(0),
  [i, a] = (0, w.useState)(0),
  [o, s] = (0, w.useState)(null), c = (0, w.useRef)(null), l = ud(0), u = ud(0), d = pd(u,
  [-150, 150],
  [5, -5]), f = pd(l,
  [-150, 150],
  [-5, 5]);
  return (0, w.useEffect)(() =>  {
    let e = setInterval(() => r(e =>  (e + 1) % Xq.length), 3e3); return () => clearInterval(e)
  },
  []), (0, w.useEffect)(() =>  {
    let e = setInterval(() => a(e =>  (e + 1) % Zq.length), 4e3); return () => clearInterval(e)
  },
  []), (0, B.jsxs)(`section`,
  {
    id: `about`, className: `section`, style: {
      background: `var(--bg2)`, position: `relative`, overflow: `hidden`
    },
    children: [(0, B.jsx)(`div`,
    {
      className: `orange-glow`, style: {
        width: 600, height: 600, top: `10%`, left: `-8%`
      }
    }), (0, B.jsx)(`div`,
    {
      className: `orange-glow`, style: {
        width: 400, height: 400, bottom: `5%`, right: `-5%`, opacity: .12
      }
    }), (0, B.jsxs)(`div`,
    {
      style: {
        position: `absolute`, inset: 0, overflow: `hidden`, pointerEvents: `none`, zIndex: 0
      },
      children: [(0, B.jsx)($q,
      {
        size: 10, left: 6, delay: 0, duration: 18
      }), (0, B.jsx)($q,
      {
        size: 16, left: 20, delay: 3, duration: 20, color: `rgba(96,165,250,0.04)`
      }), (0, B.jsx)($q,
      {
        size: 7, left: 35, delay: 6, duration: 15
      }), (0, B.jsx)($q,
      {
        size: 20, left: 50, delay: 1, duration: 22, color: `rgba(249,115,22,0.04)`
      }), (0, B.jsx)($q,
      {
        size: 9, left: 65, delay: 8, duration: 16
      }), (0, B.jsx)($q,
      {
        size: 14, left: 78, delay: 2, duration: 19, color: `rgba(34,197,94,0.04)`
      }), (0, B.jsx)($q,
      {
        size: 6, left: 90, delay: 10, duration: 14
      }), (0, B.jsx)($q,
      {
        size: 12, left: 42, delay: 5, duration: 17
      })]
    }), (0, B.jsxs)(`div`,
    {
      className: `container`, ref: e, style: {
        position: `relative`, zIndex: 1
      },
      children: [(0, B.jsxs)(G.div,
      {
        initial: {
          opacity: 0, y: 30
        },
        animate: t ? {
          opacity: 1, y: 0
        }
        : {

        },
        transition: {
          duration: .7
        },
        className: `ab-header`, children: [(0, B.jsx)(`div`,
        {
          className: `pill`, style: {
            margin: `0 auto 24px`
          },
          children: `About MONKode`
        }), (0, B.jsxs)(`h2`,
        {
          className: `ab-title`, children: [`Your Trusted`, (0, B.jsx)(`br`,
          {

          }), (0, B.jsx)(`span`,
          {
            className: `ab-word-wrap`, children: (0, B.jsx)(V,
            {
              mode: `wait`, children: (0, B.jsx)(G.span,
              {
                className: `ab-word`, initial: {
                  y: 40, opacity: 0, rotateX: 45
                },
                animate: {
                  y: 0, opacity: 1, rotateX: 0
                },
                exit: {
                  y: -40, opacity: 0, rotateX: -45
                },
                transition: {
                  duration: .6, ease: [.22, 1, .36, 1]
                },
                children: Xq[n]
              },
              n)
            })
          })]
        })]
      }), (0, B.jsxs)(`div`,
      {
        className: `ab-main`, children: [(0, B.jsxs)(G.div,
        {
          className: `ab-left`, initial: {
            opacity: 0, x: -50
          },
          animate: t ? {
            opacity: 1, x: 0
          }
          : {

          },
          transition: {
            duration: .8, delay: .1, ease: [.22, 1, .36, 1]
          },
          children: [(0, B.jsx)(G.div,
          {
            ref: c, className: `ab-image-3d`, onMouseMove: e =>  {
              if (!c.current)return; let t = c.current.getBoundingClientRect(); l.set(e.clientX - t.left - t.width / 2), u.set(e.clientY - t.top - t.height / 2)
            },
            onMouseLeave: () =>  {
              l.set(0), u.set(0)
            },
            style: {
              rotateX: d, rotateY: f, transformStyle: `preserve-3d`, perspective: 800
            },
            children: (0, B.jsxs)(`div`,
            {
              className: `ab-image-inner`, children: [(0, B.jsx)(`img`,
              {
                src: qq, alt: `Our Team`
              }), (0, B.jsx)(`div`,
              {
                className: `ab-image-shine`
              }), (0, B.jsx)(`div`,
              {
                className: `ab-image-border-glow`
              })]
            })
          }), (0, B.jsxs)(`div`,
          {
            className: `ab-previews`, children: [(0, B.jsxs)(G.div,
            {
              className: `ab-preview`, initial: {
                opacity: 0, scale: .9
              },
              animate: t ? {
                opacity: 1, scale: 1
              }
              : {

              },
              transition: {
                delay: .4
              },
              whileHover: {
                scale: 1.04
              },
              children: [(0, B.jsx)(`img`,
              {
                src: Jq, alt: ``
              }), (0, B.jsx)(`div`,
              {
                className: `ab-preview-overlay`
              })]
            }), (0, B.jsxs)(G.div,
            {
              className: `ab-preview`, initial: {
                opacity: 0, scale: .9
              },
              animate: t ? {
                opacity: 1, scale: 1
              }
              : {

              },
              transition: {
                delay: .5
              },
              whileHover: {
                scale: 1.04
              },
              children: [(0, B.jsx)(`img`,
              {
                src: Yq, alt: ``
              }), (0, B.jsx)(`div`,
              {
                className: `ab-preview-overlay`
              })]
            }), (0, B.jsxs)(G.div,
            {
              className: `ab-preview`, initial: {
                opacity: 0, scale: .9
              },
              animate: t ? {
                opacity: 1, scale: 1
              }
              : {

              },
              transition: {
                delay: .55
              },
              whileHover: {
                scale: 1.04
              },
              children: [(0, B.jsx)(`img`,
              {
                src: abImg4, alt: `Cloud Infrastructure`
              }), (0, B.jsx)(`div`,
              {
                className: `ab-preview-overlay`
              })]
            }), (0, B.jsxs)(G.div,
            {
              className: `ab-preview`, initial: {
                opacity: 0, scale: .9
              },
              animate: t ? {
                opacity: 1, scale: 1
              }
              : {

              },
              transition: {
                delay: .6
              },
              whileHover: {
                scale: 1.04
              },
              children: [(0, B.jsx)(`img`,
              {
                src: abImg5, alt: `Product Design`
              }), (0, B.jsx)(`div`,
              {
                className: `ab-preview-overlay`
              })]
            })]
          }), (0, B.jsxs)(G.div,
          {
            className: `ab-journey`, initial: {
              opacity: 0, y: 20
            },
            animate: t ? {
              opacity: 1, y: 0
            }
            : {

            },
            transition: {
              delay: .5
            },
            children: [(0, B.jsxs)(`div`,
            {
              className: `ab-journey-track`, children: [Zq.map((e, t) =>  (0, B.jsxs)(`button`,
              {
                className: `ab-journey-dot ${i===t?`ab-jd-active`:``}`, onClick: () => a(t), style: {
                  "--jcolor": e.color, left: `${t/(Zq.length-1)*100}%`
                },
                children: [(0, B.jsx)(G.div,
                {
                  className: `ab-jd-ring`, animate: i === t ? {
                    scale: [1, 1.6, 1],
                    opacity: [.5, 0, .5]
                  }
                  : {

                  },
                  transition: {
                    duration: 2, repeat: 1 / 0
                  }
                }), (0, B.jsx)(`span`,
                {
                  className: `ab-jd-year`, children: e.year
                })]
              },
              t)), (0, B.jsx)(G.div,
              {
                className: `ab-journey-fill`, animate: {
                  width: `${i/(Zq.length-1)*100}%`
                },
                transition: {
                  duration: .6, ease: [.22, 1, .36, 1]
                }
              })]
            }), (0, B.jsx)(V,
            {
              mode: `wait`, children: (0, B.jsxs)(G.p,
              {
                className: `ab-journey-text`, initial: {
                  opacity: 0, y: 10
                },
                animate: {
                  opacity: 1, y: 0
                },
                exit: {
                  opacity: 0, y: -10
                },
                transition: {
                  duration: .4
                },
                style: {
                  color: Zq[i].color
                },
                children: [(0, B.jsx)(`span`,
                {
                  className: `ab-jt-year`, children: Zq[i].year
                }), Zq[i].text]
              },
              i)
            })]
          })]
        }), (0, B.jsxs)(G.div,
        {
          className: `ab-right`, initial: {
            opacity: 0, x: 50
          },
          animate: t ? {
            opacity: 1, x: 0
          }
          : {

          },
          transition: {
            duration: .8, delay: .2, ease: [.22, 1, .36, 1]
          },
          children: [(0, B.jsxs)(`div`,
          {
            className: `ab-quote-block`, children: [(0, B.jsx)(`div`,
            {
              className: `ab-quote-line`
            }), (0, B.jsxs)(`div`,
            {
              children: [(0, B.jsx)(`p`,
              {
                className: `ab-quote-text`, children: `Every business deserves a great online presence — regardless of how technical they are.`
              }), (0, B.jsx)(`p`,
              {
                className: `ab-quote-sub`, children: `We work with founders, shop owners, clinics, agencies, and enterprises — anyone who wants a digital presence that actually works and drives real results.`
              })]
            })]
          }), (0, B.jsx)(`div`,
          {
            className: `ab-values`, children: Qq.map((e, n) =>  (0, B.jsxs)(G.div,
            {
              className: `ab-value-card ${o===n?`ab-vc-active`:``}`, initial: {
                opacity: 0, y: 20
              },
              animate: t ? {
                opacity: 1, y: 0
              }
              : {

              },
              transition: {
                delay: .35 + n * .08
              },
              onMouseEnter: () => s(n), onMouseLeave: () => s(null), whileHover: {
                x: 6
              },
              children: [(0, B.jsxs)(`div`,
              {
                className: `ab-vc-left`, children: [(0, B.jsx)(G.div,
                {
                  className: `ab-vc-icon`, style: {
                    color: e.color
                  },
                  animate: o === n ? {
                    scale: [1, 1.15, 1],
                    rotate: [0, 8, -8, 0]
                  }
                  : {
                    scale: 1, rotate: 0
                  },
                  transition: {
                    duration: .45, ease: `easeInOut`
                  },
                  children: (0, B.jsx)(e.Icon,
                  {

                  })
                }), (0, B.jsx)(`div`,
                {
                  className: `ab-vc-connector`
                })]
              }), (0, B.jsxs)(`div`,
              {
                className: `ab-vc-content`, children: [(0, B.jsx)(`h4`,
                {
                  className: `ab-vc-title`, children: e.title
                }), (0, B.jsx)(V,
                {
                  initial: !1, children: o === n && (0, B.jsx)(G.p,
                  {
                    className: `ab-vc-desc`, initial: {
                      height: 0, opacity: 0, marginTop: 0
                    },
                    animate: {
                      height: `auto`, opacity: 1, marginTop: 6
                    },
                    exit: {
                      height: 0, opacity: 0, marginTop: 0
                    },
                    transition: {
                      duration: .35, ease: [.22, 1, .36, 1]
                    },
                    style: {
                      overflow: `hidden`
                    },
                    children: e.desc
                  })
                })]
              }), (0, B.jsx)(G.div,
              {
                className: `ab-vc-arrow`, animate: {
                  x: o === n ? 0: -8, opacity: o === n ? 1: 0
                },
                transition: {
                  duration: .3
                },
                children: (0, B.jsx)(Wd,
                {
                  size: 14
                })
              })]
            },
            n))
          }), (0, B.jsxs)(G.div,
          {
            className: `ab-proof`, initial: {
              opacity: 0
            },
            animate: t ? {
              opacity: 1
            }
            : {

            },
            transition: {
              delay: .6
            },
            children: [(0, B.jsxs)(`div`,
            {
              className: `ab-proof-item`, children: [(0, B.jsx)(`span`,
              {
                className: `ab-proof-num`, children: `9+`
              }), (0, B.jsx)(`span`,
              {
                className: `ab-proof-label`, children: `products`
              })]
            }), (0, B.jsx)(`div`,
            {
              className: `ab-proof-divider`
            }), (0, B.jsxs)(`div`,
            {
              className: `ab-proof-item`, children: [(0, B.jsx)(`span`,
              {
                className: `ab-proof-num`, children: `3+`
              }), (0, B.jsx)(`span`,
              {
                className: `ab-proof-label`, children: `clients`
              })]
            }), (0, B.jsx)(`div`,
            {
              className: `ab-proof-divider`
            }), (0, B.jsxs)(`div`,
            {
              className: `ab-proof-item`, children: [(0, B.jsx)(`span`,
              {
                className: `ab-proof-num`, children: `99%`
              }), (0, B.jsx)(`span`,
              {
                className: `ab-proof-label`, children: `on-time`
              })]
            }), (0, B.jsx)(`div`,
            {
              className: `ab-proof-divider`
            }), (0, B.jsxs)(`div`,
            {
              className: `ab-proof-item`, children: [(0, B.jsx)(`span`,
              {
                className: `ab-proof-num`, children: `5.0`
              }), (0, B.jsx)(`span`,
              {
                className: `ab-proof-label`, children: `rating`
              })]
            })]
          }), (0, B.jsxs)(G.div,
          {
            className: `ab-cta`, initial: {
              opacity: 0, y: 16
            },
            animate: t ? {
              opacity: 1, y: 0
            }
            : {

            },
            transition: {
              delay: .7
            },
            children: [(0, B.jsx)(Tq.Link,
            {
              to: `contact`, smooth: !0, duration: 600, offset: -68, children: (0, B.jsxs)(G.button,
              {
                className: `btn btn-orange`, whileHover: {
                  scale: 1.04
                },
                whileTap: {
                  scale: .96
                },
                children: [`Work With Us `, (0, B.jsx)(Wd,
                {

                })]
              })
            }), (0, B.jsx)(Tq.Link,
            {
              to: `work`, smooth: !0, duration: 600, offset: -68, children: (0, B.jsx)(G.button,
              {
                className: `ab-ghost-btn`, whileHover: {
                  scale: 1.04
                },
                whileTap: {
                  scale: .96
                },
                children: `See Our Work`
              })
            })]
          })]
        })]
      })]
    }), (0, B.jsx)(`style`,
    {
      children: `
        /* ========== HEADER ========== */
        .ab-header {
          text-align: center;
          margin-bottom: 60px;
        }
        .ab-title {
          font-size: clamp(2rem, 4.5vw, 3.2rem);
          line-height: 1.15;
          max-width: 500px;
          margin: 0 auto;
        }
        .ab-word-wrap {
          display: inline-block;
          height: 1.25em;
          overflow: hidden;
          vertical-align: bottom;
          perspective: 400px;
        }
        .ab-word {
          display: inline-block;
          color: var(--orange);
        }

        /* ========== MAIN LAYOUT ========== */
        .ab-main {
          display: grid;
          grid-template-columns: 1.15fr 1fr;
          gap: 64px;
          align-items: start;
          max-width: 1200px;
          margin: 0 auto;
        }

        /* ========== LEFT SIDE ========== */
        .ab-left { position: relative; }

        /* 3D Image */
        .ab-image-3d {
          cursor: default;
          border-radius: 22px;
          will-change: transform;
        }
        .ab-image-inner {
          border-radius: 22px;
          overflow: hidden;
          aspect-ratio: 4/3;
          position: relative;
          border: 1px solid rgba(255,255,255,0.06);
        }
        .ab-image-inner img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.9;
          transition: opacity 0.6s ease;
        }
        .ab-image-3d:hover .ab-image-inner img {
          opacity: 0.85;
        }
        .ab-image-shine {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(249,115,22,0.08) 0%, transparent 40%, rgba(255,255,255,0.02) 60%, transparent 100%);
          pointer-events: none;
        }
        .ab-image-border-glow {
          position: absolute;
          inset: -1px;
          border-radius: 22px;
          border: 1px solid transparent;
          background: linear-gradient(135deg, rgba(249,115,22,0.2), transparent, transparent, rgba(249,115,22,0.1)) border-box;
          -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.5s ease;
        }
        .ab-image-3d:hover .ab-image-border-glow {
          opacity: 1;
        }

        /* Glass floating tags */
        .ab-glass-tag {
          position: absolute;
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 50px;
          padding: 8px 16px 8px 10px;
          font-size: 12px;
          font-weight: 600;
          color: rgba(255,255,255,0.8);
          z-index: 3;
        }
        .ab-glass-emoji {
          font-size: 16px;
        }
        .ab-glass-1 { top: 18px; right: 18px; }
        .ab-glass-2 { bottom: 18px; left: 18px; }

        /* Previews */
        .ab-previews {
          display: flex;
          gap: 10px;
          margin-top: 12px;
        }
        .ab-preview {
          flex: 1;
          height: 90px;
          border-radius: 14px;
          overflow: hidden;
          position: relative;
          border: 1px solid rgba(255,255,255,0.05);
          cursor: pointer;
        }
        .ab-preview img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.82;
          transition: all 0.5s ease;
        }
        .ab-preview:hover img {
          opacity: 0.98;
        }
        .ab-preview-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 100%);
        }

        /* ========== JOURNEY TIMELINE ========== */
        .ab-journey {
          margin-top: 28px;
          background: var(--card, #111);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 16px;
          padding: 28px 24px 22px;
        }
        .ab-journey-track {
          position: relative;
          height: 3px;
          background: rgba(255,255,255,0.06);
          border-radius: 3px;
          margin: 0 20px 24px;
        }
        .ab-journey-fill {
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          background: var(--orange);
          border-radius: 3px;
          z-index: 1;
        }
        .ab-journey-dot {
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--bg2, #0a0a0a);
          border: 2px solid rgba(255,255,255,0.15);
          cursor: pointer;
          z-index: 2;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.4s ease;
          font-family: inherit;
        }
        .ab-jd-active {
          border-color: var(--jcolor) !important;
          background: var(--jcolor) !important;
          box-shadow: 0 0 16px color-mix(in srgb, var(--jcolor) 40%, transparent);
        }
        .ab-jd-ring {
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 2px solid var(--jcolor);
          pointer-events: none;
        }
        .ab-jd-year {
          position: absolute;
          top: -22px;
          font-size: 10px;
          font-weight: 700;
          color: rgba(255,255,255,0.35);
          white-space: nowrap;
          transition: color 0.3s ease;
          letter-spacing: 0.5px;
        }
        .ab-jd-active .ab-jd-year {
          color: rgba(255,255,255,0.8);
        }
        .ab-journey-text {
          font-size: 13.5px;
          line-height: 1.7;
          font-weight: 500;
          min-height: 46px;
        }
        .ab-jt-year {
          font-weight: 800;
          margin-right: 6px;
          font-size: 12px;
          opacity: 0.6;
        }

        /* ========== RIGHT SIDE ========== */
        .ab-right {
          padding-top: 4px;
        }

        /* Quote */
        .ab-quote-block {
          display: flex;
          gap: 20px;
          margin-bottom: 32px;
        }
        .ab-quote-line {
          width: 3px;
          min-width: 3px;
          border-radius: 3px;
          background: linear-gradient(to bottom, var(--orange), rgba(249,115,22,0.1));
          flex-shrink: 0;
        }
        .ab-quote-text {
          font-size: 1.15rem;
          font-weight: 600;
          color: rgba(255,255,255,0.9);
          line-height: 1.7;
          margin-bottom: 12px;
          font-style: italic;
        }
        .ab-quote-sub {
          font-size: 14.5px;
          color: var(--text2);
          line-height: 1.8;
        }

        /* ========== VALUE CARDS ========== */
        .ab-values {
          margin-bottom: 28px;
        }
        .ab-value-card {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          padding: 14px 16px;
          border-radius: 12px;
          cursor: pointer;
          position: relative;
          transition: background 0.3s ease;
        }
        .ab-value-card:hover, .ab-vc-active {
          background: rgba(255,255,255,0.02);
        }
        .ab-vc-left {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0;
          padding-top: 2px;
        }
        .ab-vc-icon {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.07);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .ab-vc-active .ab-vc-icon,
        .ab-value-card:hover .ab-vc-icon {
          background: rgba(249,115,22,0.08);
          border-color: rgba(249,115,22,0.2);
          box-shadow: 0 0 16px rgba(249,115,22,0.12);
        }
        .ab-vc-connector {
          width: 1px;
          flex: 1;
          min-height: 12px;
          background: rgba(255,255,255,0.06);
          margin-top: 6px;
        }
        .ab-value-card:last-child .ab-vc-connector {
          display: none;
        }
        .ab-vc-content {
          flex: 1;
          min-width: 0;
        }
        .ab-vc-title {
          font-size: 14.5px;
          font-weight: 700;
          color: rgba(255,255,255,0.9);
          margin: 0;
          line-height: 1.4;
        }
        .ab-vc-desc {
          font-size: 13px;
          color: var(--text2);
          line-height: 1.7;
          margin-top: 4px;
          overflow: hidden;
        }
        .ab-vc-arrow {
          color: var(--orange);
          margin-top: 3px;
          flex-shrink: 0;
        }

        /* ========== PROOF STRIP ========== */
        .ab-proof {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0;
          background: var(--card, #111);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 14px;
          padding: 18px 8px;
          margin-bottom: 28px;
        }
        .ab-proof-item {
          flex: 1;
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .ab-proof-num {
          font-size: 1.25rem;
          font-weight: 900;
          color: var(--orange);
          letter-spacing: -0.02em;
          line-height: 1.3;
        }
        .ab-proof-label {
          font-size: 11px;
          color: rgba(255,255,255,0.35);
          text-transform: lowercase;
          letter-spacing: 0.3px;
        }
        .ab-proof-divider {
          width: 1px;
          height: 28px;
          background: rgba(255,255,255,0.06);
          flex-shrink: 0;
        }

        /* ========== CTA ========== */
        .ab-cta {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }
        .ab-ghost-btn {
          padding: 13px 28px;
          background: transparent;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px;
          color: rgba(255,255,255,0.65);
          font-size: 14.5px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s ease;
        }
        .ab-ghost-btn:hover {
          border-color: var(--orange);
          color: var(--orange);
          background: rgba(249,115,22,0.05);
        }

        /* ========== RESPONSIVE — TABLET ========== */
        @media (max-width: 960px) {
          .ab-main {
            grid-template-columns: 1fr !important;
            gap: 44px !important;
          }
          .ab-glass-1 { top: 12px; right: 12px; }
          .ab-glass-2 { bottom: 12px; left: 12px; }
          .ab-proof {
            gap: 0;
          }
        }

        /* ========== RESPONSIVE — MOBILE ========== */
        @media (max-width: 640px) {
          .ab-header { margin-bottom: 44px; }
          .ab-main { gap: 32px !important; }

          .ab-glass-tag {
            padding: 6px 12px 6px 8px;
            font-size: 11px;
            gap: 6px;
          }
          .ab-glass-emoji { font-size: 14px; }
          .ab-glass-1 { top: 10px; right: 10px; }
          .ab-glass-2 { bottom: 10px; left: 10px; }

          .ab-previews { gap: 8px; }
          .ab-preview { height: 75px; border-radius: 10px; }

          .ab-journey { padding: 22px 18px 18px; margin-top: 20px; }
          .ab-journey-track { margin: 0 14px 22px; }
          .ab-jd-year { font-size: 9px; top: -18px; }
          .ab-journey-text { font-size: 12.5px; min-height: 40px; }

          .ab-quote-block { gap: 14px; margin-bottom: 24px; }
          .ab-quote-text { font-size: 1rem; }
          .ab-quote-sub { font-size: 13.5px; }

          .ab-value-card { padding: 12px 12px; gap: 12px; }
          .ab-vc-icon { width: 30px; height: 30px; border-radius: 8px; }
          .ab-vc-icon svg { width: 16px; height: 16px; }
          .ab-vc-title { font-size: 13.5px; }
          .ab-vc-desc { font-size: 12px; }

          .ab-proof { padding: 14px 4px; border-radius: 12px; }
          .ab-proof-num { font-size: 1.05rem; }
          .ab-proof-label { font-size: 10px; }
          .ab-proof-divider { height: 22px; }

          .ab-cta { flex-direction: column; }
          .ab-cta .btn, .ab-ghost-btn {
            width: 100%;
            justify-content: center;
            text-align: center;
          }
        }

        /* ========== VERY SMALL ========== */
        @media (max-width: 380px) {
          .ab-glass-tag { display: none; }
          .ab-preview { height: 65px; }
          .ab-journey-dot { width: 12px; height: 12px; }
          .ab-journey-track { margin: 0 10px 20px; }
        }
      `
    })]
  })
}
