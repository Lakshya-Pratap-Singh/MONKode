// Section: Marquee Strip (Pq)
// Contains CSS, JS, and HTML/JSX for this section.
var Nq = [`Softoi`, `JAP Hospital`, `MONKode Edu`, `MONKode Business`, `MONKode Commerce`, `School ERP`, `Web Development`, `Custom Software`, `Softoi`, `JAP Hospital`, `MONKode Edu`, `MONKode Business`, `MONKode Commerce`, `School ERP`, `Web Development`, `Custom Software`];
function Pq() {
  return (0, B.jsxs)(B.Fragment,
  {
    children: [(0, B.jsx)(`style`,
    {
      children: `
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap');
      `
    }), (0, B.jsxs)(`div`,
    {
      style: {
        padding: `44px 0`, borderTop: `1px solid var(--border)`, borderBottom: `1px solid var(--border)`, overflow: `hidden`, background: `var(--bg)`
      },
      children: [(0, B.jsxs)(`p`,
      {
        style: {
          textAlign: `center`, fontSize: 13, color: `var(--text3)`, marginBottom: 28, fontFamily: `Inter, sans-serif`, letterSpacing: `0.01em`
        },
        children: [`Building across `, (0, B.jsx)(`span`,
        {
          style: {
            color: `var(--orange)`, fontWeight: 700
          },
          children: `Web, Software, Products`
        }), ` and business automation`]
      }), (0, B.jsxs)(`div`,
      {
        style: {
          overflow: `hidden`, position: `relative`
        },
        children: [(0, B.jsx)(`div`,
        {
          style: {
            position: `absolute`, left: 0, top: 0, bottom: 0, width: 120, background: `linear-gradient(to right, var(--bg), transparent)`, zIndex: 2, pointerEvents: `none`
          }
        }), (0, B.jsx)(`div`,
        {
          style: {
            position: `absolute`, right: 0, top: 0, bottom: 0, width: 120, background: `linear-gradient(to left, var(--bg), transparent)`, zIndex: 2, pointerEvents: `none`
          }
        }), (0, B.jsx)(G.div,
        {
          animate: {
            x: [`0%`, `-50%`]
          },
          transition: {
            duration: 30, repeat: 1 / 0, ease: `linear`
          },
          style: {
            display: `flex`, gap: 0, whiteSpace: `nowrap`, width: `max-content`, alignItems: `center`
          },
          children: Nq.map((e, t) =>  (0, B.jsxs)(`span`,
          {
            style: {
              display: `inline-flex`, alignItems: `center`
            },
            children: [(0, B.jsx)(`span`,
            {
              style: {
                fontFamily: `'Syne', sans-serif`, fontWeight: 800, fontSize: 22, color: `rgba(255,255,255,0.18)`, letterSpacing: `-0.02em`, textTransform: `uppercase`, padding: `0 40px`, transition: `color 0.2s`, cursor: `default`
              },
              onMouseEnter: e => e.target.style.color = `rgba(249,115,22,0.7)`, onMouseLeave: e => e.target.style.color = `rgba(255,255,255,0.18)`, children: e
            }), (0, B.jsx)(`span`,
            {
              style: {
                width: 5, height: 5, borderRadius: `50%`, background: `rgba(249,115,22,0.35)`, display: `inline-block`, flexShrink: 0
              }
            })]
          },
          t))
        })]
      })]
    })]
  })
}
