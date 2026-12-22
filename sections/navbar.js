// Section: Navbar / Header (qd)
// Contains CSS, JS, and HTML/JSX for this section.
var Gd = [{
  label: `Home`, to: `hero`
},
{
  label: `Services`, to: `services`
},
{
  label: `Work`, to: `portfolio`
},
{
  label: `About`, to: `about`
},
{
  label: `Team`, to: `team`
},
{
  label: `Lab`, to: `blog`
},
{
  label: `Contact`, to: `contact`
}];
function qd() {
  let[e, t] = (0, w.useState)(!1),
  [n, r] = (0, w.useState)(!1),
  [i, a] = (0, w.useState)(`hero`);
  (0, w.useEffect)(() =>  {
    let e = () =>  {
      t(window.scrollY > 60); let e = [`hero`, `services`, `portfolio`, `about`, `team`, `blog`, `contact`]; for (let t = e.length - 1; t >= 0; t--) {
        let n = document.getElementById(e[t]); if (n && window.scrollY >= n.offsetTop - 140) {
          a(e[t]); break
        }
      }
    }; return window.addEventListener(`scroll`, e,
    {
      passive: !0
    }), () => window.removeEventListener(`scroll`, e)
  },
  []);
  let o = e =>  {
    Kd(e), a(e), r(!1)
  };
  return (0, B.jsxs)(B.Fragment,
  {
    children: [(0, B.jsx)(`style`,
    {
      children: `@import url('https://fonts.googleapis.com/css2?family=Syne:wght@800&display=swap');`
    }), (0, B.jsx)(G.div,
    {
      initial: {
        y: -80, opacity: 0
      },
      animate: {
        y: 0, opacity: 1
      },
      transition: {
        duration: .6, ease: [.22, 1, .36, 1]
      },
      style: {
        position: `fixed`, top: 0, left: 0, right: 0, zIndex: 100
      },
      children: (0, B.jsxs)(`div`,
      {
        style: {
          background: `var(--bg)`, borderBottom: `1px solid var(--border)`, padding: `0 32px`, display: `flex`, alignItems: `center`, justifyContent: `space-between`, height: 64, width: `100%`
        },
        children: [(0, B.jsxs)(G.div,
        {
          onClick: () => o(`hero`), whileHover: {
            scale: 1.03
          },
          whileTap: {
            scale: .97
          },
          style: {
            display: `flex`, alignItems: `center`, cursor: `pointer`, flexShrink: 0
          },
          children: (0, B.jsx)(`img`,
          {
            src: `assets/monkode-wordmark.png`, alt: `MONKode`, style: {
              width: 184, height: 50, objectFit: `contain`, display: `block`
            }
          })
        }), (0, B.jsx)(_l,
        {
          children: (0, B.jsx)(`nav`,
          {
            style: {
              display: `flex`, alignItems: `center`, gap: 2, position: `relative`
            },
            className: `desk-nav`, children: Gd.map(e =>  {
              let t = i === e.to; return (0, B.jsx)(`button`,
              {
                onClick: () => o(e.to), style: {
                  position: `relative`, padding: `7px 15px`, cursor: `pointer`, fontSize: 13.5, fontWeight: t ? 600: 500, color: t ? `white`: `rgba(255,255,255,0.5)`, background: `none`, border: `none`, borderRadius: 50, fontFamily: `Inter, sans-serif`, outline: `none`, transition: `color 0.25s ease`
                },
                onMouseEnter: e =>  {
                  t || (e.currentTarget.style.color = `rgba(255,255,255,0.85)`)
                },
                onMouseLeave: e =>  {
                  t || (e.currentTarget.style.color = `rgba(255,255,255,0.5)`)
                },
                children: (0, B.jsx)(`span`,
                {
                  style: {
                    position: `relative`, zIndex: 1
                  },
                  children: e.label
                })
              },
              e.to)
            })
          })
        }), (0, B.jsx)(`div`,
        {
          style: {
            display: `flex`, alignItems: `center`, gap: 8
          },
          className: `desk-nav`, children: (0, B.jsxs)(G.button,
          {
            onClick: () => o(`contact`), whileHover: {
              scale: 1.04, boxShadow: `0 6px 24px rgba(249,115,22,0.5)`
            },
            whileTap: {
              scale: .96
            },
            style: {
              display: `flex`, alignItems: `center`, gap: 7, padding: `9px 20px`, background: `var(--orange)`, border: `none`, borderRadius: 50, color: `white`, fontWeight: 700, fontSize: 13.5, cursor: `pointer`, fontFamily: `Inter, sans-serif`, boxShadow: `0 4px 16px rgba(249,115,22,0.35)`
            },
            children: [`Get Started `, (0, B.jsx)(Wd,
            {
              size: 13
            })]
          })
        }), (0, B.jsx)(G.button,
        {
          onClick: () => r(!n), whileTap: {
            scale: .9
          },
          className: `mob-toggle`, style: {
            background: `rgba(255,255,255,0.07)`, border: `1px solid rgba(255,255,255,0.1)`, borderRadius: `50%`, width: 38, height: 38, display: `none`, alignItems: `center`, justifyContent: `center`, cursor: `pointer`, color: `white`, fontSize: 18, flexShrink: 0
          },
          children: n ? (0, B.jsx)(kd,
          {

          }): (0, B.jsx)(Fd,
          {

          })
        })]
      })
    }), (0, B.jsx)(V,
    {
      children: n && (0, B.jsxs)(G.div,
      {
        initial: {
          opacity: 0, y: -12, scale: .97
        },
        animate: {
          opacity: 1, y: 0, scale: 1
        },
        exit: {
          opacity: 0, y: -12, scale: .97
        },
        transition: {
          duration: .22, ease: [.22, 1, .36, 1]
        },
        style: {
          position: `fixed`, top: 64, left: 0, right: 0, zIndex: 99, background: `rgba(14,14,14,0.96)`, backdropFilter: `blur(24px)`, borderBottom: `1px solid rgba(255,255,255,0.07)`, padding: `12px 24px 20px`, boxShadow: `0 20px 60px rgba(0,0,0,0.6)`
        },
        children: [Gd.map((e, t) =>  (0, B.jsxs)(G.div,
        {
          initial: {
            opacity: 0, x: -12
          },
          animate: {
            opacity: 1, x: 0
          },
          transition: {
            delay: t * .05
          },
          onClick: () => o(e.to), style: {
            padding: `13px 20px`, fontSize: 15, fontWeight: 600, cursor: `pointer`, color: i === e.to ? `var(--orange)`: `rgba(255,255,255,0.75)`, borderRadius: 14, background: i === e.to ? `rgba(249,115,22,0.08)`: `transparent`, transition: `all 0.15s`, display: `flex`, alignItems: `center`, justifyContent: `space-between`
          },
          children: [e.label, i === e.to && (0, B.jsx)(`span`,
          {
            style: {
              width: 6, height: 6, borderRadius: `50%`, background: `var(--orange)`
            }
          })]
        },
        e.to)), (0, B.jsx)(`div`,
        {
          style: {
            padding: `8px 0 0`, borderTop: `1px solid rgba(255,255,255,0.06)`, marginTop: 8
          },
          children: (0, B.jsxs)(G.button,
          {
            onClick: () => o(`contact`), whileTap: {
              scale: .97
            },
            style: {
              width: `100%`, padding: `13px 20px`, background: `var(--orange)`, border: `none`, borderRadius: 12, color: `white`, fontWeight: 700, fontSize: 15, cursor: `pointer`, fontFamily: `Inter, sans-serif`, display: `flex`, alignItems: `center`, justifyContent: `center`, gap: 8
            },
            children: [`Get Started `, (0, B.jsx)(Wd,
            {
              size: 14
            })]
          })
        })]
      })
    }), (0, B.jsx)(`style`,
    {
      children: `
        @media (max-width: 768px) {
          .desk-nav { display: none !important; }
          .mob-toggle { display: flex !important; }
        }
      `
    })]
  })
}
