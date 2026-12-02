import { i as __toESM } from "../_runtime.mjs";
import { Bt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-YyMlaRkk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";
var projects = [
	{
		id: "lumen",
		title: "Lumen Journal",
		category: "Editorial",
		year: "2025",
		client: "Lumen",
		role: "Art direction",
		blurb: "A quarterly on slow technology. New issue grid, a text pairing that can survive long essays, and a reader that paginates like paper."
	},
	{
		id: "harbor",
		title: "Harbor",
		category: "Product",
		year: "2025",
		client: "Harbor Bank",
		role: "Product design",
		blurb: "Private banking reduced to one decision per screen. Numbers set for trust, with none of the dashboard shouting."
	},
	{
		id: "almanac",
		title: "Field Almanac",
		category: "Editorial",
		year: "2024",
		client: "Field Walking",
		role: "Editorial design",
		blurb: "A seasonal guide for a walking collective. Maps, essays, and a type system that still reads after a week in a pocket."
	},
	{
		id: "sable",
		title: "Sable Ceramics",
		category: "Identity",
		year: "2024",
		client: "Sable",
		role: "Identity",
		blurb: "A wordmark, packing, and a shop that treats each vessel like a cover story rather than a product tile."
	},
	{
		id: "market",
		title: "North Market",
		category: "Product",
		year: "2023",
		client: "North Market",
		role: "Product design",
		blurb: "A neighborhood grocery, re-shelved. Lists, substitutions, and a checkout that does not raise its voice."
	},
	{
		id: "radio",
		title: "Quiet Radio",
		category: "Experiment",
		year: "2023",
		client: "Studio piece",
		role: "Concept",
		blurb: "An overnight station with no host. A prototype for listening without a feed, a queue, or a recommendation."
	}
];
var filters = [
	"All",
	"Product",
	"Editorial",
	"Identity",
	"Experiment"
];
var nav = [
	{
		href: "#work",
		label: "Work"
	},
	{
		href: "#about",
		label: "About"
	},
	{
		href: "#skills",
		label: "Skills"
	},
	{
		href: "#contact",
		label: "Contact"
	}
];
var skillGroups = [
	{
		title: "Design",
		items: [
			{
				name: "Editorial systems",
				note: "Issues, grids, sequence"
			},
			{
				name: "Interface design",
				note: "Flows that stay quiet"
			},
			{
				name: "Art direction",
				note: "Covers and campaigns"
			},
			{
				name: "Identity",
				note: "Marks, packing, voice"
			}
		]
	},
	{
		title: "Engineering",
		items: [
			{
				name: "React",
				note: "Interfaces, not pictures"
			},
			{
				name: "TypeScript",
				note: "Contracts you can read"
			},
			{
				name: "HTML & CSS",
				note: "The actual material"
			},
			{
				name: "Accessibility",
				note: "Order, contrast, keys"
			}
		]
	},
	{
		title: "Practice",
		items: [
			{
				name: "Writing",
				note: "Narrative and case studies"
			},
			{
				name: "Workshops",
				note: "Half-day critiques"
			},
			{
				name: "Design systems",
				note: "Tokens, not wallpaper"
			},
			{
				name: "Prototyping",
				note: "Clickable, in the browser"
			}
		]
	}
];
var intents = [
	"Product",
	"Editorial",
	"Identity",
	"Not sure yet"
];
function SiteTitle({ lines, as, size = "section" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(as, {
		className: `${size === "hero" ? "text-5xl sm:text-7xl lg:text-8xl" : size === "footer" ? "text-4xl sm:text-6xl" : "text-4xl sm:text-5xl"} font-medium leading-none text-ink`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block",
				children: lines[0]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "my-1 block sm:my-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "inline-block bg-pill px-2 py-1 text-pill-ink italic leading-none sm:px-3",
					children: lines[1]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block",
				children: lines[2]
			})
		]
	});
}
function Header() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur-md",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `${wrap} flex flex-col md:h-16 md:flex-row md:items-center md:justify-between`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between py-3 md:py-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#top",
						className: "font-display text-xl font-medium tracking-tight",
						children: "Alex del Pino Sempere"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "border border-line px-2 py-1 text-xs tracking-widest text-muted uppercase md:hidden",
						children: "2026 / 2027"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					"aria-label": "Page",
					className: "grid grid-cols-4 border-t border-line md:flex md:items-center md:gap-1 md:border-0",
					children: nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: item.href,
						className: "min-h-11 py-3 text-center text-sm text-ink transition-colors duration-200 hover:text-accent md:px-3",
						children: item.label
					}, item.href))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "hidden text-xs tracking-widest text-muted uppercase md:block",
					children: "2026 / 2027"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-0.5 bg-pill",
			"aria-hidden": "true"
		})]
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: `${wrap} pt-12 pb-16 sm:pt-16 sm:pb-24`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rise text-xs tracking-widest text-muted uppercase",
				children: "Portfolio — 3D Artist — 3D Vfx, Lighting & Compositing"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid items-end gap-10 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rise rise-2 lg:col-span-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteTitle, {
						as: "h1",
						size: "hero",
						lines: [
							"Alex",
							"del Pino",
							"Sempere."
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "rise rise-3 grid grid-cols-2 gap-x-6 gap-y-3 lg:col-span-4 lg:grid-cols-1",
					children: nav.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: item.href,
						className: "group flex items-baseline gap-3 text-sm hover:text-accent",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "w-6 font-display text-base tabular-nums text-muted",
							children: ["0", index + 1]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "border-b border-transparent transition-colors duration-200 group-hover:border-accent",
							children: item.label
						})]
					}) }, item.href))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rise rise-4 mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-xl text-lg leading-relaxed text-muted md:col-span-7",
					children: "3D Animation & VFX student at La Salle BCN, developing as a VFX Generalist with a strong interest in Lighting and Compositing. I have hands-on experience building and lighting 3D scenes, creating FX simulations, and developing stylized looks through compositing. I currently work with Maya, Blender, Houdini, Solaris/USD and Nuke.I’m interested in exploring different areas of VFX while continuing to develop my skills in Lighting, Compositing and FX, combining technical problem-solving with a strong visual and artistic approach."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "grid grid-cols-3 gap-4 md:col-span-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs tracking-widest text-muted uppercase",
							children: "Showreel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 font-display text-lg tabular-nums",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "https://www.youtube.com/watch?v=El22b4yI3Ik",
								target: "_blank",
								rel: "noopener noreferrer",
								className: "text-accent hover:underline cursor-pointer",
								children: "Showreel 2026"
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs tracking-widest text-muted uppercase",
							children: "Linkedin"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 font-display text-lg tabular-nums",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "https://www.linkedin.com/in/aldepix/",
								target: "_blank",
								rel: "noopener noreferrer",
								className: "text-accent hover:underline cursor-pointer",
								children: "LinkedIn Profile"
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs tracking-widest text-muted uppercase",
							children: "Artstation"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 font-display text-lg tabular-nums",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "https://aldepix.artstation.com/",
								target: "_blank",
								rel: "noopener noreferrer",
								className: "text-accent hover:underline cursor-pointer",
								children: "Artstation Portfolio"
							})
						})] })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#work",
					className: "inline-flex min-h-11 items-center bg-ink px-5 text-sm text-surface transition-colors duration-200 hover:bg-pill hover:text-pill-ink active:scale-[0.96]",
					children: "See my work"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#contact",
					className: "inline-flex min-h-11 items-center border border-ink px-5 text-sm transition-colors duration-200 hover:bg-ink hover:text-surface active:scale-[0.96]",
					children: "Contact me"
				})]
			})
		]
	});
}
function Cover({ id }) {
	if (id === "lumen") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 flex flex-col justify-between bg-surface p-5 sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between text-xs tracking-widest text-muted uppercase",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Vol. 12" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Journal" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-6xl leading-none sm:text-7xl",
				children: "12"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 h-3 w-24 bg-pill" })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px bg-line" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px bg-line" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px bg-ink" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px bg-line" })
				]
			})
		]
	});
	if (id === "harbor") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 grid grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col justify-between bg-ink p-5 text-surface",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs tracking-widest uppercase",
				children: "01"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-display text-3xl leading-none sm:text-4xl",
				children: "Harbor"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col justify-between bg-pill p-5 text-pill-ink",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs tracking-widest uppercase",
				children: "Private"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-display text-lg leading-snug",
				children: "One decision per screen."
			})]
		})]
	});
	if (id === "almanac") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 flex flex-col justify-between bg-bg-deep p-5 sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-between text-xs tracking-widest text-muted uppercase",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Season 04" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Walk" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-display text-5xl leading-none sm:text-6xl",
				children: ["Spring", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-2 block text-2xl italic text-accent sm:text-3xl",
					children: "field notes"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-3 gap-3 text-xs text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Maps" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Essays" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Routes" })
				]
			})
		]
	});
	if (id === "sable") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 grid place-items-center bg-bg-deep",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex size-2/3 items-center justify-center border border-ink",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex size-2/3 items-center justify-center border border-line bg-surface",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "size-1/2 bg-pill" })
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "absolute bottom-4 left-5 text-xs tracking-widest text-muted uppercase",
			children: "Sable"
		})]
	});
	if (id === "market") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 flex flex-col justify-between bg-surface p-5 sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-between text-xs tracking-widest text-muted uppercase",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Receipt" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "No. 218" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "space-y-3 font-display text-xl sm:text-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex justify-between gap-4 border-b border-line pb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Rye" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-nums",
							children: "3.40"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex justify-between gap-4 border-b border-line pb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Citrus" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-nums",
							children: "1.80"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Notes" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-nums",
							children: "0.00"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-widest text-muted uppercase",
				children: "North Market"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 flex flex-col justify-between bg-ink p-5 text-surface sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-between text-xs tracking-widest text-pill uppercase",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "88.4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Overnight" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex h-28 items-end gap-2 sm:h-36",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3 bg-pill h-8" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-16 w-3 bg-surface" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-10 w-3 bg-pill" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-24 w-3 bg-surface" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-14 w-3 bg-pill" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-20 w-3 bg-surface" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-6 w-3 bg-pill" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-16 w-3 bg-surface" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-12 w-3 bg-pill" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-8 w-3 bg-surface" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-2xl",
				children: "Quiet Radio"
			})
		]
	});
}
function Work() {
	const [filter, setFilter] = (0, import_react.useState)("All");
	const [pinned, setPinned] = (0, import_react.useState)(null);
	const visible = projects.filter((project) => filter === "All" || project.category === filter);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "work",
		className: "border-t border-line py-16 sm:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: wrap,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid items-end gap-8 md:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "md:col-span-7",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-widest text-muted uppercase",
							children: "01 — Work"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteTitle, {
								as: "h2",
								lines: [
									"Selected",
									"work",
									"since 2023."
								]
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm leading-relaxed text-muted md:col-span-5",
						children: "Six recent pieces. Rest on a card and a short note rises into the cover. Filter by the kind of work."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						role: "toolbar",
						"aria-label": "Filter projects by category",
						className: "flex flex-wrap gap-2",
						children: filters.map((item) => {
							const count = item === "All" ? projects.length : projects.filter((project) => project.category === item).length;
							const active = filter === item;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": active,
								onClick: () => {
									setFilter(item);
									setPinned(null);
								},
								className: `inline-flex min-h-11 items-center gap-2 border px-3 text-sm transition-colors duration-200 active:scale-[0.96] ${active ? "border-pill bg-pill text-pill-ink" : "border-line bg-transparent text-ink hover:border-ink"}`,
								children: [item, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tabular-nums opacity-70",
									children: count
								})]
							}, item);
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted tabular-nums",
						"aria-live": "polite",
						children: [
							visible.length,
							" ",
							visible.length === 1 ? "piece" : "pieces"
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "rise mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2",
					children: visible.map((project, index) => {
						const featured = filter === "All" && index === 0;
						const open = pinned === project.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: featured ? "md:col-span-2" : void 0,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
								className: "group",
								"data-open": open ? "true" : "false",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-expanded": open,
									onClick: () => setPinned(open ? null : project.id),
									className: "w-full text-left",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `relative overflow-hidden ${featured ? "aspect-[4/5] md:aspect-[2/1]" : "aspect-[4/5]"}`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cover, { id: project.id }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "pointer-events-none absolute top-4 right-4 hidden bg-surface px-2 py-1 text-xs tracking-widest text-ink uppercase transition-opacity duration-200 group-hover:opacity-0 group-focus-within:opacity-0 md:inline",
													children: "Note"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													"aria-hidden": "true",
													className: "reveal-note pointer-events-none absolute inset-x-0 bottom-0 hidden bg-ink p-5 text-sm leading-relaxed text-surface transition-transform duration-200 ease-out md:block",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "mb-2 block text-xs tracking-widest text-pill uppercase",
														children: project.role
													}), project.blurb]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-4 flex items-baseline justify-between gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-display text-2xl font-medium sm:text-3xl",
												children: project.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm text-muted tabular-nums",
												children: project.year
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-sm text-muted",
											children: [
												String(index + 1).padStart(2, "0"),
												" — ",
												project.category,
												" — ",
												project.client
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-3 text-sm leading-relaxed text-muted md:sr-only",
											children: project.blurb
										})
									]
								})
							})
						}, project.id);
					})
				}, filter)
			]
		})
	});
}
function About() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "about",
		className: "bg-bg-deep py-16 sm:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: wrap,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-muted uppercase",
					children: "02 — About"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteTitle, {
						as: "h2",
						lines: [
							"A practice",
							"between",
							"pages."
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 grid gap-10 lg:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex aspect-[4/5] flex-col justify-between bg-ink p-6 text-surface sm:p-8 lg:col-span-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs tracking-widest text-pill uppercase",
								children: "Portrait, set in type"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-7xl leading-none sm:text-8xl",
								children: "M.E."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "max-w-xs text-sm leading-relaxed text-surface/80",
								children: "No stock photograph. The work is the picture, and the picture is usually a page."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
								className: "font-display text-2xl leading-snug font-medium sm:text-3xl",
								children: "Hierarchy first. Then the quiet details that make a screen feel inevitable."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 space-y-4 text-base leading-relaxed text-muted",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Mara Ellison is an independent designer working between product and editorial. Before the studio, she art-directed a small culture magazine and designed at two fintechs she refuses to romanticize." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "She cares about type, sequence, and the moment a screen stops explaining itself. Clients tend to arrive with too many modules and leave with a clearer order of reading." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Based in Lisbon. Collaborates remotely, mostly in European hours." })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
								className: "mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-xs tracking-widest text-muted uppercase",
										children: "Decade"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "mt-1 font-display text-xl",
										children: "2016—26"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-xs tracking-widest text-muted uppercase",
										children: "Place"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "mt-1 font-display text-xl",
										children: "Lisbon"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-xs tracking-widest text-muted uppercase",
										children: "Mode"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "mt-1 font-display text-xl",
										children: "Remote"
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
								className: "mt-8 space-y-0",
								children: [
									["2016", "Left a magazine, kept the grid."],
									["2019", "Moved into product, kept the type."],
									["2022", "Opened an independent practice."],
									["2026", "Still setting pages, now for software."]
								].map(([year, line]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "grid grid-cols-[4.5rem_1fr] gap-4 border-t border-line py-3 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular-nums text-muted",
										children: year
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: line })]
								}, year))
							})
						]
					})]
				})
			]
		})
	});
}
function Skills() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "skills",
		className: "py-16 sm:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: wrap,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-muted uppercase",
					children: "03 — Skills"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid items-end gap-8 md:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "md:col-span-7",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteTitle, {
							as: "h2",
							lines: [
								"What I",
								"actually",
								"use."
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm leading-relaxed text-muted md:col-span-5",
						children: "Not a meter of proficiency. A short shelf of the tools and habits that show up in the work."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 grid gap-12 md:grid-cols-3",
					children: skillGroups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "border-b border-ink pb-3 font-display text-xl font-medium",
						children: group.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: group.items.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border-b border-line py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-baseline gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "w-6 shrink-0 text-xs text-muted tabular-nums",
								children: ["0", index + 1]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.name })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 pl-9 text-xs leading-relaxed text-muted",
							children: item.note
						})]
					}, item.name)) })] }, group.title))
				})
			]
		})
	});
}
function Contact() {
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)("");
	const [intent, setIntent] = (0, import_react.useState)("Product");
	const [errors, setErrors] = (0, import_react.useState)({});
	const [sent, setSent] = (0, import_react.useState)(null);
	function onSubmit(event) {
		event.preventDefault();
		const next = {};
		if (name.trim().length < 2) next.name = "Please add your name.";
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "That email looks incomplete.";
		if (message.trim().length < 12) next.message = "A few more words — what do you need?";
		setErrors(next);
		if (Object.keys(next).length > 0) return;
		setSent({
			name: name.trim(),
			intent
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "contact",
		className: "bg-bg-deep py-16 sm:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: wrap,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-12 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-widest text-muted uppercase",
							children: "04 — Contact"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteTitle, {
								as: "h2",
								lines: [
									"Start",
									"something",
									"this spring."
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-md text-base leading-relaxed text-muted",
							children: "A short note is enough: what it is, when you need it, and whether it is a product, a publication, or a name that still feels unfinished."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-8 space-y-4 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-[7rem_1fr] gap-3 border-t border-line pt-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted",
										children: "Studio"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "Lisbon, remote" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-[7rem_1fr] gap-3 border-t border-line pt-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted",
										children: "Hours"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "Tue–Fri, 10–18 WET" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-[7rem_1fr] gap-3 border-t border-line pt-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted",
										children: "Reply"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "Within three working days" })]
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border border-line bg-surface p-5 sm:p-8 lg:col-span-7",
					children: sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "status",
						className: "flex min-h-80 flex-col justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs tracking-widest text-muted uppercase",
								children: "Received on this page"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "mt-4 font-display text-4xl leading-none font-medium",
								children: [
									"Noted, ",
									sent.name,
									"."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-4 max-w-md text-sm leading-relaxed text-muted",
								children: [
									"This preview keeps your ",
									sent.intent.toLowerCase(),
									" note in the browser only. Nothing is sent to a server. Write again if you want to reshape it."
								]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setSent(null);
								setMessage("");
							},
							className: "mt-8 inline-flex min-h-11 items-center self-start bg-ink px-5 text-sm text-surface transition-colors duration-200 hover:bg-pill hover:text-pill-ink active:scale-[0.96]",
							children: "Write another"
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						noValidate: true,
						onSubmit,
						className: "space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-5 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Name" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											name: "name",
											autoComplete: "name",
											value: name,
											onChange: (event) => {
												setName(event.target.value);
												setErrors((prev) => ({
													...prev,
													name: void 0
												}));
											},
											"aria-invalid": errors.name ? true : void 0,
											"aria-describedby": errors.name ? "name-error" : void 0,
											className: "mt-2 min-h-11 w-full border border-line bg-bg px-3 text-ink"
										}),
										errors.name ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											id: "name-error",
											role: "alert",
											className: "mt-2 block text-sm text-accent",
											children: errors.name
										}) : null
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Email" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											name: "email",
											type: "email",
											autoComplete: "email",
											inputMode: "email",
											value: email,
											onChange: (event) => {
												setEmail(event.target.value);
												setErrors((prev) => ({
													...prev,
													email: void 0
												}));
											},
											"aria-invalid": errors.email ? true : void 0,
											"aria-describedby": errors.email ? "email-error" : void 0,
											className: "mt-2 min-h-11 w-full border border-line bg-bg px-3 text-ink"
										}),
										errors.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											id: "email-error",
											role: "alert",
											className: "mt-2 block text-sm text-accent",
											children: errors.email
										}) : null
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
								className: "text-sm",
								children: "The work is about"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 flex flex-wrap gap-2",
								children: intents.map((item) => {
									const active = intent === item;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: `inline-flex min-h-11 cursor-pointer items-center border px-3 text-sm transition-colors duration-200 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent ${active ? "border-pill bg-pill text-pill-ink" : "border-line hover:border-ink"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "radio",
											name: "intent",
											value: item,
											checked: active,
											onChange: () => setIntent(item),
											className: "sr-only"
										}), item]
									}, item);
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Note" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										name: "message",
										rows: 6,
										value: message,
										onChange: (event) => {
											setMessage(event.target.value);
											setErrors((prev) => ({
												...prev,
												message: void 0
											}));
										},
										"aria-invalid": errors.message ? true : void 0,
										"aria-describedby": errors.message ? "message-error" : void 0,
										className: "mt-2 w-full resize-y border border-line bg-bg px-3 py-3 text-ink"
									}),
									errors.message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										id: "message-error",
										role: "alert",
										className: "mt-2 block text-sm text-accent",
										children: errors.message
									}) : null
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "inline-flex min-h-11 items-center bg-ink px-5 text-sm text-surface transition-colors duration-200 hover:bg-pill hover:text-pill-ink active:scale-[0.96]",
								children: "Send the note"
							})
						]
					})
				})]
			})
		})
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "border-t border-line",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `${wrap} py-16 sm:py-20`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteTitle, {
				as: "h2",
				size: "footer",
				lines: [
					"Still",
					"open",
					"for spring."
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-12 grid gap-10 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-xs tracking-widest text-muted uppercase",
						children: "Index"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-2",
						children: nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: item.href,
							className: "text-sm hover:text-accent",
							children: item.label
						}) }, item.href))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-xs tracking-widest text-muted uppercase",
						children: "Studio"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-4 space-y-2 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Mara Ellison" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Lisbon, working remotely" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Tue–Fri, 10–18 WET" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Booking spring 2026" })
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-xs tracking-widest text-muted uppercase",
						children: "Colophon"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-4 space-y-2 text-sm text-muted",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Type — Fraunces & Outfit" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Ground — greige, no. 04" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Mark — squared light blue" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "A single scrolling page" })
						]
					})] })
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "bg-ink text-surface",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `${wrap} flex flex-col gap-3 py-4 text-sm sm:flex-row sm:items-center sm:justify-between`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "© 2026 Mara Ellison. All rights reserved." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#top",
					className: "inline-flex min-h-11 items-center hover:text-pill sm:min-h-0",
					children: "Back to top"
				})]
			})
		})]
	});
}
function Portfolio() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		id: "top",
		className: "min-h-screen bg-bg text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#content",
				className: "sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-pill focus:px-3 focus:py-2 focus:text-pill-ink",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "content",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Work, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skills, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contact, {})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
var SplitComponent = Portfolio;
export { SplitComponent as component };
