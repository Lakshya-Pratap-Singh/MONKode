// Section: Blog / Lab Section (TJ)
// Contains CSS, JS, and HTML/JSX for this section.
(function() {
  var s = document.createElement('style'); s.setAttribute('data-section', 'blog'); s.textContent = `.bg-cat {
  background: transparent !important;
  border: none !important;
  border-radius: 0 !important;
  padding: 0 0 3px 0 !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  box-shadow: none !important;
  letter-spacing: 0.08em !important;
  text-transform: uppercase !important;
  text-shadow: 0 1px 6px rgba(0,0,0,0.85) !important;
  border-bottom: 1.5px solid currentColor !important;
}`; document.head.appendChild(s);
})();
var CJ = [{
  title: `Custom Software vs Off-the-Shelf Tools: When to Build Your Own`,
  excerpt: `How growing businesses replace fragmented spreadsheets and rigid SaaS subscriptions with unified, tailored software systems.`,
  category: `Software`,
  date: `Guide`,
  readTime: `5 min read`,
  img: `https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=85`,
  color: `#F97316`,
  author: `MONKode Engineering`
},
{
  title: `Why Speed & Architecture Decide Website Conversion Rates`,
  excerpt: `Sub-second load times, clean mobile UX, and structured SEO foundations that turn casual visitors into paying customers.`,
  category: `Web & Growth`,
  date: `Playbook`,
  readTime: `4 min read`,
  img: `https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=85`,
  color: `#60A5FA`,
  author: `MONKode Product`
},
{
  title: `Automating Operations with Unified ERP & Client Portals`,
  excerpt: `Streamline inventory, billing, team workflows, and real-time reporting in one scalable platform built around your business.`,
  category: `Automation`,
  date: `Case Guide`,
  readTime: `6 min read`,
  img: `https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=85`,
  color: `#22C55E`,
  author: `MONKode Systems`
}];
function wJ(e) {
  let t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);
  return t ? `${parseInt(t[1],16)},${parseInt(t[2],16)},${parseInt(t[3],16)}`: `249,115,22`
}
 function TJ() {
  let {
    ref: e, inView: t
  }
   = Uq({
    triggerOnce: !0, threshold: .08
  }),
  [n, r] = (0, w.useState)(null);
  return (0, B.jsxs)(`section`,
  {
    id: `blog`, className: `section`, style: {
      background: `var(--bg)`, position: `relative`, overflow: `hidden`
    },
    children: [(0, B.jsx)(`div`,
    {
      className: `orange-glow`, style: {
        width: 400, height: 400, bottom: `-10%`, left: `-5%`, opacity: .1
      }
    }), (0, B.jsxs)(`div`,
    {
      className: `bg-container`, ref: e, style: {
        position: `relative`, zIndex: 1
      },
      children: [(0, B.jsxs)(G.div,
      {
        className: `bg-masthead`, initial: {
          opacity: 0, y: 24
        },
        animate: t ? {
          opacity: 1, y: 0
        }
        : {

        },
        transition: {
          duration: .6
        },
        children: [(0, B.jsxs)(`div`,
        {
          className: `bg-masthead-top`, children: [(0, B.jsxs)(`div`,
          {
            className: `bg-masthead-left`, children: [(0, B.jsx)(`div`,
            {
              className: `pill`, style: {
                marginBottom: 14
              },
              children: `Business Insights`
            }), (0, B.jsxs)(`h2`,
            {
              className: `bg-title`, children: [`Practical Advice For`, (0, B.jsx)(`br`,
              {

              }), (0, B.jsx)(`span`,
              {
                style: {
                  color: `var(--text2)`
                },
                children: `Growing Businesses`
              })]
            })]
          }), (0, B.jsxs)(`div`,
          {
            className: `bg-masthead-right`, children: [(0, B.jsx)(`p`,
            {
              className: `bg-subtitle`, children: `Actionable playbooks on custom software, high-converting websites, and automation built for modern teams.`
            }), (0, B.jsxs)(G.button,
            {
              className: `btn btn-dark`, whileHover: {
                scale: 1.03
              },
              whileTap: {
                scale: .97
              },
              style: {
                fontSize: 14
              },
              children: [`All Articles `, (0, B.jsx)(Ud,
              {
                size: 14
              })]
            })]
          })]
        }), (0, B.jsxs)(`div`,
        {
          className: `bg-double-rule`, children: [(0, B.jsx)(`div`,
          {
            className: `bg-rule`
          }), (0, B.jsx)(`div`,
          {
            className: `bg-rule bg-rule-thin`
          })]
        })]
      }), (0, B.jsx)(`div`,
      {
        className: `bg-articles`, children: CJ.map((e, i) =>  {
          let a = n === i, o = wJ(e.color); return (0, B.jsxs)(G.article,
          {
            className: `bg-article`, initial: {
              opacity: 0, y: 20
            },
            animate: t ? {
              opacity: 1, y: 0
            }
            : {

            },
            transition: {
              delay: .2 + i * .1, duration: .5
            },
            onMouseEnter: () => r(i), onMouseLeave: () => r(null), children: [(0, B.jsx)(`div`,
            {
              className: `bg-num-col`, children: (0, B.jsxs)(`span`,
              {
                className: `bg-num`, style: {
                  color: a ? e.color: `rgba(255,255,255,0.06)`
                },
                children: [`0`, i + 1]
              })
            }), (0, B.jsxs)(`div`,
            {
              className: `bg-text-col`, children: [(0, B.jsxs)(`div`,
              {
                className: `bg-meta-row`, children: [(0, B.jsx)(`span`,
                {
                  className: `bg-cat`, style: {
                    color: e.color, borderColor: `rgba(${o}, 0.25)`, background: a ? `rgba(${o}, 0.08)`: `transparent`
                  },
                  children: e.category
                }), (0, B.jsx)(`span`,
                {
                  className: `bg-meta-dot`
                }), (0, B.jsx)(`span`,
                {
                  className: `bg-date`, children: e.date
                }), (0, B.jsx)(`span`,
                {
                  className: `bg-meta-dot`
                }), (0, B.jsxs)(`span`,
                {
                  className: `bg-readtime`, children: [(0, B.jsx)(Bd,
                  {
                    size: 11
                  }), ` `, e.readTime]
                })]
              }), (0, B.jsx)(`h3`,
              {
                className: `bg-article-title`, style: {
                  color: a ? `white`: `rgba(255,255,255,0.85)`
                },
                children: e.title
              }), (0, B.jsx)(`p`,
              {
                className: `bg-excerpt`, children: e.excerpt
              }), (0, B.jsxs)(`div`,
              {
                className: `bg-article-footer`, children: [(0, B.jsxs)(`div`,
                {
                  className: `bg-author`, children: [(0, B.jsx)(Hd,
                  {
                    size: 13, style: {
                      color: `rgba(255,255,255,0.25)`
                    }
                  }), (0, B.jsx)(`span`,
                  {
                    children: e.author
                  })]
                }), (0, B.jsxs)(G.span,
                {
                  className: `bg-read-link`, style: {
                    color: a ? e.color: `rgba(255,255,255,0.2)`
                  },
                  animate: {
                    x: a ? 3: 0
                  },
                  transition: {
                    duration: .25
                  },
                  children: [`Read Article `, (0, B.jsx)(Ud,
                  {
                    size: 13
                  })]
                })]
              })]
            }), (0, B.jsx)(`div`,
            {
              className: `bg-thumb-col`, children: (0, B.jsxs)(`div`,
              {
                className: `bg-thumb`, style: {
                  borderColor: a ? `rgba(${o}, 0.2)`: `rgba(255,255,255,0.06)`
                },
                children: [(0, B.jsx)(G.img,
                {
                  src: e.img, alt: e.title, animate: {
                    scale: a ? 1.08: 1
                  },
                  transition: {
                    duration: .5, ease: [.22, 1, .36, 1]
                  }
                }), (0, B.jsx)(G.div,
                {
                  className: `bg-thumb-accent`, style: {
                    background: e.color
                  },
                  animate: {
                    opacity: a ? 1: 0
                  },
                  transition: {
                    duration: .3
                  }
                })]
              })
            }), i < CJ.length - 1 && (0, B.jsx)(`div`,
            {
              className: `bg-separator`
            }), (0, B.jsx)(G.div,
            {
              className: `bg-row-glow`, style: {
                background: `radial-gradient(ellipse at center, rgba(${o}, 0.03) 0%, transparent 70%)`
              },
              animate: {
                opacity: a ? 1: 0
              },
              transition: {
                duration: .4
              }
            })]
          },
          i)
        })
      }), (0, B.jsxs)(G.div,
      {
        className: `bg-cta-strip`, initial: {
          opacity: 0, y: 16
        },
        animate: t ? {
          opacity: 1, y: 0
        }
        : {

        },
        transition: {
          delay: .6
        },
        children: [(0, B.jsxs)(`div`,
        {
          className: `bg-cta-left`, children: [(0, B.jsx)(`span`,
          {
            className: `bg-cta-icon`, children: ``
          }), (0, B.jsxs)(`div`,
          {
            children: [(0, B.jsx)(`span`,
            {
              className: `bg-cta-title`, children: `Stay in the loop`
            }), (0, B.jsx)(`span`,
            {
              className: `bg-cta-desc`, children: `Get articles like these in your inbox. No spam, unsubscribe anytime.`
            })]
          })]
        }), (0, B.jsxs)(`div`,
        {
          className: `bg-cta-form`, children: [(0, B.jsx)(`input`,
          {
            type: `email`, placeholder: `your@email.com`, className: `bg-cta-input`
          }), (0, B.jsx)(G.button,
          {
            className: `bg-cta-btn`, whileHover: {
              scale: 1.03
            },
            whileTap: {
              scale: .97
            },
            children: `Subscribe`
          })]
        })]
      })]
    }), (0, B.jsx)(`style`,
    {
      children: `
        .bg-container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 24px;
          width: 100%;
        }

        /* ========== MASTHEAD ========== */
        .bg-masthead {
          margin-bottom: 0;
        }
        .bg-masthead-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 32px;
          flex-wrap: wrap;
          margin-bottom: 28px;
        }
        .bg-title {
          font-size: clamp(1.8rem, 3.5vw, 2.8rem);
          max-width: 420px;
        }
        .bg-masthead-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 14px;
        }
        .bg-subtitle {
          color: var(--text2);
          font-size: 0.92rem;
          line-height: 1.7;
          max-width: 280px;
          text-align: right;
        }

        /* Double rule */
        .bg-double-rule {
          display: flex;
          flex-direction: column;
          gap: 4px;
          margin-bottom: 8px;
        }
        .bg-rule {
          height: 2px;
          background: rgba(255,255,255,0.08);
          border-radius: 2px;
        }
        .bg-rule-thin {
          height: 1px;
          background: rgba(255,255,255,0.04);
        }

        /* ========== ARTICLES ========== */
        .bg-articles {
          display: flex;
          flex-direction: column;
        }

        .bg-article {
          display: grid;
          grid-template-columns: 60px 1fr 180px;
          gap: 24px;
          padding: 32px 0;
          position: relative;
          cursor: pointer;
          align-items: start;
        }

        /* Row glow */
        .bg-row-glow {
          position: absolute;
          inset: 0;
          pointer-events: none;
          border-radius: 16px;
        }

        /* Separator */
        .bg-separator {
          position: absolute;
          bottom: 0;
          left: 60px;
          right: 0;
          height: 1px;
          background: rgba(255,255,255,0.05);
          grid-column: 1 / -1;
        }

        /* Number */
        .bg-num-col {
          padding-top: 4px;
        }
        .bg-num {
          font-size: 48px;
          font-weight: 900;
          letter-spacing: -2px;
          line-height: 1;
          transition: color 0.4s ease;
          display: block;
          font-variant-numeric: tabular-nums;
        }

        /* Text */
        .bg-text-col {
          position: relative;
          z-index: 1;
        }

        .bg-meta-row {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
          flex-wrap: wrap;
        }

        .bg-cat {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          padding: 3px 12px;
          border: 1px solid;
          border-radius: 50px;
          transition: all 0.3s;
        }

        .bg-meta-dot {
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: rgba(255,255,255,0.15);
        }

        .bg-date {
          font-size: 12px;
          color: rgba(255,255,255,0.3);
          font-weight: 500;
        }

        .bg-readtime {
          font-size: 12px;
          color: rgba(255,255,255,0.3);
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .bg-article-title {
          font-size: 1.25rem;
          font-weight: 800;
          line-height: 1.4;
          margin-bottom: 8px;
          transition: color 0.3s;
          max-width: 540px;
        }

        .bg-excerpt {
          font-size: 14px;
          color: rgba(255,255,255,0.45);
          line-height: 1.75;
          margin-bottom: 14px;
          max-width: 500px;
        }

        .bg-article-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 500px;
        }

        .bg-author {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: rgba(255,255,255,0.25);
          font-weight: 500;
        }

        .bg-read-link {
          font-size: 13px;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 4px;
          transition: color 0.3s;
        }

        /* Thumbnail */
        .bg-thumb-col {
          position: relative;
          z-index: 1;
        }
        .bg-thumb {
          width: 100%;
          aspect-ratio: 4/3;
          border-radius: 14px;
          overflow: hidden;
          border: 1px solid;
          position: relative;
          transition: border-color 0.3s;
        }
        .bg-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.6;
          transition: opacity 0.4s;
        }
        .bg-article:hover .bg-thumb img {
          opacity: 0.75;
        }

        .bg-thumb-accent {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 40px;
          height: 3px;
          border-radius: 0 3px 0 0;
        }

        /* ========== CTA STRIP ========== */
        .bg-cta-strip {
          margin-top: 20px;
          padding: 28px 32px;
          background: var(--card, #111);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }

        .bg-cta-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .bg-cta-icon {
          font-size: 28px;
          display: block;
          line-height: 1;
        }
        .bg-cta-title {
          font-size: 15px;
          font-weight: 700;
          color: white;
          display: block;
          margin-bottom: 2px;
        }
        .bg-cta-desc {
          font-size: 13px;
          color: rgba(255,255,255,0.4);
          display: block;
        }

        .bg-cta-form {
          display: flex;
          gap: 8px;
        }
        .bg-cta-input {
          padding: 11px 18px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 10px;
          color: white;
          font-size: 14px;
          font-family: inherit;
          outline: none;
          min-width: 220px;
          transition: border-color 0.3s;
        }
        .bg-cta-input:focus {
          border-color: rgba(249,115,22,0.4);
        }
        .bg-cta-input::placeholder {
          color: rgba(255,255,255,0.2);
        }
        .bg-cta-btn {
          padding: 11px 24px;
          background: #F97316;
          border: none;
          border-radius: 10px;
          color: white;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
          white-space: nowrap;
        }
        .bg-cta-btn:hover {
          background: #ea6c10;
          box-shadow: 0 4px 20px rgba(249,115,22,0.3);
        }

        /* ========== RESPONSIVE ========== */
        @media (max-width: 860px) {
          .bg-article {
            grid-template-columns: 40px 1fr 140px;
            gap: 16px;
            padding: 24px 0;
          }
          .bg-num {
            font-size: 36px;
          }
          .bg-article-title {
            font-size: 1.1rem;
          }
          .bg-masthead-top {
            flex-direction: column;
            align-items: flex-start;
          }
          .bg-masthead-right {
            align-items: flex-start;
          }
          .bg-subtitle {
            text-align: left;
          }
          .bg-cta-strip {
            flex-direction: column;
            text-align: center;
          }
          .bg-cta-left {
            flex-direction: column;
            text-align: center;
          }
          .bg-cta-form {
            width: 100%;
          }
          .bg-cta-input {
            flex: 1;
            min-width: 0;
          }
        }

        @media (max-width: 640px) {
          .bg-container { padding: 0 16px; }
          .bg-article {
            grid-template-columns: 1fr;
            gap: 12px;
            padding: 24px 0;
          }
          .bg-num-col {
            display: flex;
            align-items: center;
            gap: 12px;
          }
          .bg-num {
            font-size: 28px;
          }
          .bg-thumb-col {
            order: -1;
          }
          .bg-thumb {
            aspect-ratio: 16/8;
            border-radius: 12px;
          }
          .bg-separator {
            left: 0;
          }
          .bg-article-title {
            font-size: 1.05rem;
          }
          .bg-excerpt {
            font-size: 13px;
          }
          .bg-title {
            font-size: 1.7rem !important;
          }
          .bg-cta-form {
            flex-direction: column;
          }
          .bg-cta-input {
            width: 100%;
          }
          .bg-cta-btn {
            width: 100%;
          }
        }

        @media (max-width: 380px) {
          .bg-excerpt {
            display: none;
          }
          .bg-thumb {
            aspect-ratio: 16/7;
          }
          .bg-article-footer {
            flex-direction: column;
            align-items: flex-start;
            gap: 8px;
          }
        }
      `
    })]
  })
}
