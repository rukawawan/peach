(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "65e4020c-c511-4292-b708-4b92cd4ea885", e._sentryDebugIdIdentifier = "sentry-dbid-65e4020c-c511-4292-b708-4b92cd4ea885");
	} catch {}
})();
import { AnimatedNumber as e, BATCH_DELETE_TEXT as t, BC as n, BoardTabs as r, Button as i, ButtonLink as a, CLEANUP_ENTRY as o, CLEANUP_ENTRY_GRID as s, CLEANUP_HASH_REDIRECTS as c, CLEANUP_TOOLS as l, Checkbox as u, Chip as d, ColumnFilterAvatar as f, CountBadge as p, DIRECTORY_TEMPLATE_ERROR as m, DUPLICATES_KEY as h, DataTable as g, DeleteIcon as _, EmptyState as v, Fieldset as y, FieldsetTitle as b, IDLE_REPAIR as x, IconButton as S, ImageWithFallback as C, IndexSearch as w, Input as T, JASNA_KEY as E, JUNK_KEY as D, LEGACY_AVATAR_IMG as O, LINKS_KEY as ee, LINK_CHECK_KEY as k, LINK_KINDS as A, LINK_PRUNE_KEY as te, LOC as j, Label as M, LibraryLabel as N, LibraryProcessingCard as P, M6 as ne, MEDIA_REPAIR_KEY as F, MEDIA_REPAIR_URL as I, MEDIA_SOURCES_KEY as L, MEDIA_SOURCE_ICONS as re, Note as R, ORGANIZE_KEY as z, ORGANIZE_PARAMETER_HINT as ie, ORGANIZE_SCOPE_HINT as ae, ORGANIZE_TEXT as oe, ORPHAN_RECORDS_KEY as se, ORPHAN_RECORDS_TEXT as ce, PERFORMER_DELETE_KEY as le, Progress as ue, QUALITY_GOALS_KEY as de, QueryErrorNote as B, RECORD_LABELS as fe, REPAIR_CARD_TEXT as V, REPAIR_LIBRARIES_KEY as pe, RESOURCE_APPLY_KEY as H, RESOURCE_SCAN_KEY as me, RESOURCE_SYNC_TEXT as he, REVIEW_COUNTS_KEY as ge, SOURCE_LABELS as _e, STAT_STRIP_FIVE as ve, SectionHeading as ye, Select as be, Select$1 as xe, SelectItem as Se, SelectItem$1 as Ce, SiteMark as we, SourceLabel as Te, SourceMark as Ee, StatButton as De, StatusLabel as Oe, TRASH_KEY as ke, TaskProgress as Ae, Wt as je, Yt as Me, _8 as Ne, __toESM as Pe, activityKind as Fe, apiGet as Ie, apiSend as U, applyConfirmText as Le, applyLeftovers as Re, applyPlanText as ze, applyText as Be, attachOrphan as Ve, baseName as He, busyProps as W, candidateText as Ue, cardClass as We, checkLine as Ge, cleanupToolSkeletonHtml as Ke, codedText as qe, confirmModal as Je, cx as Ye, dZ as Xe, deletePerformerVideos as Ze, entityDisplayName as Qe, entityFaceImg as $e, entityPath as et, errorMessage as G, esc as tt, fetchDeletePerformers as nt, fetchDeletePlan as rt, fetchDuplicates as it, fetchJasna as at, fetchJunkSummary as ot, fetchLinkCheck as st, fetchLinkPrune as ct, fetchLinkStats as lt, fetchMediaRepair as ut, fetchMediaSources as dt, fetchOrganize as ft, fetchOrganizeExample as pt, fetchOrphanRecords as mt, fetchQualityGoals as ht, fetchRepairLibraries as gt, fetchResourceApply as _t, fetchResourceScan as vt, fetchReviewCounts as yt, fetchTrashSummary as bt, firstGrapheme as xt, fmtSize as St, hasChanges as Ct, hasResourceRoots as wt, hs as Tt, jobText as K, junkBreakdown as Et, ks as Dt, linkLabel as Ot, m7 as kt, missingToolText as At, organizeOutcome as jt, peachHistory$1 as Mt, pickOrganizeFolder as Nt, planSummary as Pt, previewOrganize as Ft, pruneText as It, purgeCount as Lt, purgeOrphan as Rt, queryClient as q, recordsText as zt, rememberTemplates as Bt, require_jsx_runtime as Vt, require_react as Ht, reviewSummary as Ut, runBulkAction as Wt, scanLine as Gt, serverLabel as Kt, sourceMeta as qt, spriteGlyph as J, stageText as Jt, startLinkCheck as Yt, startLinkPrune as Xt, startOrganize as Zt, startResourceApply as Qt, startResourceScan as $t, statusLine as en, t as Y, useAction as tn, useBackgroundJob as nn, useEntityNames as rn, useMutation as an, useOrderedLibraries as on, useQuery as X, withOrganizeJob as sn, writeClipboardText as cn, xm as ln } from "./peach-app.js";
import { Page as un } from "./peach-app.page-QAncjzM1.js";
import { SnapshotStat as dn } from "./peach-app.snapshot-stat-DUcHhH00.js";
import { ErrorExcerpt as fn } from "./peach-app.error-excerpt-B9W5QtRH.js";
import { FolderSearchIcon as pn } from "./peach-app.folder-rows-DnYZvEtf.js";
import { ConnectionStatus as mn } from "./peach-app.connection-status-C8hVIgjG.js";
// src/react/data-cleanup/cleanup-entry-card.tsx
var Z = /* @__PURE__ */ Pe(Ht(), 1), Q = Vt(), hn = J("chevron-right");
function gn({ label: e, icon: t, summary: n, detail: r, state: i, attributes: a, onOpen: s }) {
	return /* @__PURE__ */ (0, Q.jsxs)("button", {
		type: "button",
		...a,
		className: o.face,
		onClick: s,
		"data-entry-state": i,
		"aria-busy": i === "loading" || void 0,
		children: [
			/* @__PURE__ */ (0, Q.jsx)("span", {
				"aria-hidden": !0,
				className: o.icon,
				children: /* @__PURE__ */ (0, Q.jsx)(t, {
					"aria-hidden": !0,
					className: "size-5"
				})
			}),
			/* @__PURE__ */ (0, Q.jsxs)("span", {
				className: o.body,
				children: [
					/* @__PURE__ */ (0, Q.jsx)("span", {
						className: o.title,
						children: e
					}),
					i === "error" ? /* @__PURE__ */ (0, Q.jsx)(Oe, {
						tone: "error",
						className: "self-start",
						children: n
					}) : /* @__PURE__ */ (0, Q.jsx)("span", {
						className: o.summary,
						children: n
					}),
					r ? /* @__PURE__ */ (0, Q.jsx)("span", {
						className: o.detail,
						children: r
					}) : null
				]
			}),
			/* @__PURE__ */ (0, Q.jsx)(hn, {
				"aria-hidden": !0,
				className: o.arrow
			})
		]
	});
}
// src/react/media-repair/media-repair-card.tsx
var _n = (e) => re[e] || e, vn = (e) => q.setQueryData(F, e);
function yn({ toast: e = () => {} }) {
	let t = nn({
		queryKey: F,
		queryFn: ({ signal: e }) => ut(e),
		start: (e) => U(I, {
			library: e,
			restart: !0
		}),
		onFinish: (t) => {
			t.status === "complete" && !t.failed && !t.missing_tool && e(t.repaired ? Y("cleanup:mediaRepair.repaired", { count: t.repaired }) : Y("cleanup:mediaRepair.nothingToRepair"));
		}
	}), n = X({
		queryKey: pe,
		queryFn: ({ signal: e }) => gt(e)
	}), [r, a] = (0, Z.useState)(""), o = tn(), s = t.job ?? x, c = on(n.data ?? [], (e) => e.id), l = s.status === "running", u = c.find((e) => e.id === (l ? s.library : r)) ?? c.find((e) => e.id === s.library) ?? c[0], d = () => {
		u && Je({
			title: Y("cleanup:mediaRepair.confirmTitle", { name: u.name }),
			body: [Y("cleanup:mediaRepair.body"), ...u.metered ? [Y("cleanup:mediaRepair.meteredWarning")] : []].join(Y("cleanup:shared.sentenceGap")),
			confirmLabel: Y("cleanup:mediaRepair.confirm"),
			onConfirm: async () => {
				await t.start.mutateAsync(u.id);
			}
		});
	}, f = () => void o.run("stop", (e) => U(I, { stop: !0 }, "POST", e), vn), p = t.outcome, m = en(l ? s : p ?? x), h = o.error || K(p, "error") || (t.query.error ? Y("cleanup:mediaRepair.statusUnavailable") : "");
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [/* @__PURE__ */ (0, Q.jsx)(y, {
			layout: "split",
			label: Y("cleanup:tools.mediaRepair"),
			footer: /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(be, {
				"aria-label": Y("cleanup:mediaRepair.library"),
				prefix: Y("cleanup:mediaRepair.library"),
				className: "w-48",
				selectedKey: u?.id ?? null,
				isDisabled: l || !c.length,
				"aria-busy": n.isPending || void 0,
				onSelectionChange: (e) => {
					e !== null && a(String(e));
				},
				children: c.map((e) => /* @__PURE__ */ (0, Q.jsx)(Se, {
					id: e.id,
					textValue: e.name,
					children: /* @__PURE__ */ (0, Q.jsx)(N, { library: {
						id: e.id,
						name: e.name,
						icon: _n(e.icon)
					} })
				}, e.id))
			}), l ? /* @__PURE__ */ (0, Q.jsx)(i, {
				onClick: f,
				...W(o.busy === "stop"),
				children: Y("cleanup:shared.stop")
			}) : /* @__PURE__ */ (0, Q.jsx)(i, {
				onClick: d,
				disabled: !u,
				children: Y("cleanup:mediaRepair.start")
			})] }),
			children: /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, Q.jsx)(b, { children: Y("cleanup:tools.mediaRepair") }),
					/* @__PURE__ */ (0, Q.jsx)("p", {
						className: "text-body-2-regular text-text-secondary",
						children: V
					}),
					l && s.total ? /* @__PURE__ */ (0, Q.jsx)(ue, {
						label: Y("cleanup:mediaRepair.progress"),
						value: s.checked,
						max: s.total
					}) : null,
					m ? /* @__PURE__ */ (0, Q.jsx)("p", {
						role: "status",
						className: "text-caption-1-regular text-text-secondary",
						children: m
					}) : null
				]
			})
		}), /* @__PURE__ */ (0, Q.jsxs)("div", {
			"aria-live": "polite",
			className: "flex flex-col gap-4 empty:hidden",
			children: [
				p?.status === "complete" && p.missing_tool ? /* @__PURE__ */ (0, Q.jsx)(R, {
					tone: "warning",
					title: Y("cleanup:mediaRepair.missingTool"),
					action: /* @__PURE__ */ (0, Q.jsx)(i, {
						variant: "ghost",
						size: "small",
						onClick: t.dismiss,
						children: Y("cleanup:mediaRepair.dismiss")
					}),
					children: At(p)
				}) : null,
				n.isError ? /* @__PURE__ */ (0, Q.jsx)(B, {
					titleKey: "cleanup:mediaRepair.librariesUnavailable",
					query: n
				}) : null,
				h ? /* @__PURE__ */ (0, Q.jsx)(R, {
					tone: "error",
					children: h
				}) : null
			]
		})]
	});
}
// src/react/data-cleanup/link-check-icon.tsx
function bn({ className: e }) {
	return /* @__PURE__ */ (0, Q.jsxs)("svg", {
		"aria-hidden": !0,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 2,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		className: e,
		"data-link-check-icon": "",
		children: [
			/* @__PURE__ */ (0, Q.jsx)("path", { d: "m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71" }),
			/* @__PURE__ */ (0, Q.jsx)("path", { d: "m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71" }),
			/* @__PURE__ */ (0, Q.jsxs)("g", {
				"data-link-check-rays": "",
				children: [
					/* @__PURE__ */ (0, Q.jsx)("path", { d: "M8 2v3" }),
					/* @__PURE__ */ (0, Q.jsx)("path", { d: "M2 8h3" }),
					/* @__PURE__ */ (0, Q.jsx)("path", { d: "M16 19v3" }),
					/* @__PURE__ */ (0, Q.jsx)("path", { d: "M19 16h3" })
				]
			})
		]
	});
}
// src/react/data-cleanup/link-manager.tsx
var xn = J("rotate-cw"), Sn = Y("cleanup:links.goneHint"), Cn = Y("cleanup:links.unclearHint"), wn = Y("cleanup:links.pruneHint"), Tn = (e) => Number(e || 0).toLocaleString();
function En({ title: e, items: t, hint: r, picked: i, onPick: a, actions: o, controls: s, retry: c, retrying: l, footer: u, confirmed: d = !1 }) {
	if (!t.length) return null;
	let p = [
		{
			id: "entity",
			label: Y("cleanup:links.columnEntry"),
			width: 180,
			min: 128,
			value: (e) => e.entity,
			filter: {
				values: (e) => e.entity,
				option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(f, {
					person: {
						...t.face,
						id: t.entity_id,
						name: e
					},
					kind: t.entity_kind,
					markId: t.entity_kind === "studio" || t.entity_kind === "agency" ? t.id : null
				}) })
			},
			render: (e) => /* @__PURE__ */ (0, Q.jsxs)("a", {
				className: "flex min-w-24 items-center gap-2 text-text-secondary hover:text-text-primary",
				"data-inline-action": e.entity_id && e.entity_kind ? "" : void 0,
				href: e.entity_id && e.entity_kind ? et(e.entity_kind, e.entity, e.entity_id) : void 0,
				"data-link-identity": "",
				children: [/* @__PURE__ */ (0, Q.jsx)("span", {
					"data-link-avatar": "",
					className: Ye("relative flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium text-text-primary", O),
					"aria-hidden": !0,
					dangerouslySetInnerHTML: { __html: `<span>${tt(xt(e.entity))}</span>` + $e({
						kind: e.entity_kind,
						id: e.entity_id,
						hasImage: e.face?.has_image,
						version: e.face?.image_version,
						focus: e.face?.avatar_focus,
						thumb: !0,
						mark: e.entity_kind === "studio" || e.entity_kind === "agency" ? e.id : null
					}) }
				}), /* @__PURE__ */ (0, Q.jsx)("span", {
					className: "min-w-0 wrap-anywhere",
					children: e.entity
				})]
			})
		},
		{
			id: "kind",
			label: Y("cleanup:shared.type"),
			width: 128,
			value: (e) => A[e.link_kind] || e.link_kind,
			filter: {
				values: (e) => e.link_kind,
				option: (e) => ({ label: A[e] || e })
			},
			render: (e) => A[e.link_kind] || e.link_kind
		},
		{
			id: "label",
			label: Y("cleanup:links.columnName"),
			min: 128,
			value: (e) => Ot(e.label),
			filter: {
				values: (e) => Ot(e.label) || new URL(e.url).hostname,
				option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(we, { linkId: t.id }) })
			},
			render: (e) => /* @__PURE__ */ (0, Q.jsx)("span", {
				className: "flex min-w-24 items-center gap-2",
				"data-link-name": "",
				children: /* @__PURE__ */ (0, Q.jsx)("span", {
					className: "min-w-0 wrap-anywhere",
					children: Ot(e.label) || new URL(e.url).hostname
				})
			})
		},
		{
			id: "note",
			label: Y("cleanup:links.columnResult"),
			width: 320,
			min: 192,
			value: (e) => e.note,
			filter: { values: (e) => Kt(e.note_code ?? "", e.note, e.note_params) },
			render: (e) => /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "min-w-0 w-full",
				"data-link-result": d ? "gone" : "unclear",
				children: [/^(?:HTTP\s+)?[1-5]\d{2}$/.test(e.note.trim()) ? /* @__PURE__ */ (0, Q.jsx)(Oe, {
					tone: d || /^(?:HTTP\s+)?5\d{2}$/.test(e.note.trim()) ? "error" : "warning",
					"data-link-code": "",
					children: e.note.trim()
				}) : /* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "flex flex-col items-start gap-1",
					children: [/* @__PURE__ */ (0, Q.jsx)(Oe, {
						tone: d ? "error" : "warning",
						children: Y(d ? "cleanup:links.dead" : "cleanup:links.inconclusive")
					}), /* @__PURE__ */ (0, Q.jsx)(fn, {
						text: Kt(e.note_code ?? "", e.note, e.note_params),
						className: "tabular-nums text-text-secondary"
					})]
				}), !d && e.temporary && e.attempts ? /* @__PURE__ */ (0, Q.jsx)("span", {
					"data-link-rechecked": "",
					className: "mt-1 block text-body-2-regular text-text-secondary",
					children: Y("cleanup:links.rechecked", { count: e.attempts })
				}) : null]
			})
		},
		{
			id: "url",
			label: Y("cleanup:links.columnUrl"),
			width: 360,
			min: 180,
			value: (e) => e.url,
			filter: {
				values: (e) => new URL(e.url).hostname,
				option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(we, { linkId: t.id }) })
			},
			render: (e) => /* @__PURE__ */ (0, Q.jsxs)("a", {
				href: e.url,
				target: "_blank",
				rel: "noopener noreferrer",
				title: e.url,
				"data-link-address": "",
				className: "flex min-w-0 items-center gap-1 text-text-secondary hover:text-text-primary",
				children: [
					/* @__PURE__ */ (0, Q.jsx)(we, { linkId: e.id }),
					/* @__PURE__ */ (0, Q.jsx)("span", {
						"data-middle-truncate": !0,
						"data-external-link-label": "",
						className: "min-w-0 truncate",
						children: e.url
					}),
					/* @__PURE__ */ (0, Q.jsx)(je, {
						"aria-hidden": !0,
						className: "size-(--icon-inline) shrink-0"
					})
				]
			})
		}
	];
	return /* @__PURE__ */ (0, Q.jsx)("div", {
		className: "min-w-0",
		"data-link-results": d ? "gone" : "unclear",
		children: /* @__PURE__ */ (0, Q.jsx)(g, {
			preferenceId: d ? "links-dead" : "links-unreached",
			label: e,
			items: t,
			columns: p,
			rowId: (e) => String(e.id),
			searchText: (e) => [
				e.entity,
				Ot(e.label),
				e.url
			].join(" "),
			description: r,
			unit: Y("cleanup:links.unit"),
			footerActions: u,
			rowLabel: (e) => Y("cleanup:links.rowLabel", {
				entity: e.entity,
				link: Ot(e.label) || e.url
			}),
			selected: i.map(String),
			onSelected: (e) => a(e.map(Number)),
			contextOperations: (e) => [{
				id: "copy",
				label: Y("cleanup:links.copyLink"),
				icon: n,
				run: () => cn(e.url)
			}, ...c ? [{
				id: "retry",
				label: Y("manage:shared.retryNow"),
				icon: Xe,
				disabled: l,
				run: () => c(e.id)
			}] : []],
			actions: (e) => o?.(e) ?? [],
			controls: () => s
		})
	});
}
function Dn() {
	let t = X({
		queryKey: ee,
		queryFn: ({ signal: e }) => lt(e)
	}), [n, o] = (0, Z.useState)(null), [s, c] = (0, Z.useState)([]), [l, u] = (0, Z.useState)([]), f = nn({
		queryKey: te,
		queryFn: ({ signal: e }) => ct(e),
		start: Xt,
		onFinish: () => {
			q.invalidateQueries({
				queryKey: ee,
				exact: !0
			}), q.invalidateQueries({
				queryKey: k,
				exact: !0
			});
		}
	}), m = nn({
		queryKey: k,
		queryFn: ({ signal: e }) => st(e),
		start: Yt,
		onStarted: () => {
			f.dismiss(), c([]), u([]);
		}
	}), h = m.job, g = h?.check_id ?? "";
	(0, Z.useEffect)(() => {
		c([]), u([]), o(null);
	}, [g]);
	let y = m.running || m.start.isPending, b = f.running || f.start.isPending, x = f.running ? f.job : void 0, S = !!m.job && !!f.job, C = h?.status === "complete", w = h?.gone ?? [], T = h?.unclear ?? [], E = n ?? (w.length ? "gone" : "unclear"), D = C ? T : [], O = D.filter((e) => s.includes(e.id)).map((e) => e.id), j = t.data, M = (j?.top_hosts ?? []).slice(0, 3), N = (e) => {
		!S || y || b || e && !e.length || m.start.mutate(e ? {
			retry: e,
			checkId: g
		} : {});
	}, P = (e, t = !1) => ({
		key: t ? "prune-all" : "prune",
		label: e,
		reversal: "irreversible",
		danger: !0,
		holdToConfirm: !0,
		confirm: (e) => ({
			title: Y("cleanup:links.deleteDead"),
			danger: !0,
			body: Y("cleanup:links.deleteDeadBody", { count: e.length })
		}),
		run: async (e) => {
			await f.start.mutateAsync({
				checkId: g,
				ids: t ? void 0 : e.map((e) => e.id)
			});
		},
		receipt: () => ""
	}), ne = { receipt: () => {} }, F = () => {
		S && !y && !b && w.length && Wt(P(Y("cleanup:links.deleteDead"), !0), w, ne);
	}, I = b || f.start.isError ? null : f.outcome, L = m.start.error ?? f.start.error, re = null, z = null;
	if (I?.status === "failed") z = /* @__PURE__ */ (0, Q.jsx)(R, {
		tone: "error",
		title: Y("cleanup:links.pruneIncomplete"),
		action: /* @__PURE__ */ (0, Q.jsx)(a, {
			href: "/tasks",
			size: "small",
			variant: "secondary",
			children: /* @__PURE__ */ (0, Q.jsx)("span", {
				"data-copy-key": "shell.routeTitle.tasks",
				children: Y("shell:routeTitle.tasks")
			})
		}),
		children: K(I, "error") || Y("cleanup:links.checkTaskLog")
	});
	else if (I && !w.length && !T.length) z = /* @__PURE__ */ (0, Q.jsx)(R, {
		tone: "success",
		title: Y("cleanup:links.pruneDone"),
		children: It(I)
	});
	else if (L) z = /* @__PURE__ */ (0, Q.jsx)(R, {
		tone: "error",
		title: Y("cleanup:links.checkFailed"),
		children: G(L)
	});
	else if (m.query.isError) z = /* @__PURE__ */ (0, Q.jsx)(B, {
		titleKey: "cleanup:links.checkStatusFailed",
		query: m.query
	});
	else if (h?.status === "failed") z = /* @__PURE__ */ (0, Q.jsx)(R, {
		tone: "error",
		title: Y("cleanup:links.checkFailed"),
		action: /* @__PURE__ */ (0, Q.jsx)(a, {
			href: "/tasks",
			size: "small",
			variant: "secondary",
			children: /* @__PURE__ */ (0, Q.jsx)("span", {
				"data-copy-key": "shell.routeTitle.tasks",
				children: Y("shell:routeTitle.tasks")
			})
		}),
		children: K(h, "error") || Y("cleanup:links.checkTaskLog")
	});
	else if (h && h.status !== "idle") {
		let t = Ge(h);
		re = /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [h.status === "running" ? /* @__PURE__ */ (0, Q.jsx)(Ae, {
			embedded: !0,
			kind: Fe("link-check"),
			label: t,
			labelContent: h.total ? /* @__PURE__ */ (0, Q.jsx)(e, { value: t }) : t,
			value: Math.min(h.checked || 0, h.total || 0),
			total: h.total
		}) : null, b ? /* @__PURE__ */ (0, Q.jsx)(Ae, {
			embedded: !0,
			kind: Fe("link-prune"),
			label: K(x) || Y("cleanup:links.pruning"),
			value: x?.checked,
			total: x?.total
		}) : null] });
		let n = Y("cleanup:links.retrySelected", { count: O.length });
		z = C || w.length || T.length ? /* @__PURE__ */ (0, Q.jsxs)("div", {
			className: "flex min-w-0 flex-col gap-3",
			children: [I?.status === "complete" ? /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: "success",
				title: Y("cleanup:links.pruneDone"),
				children: It(I)
			}) : null, w.length || T.length ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [
				/* @__PURE__ */ (0, Q.jsx)(r, {
					label: Y("cleanup:links.columnResult"),
					panelPrefix: "link-results",
					className: "self-start max-w-full",
					value: E,
					onChange: o,
					tabs: [{
						value: "gone",
						label: Y("cleanup:links.dead"),
						badge: /* @__PURE__ */ (0, Q.jsx)(p, {
							className: "ml-1.5",
							value: w.length
						})
					}, {
						value: "unclear",
						label: Y("cleanup:links.unreached"),
						badge: /* @__PURE__ */ (0, Q.jsx)(p, {
							className: "ml-1.5",
							value: T.length
						})
					}]
				}),
				/* @__PURE__ */ (0, Q.jsx)("div", {
					role: "tabpanel",
					id: "link-results-panel-gone",
					"aria-labelledby": "link-results-tab-gone",
					hidden: E !== "gone",
					children: E === "gone" && (w.length ? /* @__PURE__ */ (0, Q.jsx)(En, {
						title: Y("cleanup:links.dead"),
						items: w,
						hint: Sn,
						picked: l,
						onPick: u,
						confirmed: !0,
						footer: C && /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)("p", {
							className: "mr-auto min-w-0 text-caption-1-regular text-text-secondary",
							children: wn
						}), /* @__PURE__ */ (0, Q.jsx)(i, {
							variant: "secondary",
							disabled: !S || y,
							...W(b),
							onClick: F,
							children: Y("cleanup:links.deleteDeadCount", { count: w.length })
						})] }),
						actions: (e) => [{
							action: P(Y("cleanup:links.deleteSelected", { count: e.length })),
							items: e,
							host: ne,
							disabled: !S || !C || y || b,
							rowAction: {
								label: Y("cleanup:links.deleteDead"),
								icon: _
							}
						}]
					}) : /* @__PURE__ */ (0, Q.jsx)(v, {
						size: "compact",
						icon: kt,
						title: Y("cleanup:links.noDead"),
						children: null
					}))
				}),
				/* @__PURE__ */ (0, Q.jsx)("div", {
					role: "tabpanel",
					id: "link-results-panel-unclear",
					"aria-labelledby": "link-results-tab-unclear",
					hidden: E !== "unclear",
					children: E === "unclear" && (T.length ? /* @__PURE__ */ (0, Q.jsx)(En, {
						title: Y("cleanup:links.unreached"),
						items: T,
						hint: Cn,
						picked: s,
						onPick: c,
						retry: C ? (e) => N([e]) : void 0,
						retrying: !S || y || b,
						footer: D.length > 0 && /* @__PURE__ */ (0, Q.jsx)(i, {
							variant: "primary",
							leadingIcon: xn,
							disabled: !S || b,
							...W(y),
							onClick: () => N(D.map((e) => e.id)),
							children: Y("cleanup:links.retryAll", { count: D.length })
						}),
						controls: D.length > 0 && /* @__PURE__ */ (0, Q.jsx)(i, {
							variant: "secondary",
							leadingIcon: xn,
							disabled: !S || b || !O.length,
							...W(y),
							onClick: () => N(O),
							children: n
						})
					}) : /* @__PURE__ */ (0, Q.jsx)(v, {
						size: "compact",
						icon: kt,
						title: Y("cleanup:links.noRetry"),
						children: null
					}))
				})
			] }) : C && !I ? /* @__PURE__ */ (0, Q.jsx)(v, {
				size: "compact",
				icon: h.total ? kt : ln,
				title: h.total ? Y("cleanup:links.checkClear") : Y("cleanup:links.nothingChecked"),
				children: h.total ? Ge(h) : null
			}) : null]
		}) : null;
	}
	return !z && h?.status === "idle" && j && (z = /* @__PURE__ */ (0, Q.jsx)(v, {
		size: "compact",
		icon: ln,
		title: j.total ? Y("cleanup:links.notChecked") : Y("cleanup:links.noLinks"),
		children: j.total ? Y("cleanup:links.notCheckedHint") : null
	})), /* @__PURE__ */ (0, Q.jsxs)("section", {
		id: "link-manager",
		"aria-labelledby": "link-manager-title",
		className: "flex min-w-0 scroll-mt-20 flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, Q.jsxs)("header", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, Q.jsx)("h2", {
					id: "link-manager-title",
					"data-copy-key": "cleanup.tools.links",
					"data-link-page-heading": "",
					children: Y("cleanup:tools.links")
				}), /* @__PURE__ */ (0, Q.jsx)(i, {
					"data-link-check": "",
					leadingIcon: bn,
					disabled: !S || b || j?.total === 0,
					...W(y),
					onClick: () => N(),
					children: Y(y ? "cleanup:links.checking" : C ? "cleanup:links.checkAgain" : "cleanup:links.checkLinks")
				})]
			}),
			f.query.isError && /* @__PURE__ */ (0, Q.jsx)(B, {
				titleKey: "cleanup:links.pruneStatusFailed",
				query: f.query
			}),
			t.isError ? /* @__PURE__ */ (0, Q.jsx)(B, {
				titleKey: "cleanup:links.statsLoadFailed",
				query: t
			}) : j && /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex min-w-0 flex-col gap-3 md:flex-row",
				children: [/* @__PURE__ */ (0, Q.jsx)("div", {
					className: "min-w-0 md:w-1/4 md:min-w-46 md:shrink-0",
					children: /* @__PURE__ */ (0, Q.jsx)(dn, {
						icon: ln,
						label: Y("cleanup:links.totalLinks"),
						figure: Tn(j.total),
						meta: Y("cleanup:links.entitySpread", { count: j.entities })
					})
				}), (Object.keys(j.by_kind).length > 0 || M.length > 0) && /* @__PURE__ */ (0, Q.jsxs)("div", {
					className: We({ className: "flex min-w-0 flex-1 flex-col justify-center gap-3" }),
					children: [Object.keys(j.by_kind).length > 0 && /* @__PURE__ */ (0, Q.jsxs)("section", { children: [/* @__PURE__ */ (0, Q.jsx)("h3", {
						"data-copy-key": "cleanup.links.types",
						className: "mb-2 text-body-2-medium text-text-secondary",
						children: Y("cleanup:links.types")
					}), /* @__PURE__ */ (0, Q.jsx)("ul", {
						"aria-label": Y("cleanup:links.types"),
						className: "flex flex-wrap gap-x-5 gap-y-2",
						children: Object.entries(j.by_kind).map(([e, t]) => /* @__PURE__ */ (0, Q.jsxs)("li", {
							className: "inline-flex items-center gap-1.5 text-body-2-medium",
							children: [A[e] || e, /* @__PURE__ */ (0, Q.jsx)(d, {
								variant: "caption",
								color: "neutral",
								children: Tn(t)
							})]
						}, e))
					})] }), M.length > 0 && /* @__PURE__ */ (0, Q.jsxs)("section", { children: [/* @__PURE__ */ (0, Q.jsx)("h3", {
						"data-copy-key": "cleanup.links.topSites",
						className: "mb-2 text-body-2-medium text-text-secondary",
						children: Y("cleanup:links.topSites")
					}), /* @__PURE__ */ (0, Q.jsx)("ul", {
						className: "flex min-w-0 flex-wrap gap-x-5 gap-y-2",
						children: M.map(([e, t]) => /* @__PURE__ */ (0, Q.jsxs)("li", {
							"data-top-host": "",
							className: "inline-flex min-w-0 max-w-full items-center gap-1.5",
							children: [/* @__PURE__ */ (0, Q.jsxs)("a", {
								href: `https://${e}`,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "inline-flex min-w-0 items-center gap-1.5 text-body-2-medium text-text-primary",
								children: [
									/* @__PURE__ */ (0, Q.jsx)(we, { linkId: j.top_host_link_ids?.[e] }),
									/* @__PURE__ */ (0, Q.jsx)("span", {
										className: "min-w-0 wrap-anywhere",
										children: e
									}),
									/* @__PURE__ */ (0, Q.jsx)(je, {
										"aria-hidden": !0,
										className: "size-(--icon-inline) shrink-0"
									})
								]
							}), /* @__PURE__ */ (0, Q.jsx)(d, {
								variant: "caption",
								color: "neutral",
								children: /* @__PURE__ */ (0, Q.jsx)("span", {
									className: "tabular-nums",
									children: Tn(t)
								})
							})]
						}, e))
					})] })]
				})]
			}),
			/* @__PURE__ */ (0, Q.jsx)("div", {
				"aria-live": "polite",
				className: "flex flex-col gap-3 empty:hidden",
				children: re
			}),
			/* @__PURE__ */ (0, Q.jsx)("div", {
				className: "min-w-0 empty:hidden",
				children: z
			})
		]
	});
}
// src/react/data-cleanup/organize-card.tsx
var On = (e, t) => t ? Y("cleanup:organize.applyBodyPath", {
	name: e,
	path: t
}) : Y("cleanup:organize.applyBodyAll", { name: e }), kn = Y("cleanup:organize.rollbackBody"), An = 8;
function jn({ plan: e }) {
	return /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)("ol", {
		className: "mt-2 flex min-w-0 flex-col gap-1",
		children: e.rows.slice(0, An).map((e) => /* @__PURE__ */ (0, Q.jsxs)("li", {
			className: "flex min-w-0 items-center gap-2 text-caption-1-regular text-text-secondary",
			children: [
				/* @__PURE__ */ (0, Q.jsx)("span", {
					"data-middle-truncate": !0,
					title: e.current_path,
					className: "min-w-0 truncate",
					children: He(e.current_path)
				}),
				/* @__PURE__ */ (0, Q.jsx)("span", {
					"aria-hidden": !0,
					children: "→"
				}),
				/* @__PURE__ */ (0, Q.jsx)("span", {
					"data-middle-truncate": !0,
					title: e.target_path,
					className: "min-w-0 truncate text-text-primary",
					children: He(e.target_path)
				})
			]
		}, e.current_path))
	}), e.truncated || e.rows.length > An ? /* @__PURE__ */ (0, Q.jsx)("p", {
		className: "text-caption-1-regular text-text-secondary",
		children: Y("cleanup:organize.planTruncated")
	}) : null] });
}
function Mn({ toast: e, failure: t }) {
	let n = X({
		queryKey: z,
		queryFn: ({ signal: e }) => ft(e)
	}).data, r = n?.locations ?? [], [a, o] = (0, Z.useState)(""), s = r.some((e) => e.location === a) ? a : r[0]?.location ?? "", c = n?.templates?.[s], [l, u] = (0, Z.useState)(null), d = l?.location === s ? l : {
		location: s,
		file: c?.file ?? "",
		dir: c?.dir ?? ""
	}, f = (e) => {
		u({
			...d,
			...e
		}), M.reset();
	}, [p, h] = (0, Z.useState)({
		location: "",
		path: ""
	}), g = p.location === s ? p.path : "", _ = (0, Z.useRef)({
		location: s,
		path: g
	});
	_.current = {
		location: s,
		path: g
	};
	let [v, x] = (0, Z.useState)(null), C = (0, Z.useRef)(null), w = (0, Z.useRef)(null), E = (0, Z.useRef)(null), D = X({
		queryKey: [
			"organize-example",
			d.file,
			d.dir
		],
		queryFn: ({ signal: e }) => pt(d.file, d.dir, e),
		enabled: !!n
	}), [O, ee] = (0, Z.useState)("file"), k = (0, Z.useRef)(!1), A = (0, Z.useRef)(null);
	(0, Z.useLayoutEffect)(() => {
		let e = A.current;
		if (!e) return;
		A.current = null;
		let t = (e.field === "file" ? C : w).current;
		t?.focus(), t?.setSelectionRange(e.caret, e.caret);
	});
	let te = () => ({
		location: s,
		path: g.trim(),
		file_template: d.file.trim(),
		dir_template: d.dir.trim()
	}), M = an({
		mutationFn: Ft,
		onError: (e) => {
			let t = /整理路径/.test(G(e)) ? "path" : m.test(G(e)) ? "dir" : "file";
			x(t), (t === "path" ? E : t === "dir" ? w : C).current?.focus();
		}
	}), N = an({
		mutationFn: ({ initial: e }) => Nt(e),
		onSuccess: (e, t) => {
			e.path && t.location === _.current.location && t.path === _.current.path && (h({
				location: t.location,
				path: e.path
			}), x(null), M.reset(), E.current?.focus());
		}
	}), P = nn({
		queryKey: z,
		queryFn: ({ signal: e }) => ft(e),
		start: Zt,
		jobOf: (e) => e,
		withJob: sn,
		onStarted: () => M.reset(),
		onFinish: (n) => {
			if (q.invalidateQueries({
				queryKey: z,
				exact: !0
			}), n.status !== "complete") return;
			let { text: r, failed: i } = jt(n);
			i ? t(Y("cleanup:tools.organize"), Error(Y("cleanup:organize.rowsFailed", { count: i }))) : e(r.replace(/。$/, ""));
		}
	}), ne = P.running || P.start.isPending, F = P.query.error, I = JSON.stringify(M.variables) === JSON.stringify(te()), L = I ? M.data : void 0, se = Number(L?.counts?.change || 0), ce = j[s] || s, le = (e) => {
		f(e), x(null), M.reset();
	}, ue = (e) => {
		let t = (O === "file" ? C : w).current, n = d[O], r = k.current ? t?.selectionStart ?? n.length : n.length, i = k.current ? t?.selectionEnd ?? r : r, a = `{${e}}`;
		A.current = {
			field: O,
			caret: r + a.length
		}, le({ [O]: n.slice(0, r) + a + n.slice(i) });
	}, de = () => {
		M.isPending || ne || !s || (P.dismiss(), P.start.reset(), x(null), M.mutate(te()));
	}, B = () => {
		let e = M.variables;
		e && L && se && Je({
			title: Y("cleanup:tools.organize"),
			body: On(ce, e.path),
			confirmLabel: Y("cleanup:tools.organize"),
			onConfirm: async () => {
				await P.start.mutateAsync({
					kind: "apply",
					request: e
				}), Bt({
					...n?.templates ?? {},
					[e.location]: {
						file: e.file_template,
						dir: e.dir_template
					}
				});
			}
		});
	}, fe = () => void Je({
		title: Y("cleanup:organize.rollbackTitle"),
		body: kn,
		confirmLabel: Y("cleanup:organize.rollbackConfirm"),
		onConfirm: () => P.start.mutateAsync({ kind: "rollback" })
	}), V = null, pe = !!se && !ne && !P.outcome && !F, H = P.job, me = P.outcome;
	if (F) V = /* @__PURE__ */ (0, Q.jsx)(R, {
		tone: "error",
		title: /* @__PURE__ */ (0, Q.jsx)("span", {
			"data-copy-key": "cleanup.organize.statusUnavailable",
			children: Y("cleanup:organize.statusUnavailable")
		}),
		action: /* @__PURE__ */ (0, Q.jsx)(i, {
			size: "small",
			variant: "secondary",
			disabled: P.query.isFetching,
			onClick: () => void P.query.refetch(),
			children: Y("cleanup:shared.retry")
		}),
		children: G(F)
	});
	else if (H?.status === "running") {
		let e = K(H) || Jt(H) || Y("cleanup:organize.running");
		V = /* @__PURE__ */ (0, Q.jsx)(Ae, {
			embedded: !0,
			kind: Fe("organize", H.stage_code),
			label: e,
			value: Math.min(H.checked || 0, H.total || 0),
			total: H.total
		});
	} else if (me?.status === "failed") V = /* @__PURE__ */ (0, Q.jsx)(R, {
		tone: "error",
		title: Y("cleanup:organize.incomplete"),
		children: K(me, "error") || Y("cleanup:shared.checkTaskLogFiles")
	});
	else if (me) {
		let { text: e, failed: t } = jt(me);
		V = /* @__PURE__ */ (0, Q.jsx)(R, {
			tone: t ? "warning" : "success",
			title: Y(t ? "cleanup:shared.partiallyCompleted" : "cleanup:organize.result"),
			children: e
		});
	} else P.start.isError ? V = /* @__PURE__ */ (0, Q.jsx)(R, {
		tone: "error",
		title: Y("cleanup:organize.failed"),
		children: G(P.start.error)
	}) : M.isPending ? V = /* @__PURE__ */ (0, Q.jsx)(Ae, {
		embedded: !0,
		kind: Fe("organize", "organize.checkingPlan"),
		label: Y("cleanup:organize.checkingPlan")
	}) : M.isError && I ? V = /* @__PURE__ */ (0, Q.jsx)(R, {
		tone: "error",
		title: Y("cleanup:organize.previewFailed"),
		children: G(M.error)
	}) : L && (V = /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(R, {
		tone: "neutral",
		title: Y("cleanup:organize.previewResult"),
		children: Pt(L)
	}), se ? /* @__PURE__ */ (0, Q.jsx)(jn, { plan: L }) : null] }));
	return /* @__PURE__ */ (0, Q.jsxs)(y, {
		layout: "stack",
		id: "organize",
		labelledBy: "cleanup-organize-title",
		attributes: { "data-cleanup-organize": "" },
		footer: /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [
			n?.last_batch ? /* @__PURE__ */ (0, Q.jsx)(i, {
				variant: "secondary",
				disabled: !!F,
				...W(ne),
				onClick: fe,
				children: Y("cleanup:organize.rollbackLastBatch")
			}) : null,
			/* @__PURE__ */ (0, Q.jsx)(i, {
				variant: pe ? "secondary" : "primary",
				disabled: !r.length || ne || !!F,
				...W(M.isPending),
				onClick: de,
				children: Y("cleanup:organize.preview")
			}),
			pe ? /* @__PURE__ */ (0, Q.jsx)(i, {
				variant: "primary",
				onClick: B,
				children: Y("cleanup:organize.apply")
			}) : null
		] }),
		children: [
			/* @__PURE__ */ (0, Q.jsx)(b, {
				id: "cleanup-organize-title",
				gap: "medium",
				children: Y("cleanup:organize.title")
			}),
			/* @__PURE__ */ (0, Q.jsx)("p", {
				className: "text-body-regular text-text-secondary",
				children: oe
			}),
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "mt-3 flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						"data-organize-scope": !0,
						className: "flex min-w-0 flex-wrap items-start gap-2",
						children: [r.length ? /* @__PURE__ */ (0, Q.jsx)(be, {
							"aria-label": Y("cleanup:organize.storageLabel"),
							prefix: Y("cleanup:organize.storagePrefix"),
							className: "w-fit min-w-25",
							selectedKey: s || null,
							onSelectionChange: (e) => {
								e !== null && (o(String(e)), h({
									location: String(e),
									path: ""
								}), x(null), M.reset(), N.reset(), k.current = !1);
							},
							children: r.map((e) => /* @__PURE__ */ (0, Q.jsxs)(Se, {
								id: e.location,
								textValue: j[e.location] || e.location,
								children: [/* @__PURE__ */ (0, Q.jsx)(Ee, { mark: re[e.location] || "database" }), j[e.location] || e.location]
							}, e.location))
						}) : null, /* @__PURE__ */ (0, Q.jsxs)("div", {
							className: "flex min-w-0 basis-64 flex-1 items-start gap-2",
							children: [/* @__PURE__ */ (0, Q.jsx)(T, {
								"aria-label": Y("cleanup:organize.pathLabel"),
								className: "min-w-0 flex-1",
								placeholder: Y("cleanup:organize.pathPlaceholder"),
								name: "organize-path",
								autoComplete: "off",
								spellCheck: "false",
								value: g,
								ref: E,
								isInvalid: v === "path",
								onChange: (e) => {
									h({
										location: s,
										path: e
									}), x(null), M.reset(), N.reset();
								}
							}), /* @__PURE__ */ (0, Q.jsx)(S, {
								icon: pn,
								"aria-label": Y("cleanup:organize.choosePath"),
								...W(N.isPending),
								onClick: () => N.mutate({
									initial: g || r.find((e) => e.location === s)?.roots[0] || "",
									location: s,
									path: g
								})
							})]
						})]
					}),
					/* @__PURE__ */ (0, Q.jsx)("p", {
						className: "text-caption-1-regular text-text-secondary",
						children: ae
					}),
					N.isError ? /* @__PURE__ */ (0, Q.jsxs)(R, {
						tone: "error",
						title: Y("cleanup:organize.pickerFailed"),
						children: [G(N.error), Y("cleanup:organize.pickerFallback")]
					}) : null,
					/* @__PURE__ */ (0, Q.jsx)(T, {
						label: Y("cleanup:organize.fileTemplate"),
						placeholder: "{code}[ {title}]",
						value: d.file,
						ref: C,
						spellCheck: "false",
						isInvalid: v === "file",
						onFocus: () => {
							ee("file"), k.current = !0;
						},
						onChange: (e) => le({ file: e })
					}),
					/* @__PURE__ */ (0, Q.jsx)(T, {
						label: Y("cleanup:organize.dirTemplate"),
						placeholder: Y("cleanup:organize.dirTemplatePlaceholder"),
						value: d.dir,
						ref: w,
						spellCheck: "false",
						isInvalid: v === "dir",
						onFocus: () => {
							ee("dir"), k.current = !0;
						},
						onChange: (e) => le({ dir: e })
					}),
					n?.presets?.length ? /* @__PURE__ */ (0, Q.jsxs)("div", {
						className: "flex flex-col gap-2",
						role: "group",
						"aria-label": Y("cleanup:organize.applyPreset"),
						children: [/* @__PURE__ */ (0, Q.jsx)("p", {
							className: "text-caption-1-medium text-text-secondary",
							children: Y("cleanup:organize.applyPreset")
						}), /* @__PURE__ */ (0, Q.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: n.presets.map((e) => {
								let t = qe(e, "label");
								return /* @__PURE__ */ (0, Q.jsx)(i, {
									variant: "secondary",
									size: "small",
									title: e.example || t,
									className: "max-w-full [&>span]:min-w-0 [&>span]:shrink",
									onClick: () => {
										le({
											file: e.file,
											dir: e.dir
										}), k.current = !1;
									},
									children: /* @__PURE__ */ (0, Q.jsx)("span", {
										className: "truncate",
										children: t
									})
								}, e.id || e.label);
							})
						})]
					}) : null,
					/* @__PURE__ */ (0, Q.jsxs)("p", {
						"aria-live": "polite",
						"aria-busy": D.isFetching,
						"data-organize-example": "",
						className: "text-caption-1-regular text-text-secondary",
						children: [Y("cleanup:organize.examplePath"), /* @__PURE__ */ (0, Q.jsx)("code", {
							className: "wrap-anywhere",
							children: D.data?.example || D.data?.error || (D.isError ? G(D.error) : Y("cleanup:organize.previewLoading"))
						})]
					}),
					n?.placeholders?.length ? /* @__PURE__ */ (0, Q.jsxs)("div", {
						className: "flex flex-col gap-2",
						role: "group",
						"aria-label": Y("cleanup:organize.insertParameter"),
						children: [/* @__PURE__ */ (0, Q.jsxs)("p", {
							className: "text-caption-1-regular text-text-secondary",
							"aria-live": "polite",
							children: [/* @__PURE__ */ (0, Q.jsx)("strong", {
								className: "text-caption-1-semibold text-text-primary",
								children: Y("cleanup:organize.insertParameter")
							}), Y("cleanup:organize.insertTarget", { target: Y(O === "file" ? "cleanup:organize.fileTemplate" : "cleanup:organize.dirTemplate") })]
						}), /* @__PURE__ */ (0, Q.jsx)("div", {
							className: "flex flex-wrap gap-1",
							children: n.placeholders.map((e) => {
								let t = Kt(`labels.organizeTemplates.placeholder.${e.key}`, e.label);
								return /* @__PURE__ */ (0, Q.jsx)(i, {
									variant: "ghost",
									size: "small",
									"aria-label": `${t} {${e.key}}`,
									onClick: () => ue(e.key),
									children: /* @__PURE__ */ (0, Q.jsxs)("span", {
										className: "inline-flex flex-wrap items-center gap-x-1.5",
										children: [/* @__PURE__ */ (0, Q.jsx)("code", { children: `{${e.key}}` }), /* @__PURE__ */ (0, Q.jsx)("span", {
											className: "text-text-secondary",
											children: t
										})]
									})
								}, e.key);
							})
						})]
					}) : null,
					/* @__PURE__ */ (0, Q.jsx)("p", {
						className: "text-caption-1-regular text-text-secondary",
						children: ie
					})
				]
			}),
			/* @__PURE__ */ (0, Q.jsx)("div", {
				"aria-live": "polite",
				className: "mt-3 flex flex-col gap-2 empty:hidden",
				children: V
			})
		]
	});
}
// src/react/data-cleanup/orphan-records-card.tsx
var Nn = J("play"), Pn = Object.fromEntries([
	...fe,
	["rating", Y("catalog:shared.rating")],
	["play_count", Y("catalog:catalogList.plays")],
	["last_played", Y("catalog:catalogList.lastWatched")],
	["o_count", Y("catalog:catalogList.climaxCount")]
]), Fn = () => q.invalidateQueries({
	queryKey: se,
	exact: !0
});
function In(e, t) {
	return Je({
		title: Y("cleanup:orphans.deleteRecord"),
		holdToConfirm: !0,
		body: zt(e.records) ? Y("cleanup:orphans.deleteBodyWithActivity", {
			name: e.name,
			records: zt(e.records)
		}) : Y("cleanup:orphans.deleteBody", { name: e.name }),
		confirmLabel: Y("cleanup:orphans.deleteRecord"),
		danger: !0,
		onConfirm: t
	});
}
async function Ln(e, t) {
	t((await Rt(e.id)).blocked.length ? Y("cleanup:orphans.fileRestored", { name: e.name }) : Y("cleanup:orphans.recordDeleted", { name: e.name })), Fn();
}
function Rn({ item: e, toast: t }) {
	let [n, r] = (0, Z.useState)(e.candidates[0]?.id ?? null), a = an({
		mutationFn: () => Ve(e.id, Number(n)),
		onSuccess: () => {
			let r = e.candidates.find((e) => e.id === n);
			t(Y("cleanup:orphans.attached", {
				name: e.name,
				target: r?.name ?? Y("cleanup:orphans.selectedFile")
			})), Fn();
		},
		onError: (e) => t(G(e))
	}), o = an({ mutationFn: () => Ln(e, t) }), s = () => {
		In(e, () => o.mutateAsync());
	}, c = a.isPending || o.isPending;
	return /* @__PURE__ */ (0, Q.jsxs)("span", {
		className: "flex min-w-0 flex-wrap items-center gap-2",
		children: [
			/* @__PURE__ */ (0, Q.jsx)(i, {
				variant: "secondary",
				size: "small",
				...W(c),
				onClick: s,
				children: Y("cleanup:orphans.deleteRecord")
			}),
			e.candidates.length ? /* @__PURE__ */ (0, Q.jsx)(be, {
				"data-orphan-target": "",
				"aria-label": Y("cleanup:orphans.targetLabel", { name: e.name }),
				prefix: Y("cleanup:orphans.targetPrefix"),
				className: "w-52",
				selectedKey: n,
				onSelectionChange: (e) => {
					e !== null && r(Number(e));
				},
				children: e.candidates.map((e) => /* @__PURE__ */ (0, Q.jsx)(Se, {
					id: e.id,
					textValue: Ue(e),
					children: Ue(e)
				}, e.id))
			}) : null,
			e.candidates.length ? /* @__PURE__ */ (0, Q.jsx)(i, {
				variant: "primary",
				size: "small",
				disabled: n === null,
				...W(c),
				onClick: () => a.mutate(),
				children: Y("cleanup:orphans.moveActivity")
			}) : null
		]
	});
}
function zn({ item: e }) {
	return /* @__PURE__ */ (0, Q.jsxs)("span", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, Q.jsxs)("span", {
			className: "relative inline-grid aspect-16/10 w-24 flex-none place-items-center max-cleanup-tight:hidden overflow-hidden rounded-lg border border-separator-border bg-media-placeholder text-text-tertiary",
			children: [/* @__PURE__ */ (0, Q.jsx)(Nn, {
				"aria-hidden": !0,
				className: "size-5"
			}), e.has_thumb ? /* @__PURE__ */ (0, Q.jsx)(C, {
				src: `/thumb?id=${e.id}&c=4`,
				alt: "",
				loading: "lazy",
				className: "absolute inset-0 size-full object-contain"
			}) : null]
		}), /* @__PURE__ */ (0, Q.jsxs)("span", {
			className: "flex min-w-0 flex-1 flex-col gap-0.5",
			children: [/* @__PURE__ */ (0, Q.jsx)("span", {
				title: e.name,
				className: "truncate text-body-regular text-text-primary",
				children: e.name
			}), /* @__PURE__ */ (0, Q.jsxs)("small", {
				className: "flex min-w-0 items-center gap-1.5 text-caption-1-regular text-text-secondary",
				children: [
					e.code ? /* @__PURE__ */ (0, Q.jsx)("span", {
						className: "shrink-0",
						children: e.code
					}) : null,
					e.code && e.location ? /* @__PURE__ */ (0, Q.jsx)("span", {
						"aria-hidden": "true",
						children: "·"
					}) : null,
					e.location ? /* @__PURE__ */ (0, Q.jsx)(Te, {
						source: e.location,
						label: j[e.location] || e.location
					}) : null
				]
			})]
		})]
	});
}
function Bn({ toast: e }) {
	let [t, n] = (0, Z.useState)([]), r = X({
		queryKey: se,
		queryFn: ({ signal: e }) => mt(e)
	}), i = r.data?.items ?? [], a = { receipt: e }, o = (t) => {
		let n = [{
			id: "delete",
			label: Y("cleanup:orphans.deleteRecord"),
			icon: _,
			danger: !0,
			run: () => {
				In(t, () => Ln(t, e));
			}
		}];
		return t.candidates.length && n.unshift({
			id: "target",
			label: Y("cleanup:orphans.targetLabel", { name: t.name }),
			icon: Dt,
			run: (e) => {
				e.querySelector("[data-orphan-target] button")?.click();
			}
		}), n;
	}, s = (e) => {
		let t = null;
		return {
			key: "purge",
			label: Y("cleanup:orphans.deleteSelectedCount", { count: e }),
			reversal: "irreversible",
			danger: !0,
			holdToConfirm: !0,
			confirm: (e) => ({
				title: Y("cleanup:orphans.deleteSelectedTitle"),
				danger: !0,
				body: Y("cleanup:orphans.deleteSelectedBody", { count: e.length }),
				items: e.map((e) => e.name)
			}),
			run: async (e) => {
				t = await Rt(e.map((e) => e.id));
			},
			receipt: () => t ? Y("cleanup:orphans.purged", { count: t.purged }) + (t.blocked.length ? Y("cleanup:orphans.purgedBlocked", { count: t.blocked.length }) : "") : ""
		};
	}, c = [
		{
			id: "item",
			label: Y("cleanup:shared.video"),
			width: 480,
			min: 320,
			value: (e) => e.name,
			render: (e) => /* @__PURE__ */ (0, Q.jsx)(zn, { item: e })
		},
		{
			id: "records",
			label: Y("cleanup:orphans.columnActivity"),
			width: 176,
			min: 144,
			value: (e) => zt(e.records),
			filter: {
				values: (e) => Object.keys(e.records).filter((t) => e.records[t]),
				option: (e) => ({ label: Pn[e] || e })
			},
			render: (e) => /* @__PURE__ */ (0, Q.jsx)("span", {
				className: "block min-w-0 whitespace-normal wrap-anywhere",
				children: zt(e.records) || Y("cleanup:shared.none")
			})
		},
		{
			id: "target",
			label: Y("cleanup:shared.actions"),
			width: i.some((e) => e.candidates.length) ? 360 : 128,
			min: 128,
			value: (e) => e.candidates.length,
			render: (t) => /* @__PURE__ */ (0, Q.jsx)(Rn, {
				item: t,
				toast: e
			})
		}
	];
	return /* @__PURE__ */ (0, Q.jsx)("section", {
		id: "orphan-records",
		"aria-labelledby": "orphan-records-title",
		className: "flex scroll-mt-20 flex-col gap-4",
		children: r.isError ? /* @__PURE__ */ (0, Q.jsxs)(y, {
			layout: "stack",
			labelledBy: "orphan-records-title",
			children: [/* @__PURE__ */ (0, Q.jsx)(b, {
				id: "orphan-records-title",
				children: Y("cleanup:tools.orphanRecords")
			}), /* @__PURE__ */ (0, Q.jsx)(B, {
				titleKey: "cleanup:orphans.loadFailed",
				query: r
			})]
		}) : /* @__PURE__ */ (0, Q.jsx)(g, {
			preferenceId: "orphan-records",
			label: Y("cleanup:orphans.tableLabel"),
			items: i,
			columns: c,
			contextOperations: o,
			title: Y("cleanup:tools.orphanRecords"),
			titleId: "orphan-records-title",
			unit: Y("cleanup:orphans.unit"),
			description: ce,
			rowId: (e) => String(e.id),
			rowLabel: (e) => e.name,
			searchText: (e) => [
				e.name,
				e.code,
				...e.candidates.map((e) => e.name)
			].join(" "),
			selected: t,
			onSelected: n,
			actions: (e) => [{
				items: e,
				host: a,
				action: s(e.length),
				done: () => {
					n([]), Fn();
				}
			}]
		})
	});
}
// src/react/data-cleanup/performer-delete-card.tsx
function Vn({ person: e }) {
	let t = Qe("performer", e.k, e.entity_id);
	return /* @__PURE__ */ (0, Q.jsxs)("a", {
		href: et("performer", e.k, e.entity_id),
		title: t,
		className: "flex min-w-0 items-center gap-3 text-text-primary",
		children: [/* @__PURE__ */ (0, Q.jsx)("span", {
			"aria-hidden": !0,
			className: Ye("relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium", O),
			dangerouslySetInnerHTML: { __html: `<span>${tt(xt(t))}</span>` + $e({
				kind: "performer",
				id: e.entity_id,
				hasImage: e.has_image,
				version: e.image_version,
				focus: e.avatar_focus,
				thumb: !0
			}) }
		}), /* @__PURE__ */ (0, Q.jsx)("span", {
			className: "min-w-0 wrap-anywhere",
			children: t
		})]
	});
}
function Hn(e, t, n) {
	let r = (e) => e.slice(0, 5).join(Y("cleanup:shared.listSeparator")), i = e.length > 5 ? Y("cleanup:performerDelete.moreNames", {
		names: r(e),
		total: e.length
	}) : r(e), a = t.length > 5 ? Y("cleanup:performerDelete.moreExamples", {
		examples: r(t),
		total: t.length
	}) : r(t);
	return [
		Y("cleanup:performerDelete.bodyScope", {
			names: i,
			count: n.total,
			size: St(n.bytes)
		}),
		Y("cleanup:performerDelete.bodyWarning"),
		...n.shared ? [Y("cleanup:performerDelete.sharedFiles", { count: n.shared })] : [],
		Y("cleanup:performerDelete.bodyExamples", { examples: a })
	].join(Y("cleanup:shared.sentenceGap"));
}
function Un({ toast: e }) {
	rn();
	let n = X({
		queryKey: le,
		queryFn: ({ signal: e }) => nt(e)
	}), [r, a] = (0, Z.useState)([]), [o, s] = (0, Z.useState)(""), [c, l] = (0, Z.useState)(null), [u, d] = (0, Z.useState)(""), p = {
		receipt: e,
		failure: (e) => d(G(e))
	}, m = (0, Z.useMemo)(() => [
		{
			id: "name",
			label: Y("cleanup:shared.actress"),
			width: 280,
			min: 160,
			value: (e) => e.k,
			filter: {
				values: (e) => e.k,
				option: (e, t) => ({
					label: Qe("performer", e, t?.entity_id),
					searchTerms: t?.aliases,
					leading: t && /* @__PURE__ */ (0, Q.jsx)(f, { person: {
						...t,
						id: t.entity_id,
						name: e
					} })
				})
			},
			render: (e) => /* @__PURE__ */ (0, Q.jsx)(Vn, { person: e })
		},
		{
			id: "works",
			label: Y("cleanup:shared.videos"),
			width: 104,
			min: 80,
			value: (e) => e.n,
			filter: {
				range: "count",
				value: (e) => e.n
			},
			render: (e) => Y("cleanup:performerDelete.videoCount", { count: e.n })
		},
		{
			id: "files",
			label: Y("cleanup:shared.files"),
			width: 104,
			min: 80,
			value: (e) => e.file_count,
			filter: {
				range: "count",
				value: (e) => e.file_count
			},
			render: (e) => Y("cleanup:performerDelete.fileCount", { count: e.file_count })
		},
		{
			id: "bytes",
			label: Y("cleanup:performerDelete.columnSize"),
			width: 136,
			min: 104,
			value: (e) => e.bytes,
			filter: {
				range: "size",
				value: (e) => e.bytes
			},
			render: (e) => St(e.bytes)
		}
	], []), h = o.toLocaleLowerCase(), v = (n.data?.items || []).filter((e) => !h || [
		e.k,
		Qe("performer", e.k, e.entity_id),
		...e.aliases
	].some((e) => e.toLocaleLowerCase().includes(h))), x = () => {
		let e = null, t = null;
		return {
			key: "performer-delete",
			label: Y("cleanup:performerDelete.deleteSelected"),
			reversal: "irreversible",
			danger: !0,
			holdToConfirm: !0,
			confirm: async (t) => {
				d("");
				let n = await rt(t.map((e) => e.entity_id));
				if (!n.total) throw Error(Y("cleanup:performerDelete.nothingToDelete"));
				e = n;
				let r = n.performers.map((e) => Qe("performer", e.name, e.id)), i = [...new Set(n.items.map((e) => e.code || e.name || `#${e.id}`))];
				return {
					title: Y("cleanup:performerDelete.confirmTitle"),
					confirmLabel: Y("cleanup:performerDelete.confirm"),
					danger: !0,
					body: Hn(r, i, n)
				};
			},
			run: async () => {
				t = await Ze(e), l(t), await Promise.all([q.invalidateQueries({
					queryKey: le,
					exact: !0
				}), q.invalidateQueries({
					queryKey: ke,
					exact: !0
				})]);
			},
			receipt: () => t ? Y("cleanup:performerDelete.purged", { count: t.purged }) + (t.blocked.length ? Y("cleanup:performerDelete.doneBlocked", { count: t.blocked.length }) : "") : ""
		};
	}, S = c ? [
		...c.blocked.map((e) => ({
			path: e.path,
			reason: Kt(e.reason_code ?? "", e.reason, e.reason_params)
		})),
		...c.cleanup_pending,
		...c.cache_blocked.map((e) => ({
			path: e.name,
			reason: e.reason
		}))
	] : [];
	return /* @__PURE__ */ (0, Q.jsxs)("section", {
		id: "batch-delete",
		className: "flex min-w-0 scroll-mt-20 flex-col gap-3",
		"aria-label": Y("cleanup:tools.bulkDelete"),
		children: [
			n.isPending ? /* @__PURE__ */ (0, Q.jsx)("div", { dangerouslySetInnerHTML: { __html: Ke("batch-delete") } }) : n.isError ? /* @__PURE__ */ (0, Q.jsxs)(y, {
				layout: "stack",
				labelledBy: "batch-delete-title",
				children: [/* @__PURE__ */ (0, Q.jsx)(b, {
					id: "batch-delete-title",
					children: Y("cleanup:tools.bulkDelete")
				}), /* @__PURE__ */ (0, Q.jsx)(R, {
					tone: "error",
					title: Y("cleanup:performerDelete.loadFailed"),
					action: /* @__PURE__ */ (0, Q.jsx)(i, {
						variant: "secondary",
						size: "small",
						onClick: () => void n.refetch(),
						children: Y("cleanup:shared.retry")
					}),
					children: G(n.error)
				})]
			}) : /* @__PURE__ */ (0, Q.jsx)(g, {
				preferenceId: "performer-delete",
				label: Y("cleanup:performerDelete.tableLabel"),
				title: Y("cleanup:tools.bulkDelete"),
				titleId: "batch-delete-title",
				unit: Y("cleanup:performerDelete.unit"),
				description: t,
				items: v,
				columns: m,
				rowId: (e) => String(e.entity_id),
				rowLabel: (e) => Qe("performer", e.k, e.entity_id),
				selected: r,
				onSelected: a,
				toolbarActions: /* @__PURE__ */ (0, Q.jsx)(w, {
					label: Y("cleanup:performerDelete.search"),
					value: o,
					onQuery: (e) => {
						s(e), a([]);
					}
				}),
				actions: (e, t) => [{
					action: x(),
					items: e,
					host: p,
					done: t,
					rowAction: {
						label: Y("cleanup:performerDelete.deleteVideosForRow"),
						icon: _
					}
				}]
			}),
			u ? /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: "error",
				title: Y("cleanup:performerDelete.planFailed"),
				children: u
			}) : null,
			c ? /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: S.length ? "warning" : "info",
				title: Y("cleanup:performerDelete.purged", { count: c.purged }),
				extra: S.length ? /* @__PURE__ */ (0, Q.jsx)("div", {
					className: "flex flex-col gap-2 text-body-2-regular wrap-anywhere",
					children: S.slice(0, 5).map((e, t) => /* @__PURE__ */ (0, Q.jsx)("p", { children: Y("shell:format.withNote", {
						text: e.path,
						note: e.reason
					}) }, t))
				}) : null,
				children: S.length ? Y("cleanup:performerDelete.partialFailure", {
					count: c.blocked.length,
					quarantined: c.cleanup_pending.length,
					cacheFiles: c.cache_blocked.length
				}) : Y("cleanup:performerDelete.done")
			}) : null
		]
	});
}
// src/react/data-cleanup/resource-sync-card.tsx
var Wn = J("git-compare"), Gn = J("rotate-cw"), Kn = Y("cleanup:resourceSync.cleanUpDead"), qn = "px-6 py-3", Jn = "inline-grid w-full grid-flow-col auto-cols-fr gap-4 max-plain-stat-pair:grid-flow-row max-plain-stat-pair:grid-cols-2 max-plain-stat-single:grid-cols-1", Yn = (e) => Number(e || 0).toLocaleString();
function Xn({ scan: e, partial: t = !1 }) {
	let n = e.cache ?? {
		files: 0,
		bytes: 0
	};
	return /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)("div", {
		className: Jn,
		children: (e.sources ?? []).map((e) => {
			let t = e.online ? "cleanup:resourceSync.online" : "cleanup:resourceSync.offline";
			return /* @__PURE__ */ (0, Q.jsxs)(dn, {
				label: _e[e.location] || Y("cleanup:resourceSync.storageFallback"),
				icon: () => /* @__PURE__ */ (0, Q.jsx)(Ee, { mark: re[e.location] ?? "database" }),
				figure: e.online ? Y("cleanup:resourceSync.missingCount", { count: Number(e.missing || 0) }) : "—",
				meta: e.online ? qt(e) : Y("cleanup:resourceSync.skipped", { summary: qt(e) }),
				children: [/* @__PURE__ */ (0, Q.jsx)("div", {
					className: "absolute end-4 top-4",
					children: /* @__PURE__ */ (0, Q.jsx)(mn, {
						online: e.online,
						children: /* @__PURE__ */ (0, Q.jsx)("span", {
							"data-copy-key": t.replace(":", "."),
							children: Y(t)
						})
					})
				}), e.online && e.unreadable > 0 && /* @__PURE__ */ (0, Q.jsx)("div", {
					"data-snapshot-status": "",
					children: /* @__PURE__ */ (0, Q.jsxs)(Oe, {
						tone: "warning",
						children: [
							Yn(e.unreadable),
							" ",
							Y("cleanup:resourceSync.unreadableDirs")
						]
					})
				})]
			}, e.location);
		})
	}), !t && /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: Jn,
		children: [
			/* @__PURE__ */ (0, Q.jsx)(dn, {
				icon: ne,
				accent: 0,
				label: Y("cleanup:resourceSync.toPurge"),
				figure: Y("cleanup:resourceSync.purgeCount", { count: Number(Lt(e) || 0) }),
				meta: Y("cleanup:resourceSync.purgeHint")
			}),
			/* @__PURE__ */ (0, Q.jsx)(dn, {
				icon: Me,
				accent: 1,
				label: Y("cleanup:resourceSync.toVanish"),
				figure: Y("cleanup:resourceSync.vanishCount", { count: Number(e.vanish || 0) }),
				meta: Y("cleanup:resourceSync.vanishHint")
			}),
			/* @__PURE__ */ (0, Q.jsx)(dn, {
				icon: Tt,
				accent: 2,
				label: Y("cleanup:resourceSync.emptyDirs"),
				figure: Y("cleanup:resourceSync.emptyDirCount", { count: Number(e.empty || 0) }),
				meta: Y("cleanup:resourceSync.emptyDirsHint")
			}),
			/* @__PURE__ */ (0, Q.jsx)(dn, {
				icon: Ne,
				accent: 3,
				label: Y("cleanup:resourceSync.cache"),
				figure: Y("cleanup:resourceSync.cacheCount", { count: Number(n.files || 0) }),
				meta: n.files ? St(n.bytes) : ""
			})
		]
	})] });
}
function Zn({ toast: t, writeAccess: n }) {
	let r = nn({
		queryKey: H,
		queryFn: ({ signal: e }) => _t(e),
		start: Qt,
		onFinish: (e) => {
			if (q.invalidateQueries({
				queryKey: ke,
				exact: !0
			}), q.invalidateQueries({
				queryKey: me,
				exact: !0
			}), e.status !== "complete") return;
			let { done: n, left: r } = Re(e);
			r ? t(Y("cleanup:resourceSync.applyLeftovers", {
				done: Yn(n),
				count: Number(r || 0)
			}), { warning: !0 }) : t(Y("cleanup:resourceSync.cleaned"));
		}
	}), o = nn({
		queryKey: me,
		queryFn: ({ signal: e }) => vt(e),
		start: $t,
		onStarted: () => r.dismiss()
	}), s = o.start.isPending ? void 0 : o.job, c = o.running || o.start.isPending, l = r.running || r.start.isPending, u = !!o.job && !!r.job, d = u && n?.readOnly === !1, f = s?.status === "complete" || s?.status === "failed", p = Y(c ? "cleanup:resourceSync.scanning" : f ? "cleanup:resourceSync.scanAgain" : "cleanup:resourceSync.checkFiles"), m = (e) => void Je({
		holdToConfirm: !0,
		title: Kn,
		body: Le(e),
		confirmLabel: Kn,
		danger: !0,
		onConfirm: () => r.start.mutateAsync(e.scan_id || "")
	}), h = o.start.isPending || o.start.isError ? null : r.outcome, g = (e) => {
		let t = Re(e).left > 0;
		return /* @__PURE__ */ (0, Q.jsx)(R, {
			tone: t ? "warning" : "success",
			title: Y(t ? "cleanup:shared.partiallyCompleted" : "cleanup:resourceSync.cleanupResult"),
			children: Be(e, St)
		});
	}, _ = null, v = null;
	if (h?.status === "failed") v = /* @__PURE__ */ (0, Q.jsx)(R, {
		tone: "error",
		title: Y("cleanup:resourceSync.cleanupIncomplete"),
		action: /* @__PURE__ */ (0, Q.jsx)(a, {
			href: "/tasks",
			size: "small",
			variant: "secondary",
			children: /* @__PURE__ */ (0, Q.jsx)("span", {
				"data-copy-key": "shell.routeTitle.tasks",
				children: Y("shell:routeTitle.tasks")
			})
		}),
		children: K(h, "error") || Y("cleanup:shared.checkTaskLogFiles")
	});
	else if (h) v = g(h);
	else if (r.running) _ = /* @__PURE__ */ (0, Q.jsx)(Ae, {
		embedded: !0,
		kind: Fe("resource-apply"),
		label: K(r.job) || Y("cleanup:resourceSync.applying")
	});
	else if (o.start.isError) v = /* @__PURE__ */ (0, Q.jsx)(R, {
		tone: "error",
		title: Y("cleanup:resourceSync.scanFailed"),
		children: G(o.start.error)
	});
	else if (o.query.isError && s) v = /* @__PURE__ */ (0, Q.jsx)(B, {
		titleKey: "cleanup:resourceSync.scanStatusUnavailable",
		query: o.query,
		className: qn
	});
	else if (s?.status === "running") {
		let t = Gt(s);
		_ = /* @__PURE__ */ (0, Q.jsx)(Ae, {
			embedded: !0,
			kind: Fe("resource-scan"),
			label: t,
			labelContent: s.total_sources ? /* @__PURE__ */ (0, Q.jsx)(e, { value: t }) : t,
			value: s.completed_sources,
			total: s.total_sources
		}), s.sources?.length && (v = /* @__PURE__ */ (0, Q.jsx)(Xn, {
			scan: s,
			partial: !0
		}));
	} else if (s?.status === "failed") v = /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [s.sources?.length ? /* @__PURE__ */ (0, Q.jsx)(Xn, {
		scan: s,
		partial: !0
	}) : null, /* @__PURE__ */ (0, Q.jsx)(R, {
		tone: "error",
		title: Y("cleanup:resourceSync.scanFailed"),
		children: K(s, "error") || Y("cleanup:resourceSync.backgroundScanFailed")
	})] });
	else if (s?.status === "complete" && s.applied) v = r.job?.status === "complete" ? g(r.job) : /* @__PURE__ */ (0, Q.jsx)(R, {
		tone: "neutral",
		title: Y("cleanup:resourceSync.cleanupResult"),
		children: Y("cleanup:resourceSync.alreadyCleaned")
	});
	else if (s?.status === "complete") {
		let e = Ct(s);
		v = /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(Xn, { scan: s }), e ? /* @__PURE__ */ (0, Q.jsx)(R, {
			tone: "neutral",
			title: Y("cleanup:resourceSync.toClean"),
			action: /* @__PURE__ */ (0, Q.jsx)(i, {
				variant: "secondary",
				disabled: !d,
				...W(l),
				onClick: () => {
					d && m(s);
				},
				children: l ? Y("cleanup:resourceSync.applyingButton") : Kn
			}),
			children: ze(s)
		}) : /* @__PURE__ */ (0, Q.jsx)("p", {
			className: "mr-auto text-body-regular text-notification-success-foreground",
			children: Y("cleanup:resourceSync.nothingToClean")
		})] });
	}
	return r.start.isError && !h && (v = /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [v, /* @__PURE__ */ (0, Q.jsx)(R, {
		tone: "error",
		title: Y("cleanup:resourceSync.cleanupFailed"),
		children: G(r.start.error)
	})] })), /* @__PURE__ */ (0, Q.jsxs)("section", {
		id: "resource-sync",
		"aria-labelledby": "resource-sync-title",
		className: "flex scroll-mt-20 flex-col gap-4",
		children: [
			n?.readOnly ? /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: "warning",
				action: n.writerUrl ? /* @__PURE__ */ (0, Q.jsx)(a, {
					variant: "secondary",
					size: "small",
					href: n.writerUrl,
					children: /* @__PURE__ */ (0, Q.jsx)("span", {
						"data-copy-key": "cleanup.resourceSync.goToPrimary",
						children: Y("cleanup:resourceSync.goToPrimary")
					})
				}) : void 0,
				children: n.readOnlyMessage
			}) : null,
			/* @__PURE__ */ (0, Q.jsxs)(y, {
				layout: "split",
				labelledBy: "resource-sync-title",
				footer: /* @__PURE__ */ (0, Q.jsx)(i, {
					"data-resource-scan": !0,
					leadingIcon: f && !c ? Gn : Wn,
					disabled: !u,
					...W(c),
					onClick: () => {
						u && !c && o.start.mutate();
					},
					children: p
				}),
				children: [
					/* @__PURE__ */ (0, Q.jsx)(b, {
						id: "resource-sync-title",
						gap: "small",
						children: Y("cleanup:tools.resourceSync")
					}),
					/* @__PURE__ */ (0, Q.jsx)("p", {
						className: "max-w-190 text-body-2-regular text-text-secondary",
						children: he
					}),
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						"aria-live": "polite",
						className: "mt-4 flex flex-col gap-2 empty:hidden",
						children: [o.query.isPending || r.query.isPending ? /* @__PURE__ */ (0, Q.jsx)("div", {
							role: "status",
							"aria-label": Y("cleanup:resourceSync.statusLoading"),
							"data-skeleton": "",
							className: "skeleton-sheen h-6 rounded-md"
						}) : null, _]
					})
				]
			}),
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				"aria-live": "polite",
				className: "flex flex-col gap-4 empty:hidden",
				children: [
					!o.job && o.query.isError ? /* @__PURE__ */ (0, Q.jsx)(B, {
						titleKey: "cleanup:resourceSync.scanStatusUnavailable",
						query: o.query,
						className: qn
					}) : null,
					r.query.isError ? /* @__PURE__ */ (0, Q.jsx)(B, {
						titleKey: "cleanup:resourceSync.applyStatusUnavailable",
						query: r.query,
						className: qn
					}) : null,
					v
				]
			})
		]
	});
}
// src/react/data-cleanup/western-scrape-card.tsx
var Qn = ["western-scrape"], $n = (e) => Ie("/api/western-scrape", e), $ = (e) => Number(e || 0).toLocaleString();
function er({ toast: e }) {
	let t = X({
		queryKey: Qn,
		queryFn: ({ signal: e }) => $n(e),
		refetchInterval: (e) => e.state.data?.job.status === "running" && 2e3
	}), [n, r] = (0, Z.useState)(""), [a, o] = (0, Z.useState)(!1), [s, c] = (0, Z.useState)(""), l = async (t, n) => {
		o(!0), c("");
		try {
			let r = await U("/api/western-scrape", t);
			return q.setQueryData(Qn, r), n && e(n), !0;
		} catch (e) {
			return c(G(e)), !1;
		} finally {
			o(!1);
		}
	}, u = t.data, d = u?.job, f = d?.status === "running";
	return /* @__PURE__ */ (0, Q.jsxs)(y, {
		layout: "stack",
		labelledBy: "western-scrape-title",
		children: [
			/* @__PURE__ */ (0, Q.jsx)(b, {
				id: "western-scrape-title",
				children: "欧美资料刮削"
			}),
			/* @__PURE__ */ (0, Q.jsxs)("p", {
				className: "text-body-regular text-text-secondary",
				children: [
					"为没有番号、文件名像欧美片（如 ",
					/* @__PURE__ */ (0, Q.jsx)("code", { children: "Vixen.24.05.07.Name.XXX" }),
					"、",
					/* @__PURE__ */ (0, Q.jsx)("code", { children: "site-name-scene" }),
					"）或产地是欧美的视频， 向 ThePornDB 查询标题、厂牌、发行日、演员、标签和封面。先按文件指纹查，查不到再按文件名查， 只有厂牌、日期或演员能对上才采用。不会覆盖你手动编辑过的字段；已有封面保留。"
				]
			}),
			t.isError ? /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: "error",
				title: "读取状态失败",
				children: G(t.error)
			}) : null,
			u ? /* @__PURE__ */ (0, Q.jsx)("p", {
				className: "text-body-regular text-text-primary",
				children: `待处理范围：${$(u.candidates)} 部 · 已匹配 ${$(u.done.matched)} · 没找到 ${$(u.done.missing)}` + (u.done.error ? ` · 出错 ${$(u.done.error)}` : "") + (u.done.no_cover ? ` · 已匹配但缺封面 ${$(u.done.no_cover)}（点开始刮削会补）` : "")
			}) : null,
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, Q.jsx)(T, {
						type: "password",
						label: u?.configured ? "ThePornDB API Token（已保存，填新的可替换）" : "ThePornDB API Token",
						autoComplete: "off",
						value: n,
						onChange: r
					}),
					/* @__PURE__ */ (0, Q.jsx)("p", {
						className: "text-caption-1-regular text-text-secondary",
						children: "在 theporndb.net 免费注册后，从个人设置的 API Tokens 里复制。Token 只保存在本机 Peach 数据目录的 secrets 里。"
					}),
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, Q.jsx)(i, {
							size: "small",
							variant: "secondary",
							disabled: a || !n.trim(),
							onClick: () => void l({
								action: "token",
								token: n
							}, "Token 已验证并保存").then((e) => {
								e && r("");
							}),
							children: "验证并保存 Token"
						}), u?.configured ? /* @__PURE__ */ (0, Q.jsx)(i, {
							size: "small",
							variant: "ghost",
							disabled: a || f,
							onClick: () => void l({
								action: "token",
								token: ""
							}, "已删除 Token"),
							children: "删除 Token"
						}) : null]
					})
				]
			}),
			/* @__PURE__ */ (0, Q.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: f ? /* @__PURE__ */ (0, Q.jsx)(i, {
					size: "small",
					variant: "secondary",
					disabled: a,
					onClick: () => void l({ action: "cancel" }, "正在停止"),
					children: "停止"
				}) : /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(i, {
					size: "small",
					variant: "primary",
					disabled: a || !u?.configured,
					onClick: () => void l({ action: "start" }, "已开始欧美资料刮削"),
					children: "开始刮削"
				}), /* @__PURE__ */ (0, Q.jsx)(i, {
					size: "small",
					variant: "secondary",
					disabled: a || !u?.configured || !u?.done.missing,
					onClick: () => void l({
						action: "start",
						retry_missing: !0
					}, "已开始重新查没找到的作品"),
					children: "重新查没找到的"
				})] })
			}),
			d && d.status !== "idle" ? /* @__PURE__ */ (0, Q.jsxs)(R, {
				tone: d.status === "failed" ? "error" : d.status === "running" ? "info" : "success",
				title: {
					running: "正在刮削",
					succeeded: "这一轮已完成",
					failed: "这一轮中断了",
					cancelled: "已停止",
					idle: ""
				}[d.status],
				children: [
					d.status !== "running" && !d.total ? "没有新的需要查的作品，也没有要补的封面。" : `进度 ${$(d.checked)} / ${$(d.total)} · 匹配 ${$(d.matched)} · 没找到 ${$(d.missing)} · 封面 ${$(d.covers)}` + (d.failed ? ` · 出错 ${$(d.failed)}` : "") + (d.cover_failed ? ` · 封面失败 ${$(d.cover_failed)}` : ""),
					d.cover_error ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)("br", {}), `最近一次封面失败：${d.cover_error}`] }) : null,
					d.current ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)("br", {}), `当前：${d.current}`] }) : null,
					d.error ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)("br", {}), d.error] }) : null
				]
			}) : null,
			s ? /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: "error",
				title: "操作失败",
				children: s
			}) : null
		]
	});
}
// src/react/data-cleanup/jasna-card.tsx
var tr = {
	basicvsrpp: "BasicVSR++（免费，快）",
	"ltx-basic": "LTX 基础（需支持者许可）",
	ltx: "LTX 标准（需支持者许可，慢）",
	"ltx-4step": "LTX 较好（需支持者许可，更慢）",
	"ltx-8step": "LTX 高（需支持者许可，很慢）",
	"ltx-undistilled": "LTX 最高（需支持者许可，极慢）"
}, nr = {
	queued: "排队中",
	running: "处理中",
	succeeded: "完成",
	failed: "失败",
	cancelled: "已取消",
	interrupted: "中断（可重新开始）"
};
function rr({ toast: e }) {
	let t = X({
		queryKey: E,
		queryFn: ({ signal: e }) => at(e),
		refetchInterval: (e) => e.state.data && (e.state.data.queue.length || e.state.data.current.asset_id) ? 3e3 : !1
	}), n = t.data, [r, a] = (0, Z.useState)(""), [o, s] = (0, Z.useState)("basicvsrpp"), [c, l] = (0, Z.useState)(""), [d, f] = (0, Z.useState)(!1), [p, m] = (0, Z.useState)(!1), [h, g] = (0, Z.useState)(""), [_, v] = (0, Z.useState)("");
	(0, Z.useEffect)(() => {
		n && (a(n.config.exe), s(n.config.model), l(n.config.extra), f(!!n.config.trash_original));
	}, [
		n?.config.exe,
		n?.config.model,
		n?.config.extra,
		n?.config.trash_original
	]);
	let x = async (t, n) => {
		m(!0), g("");
		try {
			let r = await U("/api/jasna", t);
			q.setQueryData(E, r), r.version && v(r.version), e(n);
		} catch (e) {
			g(G(e));
		} finally {
			m(!1);
		}
	};
	return /* @__PURE__ */ (0, Q.jsxs)(y, {
		layout: "stack",
		labelledBy: "jasna-title",
		children: [
			/* @__PURE__ */ (0, Q.jsx)(b, {
				id: "jasna-title",
				children: "Jasna 去码"
			}),
			/* @__PURE__ */ (0, Q.jsx)("p", {
				className: "text-body-regular text-text-secondary",
				children: "调用本机安装的 Jasna 修复影片里的马赛克。在影片详情页点「用 Jasna 去码」排队，一次处理一部，进度在任务中心。 成品放在原文件夹，名字是「原文件名-去码.mkv」，原片保留，确认没问题后可在原片详情页永久删除。 需要 NVIDIA GTX 16 / RTX 20 系或更新的显卡；第一次使用会先花 15–60 分钟为显卡准备模型。"
			}),
			t.isError ? /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: "error",
				title: "读取状态失败",
				children: G(t.error)
			}) : null,
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, Q.jsx)(T, {
						label: "Jasna 程序位置",
						placeholder: "D:\\Jasna\\jasna.exe",
						value: r,
						onChange: a
					}),
					/* @__PURE__ */ (0, Q.jsx)("p", {
						className: "text-caption-1-regular text-text-secondary",
						children: "从 Jasna 的 GitHub Releases 下载 Windows 版，解压到路径里没有中文和日文的文件夹，填其中 jasna.exe 的完整路径。"
					}),
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						className: "flex flex-col gap-1",
						children: [/* @__PURE__ */ (0, Q.jsx)(M, { children: "修复模型" }), /* @__PURE__ */ (0, Q.jsx)(xe, {
							"aria-label": "修复模型",
							selectedKey: o,
							onSelectionChange: (e) => s(String(e)),
							children: (n?.models || ["basicvsrpp"]).map((e) => /* @__PURE__ */ (0, Q.jsx)(Ce, {
								id: e,
								children: tr[e] || e
							}, e))
						})]
					}),
					/* @__PURE__ */ (0, Q.jsx)(T, {
						label: "附加参数（可不填）",
						placeholder: "例如 --max-clip-size 60",
						value: c,
						onChange: l
					}),
					/* @__PURE__ */ (0, Q.jsx)(u, {
						isSelected: d,
						onChange: f,
						children: "去码成功后把原片移入回收站（可在回收站还原；成品明显比原片小时保留原片）"
					}),
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, Q.jsx)(i, {
							size: "small",
							variant: "primary",
							disabled: p || !r.trim(),
							onClick: () => void x({
								action: "config",
								exe: r,
								model: o,
								extra: c,
								trash_original: d
							}, "已保存 Jasna 设置"),
							children: "保存"
						}), /* @__PURE__ */ (0, Q.jsx)(i, {
							size: "small",
							variant: "secondary",
							disabled: p || !n?.configured,
							onClick: () => void x({ action: "check" }, "Jasna 可以启动"),
							children: "试启动"
						})]
					}),
					_ ? /* @__PURE__ */ (0, Q.jsx)(R, {
						tone: "success",
						title: "Jasna 可以启动",
						children: _
					}) : null,
					h ? /* @__PURE__ */ (0, Q.jsx)(R, {
						tone: "error",
						title: "操作失败",
						children: h
					}) : null
				]
			}),
			n?.current.asset_id ? /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: "info",
				title: "正在去码",
				children: `进度 ${Math.round(n.current.progress || 0)}%，后面还有 ${n.queue.length} 部排队`
			}) : null,
			n?.jobs.length ? /* @__PURE__ */ (0, Q.jsx)("ul", {
				className: "flex flex-col gap-2 text-body-regular",
				children: n.jobs.map((e) => /* @__PURE__ */ (0, Q.jsxs)("li", {
					className: "flex flex-col",
					children: [
						/* @__PURE__ */ (0, Q.jsx)("span", {
							className: "text-text-primary wrap-anywhere",
							children: `${nr[e.status] || e.status} · ${e.name || e.id}`
						}),
						e.output ? /* @__PURE__ */ (0, Q.jsx)("span", {
							className: "text-caption-1-regular text-text-secondary wrap-anywhere",
							children: `成品：${e.output}`
						}) : null,
						e.error ? /* @__PURE__ */ (0, Q.jsx)("span", {
							className: "text-caption-1-regular text-text-secondary wrap-anywhere",
							children: e.error
						}) : null
					]
				}, e.id))
			}) : null
		]
	});
}
// src/react/data-cleanup/ai-subtitles-card.tsx
var ir = ["ai-subtitles"], ar = {
	"large-v3": "large-v3（最准，推荐）",
	"large-v3-turbo": "large-v3-turbo（更快，略逊）",
	medium: "medium（快，准确度一般）"
}, or = {
	queued: "排队中",
	running: "处理中",
	succeeded: "完成",
	failed: "失败",
	cancelled: "已取消",
	interrupted: "中断（可重新开始）"
};
function sr({ toast: e }) {
	let t = X({
		queryKey: ir,
		queryFn: ({ signal: e }) => Ie("/api/ai-subtitles", e),
		refetchInterval: (e) => e.state.data && (e.state.data.queue.length || e.state.data.current.asset_id) ? 3e3 : !1
	}), n = t.data, [r, a] = (0, Z.useState)(""), [o, s] = (0, Z.useState)("large-v3"), [c, l] = (0, Z.useState)(!0), [d, f] = (0, Z.useState)(!1), [p, m] = (0, Z.useState)(""), [h, g] = (0, Z.useState)(""), [_, v] = (0, Z.useState)(!1), [x, S] = (0, Z.useState)("");
	(0, Z.useEffect)(() => {
		n && (a(n.config.exe), s(n.config.model), l(n.config.vocal), f(n.config.bilingual), m(n.config.extra));
	}, [
		n?.config.exe,
		n?.config.model,
		n?.config.vocal,
		n?.config.bilingual,
		n?.config.extra
	]);
	let C = async (t, n) => {
		v(!0), S("");
		try {
			let r = await U("/api/ai-subtitles", t);
			return q.setQueryData(ir, r), e(n), !0;
		} catch (e) {
			return S(G(e)), !1;
		} finally {
			v(!1);
		}
	};
	return /* @__PURE__ */ (0, Q.jsxs)(y, {
		layout: "stack",
		labelledBy: "ai-subtitles-title",
		children: [
			/* @__PURE__ */ (0, Q.jsx)(b, {
				id: "ai-subtitles-title",
				children: "AI 字幕"
			}),
			/* @__PURE__ */ (0, Q.jsx)("p", {
				className: "text-body-regular text-text-secondary",
				children: "在影片详情页点「生成中文字幕」：先用本机的 Faster-Whisper-XXL 把日语听写成字幕，再交给 DeepSeek 翻成中文。 生成的「原文件名.ja.srt」和「原文件名.zh.srt」放在影片旁边，播放时在字幕菜单里选。一次处理一部，进度在任务中心。"
			}),
			t.isError ? /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: "error",
				title: "读取状态失败",
				children: G(t.error)
			}) : null,
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, Q.jsx)(T, {
						label: "听写程序位置",
						placeholder: "C:\\Users\\你\\Apps\\Faster-Whisper-XXL\\faster-whisper-xxl.exe",
						value: r,
						onChange: a
					}),
					/* @__PURE__ */ (0, Q.jsx)("p", {
						className: "text-caption-1-regular text-text-secondary",
						children: "从 Purfview 的 whisper-standalone-win 的 GitHub Releases 下载 Faster-Whisper-XXL 的 Windows 版，解压后填其中 faster-whisper-xxl.exe 的完整路径。第一次听写会自动下载模型（约 3 GB）。"
					}),
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						className: "flex flex-col gap-1",
						children: [/* @__PURE__ */ (0, Q.jsx)(M, { children: "听写模型" }), /* @__PURE__ */ (0, Q.jsx)(xe, {
							"aria-label": "听写模型",
							selectedKey: o,
							onSelectionChange: (e) => s(String(e)),
							children: (n?.models || ["large-v3"]).map((e) => /* @__PURE__ */ (0, Q.jsx)(Ce, {
								id: e,
								children: ar[e] || e
							}, e))
						})]
					}),
					/* @__PURE__ */ (0, Q.jsx)(u, {
						isSelected: c,
						onChange: l,
						children: "先分离人声再听写（背景音乐和杂音多时更准，稍慢）"
					}),
					/* @__PURE__ */ (0, Q.jsx)(u, {
						isSelected: d,
						onChange: f,
						children: "中日双语字幕（中文在上，日文在下）"
					}),
					/* @__PURE__ */ (0, Q.jsx)(T, {
						label: "附加参数（可不填）",
						placeholder: "例如 --vad_method pyannote_v3",
						value: p,
						onChange: m
					}),
					/* @__PURE__ */ (0, Q.jsx)("div", {
						className: "flex flex-wrap gap-2",
						children: /* @__PURE__ */ (0, Q.jsx)(i, {
							size: "small",
							variant: "primary",
							disabled: _ || !r.trim(),
							onClick: () => void C({
								action: "config",
								exe: r,
								model: o,
								vocal: c,
								bilingual: d,
								extra: p
							}, "已保存字幕设置"),
							children: "保存"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, Q.jsx)(T, {
						type: "password",
						autoComplete: "off",
						value: h,
						onChange: g,
						label: n?.key_saved ? "DeepSeek API Key（已保存，填新的可替换）" : "DeepSeek API Key"
					}),
					/* @__PURE__ */ (0, Q.jsx)("p", {
						className: "text-caption-1-regular text-text-secondary",
						children: "在 platform.deepseek.com 的 API Keys 页面创建。Key 只保存在本机 Peach 数据目录的 secrets 里。"
					}),
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, Q.jsx)(i, {
							size: "small",
							variant: "secondary",
							disabled: _ || !h.trim(),
							onClick: () => void C({
								action: "key",
								key: h
							}, "Key 已验证并保存").then((e) => {
								e && g("");
							}),
							children: "验证并保存 Key"
						}), n?.key_saved ? /* @__PURE__ */ (0, Q.jsx)(i, {
							size: "small",
							variant: "ghost",
							disabled: _,
							onClick: () => void C({
								action: "key",
								key: ""
							}, "已删除 Key"),
							children: "删除 Key"
						}) : null]
					})
				]
			}),
			x ? /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: "error",
				title: "操作失败",
				children: x
			}) : null,
			n?.current.asset_id ? /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: "info",
				title: "正在生成字幕",
				children: `当前步骤：${n.current.stage || "准备"}，后面还有 ${n.queue.length} 部排队`
			}) : null,
			n?.jobs.length ? /* @__PURE__ */ (0, Q.jsx)("ul", {
				className: "flex flex-col gap-2 text-body-regular",
				children: n.jobs.map((e) => /* @__PURE__ */ (0, Q.jsxs)("li", {
					className: "flex flex-col",
					children: [
						/* @__PURE__ */ (0, Q.jsx)("span", {
							className: "text-text-primary wrap-anywhere",
							children: `${or[e.status] || e.status} · ${e.name || e.id}`
						}),
						e.output ? /* @__PURE__ */ (0, Q.jsx)("span", {
							className: "text-caption-1-regular text-text-secondary wrap-anywhere",
							children: `字幕：${e.output}` + (e.lines ? `，${e.lines} 条` : "") + (e.untranslated ? `，${e.untranslated} 条没译成保留日文` : "")
						}) : null,
						e.error ? /* @__PURE__ */ (0, Q.jsx)("span", {
							className: "text-caption-1-regular text-text-secondary wrap-anywhere",
							children: e.error
						}) : null
					]
				}, e.id))
			}) : null
		]
	});
}
// src/react/data-cleanup/short-ads-card.tsx
var cr = ["junk-rules"];
function lr({ toast: e }) {
	let t = X({
		queryKey: cr,
		queryFn: ({ signal: e }) => Ie("/api/junk-rules", e)
	}), n = t.data, [r, o] = (0, Z.useState)(""), [s, c] = (0, Z.useState)(!1), [l, u] = (0, Z.useState)("");
	(0, Z.useEffect)(() => {
		n && o(String(n.short_ad_minutes));
	}, [n?.short_ad_minutes]);
	let d = async () => {
		c(!0), u("");
		try {
			let t = await U("/api/junk-rules", { short_ad_minutes: Number(r) || 0 });
			q.setQueryData(cr, t), await q.invalidateQueries({ queryKey: ["junk-queue"] }), await q.invalidateQueries({ queryKey: ["junk-summary"] }), e(t.short_ad_minutes ? `已保存：短于 ${t.short_ad_minutes} 分钟的视频按广告处理` : "已关闭短视频广告规则");
		} catch (e) {
			u(G(e));
		} finally {
			c(!1);
		}
	};
	return /* @__PURE__ */ (0, Q.jsxs)(y, {
		layout: "stack",
		labelledBy: "short-ads-title",
		children: [
			/* @__PURE__ */ (0, Q.jsx)(b, {
				id: "short-ads-title",
				children: "短视频广告"
			}),
			/* @__PURE__ */ (0, Q.jsx)("p", {
				className: "text-body-regular text-text-secondary",
				children: "时长短于设定分钟数的视频按广告处理：新扫描入库的自动移入回收站，在回收站里可以还原。 文件名自带番号的（可能是预告或没下完的正片）不自动移，只放进「垃圾文件」等你判断。 点过「不是垃圾」、标过喜欢或有字幕的视频不会被移走。填 0 关闭。"
			}),
			t.isError ? /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: "error",
				title: "读取设置失败",
				children: G(t.error)
			}) : null,
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-wrap items-end gap-2",
				children: [/* @__PURE__ */ (0, Q.jsx)(T, {
					label: "短于多少分钟算广告",
					inputMode: "numeric",
					value: r,
					onChange: o,
					placeholder: "例如 5"
				}), /* @__PURE__ */ (0, Q.jsx)(i, {
					size: "small",
					variant: "primary",
					disabled: s || r.trim() === "",
					onClick: () => void d(),
					children: "保存"
				})]
			}),
			l ? /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: "error",
				title: "保存失败",
				children: l
			}) : null,
			n && n.short_ad_minutes > 0 ? /* @__PURE__ */ (0, Q.jsxs)(R, {
				tone: "info",
				title: `库里现在有 ${n.matching.toLocaleString()} 个短于 ${n.short_ad_minutes} 分钟的视频`,
				children: ["已经在库里的不会自己消失：到「垃圾文件」页，它们排在最前面，确认后可以一键全部移入回收站。", /* @__PURE__ */ (0, Q.jsx)("span", {
					className: "mt-2 block",
					children: /* @__PURE__ */ (0, Q.jsx)(a, {
						size: "small",
						href: "/junk-files",
						children: "打开垃圾文件"
					})
				})]
			}) : null
		]
	});
}
// src/react/data-cleanup/folder-performers-card.tsx
function ur({ toast: e }) {
	let [t, n] = (0, Z.useState)(null), [r, a] = (0, Z.useState)(!1), [o, s] = (0, Z.useState)(""), c = async (t) => {
		a(!0), s("");
		try {
			let r = await U("/api/folder-performers", { action: t });
			n(r), r.linked !== void 0 && e(`已按文件名认上 ${r.linked} 部`), r.removed !== void 0 && e(`已撤回 ${r.removed} 条按文件名认的艺人`);
		} catch (e) {
			s(G(e));
		} finally {
			a(!1);
		}
	};
	return /* @__PURE__ */ (0, Q.jsxs)(y, {
		layout: "stack",
		labelledBy: "filename-performers-title",
		children: [
			/* @__PURE__ */ (0, Q.jsx)(b, {
				id: "filename-performers-title",
				children: "按文件名认艺人"
			}),
			/* @__PURE__ */ (0, Q.jsx)("p", {
				className: "text-body-regular text-text-secondary",
				children: "文件名开头写着「艺人名 - 片名」的（如 Tru Kait - ….mp4、Riley Reid, Lana Rhoades - ….mp4）， 只要这位艺人库里已经有，就把还没归属的视频记到她名下。新入库的扫描时自动认；已有的在这里补一遍。 同名的有好几位、或库里还没有这位的不认。"
			}),
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, Q.jsx)(i, {
						size: "small",
						variant: "secondary",
						disabled: r,
						onClick: () => void c("filename-preview"),
						children: "看看能认出多少"
					}),
					/* @__PURE__ */ (0, Q.jsx)(i, {
						size: "small",
						variant: "primary",
						disabled: r || !t?.count,
						onClick: () => void c("filename-apply"),
						children: t ? `全部认上（${t.count} 部）` : "全部认上"
					}),
					/* @__PURE__ */ (0, Q.jsx)(i, {
						size: "small",
						variant: "ghost",
						disabled: r,
						onClick: () => void c("filename-undo"),
						children: "撤回按文件名认的"
					})
				]
			}),
			o ? /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: "error",
				title: "操作失败",
				children: o
			}) : null,
			t?.sample.length ? /* @__PURE__ */ (0, Q.jsx)("ul", {
				className: "flex flex-col gap-1 text-caption-1-regular text-text-secondary",
				children: t.sample.map((e) => /* @__PURE__ */ (0, Q.jsx)("li", {
					className: "wrap-anywhere",
					children: `${e.performers.join("、")} ← ${e.name}`
				}, e.name))
			}) : t ? /* @__PURE__ */ (0, Q.jsx)("p", {
				className: "text-caption-1-regular text-text-secondary",
				children: "现在没有能按文件名认出的视频。"
			}) : null
		]
	});
}
function dr({ toast: e }) {
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: "flex flex-col gap-6",
		children: [/* @__PURE__ */ (0, Q.jsx)(fr, { toast: e }), /* @__PURE__ */ (0, Q.jsx)(ur, { toast: e })]
	});
}
function fr({ toast: e }) {
	let [t, n] = (0, Z.useState)(""), [r, a] = (0, Z.useState)(null), [o, s] = (0, Z.useState)([]), [c, l] = (0, Z.useState)(!1), [d, f] = (0, Z.useState)(""), p = async (e) => {
		l(!0), f("");
		try {
			let n = await U("/api/folder-performers", {
				parent: t,
				...e
			});
			return a(n), s(n.folders), n;
		} catch (e) {
			return f(G(e)), null;
		} finally {
			l(!1);
		}
	}, m = (e, t) => s((n) => n.map((n, r) => r === e ? {
		...n,
		...t
	} : n)), h = o.filter((e) => e.selected && e.name.trim()), g = h.reduce((e, t) => e + t.videos, 0), _ = async () => {
		let t = await p({
			action: "apply",
			folders: h.map(({ folder: e, name: t }) => ({
				folder: e,
				name: t
			}))
		});
		t?.applied && (e(`已设好 ${t.applied.performers} 位艺人，关联 ${t.applied.videos} 部视频`), t.applied.skipped.length && f(`有 ${t.applied.skipped.length} 个没设上：${t.applied.skipped.join("；")}`));
	};
	return /* @__PURE__ */ (0, Q.jsxs)(y, {
		layout: "stack",
		labelledBy: "folder-performers-title",
		children: [
			/* @__PURE__ */ (0, Q.jsx)(b, {
				id: "folder-performers-title",
				children: "按文件夹归艺人"
			}),
			/* @__PURE__ */ (0, Q.jsx)("p", {
				className: "text-body-regular text-text-secondary",
				children: "已经按艺人分好文件夹的，在这里填它们的上一级目录，例如 D:\\Downloads\\欧美。每个勾选的子文件夹 设成这位艺人的文件夹：里面（含更深的子文件夹）现有的视频马上记到她名下，以后放进来的新视频扫描时自动归她， 不用靠番号或文件名刮削。像人名的文件夹默认勾选，合集、站名之类不勾；艺人名可以改。"
			}),
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-wrap items-end gap-2",
				children: [/* @__PURE__ */ (0, Q.jsx)("span", {
					className: "min-w-0 flex-1",
					children: /* @__PURE__ */ (0, Q.jsx)(T, {
						label: "上一级目录",
						placeholder: "D:\\Downloads\\欧美",
						value: t,
						onChange: n
					})
				}), /* @__PURE__ */ (0, Q.jsx)(i, {
					size: "small",
					variant: "secondary",
					disabled: c || !t.trim(),
					onClick: () => void p({ action: "preview" }),
					children: "列出子文件夹"
				})]
			}),
			d ? /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: "error",
				title: "操作失败",
				children: d
			}) : null,
			r && !o.length ? /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: "info",
				title: "这个目录下没有找到库里的视频",
				children: "确认路径和 Peach 扫描的媒体目录一致，子文件夹里要有已入库的视频。"
			}) : null,
			o.length ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [
				/* @__PURE__ */ (0, Q.jsx)("ul", {
					className: "flex flex-col gap-2",
					children: o.map((e, t) => /* @__PURE__ */ (0, Q.jsxs)("li", {
						className: "flex flex-wrap items-center gap-3 border-b border-separator-border pb-2",
						children: [
							/* @__PURE__ */ (0, Q.jsx)(u, {
								isSelected: e.selected,
								onChange: (e) => m(t, { selected: e }),
								"aria-label": `选择 ${e.folder}`
							}),
							/* @__PURE__ */ (0, Q.jsx)("span", {
								className: "w-56 min-w-0 truncate text-body-regular text-text-secondary",
								title: e.folder,
								children: e.folder
							}),
							/* @__PURE__ */ (0, Q.jsx)("span", {
								className: "min-w-40 flex-1",
								children: /* @__PURE__ */ (0, Q.jsx)(T, {
									"aria-label": `${e.folder} 的艺人名`,
									value: e.name,
									onChange: (e) => m(t, { name: e }),
									isDisabled: !e.selected
								})
							}),
							/* @__PURE__ */ (0, Q.jsx)("span", {
								className: "text-caption-1-regular text-text-secondary",
								children: `${e.videos} 部` + (e.assigned ? ` · 已设为 ${e.assigned}` : "")
							})
						]
					}, e.folder))
				}),
				r?.truncated ? /* @__PURE__ */ (0, Q.jsx)("p", {
					className: "text-caption-1-regular text-text-secondary",
					children: "子文件夹太多，只列出前 500 个。"
				}) : null,
				/* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, Q.jsx)(i, {
						size: "small",
						variant: "primary",
						disabled: c || !h.length,
						onClick: () => void _(),
						children: `设为 ${h.length} 位艺人的文件夹（${g} 部视频）`
					}), /* @__PURE__ */ (0, Q.jsx)(i, {
						size: "small",
						variant: "ghost",
						disabled: c,
						onClick: () => {
							Je({
								title: "撤回这个目录下设好的艺人文件夹",
								body: "移除这些子文件夹的「人物」目录规则和它们带来的关联，刮削得到的不动，视频文件不受影响。",
								confirmLabel: "撤回",
								onConfirm: async () => {
									let t = await p({ action: "undo" });
									t?.undone && e(`已撤回 ${t.undone.removed} 条`);
								}
							});
						},
						children: "撤回这个目录下归过的"
					})]
				})
			] }) : null
		]
	});
}
// src/react/data-cleanup/data-cleanup-tool-page.tsx
function pr({ toast: e, writeAccess: t }) {
	let n = X({
		queryKey: L,
		queryFn: ({ signal: e }) => dt(e)
	});
	return n.isError ? /* @__PURE__ */ (0, Q.jsx)(B, {
		titleKey: "cleanup:resourceSync.storageLoadFailed",
		query: n
	}) : n.isPending ? /* @__PURE__ */ (0, Q.jsx)("p", {
		role: "status",
		children: Y("cleanup:resourceSync.storageLoading")
	}) : wt(n.data) ? /* @__PURE__ */ (0, Q.jsx)(Zn, {
		toast: e,
		writeAccess: t
	}) : /* @__PURE__ */ (0, Q.jsxs)(y, {
		layout: "stack",
		label: Y("cleanup:tools.resourceSync"),
		children: [
			/* @__PURE__ */ (0, Q.jsx)(b, { children: Y("cleanup:tools.resourceSync") }),
			/* @__PURE__ */ (0, Q.jsx)("p", {
				className: "text-body-regular text-text-secondary",
				children: Y("cleanup:resourceSync.noDirectories")
			}),
			/* @__PURE__ */ (0, Q.jsx)("a", {
				href: "/settings/library",
				className: "text-body-medium text-accent-600 underline",
				children: Y("cleanup:resourceSync.setUpLibrary")
			})
		]
	});
}
function mr({ tool: e, toast: t, failure: n, writeAccess: r }) {
	let i = (e) => t(e), a;
	switch (e) {
		case "organize":
			a = /* @__PURE__ */ (0, Q.jsx)(Mn, {
				toast: i,
				failure: n
			});
			break;
		case "resource-sync":
			a = /* @__PURE__ */ (0, Q.jsx)(pr, {
				toast: t,
				writeAccess: r
			});
			break;
		case "orphan-records":
			a = /* @__PURE__ */ (0, Q.jsx)(Bn, { toast: i });
			break;
		case "media-repair":
			a = /* @__PURE__ */ (0, Q.jsx)(yn, { toast: i });
			break;
		case "links":
			a = /* @__PURE__ */ (0, Q.jsx)(Dn, {});
			break;
		case "batch-delete":
			a = /* @__PURE__ */ (0, Q.jsx)(Un, { toast: i });
			break;
		case "western-scrape":
			a = /* @__PURE__ */ (0, Q.jsx)(er, { toast: i });
			break;
		case "jasna":
			a = /* @__PURE__ */ (0, Q.jsx)(rr, { toast: i });
			break;
		case "ai-subtitles":
			a = /* @__PURE__ */ (0, Q.jsx)(sr, { toast: i });
			break;
		case "short-ads":
			a = /* @__PURE__ */ (0, Q.jsx)(lr, { toast: i });
			break;
		case "folder-performers": a = /* @__PURE__ */ (0, Q.jsx)(dr, { toast: i });
	}
	return /* @__PURE__ */ (0, Q.jsx)(un, { children: a });
}
// src/react/data-cleanup/data-cleanup-page.tsx
function hr(e, t) {
	return e.data === void 0 ? e.isError ? {
		figure: Y("cleanup:overview.loadFailed"),
		state: "error"
	} : {
		figure: Y("cleanup:overview.loading"),
		state: "loading"
	} : t(e.data);
}
function gr({ section: e, label: t, icon: n, accent: r, value: i, open: a }) {
	return /* @__PURE__ */ (0, Q.jsx)(De, {
		onPress: () => a(e),
		busy: i.state === "loading",
		attrs: {
			"data-cleanup-go": e,
			"data-entry-state": i.state
		},
		children: /* @__PURE__ */ (0, Q.jsx)(dn, {
			label: t,
			icon: n,
			accent: r,
			figure: i.figure,
			meta: i.meta
		})
	});
}
function _r({ tool: e, navigate: t }) {
	let n = J(e.icon);
	return /* @__PURE__ */ (0, Q.jsx)(gn, {
		label: e.title,
		icon: n,
		summary: e.description,
		attributes: { "data-cleanup-tool": e.key },
		onOpen: () => t(e.path + location.search)
	});
}
var vr = J("square-check-big"), yr = J("sparkles"), br = J("file-stack"), xr = J("file-archive"), Sr = J("trash"), Cr = () => {
	for (let e of [
		ge,
		de,
		h,
		D
	]) q.invalidateQueries({
		queryKey: e,
		exact: !0
	});
};
function wr({ toast: e, open: t, navigate: n }) {
	let r = X({
		queryKey: ge,
		queryFn: ({ signal: e }) => yt(e)
	}), i = X({
		queryKey: de,
		queryFn: ({ signal: e }) => ht(e)
	}), a = X({
		queryKey: h,
		queryFn: ({ signal: e }) => it(e)
	}), o = X({
		queryKey: D,
		queryFn: ({ signal: e }) => ot(e)
	}), u = X({
		queryKey: ke,
		queryFn: ({ signal: e }) => bt(e)
	});
	return (0, Z.useEffect)(() => {
		let e = c[location.hash];
		e && Mt.replace(e + location.search);
	}, []), /* @__PURE__ */ (0, Q.jsxs)(un, { children: [
		/* @__PURE__ */ (0, Q.jsxs)("section", {
			"aria-labelledby": "cleanup-pending",
			className: "flex flex-col gap-4",
			children: [/* @__PURE__ */ (0, Q.jsx)(ye, {
				id: "cleanup-pending",
				children: Y("cleanup:overview.needsAttention")
			}), /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: ve,
				children: [
					/* @__PURE__ */ (0, Q.jsx)(gr, {
						section: "review",
						label: Y("cleanup:overview.review"),
						icon: vr,
						accent: 0,
						open: t,
						value: hr(r, Ut)
					}),
					/* @__PURE__ */ (0, Q.jsx)(gr, {
						section: "duplicates",
						label: Y("cleanup:overview.duplicates"),
						icon: br,
						accent: 1,
						open: t,
						value: hr(a, (e) => Number(e.total || 0) ? {
							figure: Y("cleanup:overview.duplicateGroups", { count: Number(e.total) }),
							meta: [Y("cleanup:overview.duplicateFiles", { files: Number(e.files || 0).toLocaleString() }), Y("cleanup:overview.reclaimable", { size: St(e.reclaimable || 0) })].join(" · ")
						} : {
							figure: Y("cleanup:overview.duplicateGroups", { count: 0 }),
							meta: Y("cleanup:overview.noDuplicates")
						})
					}),
					/* @__PURE__ */ (0, Q.jsx)(gr, {
						section: "ads",
						label: Y("cleanup:overview.junkFiles"),
						icon: xr,
						accent: 2,
						open: t,
						value: hr(o, (e) => ({
							figure: Y("cleanup:overview.junkUndecided", { count: Number(e.pending_total || 0) }),
							meta: Et(e)
						}))
					}),
					/* @__PURE__ */ (0, Q.jsx)(gr, {
						section: "quality",
						label: Y("cleanup:overview.hdUpgrades"),
						icon: yr,
						accent: 3,
						open: t,
						value: hr(i, (e) => ({ figure: Y("cleanup:overview.upgradesPending", { count: Number(e.total || 0) }) }))
					}),
					/* @__PURE__ */ (0, Q.jsx)(gr, {
						section: "trash",
						label: Y("cleanup:overview.trash"),
						icon: Sr,
						accent: 4,
						open: t,
						value: hr(u, (e) => ({
							figure: Y("cleanup:overview.trashCount", { count: Number(e.total || 0) }),
							meta: e.total ? Y("cleanup:overview.trashSize", { size: St(e.bytes || 0) }) : Y("cleanup:overview.trashEmptyHint")
						}))
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, Q.jsx)("div", {
			id: "libraryProcessing",
			className: "scroll-mt-20",
			children: /* @__PURE__ */ (0, Q.jsx)(P, {
				toast: (t) => e(t),
				onComplete: Cr
			})
		}),
		/* @__PURE__ */ (0, Q.jsxs)("section", {
			"aria-labelledby": "cleanup-maintenance",
			className: "flex flex-col gap-4",
			children: [/* @__PURE__ */ (0, Q.jsx)(ye, {
				id: "cleanup-maintenance",
				children: Y("cleanup:overview.maintenanceSection")
			}), /* @__PURE__ */ (0, Q.jsx)("div", {
				className: s,
				children: l.filter((e) => e.key !== "batch-delete").map((e) => /* @__PURE__ */ (0, Q.jsx)(_r, {
					tool: e,
					navigate: n
				}, e.key))
			})]
		}),
		/* @__PURE__ */ (0, Q.jsxs)("section", {
			"aria-labelledby": "cleanup-deletion",
			className: "flex flex-col gap-4",
			children: [/* @__PURE__ */ (0, Q.jsx)(ye, {
				id: "cleanup-deletion",
				children: Y("cleanup:overview.deletionSection")
			}), /* @__PURE__ */ (0, Q.jsx)("div", {
				className: s,
				children: l.filter((e) => e.key === "batch-delete").map((e) => /* @__PURE__ */ (0, Q.jsx)(_r, {
					tool: e,
					navigate: n
				}, e.key))
			})]
		})
	] });
}
export { wr as DataCleanupPage, mr as DataCleanupToolPage };

//# debugId=65e4020c-c511-4292-b708-4b92cd4ea885