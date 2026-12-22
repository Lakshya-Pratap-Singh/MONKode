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
                display: `flex`, alignItems: `center`, gap: 10, marginBottom: 14
              },
              children: [(0, B.jsx)(`div`,
              {
                style: {
                  width: 32, height: 32, borderRadius: `50%`, overflow: `hidden`, flexShrink: 0
                },
                children: (0, B.jsx)(`img`,
                {
                  src: `data:image/webp;base64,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`, alt: `MONKode logo`, style: {
                    width: `100%`, height: `100%`, objectFit: `cover`
                  }
                })
              }), (0, B.jsxs)(`span`,
              {
                style: {
                  fontWeight: 700, fontSize: 17, color: `white`, letterSpacing: `-0.02em`
                },
                children: [(0, B.jsx)(`span`,
                {
                  style: {
                    color: `var(--orange)`
                  },
                  children: `MONK`
                }), `ode`]
              })]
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
