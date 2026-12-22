// Section: Footer Section (IJ)
// Contains CSS, JS, and HTML/JSX for this section.
(function() {
  var s = document.createElement('style'); s.setAttribute('data-section', 'footer'); s.textContent = `.fd-live-badge, .fd-chart-badge, .fd-pc-status {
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
var OJ = () => Array.from({
  length: 12
}, (e, t) =>  ({
  name: [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`][t],
  revenue: Math.floor(Math.random() * 60 + 40), clients: Math.floor(Math.random() * 40 + 20)
})), kJ = () => Array.from({
  length: 7
}, (e, t) =>  ({
  name: [`Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`, `Sun`][t],
  value: Math.floor(Math.random() * 80 + 20)
})), AJ = [{
  label: `Website Redesign`, status: `In Progress`, pct: 78, color: `#F97316`, icon: ``
},
{
  label: `Campaign Planning`, status: `In Progress`, pct: 45, color: `#60A5FA`, icon: ``
},
{
  label: `Q3 Roadmap`, status: `Review`, pct: 92, color: `#22C55E`, icon: ``
},
{
  label: `Mobile App MVP`, status: `In Progress`, pct: 61, color: `#A78BFA`, icon: ``
}], jJ = [{
  label: `Revenue`, value: `$48.2k`, change: `+12.5%`, up: !0, color: `#F97316`
},
{
  label: `Clients`, value: `54`, change: `+8`, up: !0, color: `#22C55E`
},
{
  label: `Products`, value: `12`, change: `3 active`, up: !0, color: `#60A5FA`
}], MJ = [{
  text: `NexaShop went live`, time: `2m ago`, dot: `#22C55E`
},
{
  text: `New client onboarded`, time: `18m ago`, dot: `#F97316`
},
{
  text: `FlowDesk CRM updated`, time: `1h ago`, dot: `#60A5FA`
},
{
  text: `SEO audit completed`, time: `3h ago`, dot: `#A78BFA`
}];
function NJ(e) {
  let t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);
  return t ? `${parseInt(t[1],16)},${parseInt(t[2],16)},${parseInt(t[3],16)}`: `249,115,22`
}
 var PJ = ({
  active: e, payload: t, label: n
}) => !e || !t?.length ? null: (0, B.jsxs)(`div`,
{
  style: {
    background: `rgba(0,0,0,0.85)`, backdropFilter: `blur(12px)`, border: `1px solid rgba(255,255,255,0.08)`, borderRadius: 10, padding: `10px 14px`, fontSize: 11
  },
  children: [(0, B.jsx)(`div`,
  {
    style: {
      color: `rgba(255,255,255,0.5)`, marginBottom: 4, fontWeight: 600
    },
    children: n
  }), t.map((e, t) =>  (0, B.jsxs)(`div`,
  {
    style: {
      color: e.color, fontWeight: 700
    },
    children: [e.name, `: `, e.value]
  },
  t))]
});
function FJ() {
  let[e, t] = (0, w.useState)(OJ()),
  [n, r] = (0, w.useState)(kJ()),
  [i, a] = (0, w.useState)(`overview`),
  [o, s] = (0, w.useState)(new Date),
  [c, l] = (0, w.useState)(AJ.map(e => e.pct));
  (0, w.useEffect)(() =>  {
    let e = setInterval(() =>  {
      t(OJ()), r(kJ()), l(AJ.map(e => Math.min(100, e.pct + Math.floor(Math.random() * 6 - 2))))
    },
    3500); return () => clearInterval(e)
  },
  []), (0, w.useEffect)(() =>  {
    let e = setInterval(() => s(new Date), 1e3); return () => clearInterval(e)
  },
  []);
  let u = o.toLocaleTimeString(`en-US`,
  {
    hour: `2-digit`, minute: `2-digit`, second: `2-digit`
  }), d = o.toLocaleDateString(`en-US`,
  {
    weekday: `short`, month: `short`, day: `numeric`
  });
  return (0, B.jsxs)(`div`,
  {
    className: `fd-root`, children: [(0, B.jsxs)(`div`,
    {
      className: `fd-topbar`, children: [(0, B.jsxs)(`div`,
      {
        className: `fd-topbar-left`, children: [(0, B.jsxs)(`div`,
        {
          className: `fd-traffic-lights`, children: [(0, B.jsx)(`span`,
          {
            style: {
              background: `#FF5F57`
            }
          }), (0, B.jsx)(`span`,
          {
            style: {
              background: `#FFBD2E`
            }
          }), (0, B.jsx)(`span`,
          {
            style: {
              background: `#28CA41`
            }
          })]
        }), (0, B.jsxs)(`div`,
        {
          className: `fd-topbar-title`, children: [(0, B.jsxs)(`svg`,
          {
            width: `14`, height: `14`, viewBox: `0 0 24 24`, fill: `none`, stroke: `#F97316`, strokeWidth: `2`, strokeLinecap: `round`, strokeLinejoin: `round`, children: [(0, B.jsx)(`path`,
            {
              d: `M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`
            }), (0, B.jsx)(`polyline`,
            {
              points: `9 22 9 12 15 12 15 22`
            })]
          }), (0, B.jsx)(`span`,
          {
            children: `MONKode Dashboard`
          })]
        })]
      }), (0, B.jsx)(`div`,
      {
        className: `fd-topbar-tabs`, children: [`overview`, `projects`, `activity`].map(e =>  (0, B.jsxs)(`button`,
        {
          className: `fd-tab ${i===e?`fd-tab-active`:``}`, onClick: () => a(e), children: [e.charAt(0).toUpperCase() + e.slice(1), i === e && (0, B.jsx)(G.div,
          {
            className: `fd-tab-line`, layoutId: `fdTab`
          })]
        },
        e))
      }), (0, B.jsxs)(`div`,
      {
        className: `fd-topbar-right`, children: [(0, B.jsxs)(`div`,
        {
          className: `fd-live-badge`, children: [(0, B.jsx)(`span`,
          {
            className: `fd-live-dot`
          }), `Live`]
        }), (0, B.jsx)(`span`,
        {
          className: `fd-time`, children: u
        })]
      })]
    }), (0, B.jsxs)(V,
    {
      mode: `wait`, children: [i === `overview` && (0, B.jsxs)(G.div,
      {
        className: `fd-content`, initial: {
          opacity: 0, y: 8
        },
        animate: {
          opacity: 1, y: 0
        },
        exit: {
          opacity: 0, y: -8
        },
        transition: {
          duration: .3
        },
        children: [(0, B.jsx)(`div`,
        {
          className: `fd-metrics`, children: jJ.map((e, t) =>  (0, B.jsxs)(`div`,
          {
            className: `fd-metric`, children: [(0, B.jsx)(`div`,
            {
              className: `fd-metric-label`, children: e.label
            }), (0, B.jsx)(`div`,
            {
              className: `fd-metric-value`, style: {
                color: e.color
              },
              children: e.value
            }), (0, B.jsxs)(`div`,
            {
              className: `fd-metric-change`, style: {
                color: e.up ? `#22C55E`: `#EF4444`
              },
              children: [e.up ? `↑`: `↓`, ` `, e.change]
            })]
          },
          t))
        }), (0, B.jsxs)(`div`,
        {
          className: `fd-charts`, children: [(0, B.jsxs)(`div`,
          {
            className: `fd-chart-main`, children: [(0, B.jsxs)(`div`,
            {
              className: `fd-chart-header`, children: [(0, B.jsx)(`span`,
              {
                className: `fd-chart-title`, children: `Revenue Trend`
              }), (0, B.jsx)(`span`,
              {
                className: `fd-chart-badge`, children: `12 months`
              })]
            }), (0, B.jsx)(`div`,
            {
              style: {
                height: 110
              },
              children: (0, B.jsx)(Rb,
              {
                width: `100%`, height: `100%`, children: (0, B.jsxs)(wq,
                {
                  data: e, margin: {
                    top: 4, right: 4, left: -30, bottom: 0
                  },
                  children: [(0, B.jsxs)(`defs`,
                  {
                    children: [(0, B.jsxs)(`linearGradient`,
                    {
                      id: `fdGrad1`, x1: `0`, y1: `0`, x2: `0`, y2: `1`, children: [(0, B.jsx)(`stop`,
                      {
                        offset: `5%`, stopColor: `#F97316`, stopOpacity: .25
                      }), (0, B.jsx)(`stop`,
                      {
                        offset: `95%`, stopColor: `#F97316`, stopOpacity: 0
                      })]
                    }), (0, B.jsxs)(`linearGradient`,
                    {
                      id: `fdGrad2`, x1: `0`, y1: `0`, x2: `0`, y2: `1`, children: [(0, B.jsx)(`stop`,
                      {
                        offset: `5%`, stopColor: `#60A5FA`, stopOpacity: .15
                      }), (0, B.jsx)(`stop`,
                      {
                        offset: `95%`, stopColor: `#60A5FA`, stopOpacity: 0
                      })]
                    })]
                  }), (0, B.jsx)(DG,
                  {
                    dataKey: `name`, tick: {
                      fontSize: 8, fill: `rgba(255,255,255,0.2)`
                    },
                    axisLine: !1, tickLine: !1, interval: 1
                  }), (0, B.jsx)(HG,
                  {
                    hide: !0
                  }), (0, B.jsx)(IL,
                  {
                    content: (0, B.jsx)(PJ,
                    {

                    })
                  }), (0, B.jsx)(oW,
                  {
                    type: `monotone`, dataKey: `revenue`, stroke: `#F97316`, strokeWidth: 2, fill: `url(#fdGrad1)`, dot: !1, animationDuration: 600, name: `Revenue`
                  }), (0, B.jsx)(oW,
                  {
                    type: `monotone`, dataKey: `clients`, stroke: `#60A5FA`, strokeWidth: 1.5, fill: `url(#fdGrad2)`, dot: !1, animationDuration: 600, name: `Clients`
                  })]
                })
              })
            })]
          }), (0, B.jsxs)(`div`,
          {
            className: `fd-chart-side`, children: [(0, B.jsxs)(`div`,
            {
              className: `fd-chart-header`, children: [(0, B.jsx)(`span`,
              {
                className: `fd-chart-title`, children: `Weekly`
              }), (0, B.jsx)(`span`,
              {
                className: `fd-chart-badge`, children: `This week`
              })]
            }), (0, B.jsx)(`div`,
            {
              style: {
                height: 110
              },
              children: (0, B.jsx)(Rb,
              {
                width: `100%`, height: `100%`, children: (0, B.jsxs)(Sq,
                {
                  data: n, margin: {
                    top: 4, right: 4, left: -30, bottom: 0
                  },
                  children: [(0, B.jsx)(DG,
                  {
                    dataKey: `name`, tick: {
                      fontSize: 7, fill: `rgba(255,255,255,0.2)`
                    },
                    axisLine: !1, tickLine: !1
                  }), (0, B.jsx)(HG,
                  {
                    hide: !0
                  }), (0, B.jsx)(IL,
                  {
                    content: (0, B.jsx)(PJ,
                    {

                    })
                  }), (0, B.jsx)(oG,
                  {
                    dataKey: `value`, fill: `#F97316`, radius: [3, 3, 0, 0],
                    opacity: .7, animationDuration: 600, name: `Tasks`
                  })]
                })
              })
            })]
          })]
        })]
      },
      `overview`), i === `projects` && (0, B.jsx)(G.div,
      {
        className: `fd-content`, initial: {
          opacity: 0, y: 8
        },
        animate: {
          opacity: 1, y: 0
        },
        exit: {
          opacity: 0, y: -8
        },
        transition: {
          duration: .3
        },
        children: (0, B.jsx)(`div`,
        {
          className: `fd-projects-grid`, children: AJ.map((e, t) =>  {
            let n = NJ(e.color), r = c[t]; return (0, B.jsxs)(`div`,
            {
              className: `fd-project-card`, style: {
                borderColor: `rgba(${n}, 0.1)`
              },
              children: [(0, B.jsxs)(`div`,
              {
                className: `fd-pc-top`, children: [(0, B.jsx)(`span`,
                {
                  className: `fd-pc-emoji`, children: e.icon
                }), (0, B.jsx)(`span`,
                {
                  className: `fd-pc-status`, style: {
                    color: r > 80 ? `#22C55E`: e.color, background: r > 80 ? `rgba(34,197,94,0.1)`: `rgba(${n}, 0.08)`, borderColor: r > 80 ? `rgba(34,197,94,0.2)`: `rgba(${n}, 0.15)`
                  },
                  children: r > 80 ? `Almost Done`: e.status
                })]
              }), (0, B.jsx)(`div`,
              {
                className: `fd-pc-name`, children: e.label
              }), (0, B.jsxs)(`div`,
              {
                className: `fd-pc-bar-wrap`, children: [(0, B.jsx)(`div`,
                {
                  className: `fd-pc-bar`, children: (0, B.jsx)(G.div,
                  {
                    className: `fd-pc-bar-fill`, style: {
                      background: e.color
                    },
                    animate: {
                      width: `${r}%`
                    },
                    transition: {
                      duration: .8, ease: [.22, 1, .36, 1]
                    }
                  })
                }), (0, B.jsxs)(`span`,
                {
                  className: `fd-pc-pct`, style: {
                    color: e.color
                  },
                  children: [r, `%`]
                })]
              }), r > 75 && (0, B.jsx)(G.div,
              {
                className: `fd-pc-glow`, style: {
                  background: `radial-gradient(circle, rgba(${n}, 0.08) 0%, transparent 70%)`
                },
                animate: {
                  opacity: [.5, 1, .5]
                },
                transition: {
                  duration: 2, repeat: 1 / 0
                }
              })]
            },
            t)
          })
        })
      },
      `projects`), i === `activity` && (0, B.jsx)(G.div,
      {
        className: `fd-content`, initial: {
          opacity: 0, y: 8
        },
        animate: {
          opacity: 1, y: 0
        },
        exit: {
          opacity: 0, y: -8
        },
        transition: {
          duration: .3
        },
        children: (0, B.jsxs)(`div`,
        {
          className: `fd-activity`, children: [(0, B.jsx)(`div`,
          {
            className: `fd-activity-timeline`, children: MJ.map((e, t) =>  (0, B.jsxs)(G.div,
            {
              className: `fd-activity-item`, initial: {
                opacity: 0, x: -10
              },
              animate: {
                opacity: 1, x: 0
              },
              transition: {
                delay: t * .08
              },
              children: [(0, B.jsxs)(`div`,
              {
                className: `fd-ai-line-wrap`, children: [(0, B.jsx)(`span`,
                {
                  className: `fd-ai-dot`, style: {
                    background: e.dot, boxShadow: `0 0 8px ${e.dot}40`
                  }
                }), t < MJ.length - 1 && (0, B.jsx)(`div`,
                {
                  className: `fd-ai-line`
                })]
              }), (0, B.jsxs)(`div`,
              {
                className: `fd-ai-content`, children: [(0, B.jsx)(`span`,
                {
                  className: `fd-ai-text`, children: e.text
                }), (0, B.jsx)(`span`,
                {
                  className: `fd-ai-time`, children: e.time
                })]
              })]
            },
            t))
          }), (0, B.jsxs)(`div`,
          {
            className: `fd-activity-stats`, children: [(0, B.jsxs)(`div`,
            {
              className: `fd-as-card`, children: [(0, B.jsx)(`div`,
              {
                className: `fd-as-label`, children: `Uptime`
              }), (0, B.jsx)(`div`,
              {
                className: `fd-as-value`, style: {
                  color: `#22C55E`
                },
                children: `99.9%`
              }), (0, B.jsx)(`div`,
              {
                className: `fd-as-dots`, children: Array.from({
                  length: 14
                }).map((e, t) =>  (0, B.jsx)(`span`,
                {
                  className: `fd-as-dot`, style: {
                    background: Math.random() > .1 ? `#22C55E`: `#EF4444`, opacity: .3 + t / 14 * .7
                  }
                },
                t))
              })]
            }), (0, B.jsxs)(`div`,
            {
              className: `fd-as-card`, children: [(0, B.jsx)(`div`,
              {
                className: `fd-as-label`, children: `Response`
              }), (0, B.jsx)(`div`,
              {
                className: `fd-as-value`, style: {
                  color: `#F97316`
                },
                children: `142ms`
              }), (0, B.jsx)(`div`,
              {
                className: `fd-as-mini`, children: `avg last 24h`
              })]
            })]
          })]
        })
      },
      `activity`)]
    }), (0, B.jsxs)(`div`,
    {
      className: `fd-statusbar`, children: [(0, B.jsxs)(`div`,
      {
        className: `fd-sb-left`, children: [(0, B.jsx)(`span`,
        {
          className: `fd-sb-dot`
        }), (0, B.jsx)(`span`,
        {
          children: `All systems operational`
        })]
      }), (0, B.jsx)(`span`,
      {
        className: `fd-sb-date`, children: d
      })]
    }), (0, B.jsx)(`style`,
    {
      children: `
        .fd-root {
          background: #0A0A0A;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.06);
          height: 100%;
          min-height: 320px;
          display: flex;
          flex-direction: column;
          font-family: inherit;
        }

        /* ========== TOP BAR ========== */
        .fd-topbar {
          background: rgba(255,255,255,0.02);
          border-bottom: 1px solid rgba(255,255,255,0.05);
          padding: 10px 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }
        .fd-topbar-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .fd-traffic-lights {
          display: flex;
          gap: 5px;
        }
        .fd-traffic-lights span {
          width: 9px;
          height: 9px;
          border-radius: 50%;
        }
        .fd-topbar-title {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          color: rgba(255,255,255,0.4);
          font-weight: 600;
        }

        /* Tabs */
        .fd-topbar-tabs {
          display: flex;
          gap: 2px;
          background: rgba(255,255,255,0.03);
          border-radius: 8px;
          padding: 2px;
        }
        .fd-tab {
          position: relative;
          padding: 5px 14px;
          border: none;
          background: none;
          color: rgba(255,255,255,0.3);
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
          border-radius: 6px;
          transition: color 0.3s;
        }
        .fd-tab:hover { color: rgba(255,255,255,0.5); }
        .fd-tab-active {
          color: white !important;
          background: rgba(255,255,255,0.06);
        }
        .fd-tab-line {
          position: absolute;
          bottom: 1px;
          left: 20%;
          right: 20%;
          height: 2px;
          background: #F97316;
          border-radius: 2px;
        }

        .fd-topbar-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .fd-live-badge {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 10px;
          color: #22C55E;
          font-weight: 600;
          background: rgba(34,197,94,0.08);
          border: 1px solid rgba(34,197,94,0.15);
          padding: 3px 10px;
          border-radius: 50px;
        }
        .fd-live-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #22C55E;
          animation: fdPulse 2s infinite;
        }
        @keyframes fdPulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(34,197,94,0.4); }
          50% { opacity: 0.6; box-shadow: 0 0 0 4px rgba(34,197,94,0); }
        }
        .fd-time {
          font-size: 10px;
          color: rgba(255,255,255,0.2);
          font-weight: 500;
          font-variant-numeric: tabular-nums;
        }

        /* ========== CONTENT ========== */
        .fd-content {
          flex: 1;
          padding: 14px 16px;
          overflow: hidden;
        }

        /* ===== OVERVIEW TAB ===== */
        .fd-metrics {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          margin-bottom: 14px;
        }
        .fd-metric {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.04);
          border-radius: 10px;
          padding: 10px 12px;
        }
        .fd-metric-label {
          font-size: 9px;
          color: rgba(255,255,255,0.25);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          font-weight: 600;
          margin-bottom: 4px;
        }
        .fd-metric-value {
          font-size: 18px;
          font-weight: 900;
          letter-spacing: -0.5px;
          line-height: 1.2;
        }
        .fd-metric-change {
          font-size: 10px;
          font-weight: 600;
          margin-top: 2px;
        }

        .fd-charts {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 10px;
        }
        .fd-chart-main, .fd-chart-side {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.04);
          border-radius: 10px;
          padding: 12px;
        }
        .fd-chart-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }
        .fd-chart-title {
          font-size: 10px;
          color: rgba(255,255,255,0.4);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .fd-chart-badge {
          font-size: 9px;
          color: rgba(255,255,255,0.2);
          background: rgba(255,255,255,0.03);
          padding: 2px 8px;
          border-radius: 50px;
          font-weight: 500;
        }

        /* ===== PROJECTS TAB ===== */
        .fd-projects-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
        }
        .fd-project-card {
          background: rgba(255,255,255,0.02);
          border: 1px solid;
          border-radius: 12px;
          padding: 14px;
          position: relative;
          overflow: hidden;
        }
        .fd-pc-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
        }
        .fd-pc-emoji { font-size: 16px; }
        .fd-pc-status {
          font-size: 9px;
          font-weight: 700;
          padding: 3px 8px;
          border-radius: 50px;
          border: 1px solid;
          letter-spacing: 0.3px;
        }
        .fd-pc-name {
          font-size: 12px;
          font-weight: 700;
          color: rgba(255,255,255,0.8);
          margin-bottom: 10px;
        }
        .fd-pc-bar-wrap {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .fd-pc-bar {
          flex: 1;
          height: 4px;
          background: rgba(255,255,255,0.05);
          border-radius: 4px;
          overflow: hidden;
        }
        .fd-pc-bar-fill {
          height: 100%;
          border-radius: 4px;
        }
        .fd-pc-pct {
          font-size: 11px;
          font-weight: 800;
          min-width: 32px;
          text-align: right;
        }
        .fd-pc-glow {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        /* ===== ACTIVITY TAB ===== */
        .fd-activity {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 14px;
          height: 100%;
        }
        .fd-activity-timeline {
          display: flex;
          flex-direction: column;
          gap: 0;
        }
        .fd-activity-item {
          display: flex;
          gap: 12px;
          align-items: stretch;
        }
        .fd-ai-line-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 12px;
          flex-shrink: 0;
          padding-top: 4px;
        }
        .fd-ai-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .fd-ai-line {
          width: 1px;
          flex: 1;
          background: rgba(255,255,255,0.06);
          margin: 4px 0;
        }
        .fd-ai-content {
          padding: 4px 0 16px;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .fd-ai-text {
          font-size: 12px;
          color: rgba(255,255,255,0.7);
          font-weight: 500;
        }
        .fd-ai-time {
          font-size: 10px;
          color: rgba(255,255,255,0.2);
        }

        .fd-activity-stats {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .fd-as-card {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.04);
          border-radius: 10px;
          padding: 14px;
          flex: 1;
        }
        .fd-as-label {
          font-size: 9px;
          color: rgba(255,255,255,0.25);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          font-weight: 600;
          margin-bottom: 4px;
        }
        .fd-as-value {
          font-size: 22px;
          font-weight: 900;
          letter-spacing: -0.5px;
          margin-bottom: 6px;
        }
        .fd-as-mini {
          font-size: 10px;
          color: rgba(255,255,255,0.2);
        }
        .fd-as-dots {
          display: flex;
          gap: 3px;
          margin-top: 4px;
        }
        .fd-as-dot {
          width: 8px;
          height: 14px;
          border-radius: 2px;
          display: block;
        }

        /* ========== STATUS BAR ========== */
        .fd-statusbar {
          border-top: 1px solid rgba(255,255,255,0.04);
          padding: 8px 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(255,255,255,0.01);
        }
        .fd-sb-left {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 10px;
          color: rgba(255,255,255,0.25);
          font-weight: 500;
        }
        .fd-sb-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #22C55E;
        }
        .fd-sb-date {
          font-size: 10px;
          color: rgba(255,255,255,0.15);
          font-weight: 500;
        }

        /* ========== RESPONSIVE ========== */
        @media (max-width: 640px) {
          .fd-topbar { padding: 8px 12px; }
          .fd-topbar-tabs { display: none; }
          .fd-topbar-right .fd-time { display: none; }
          .fd-metrics { grid-template-columns: repeat(3, 1fr); gap: 6px; }
          .fd-metric { padding: 8px 10px; }
          .fd-metric-value { font-size: 14px; }
          .fd-charts { grid-template-columns: 1fr; }
          .fd-chart-side { display: none; }
          .fd-projects-grid { grid-template-columns: 1fr; }
          .fd-activity { grid-template-columns: 1fr; }
          .fd-activity-stats { flex-direction: row; }
          .fd-content { padding: 10px 12px; }
        }

        @media (max-width: 380px) {
          .fd-metrics { grid-template-columns: 1fr; }
          .fd-traffic-lights { display: none; }
        }
      `
    })]
  })
}
 function IJ() {
  return (0, B.jsxs)(`footer`,
  {
    style: {
      background: `var(--bg)`
    },
    children: [(0, B.jsx)(`div`,
    {
      style: {
        maxWidth: 1160, margin: `52px auto 0`, padding: `0 24px`
      },
      children: (0, B.jsxs)(`div`,
      {
        style: {
          borderRadius: 20, overflow: `hidden`, display: `grid`, gridTemplateColumns: `1fr 1fr`, minHeight: 280, border: `1px solid var(--border)`
        },
        className: `cta-split`, children: [(0, B.jsxs)(`div`,
        {
          style: {
            background: `var(--orange)`, padding: `40px 36px`, display: `flex`, flexDirection: `column`, justifyContent: `center`, position: `relative`, overflow: `hidden`
          },
          children: [(0, B.jsx)(`div`,
          {
            style: {
              position: `absolute`, top: -60, right: -60, width: 200, height: 200, borderRadius: `50%`, background: `rgba(255,255,255,0.08)`, pointerEvents: `none`
            }
          }), (0, B.jsx)(`div`,
          {
            className: `pill`, style: {
              background: `rgba(255,255,255,0.15)`, borderColor: `rgba(255,255,255,0.3)`, color: `white`, marginBottom: 16, width: `fit-content`
            },
            children: `Book a Consultation`
          }), (0, B.jsx)(`style`,
          {
            children: `@import url('https://fonts.googleapis.com/css2?family=Clash+Display:wght@700&family=Bricolage+Grotesque:opsz,wght@12..96,800&display=swap');`
          }), (0, B.jsxs)(`h2`,
          {
            style: {
              fontFamily: `'Bricolage Grotesque', sans-serif`, fontWeight: 800, fontSize: `clamp(2.2rem, 3.8vw, 3.4rem)`, color: `white`, marginBottom: 22, lineHeight: 1.08, letterSpacing: `-0.03em`
            },
            children: [`Turn Ideas Into`, (0, B.jsx)(`br`,
            {

            }), `Real Technology`]
          }), (0, B.jsx)(Tq.Link,
          {
            to: `contact`, smooth: !0, duration: 600, offset: -68, children: (0, B.jsx)(G.button,
            {
              className: `btn btn-white`, whileHover: {
                scale: 1.04
              },
              whileTap: {
                scale: .96
              },
              style: {
                fontSize: 15, padding: `12px 26px`, width: `fit-content`
              },
              children: `Start a Product`
            })
          })]
        }), (0, B.jsxs)(`div`,
        {
          style: {
            background: `var(--card)`, position: `relative`, overflow: `hidden`, padding: 16
          },
          children: [(0, B.jsx)(`div`,
          {
            style: {
              position: `absolute`, inset: 0, background: `radial-gradient(circle at 30% 50%, rgba(249,115,22,0.06), transparent 70%)`
            }
          }), (0, B.jsx)(`div`,
          {
            style: {
              position: `relative`, zIndex: 1, height: `100%`
            },
            children: (0, B.jsx)(FJ,
            {

            })
          })]
        })]
      })
    }), (0, B.jsx)(`div`,
    {
      style: {
        padding: `44px 0 28px`
      },
      children: (0, B.jsxs)(`div`,
      {
        className: `container`, children: [(0, B.jsxs)(`div`,
        {
          style: {
            display: `grid`, gridTemplateColumns: `2fr 1fr 1fr 1fr`, gap: 32, marginBottom: 32
          },
          className: `footer-cols`, children: [(0, B.jsxs)(`div`,
          {
            className: `footer-brand`,
            children: [(0, B.jsxs)(`div`,
            {
              style: {
                display: `flex`, alignItems: `center`, marginBottom: 14
              },
              children: (0, B.jsx)(`img`,
              {
                src: `assets/monkode-wordmark.png`, alt: `MONKode`, style: {
                  width: 200, height: 54, objectFit: `contain`, display: `block`
                }
              })
            }), (0, B.jsx)(`p`,
            {
              style: {
                color: `var(--text3)`, fontSize: 14, lineHeight: 1.8, maxWidth: 260, marginBottom: 28
              },
              children: `Building professional websites and digital solutions for businesses of all sizes.`
            }), (0, B.jsx)(`div`,
            {
              style: {
                display: `flex`, gap: 10
              },
              children: [Ad, Rd, zd].map((e, t) =>  (0, B.jsx)(G.a,
              {
                href: `#`, whileHover: {
                  borderColor: `var(--orange)`, color: `var(--orange)`
                },
                style: {
                  width: 36, height: 36, borderRadius: 10, background: `var(--card)`, border: `1px solid var(--border)`, display: `flex`, alignItems: `center`, justifyContent: `center`, color: `var(--text3)`, textDecoration: `none`, transition: `all 0.2s`
                },
                children: (0, B.jsx)(e,
                {
                  size: 15
                })
              },
              t))
            })]
          }),
          [{
            title: `Product`, links: [`Web Development`, `E-Commerce`, `Mobile Apps`, `UI/UX Design`, `SEO`]
          },
          {
            title: `Company`, links: [`About`, `Our Work`, `Process`, `Blog`]
          },
          {
            title: `Resource`, links: [`Get a Quote`, `ilovesoftoi@gmail.com`, `+91 79734 58081`, `India`]
          }].map(e =>  (0, B.jsxs)(`div`,
          {
            className: `footer-link-column ${e.title===`Resource`?`footer-resource-column`:``}`,
            children: [(0, B.jsx)(`h4`,
            {
              style: {
                fontSize: 12, fontWeight: 700, color: `var(--text3)`, letterSpacing: `0.08em`, textTransform: `uppercase`, marginBottom: 14
              },
              children: e.title
            }), (0, B.jsx)(`ul`,
            {
              style: {
                listStyle: `none`
              },
              children: e.links.map(e =>  (0, B.jsx)(`li`,
              {
                style: {
                  marginBottom: 8
                },
                children: (0, B.jsx)(G.a,
                {
                  href: `#`, whileHover: {
                    color: `var(--orange)`
                  },
                  style: {
                    color: `var(--text3)`, textDecoration: `none`, fontSize: 14, transition: `color 0.2s`
                  },
                  children: e
                })
              },
              e))
            })]
          },
          e.title))]
        }), (0, B.jsxs)(`div`,
        {
          style: {
            borderTop: `1px solid var(--border)`, paddingTop: 20, display: `flex`, justifyContent: `space-between`, alignItems: `center`, flexWrap: `wrap`, gap: 12
          },
          children: [(0, B.jsx)(`p`,
          {
            style: {
              color: `var(--text3)`, fontSize: 13
            },
            children: `© 2026 MONKode. All rights reserved.`
          }), (0, B.jsx)(`div`,
          {
            style: {
              display: `flex`, gap: 18
            },
            children: [`Privacy Policy`, `Terms of Service`].map(e =>  (0, B.jsx)(`a`,
            {
              href: `#`, style: {
                color: `var(--text3)`, fontSize: 13, textDecoration: `none`
              },
              children: e
            },
            e))
          })]
        })]
      })
    }), (0, B.jsx)(`style`,
    {
      children: `
        @media(max-width:860px){.cta-split{grid-template-columns:1fr!important}.footer-cols{grid-template-columns:1fr 1fr!important}}
        @media(max-width:560px){.cta-split{border-radius:16px!important}.footer-cols{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:24px 16px!important}.footer-brand{grid-column:1/-1}.footer-resource-column{display:none!important}}
      `
    })]
  })
}
