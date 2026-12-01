(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "02c356a5-6506-4ae2-a571-0ff928ec000b", e._sentryDebugIdIdentifier = "sentry-dbid-02c356a5-6506-4ae2-a571-0ff928ec000b");
	} catch {}
})();
import { AnimatedNumber as e, BATCH_DELETE_TEXT as t, BC as n, Button as r, ButtonLink as i, CLEANUP_ENTRY as a, CLEANUP_ENTRY_GRID as o, CLEANUP_HASH_REDIRECTS as s, CLEANUP_TOOLS as c, Checkbox as l, Chip as u, ColumnFilterAvatar as d, DIRECTORY_TEMPLATE_ERROR as f, DUPLICATES_KEY as p, DataTable as m, Fieldset as h, FieldsetTitle as g, IDLE_REPAIR as _, IconButton as v, ImageWithFallback as y, IndexSearch as b, Input as x, JASNA_KEY as S, JUNK_KEY as C, LEGACY_AVATAR_IMG as w, LINKS_KEY as T, LINK_CHECK_KEY as ee, LINK_KINDS as E, LINK_PRUNE_KEY as te, LOC as D, Label as O, LibraryLabel as k, LibraryProcessingCard as A, M6 as ne, MEDIA_REPAIR_KEY as j, MEDIA_REPAIR_URL as M, MEDIA_SOURCES_KEY as N, MEDIA_SOURCE_ICONS as re, Note as P, ORGANIZE_KEY as F, ORGANIZE_PARAMETER_HINT as ie, ORGANIZE_SCOPE_HINT as ae, ORGANIZE_TEXT as oe, ORPHAN_RECORDS_KEY as se, ORPHAN_RECORDS_TEXT as I, PERFORMER_DELETE_KEY as ce, PLAIN_STAT_STRIP as le, PlainStat as L, Progress as ue, QUALITY_GOALS_KEY as de, QueryErrorNote as R, RECORD_LABELS as fe, REPAIR_CARD_TEXT as pe, REPAIR_LIBRARIES_KEY as me, RESOURCE_APPLY_KEY as z, RESOURCE_SCAN_KEY as he, RESOURCE_SYNC_TEXT as B, RESULT_PANEL as ge, RESULT_SECTION as _e, REVIEW_COUNTS_KEY as ve, SOURCE_LABELS as ye, SectionHeading as be, Select as xe, Select$1 as Se, SelectItem as Ce, SelectItem$1 as we, SiteMark as Te, SourceLabel as Ee, SourceMark as De, StatusLabel as Oe, TRASH_KEY as ke, TaskProgress as V, Wt as Ae, __toESM as je, activityKind as H, apiGet as Me, apiSend as U, applyConfirmText as Ne, applyLeftovers as Pe, applyPlanText as Fe, applyText as Ie, attachOrphan as Le, baseName as Re, busyProps as W, candidateText as ze, checkLine as Be, cleanupToolSkeletonHtml as Ve, codedText as He, confirmModal as Ue, cx as We, dZ as Ge, deletePerformerVideos as Ke, entityDisplayName as qe, entityFaceImg as Je, entityPath as Ye, errorMessage as G, esc as Xe, fetchDeletePerformers as Ze, fetchDeletePlan as Qe, fetchDuplicates as $e, fetchJasna as et, fetchJunkSummary as tt, fetchLinkCheck as nt, fetchLinkPrune as rt, fetchLinkStats as it, fetchMediaRepair as at, fetchMediaSources as ot, fetchOrganize as st, fetchOrganizeExample as ct, fetchOrphanRecords as lt, fetchQualityGoals as ut, fetchRepairLibraries as dt, fetchResourceApply as ft, fetchResourceScan as pt, fetchReviewCounts as mt, fetchTrashSummary as ht, firstGrapheme as gt, fmtSize as _t, hasChanges as vt, hasResourceRoots as yt, jobText as K, junkBreakdown as bt, ks as xt, linkLabel as St, missingToolText as Ct, organizeOutcome as wt, peachHistory$1 as Tt, pickOrganizeFolder as Et, plainStatClass as Dt, planSummary as Ot, previewOrganize as kt, pruneText as At, purgeCount as jt, purgeOrphan as Mt, queryClient as q, recordsText as Nt, rememberTemplates as Pt, require_jsx_runtime as Ft, require_react as It, reviewSummary as Lt, runBulkAction as Rt, scanLine as zt, serverLabel as Bt, sourceMeta as Vt, spriteGlyph as J, stageText as Ht, startLinkCheck as Ut, startLinkPrune as Wt, startOrganize as Gt, startResourceApply as Kt, startResourceScan as qt, statusLine as Jt, t as Y, useAction as Yt, useBackgroundJob as Xt, useEntityNames as Zt, useMutation as Qt, useOrderedLibraries as $t, useQuery as X, withOrganizeJob as en } from "./peach-app.js";
import { Page as tn } from "./peach-app.page-QAncjzM1.js";
import { ErrorExcerpt as nn } from "./peach-app.error-excerpt-Ugft6I5o.js";
import { FolderSearchIcon as rn } from "./peach-app.folder-rows-CDuIppaT.js";
import { ConnectionStatus as an } from "./peach-app.connection-status-BrXhLGSm.js";
// src/react/data-cleanup/cleanup-entry-card.tsx
var Z = /* @__PURE__ */ je(It(), 1), Q = Ft(), on = J("chevron-right");
function sn({ label: e, icon: t, summary: n, detail: r, state: i, attributes: o, onOpen: s }) {
	return /* @__PURE__ */ (0, Q.jsxs)("button", {
		type: "button",
		...o,
		className: a.face,
		onClick: s,
		"data-entry-state": i,
		"aria-busy": i === "loading" || void 0,
		children: [
			/* @__PURE__ */ (0, Q.jsx)("span", {
				"aria-hidden": !0,
				className: a.icon,
				children: /* @__PURE__ */ (0, Q.jsx)(t, {
					"aria-hidden": !0,
					className: "size-5"
				})
			}),
			/* @__PURE__ */ (0, Q.jsxs)("span", {
				className: a.body,
				children: [
					/* @__PURE__ */ (0, Q.jsx)("span", {
						className: a.title,
						children: e
					}),
					/* @__PURE__ */ (0, Q.jsx)("span", {
						className: We(a.summary, i === "error" && "text-text-error-primary"),
						children: n
					}),
					r ? /* @__PURE__ */ (0, Q.jsx)("span", {
						className: a.detail,
						children: r
					}) : null
				]
			}),
			/* @__PURE__ */ (0, Q.jsx)(on, {
				"aria-hidden": !0,
				className: a.arrow
			})
		]
	});
}
// src/react/media-repair/media-repair-card.tsx
var cn = (e) => re[e] || e, ln = (e) => q.setQueryData(j, e);
function un({ toast: e = () => {} }) {
	let t = Xt({
		queryKey: j,
		queryFn: ({ signal: e }) => at(e),
		start: (e) => U(M, {
			library: e,
			restart: !0
		}),
		onFinish: (t) => {
			t.status === "complete" && !t.failed && !t.missing_tool && e(t.repaired ? Y("cleanup:mediaRepair.repaired", { count: t.repaired }) : Y("cleanup:mediaRepair.nothingToRepair"));
		}
	}), n = X({
		queryKey: me,
		queryFn: ({ signal: e }) => dt(e)
	}), [i, a] = (0, Z.useState)(""), o = Yt(), s = t.job ?? _, c = $t(n.data ?? [], (e) => e.id), l = s.status === "running", u = c.find((e) => e.id === (l ? s.library : i)) ?? c.find((e) => e.id === s.library) ?? c[0], d = () => {
		u && Ue({
			title: Y("cleanup:mediaRepair.confirmTitle", { name: u.name }),
			body: [Y("cleanup:mediaRepair.body"), ...u.metered ? [Y("cleanup:mediaRepair.meteredWarning")] : []].join(Y("cleanup:shared.sentenceGap")),
			confirmLabel: Y("cleanup:mediaRepair.confirm"),
			onConfirm: async () => {
				await t.start.mutateAsync(u.id);
			}
		});
	}, f = () => void o.run("stop", (e) => U(M, { stop: !0 }, "POST", e), ln), p = t.outcome, m = Jt(l ? s : p ?? _), v = o.error || K(p, "error") || (t.query.error ? Y("cleanup:mediaRepair.statusUnavailable") : "");
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [/* @__PURE__ */ (0, Q.jsx)(h, {
			layout: "split",
			label: Y("cleanup:tools.mediaRepair"),
			footer: /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(xe, {
				"aria-label": Y("cleanup:mediaRepair.library"),
				prefix: Y("cleanup:mediaRepair.library"),
				className: "w-48",
				selectedKey: u?.id ?? null,
				isDisabled: l || !c.length,
				"aria-busy": n.isPending || void 0,
				onSelectionChange: (e) => {
					e !== null && a(String(e));
				},
				children: c.map((e) => /* @__PURE__ */ (0, Q.jsx)(Ce, {
					id: e.id,
					textValue: e.name,
					children: /* @__PURE__ */ (0, Q.jsx)(k, { library: {
						id: e.id,
						name: e.name,
						icon: cn(e.icon)
					} })
				}, e.id))
			}), l ? /* @__PURE__ */ (0, Q.jsx)(r, {
				onClick: f,
				...W(o.busy === "stop"),
				children: Y("cleanup:shared.stop")
			}) : /* @__PURE__ */ (0, Q.jsx)(r, {
				onClick: d,
				disabled: !u,
				children: Y("cleanup:mediaRepair.start")
			})] }),
			children: /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, Q.jsx)(g, { children: Y("cleanup:tools.mediaRepair") }),
					/* @__PURE__ */ (0, Q.jsx)("p", {
						className: "text-body-2-regular text-text-secondary",
						children: pe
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
				p?.status === "complete" && p.missing_tool ? /* @__PURE__ */ (0, Q.jsx)(P, {
					tone: "warning",
					title: Y("cleanup:mediaRepair.missingTool"),
					action: /* @__PURE__ */ (0, Q.jsx)(r, {
						variant: "ghost",
						size: "small",
						onClick: t.dismiss,
						children: Y("cleanup:mediaRepair.dismiss")
					}),
					children: Ct(p)
				}) : null,
				n.isError ? /* @__PURE__ */ (0, Q.jsx)(R, {
					titleKey: "cleanup:mediaRepair.librariesUnavailable",
					query: n
				}) : null,
				v ? /* @__PURE__ */ (0, Q.jsx)(P, {
					tone: "error",
					children: v
				}) : null
			]
		})]
	});
}
// src/react/data-cleanup/link-check-icon.tsx
function dn({ className: e }) {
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
var fn = J("rotate-cw"), pn = Y("cleanup:links.goneHint"), mn = Y("cleanup:links.unclearHint"), hn = Y("cleanup:links.pruneHint"), gn = (e) => Number(e || 0).toLocaleString();
function _n({ label: e, value: t, note: n }) {
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: "flex min-w-0 flex-col gap-0.5",
		children: [
			/* @__PURE__ */ (0, Q.jsx)("span", {
				className: "text-caption-1-regular text-text-secondary",
				children: e
			}),
			/* @__PURE__ */ (0, Q.jsx)("b", {
				className: "text-title-2-medium tabular-nums text-text-primary",
				children: t
			}),
			n ? /* @__PURE__ */ (0, Q.jsx)("small", {
				className: "text-caption-1-regular text-text-secondary",
				children: n
			}) : null
		]
	});
}
function vn({ title: e, items: t, hint: r, picked: i, onPick: a, actions: o, controls: s, retry: c, retrying: l, footer: u, confirmed: f = !1 }) {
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
				option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(d, {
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
				href: e.entity_id && e.entity_kind ? Ye(e.entity_kind, e.entity, e.entity_id) : void 0,
				"data-link-identity": "",
				children: [/* @__PURE__ */ (0, Q.jsx)("span", {
					"data-link-avatar": "",
					className: `relative flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium text-text-primary ${w}`,
					"aria-hidden": !0,
					dangerouslySetInnerHTML: { __html: `<span>${Xe(gt(e.entity))}</span>` + Je({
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
			value: (e) => E[e.link_kind] || e.link_kind,
			filter: {
				values: (e) => e.link_kind,
				option: (e) => ({ label: E[e] || e })
			},
			render: (e) => E[e.link_kind] || e.link_kind
		},
		{
			id: "label",
			label: Y("cleanup:links.columnName"),
			min: 128,
			value: (e) => St(e.label),
			filter: {
				values: (e) => St(e.label) || new URL(e.url).hostname,
				option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(Te, { linkId: t.id }) })
			},
			render: (e) => /* @__PURE__ */ (0, Q.jsx)("span", {
				className: "flex min-w-24 items-center gap-2",
				"data-link-name": "",
				children: /* @__PURE__ */ (0, Q.jsx)("span", {
					className: "min-w-0 wrap-anywhere",
					children: St(e.label) || new URL(e.url).hostname
				})
			})
		},
		{
			id: "note",
			label: Y("cleanup:links.columnResult"),
			width: 320,
			min: 192,
			value: (e) => e.note,
			filter: { values: (e) => Bt(e.note_code ?? "", e.note, e.note_params) },
			render: (e) => /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "min-w-0 w-full",
				"data-link-result": f ? "gone" : "unclear",
				children: [/^(?:HTTP\s+)?[1-5]\d{2}$/.test(e.note.trim()) ? /* @__PURE__ */ (0, Q.jsx)(Oe, {
					tone: f || /^(?:HTTP\s+)?5\d{2}$/.test(e.note.trim()) ? "error" : "warning",
					"data-link-code": "",
					children: e.note.trim()
				}) : /* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "flex flex-col items-start gap-1",
					children: [/* @__PURE__ */ (0, Q.jsx)(Oe, {
						tone: f ? "error" : "warning",
						children: Y(f ? "cleanup:links.dead" : "cleanup:links.inconclusive")
					}), /* @__PURE__ */ (0, Q.jsx)(nn, {
						text: Bt(e.note_code ?? "", e.note, e.note_params),
						className: "tabular-nums text-text-secondary"
					})]
				}), !f && e.temporary && e.attempts ? /* @__PURE__ */ (0, Q.jsx)("span", {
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
				option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(Te, { linkId: t.id }) })
			},
			render: (e) => /* @__PURE__ */ (0, Q.jsxs)("a", {
				href: e.url,
				target: "_blank",
				rel: "noopener noreferrer",
				title: e.url,
				"data-link-address": "",
				className: "flex min-w-0 items-center gap-1 text-text-secondary hover:text-text-primary",
				children: [
					/* @__PURE__ */ (0, Q.jsx)(Te, { linkId: e.id }),
					/* @__PURE__ */ (0, Q.jsx)("span", {
						"data-middle-truncate": !0,
						"data-external-link-label": "",
						className: "min-w-0 truncate",
						children: e.url
					}),
					/* @__PURE__ */ (0, Q.jsx)(Ae, {
						"aria-hidden": !0,
						className: "size-(--icon-inline) shrink-0"
					})
				]
			})
		}
	];
	return /* @__PURE__ */ (0, Q.jsx)("div", {
		className: _e,
		"data-link-results": f ? "gone" : "unclear",
		children: /* @__PURE__ */ (0, Q.jsx)(m, {
			preferenceId: f ? "links-dead" : "links-unreached",
			label: e,
			items: t,
			columns: p,
			rowId: (e) => String(e.id),
			description: r,
			unit: Y("cleanup:links.unit"),
			panel: !1,
			footerActions: u,
			rowLabel: (e) => Y("cleanup:links.rowLabel", {
				entity: e.entity,
				link: St(e.label) || e.url
			}),
			selected: i.map(String),
			onSelected: (e) => a(e.map(Number)),
			contextOperations: (e) => [{
				id: "copy",
				label: Y("cleanup:links.copyLink"),
				icon: n,
				run: () => navigator.clipboard.writeText(e.url)
			}, ...c ? [{
				id: "retry",
				label: Y("manage:shared.retryNow"),
				icon: Ge,
				disabled: l,
				run: () => c(e.id)
			}] : []],
			actions: (e) => o?.(e) ?? [],
			controls: () => s
		})
	});
}
function yn() {
	let t = X({
		queryKey: T,
		queryFn: ({ signal: e }) => it(e)
	}), [n, a] = (0, Z.useState)([]), [o, s] = (0, Z.useState)([]), c = Xt({
		queryKey: te,
		queryFn: ({ signal: e }) => rt(e),
		start: Wt,
		onFinish: () => {
			q.invalidateQueries({
				queryKey: T,
				exact: !0
			}), q.invalidateQueries({
				queryKey: ee,
				exact: !0
			});
		}
	}), l = Xt({
		queryKey: ee,
		queryFn: ({ signal: e }) => nt(e),
		start: Ut,
		onStarted: () => {
			c.dismiss(), a([]), s([]);
		}
	}), d = l.job, f = d?.check_id ?? "";
	(0, Z.useEffect)(() => {
		a([]), s([]);
	}, [f]);
	let p = l.running || l.start.isPending, m = c.running || c.start.isPending, _ = c.running ? c.job : void 0, v = !!l.job && !!c.job, y = d?.status === "complete", b = d?.gone ?? [], x = d?.unclear ?? [], S = y ? x : [], C = S.filter((e) => n.includes(e.id)).map((e) => e.id), w = t.data, D = (w?.top_hosts ?? []).slice(0, 3), O = (e) => {
		!v || p || e && !e.length || l.start.mutate(e ? {
			retry: e,
			checkId: f
		} : {});
	}, k = (e, t = !1) => ({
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
			await c.start.mutateAsync({
				checkId: f,
				ids: t ? void 0 : e.map((e) => e.id)
			});
		},
		receipt: () => ""
	}), A = { receipt: () => {} }, j = () => {
		v && !m && b.length && Rt(k(Y("cleanup:links.deleteDead"), !0), b, A);
	}, M = m || c.start.isError ? null : c.outcome, N = l.start.error ?? c.start.error, re = null, F = null;
	if (M?.status === "failed") F = /* @__PURE__ */ (0, Q.jsx)(P, {
		tone: "error",
		title: Y("cleanup:links.pruneIncomplete"),
		action: /* @__PURE__ */ (0, Q.jsx)(i, {
			href: "/tasks",
			size: "small",
			variant: "secondary",
			children: /* @__PURE__ */ (0, Q.jsx)("span", {
				"data-copy-key": "shell.routeTitle.tasks",
				children: Y("shell:routeTitle.tasks")
			})
		}),
		children: K(M, "error") || Y("cleanup:links.checkTaskLog")
	});
	else if (M && !b.length && !x.length) F = /* @__PURE__ */ (0, Q.jsx)(P, {
		tone: "success",
		title: Y("cleanup:links.pruneDone"),
		children: At(M)
	});
	else if (N) F = /* @__PURE__ */ (0, Q.jsx)(P, {
		tone: "error",
		title: Y("cleanup:links.checkFailed"),
		children: G(N)
	});
	else if (l.query.isError) F = /* @__PURE__ */ (0, Q.jsx)(R, {
		titleKey: "cleanup:links.checkStatusFailed",
		query: l.query
	});
	else if (d?.status === "failed") F = /* @__PURE__ */ (0, Q.jsx)(P, {
		tone: "error",
		title: Y("cleanup:links.checkFailed"),
		action: /* @__PURE__ */ (0, Q.jsx)(i, {
			href: "/tasks",
			size: "small",
			variant: "secondary",
			children: /* @__PURE__ */ (0, Q.jsx)("span", {
				"data-copy-key": "shell.routeTitle.tasks",
				children: Y("shell:routeTitle.tasks")
			})
		}),
		children: K(d, "error") || Y("cleanup:links.checkTaskLog")
	});
	else if (d && d.status !== "idle") {
		let t = Be(d);
		re = /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [d.status === "running" ? /* @__PURE__ */ (0, Q.jsx)(V, {
			embedded: !0,
			kind: H("link-check"),
			label: t,
			labelContent: d.total ? /* @__PURE__ */ (0, Q.jsx)(e, { value: t }) : t,
			value: Math.min(d.checked || 0, d.total || 0),
			total: d.total
		}) : null, m ? /* @__PURE__ */ (0, Q.jsx)(V, {
			embedded: !0,
			kind: H("link-prune"),
			label: K(_) || Y("cleanup:links.pruning"),
			value: _?.checked,
			total: _?.total
		}) : null] });
		let i = Y("cleanup:links.retrySelected", { count: C.length });
		F = y || b.length || x.length ? /* @__PURE__ */ (0, Q.jsxs)("div", {
			className: ge,
			children: [
				M?.status === "complete" ? /* @__PURE__ */ (0, Q.jsx)(P, {
					tone: "success",
					title: Y("cleanup:links.pruneDone"),
					children: At(M)
				}) : null,
				/* @__PURE__ */ (0, Q.jsx)(vn, {
					title: Y("cleanup:links.dead"),
					items: b,
					hint: pn,
					picked: o,
					onPick: s,
					confirmed: !0,
					footer: y && b.length ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)("p", {
						className: "mr-auto min-w-0 text-caption-1-regular text-text-secondary",
						children: hn
					}), /* @__PURE__ */ (0, Q.jsx)(r, {
						variant: "secondary",
						...W(m),
						onClick: j,
						children: Y("cleanup:links.deleteDeadCount", { count: b.length })
					})] }) : null,
					actions: (e) => [{
						action: k(Y("cleanup:links.deleteSelected", { count: e.length })),
						items: e,
						host: A,
						disabled: !y || m,
						rowAction: {
							label: Y("cleanup:links.deleteDead"),
							icon: ne
						}
					}]
				}),
				/* @__PURE__ */ (0, Q.jsx)(vn, {
					title: Y("cleanup:links.unreached"),
					items: x,
					hint: mn,
					picked: n,
					onPick: a,
					retry: y ? (e) => O([e]) : void 0,
					retrying: p,
					footer: S.length ? /* @__PURE__ */ (0, Q.jsx)(r, {
						variant: "primary",
						leadingIcon: fn,
						...W(p),
						onClick: () => O(S.map((e) => e.id)),
						children: Y("cleanup:links.retryAll", { count: S.length })
					}) : null,
					controls: S.length ? /* @__PURE__ */ (0, Q.jsx)(r, {
						variant: "secondary",
						leadingIcon: fn,
						disabled: !C.length,
						...W(p),
						onClick: () => O(C),
						children: i
					}) : null
				}),
				y && !b.length && !x.length ? /* @__PURE__ */ (0, Q.jsx)("p", {
					className: `${_e} text-body-regular text-notification-success-foreground`,
					children: Y("cleanup:links.allReachable")
				}) : null
			]
		}) : null;
	}
	return /* @__PURE__ */ (0, Q.jsxs)("section", {
		id: "link-manager",
		"aria-labelledby": "link-manager-title",
		className: "flex scroll-mt-20 flex-col gap-4",
		children: [/* @__PURE__ */ (0, Q.jsxs)(h, {
			layout: "stack",
			labelledBy: "link-manager-title",
			footer: /* @__PURE__ */ (0, Q.jsx)(r, {
				"data-link-check": "",
				leadingIcon: dn,
				disabled: !v,
				...W(p),
				onClick: () => O(),
				children: Y(p ? "cleanup:links.checking" : y ? "cleanup:links.checkAgain" : "cleanup:links.checkLinks")
			}),
			children: [
				/* @__PURE__ */ (0, Q.jsx)(g, {
					id: "link-manager-title",
					gap: "small",
					children: Y("cleanup:tools.links")
				}),
				c.query.isError ? /* @__PURE__ */ (0, Q.jsx)(R, {
					titleKey: "cleanup:links.pruneStatusFailed",
					query: c.query
				}) : null,
				t.isError ? /* @__PURE__ */ (0, Q.jsx)(R, {
					titleKey: "cleanup:links.statsLoadFailed",
					query: t
				}) : w ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "link-stat-grid mt-4 gap-x-8 gap-y-3",
					children: [/* @__PURE__ */ (0, Q.jsx)(_n, {
						label: Y("cleanup:links.totalLinks"),
						value: gn(w.total),
						note: Y("cleanup:links.entitySpread", { count: Number(w.entities || 0) })
					}), Object.entries(w.by_kind ?? {}).map(([e, t]) => /* @__PURE__ */ (0, Q.jsx)(_n, {
						label: E[e] || e,
						value: gn(t)
					}, e))]
				}), D.length ? /* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "mt-4 flex min-w-0 flex-col gap-0.5",
					children: [/* @__PURE__ */ (0, Q.jsx)("span", {
						className: "text-caption-1-regular text-text-secondary",
						children: Y("cleanup:links.topSites")
					}), /* @__PURE__ */ (0, Q.jsx)("div", {
						className: "flex min-w-0 flex-wrap gap-x-5 gap-y-2",
						children: D.map(([e, t]) => /* @__PURE__ */ (0, Q.jsxs)("span", {
							"data-top-host": "",
							className: "inline-flex min-w-0 max-w-full items-center gap-1.5",
							children: [/* @__PURE__ */ (0, Q.jsxs)("a", {
								href: `https://${e}`,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "inline-flex min-w-0 items-center gap-1.5 text-body-2-medium text-text-primary",
								children: [
									/* @__PURE__ */ (0, Q.jsx)(Te, { linkId: w.top_host_link_ids?.[e] }),
									/* @__PURE__ */ (0, Q.jsx)("span", {
										className: "min-w-0 wrap-anywhere",
										children: e
									}),
									/* @__PURE__ */ (0, Q.jsx)(Ae, {
										"aria-hidden": !0,
										className: "size-(--icon-inline) shrink-0"
									})
								]
							}), /* @__PURE__ */ (0, Q.jsx)(u, {
								variant: "caption",
								color: "neutral",
								children: /* @__PURE__ */ (0, Q.jsx)("span", {
									className: "tabular-nums",
									children: gn(t)
								})
							})]
						}, e))
					})]
				}) : null] }) : null,
				/* @__PURE__ */ (0, Q.jsx)("div", {
					"aria-live": "polite",
					className: "mt-4 flex flex-col gap-3 empty:hidden",
					children: re
				})
			]
		}), /* @__PURE__ */ (0, Q.jsx)("div", {
			"aria-live": "polite",
			className: "empty:hidden",
			children: F
		})]
	});
}
// src/react/data-cleanup/organize-card.tsx
var bn = (e, t) => t ? Y("cleanup:organize.applyBodyPath", {
	name: e,
	path: t
}) : Y("cleanup:organize.applyBodyAll", { name: e }), xn = Y("cleanup:organize.rollbackBody"), Sn = 8;
function Cn({ plan: e }) {
	return /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)("ol", {
		className: "mt-2 flex min-w-0 flex-col gap-1",
		children: e.rows.slice(0, Sn).map((e) => /* @__PURE__ */ (0, Q.jsxs)("li", {
			className: "flex min-w-0 items-center gap-2 text-caption-1-regular text-text-secondary",
			children: [
				/* @__PURE__ */ (0, Q.jsx)("span", {
					"data-middle-truncate": !0,
					title: e.current_path,
					className: "min-w-0 truncate",
					children: Re(e.current_path)
				}),
				/* @__PURE__ */ (0, Q.jsx)("span", {
					"aria-hidden": !0,
					children: "→"
				}),
				/* @__PURE__ */ (0, Q.jsx)("span", {
					"data-middle-truncate": !0,
					title: e.target_path,
					className: "min-w-0 truncate text-text-primary",
					children: Re(e.target_path)
				})
			]
		}, e.current_path))
	}), e.truncated || e.rows.length > Sn ? /* @__PURE__ */ (0, Q.jsx)("p", {
		className: "text-caption-1-regular text-text-secondary",
		children: Y("cleanup:organize.planTruncated")
	}) : null] });
}
function wn({ toast: e, failure: t }) {
	let n = X({
		queryKey: F,
		queryFn: ({ signal: e }) => st(e)
	}).data, i = n?.locations ?? [], [a, o] = (0, Z.useState)(""), s = i.some((e) => e.location === a) ? a : i[0]?.location ?? "", c = n?.templates?.[s], [l, u] = (0, Z.useState)(null), d = l?.location === s ? l : {
		location: s,
		file: c?.file ?? "",
		dir: c?.dir ?? ""
	}, p = (e) => {
		u({
			...d,
			...e
		}), j.reset();
	}, [m, _] = (0, Z.useState)({
		location: "",
		path: ""
	}), y = m.location === s ? m.path : "", b = (0, Z.useRef)({
		location: s,
		path: y
	});
	b.current = {
		location: s,
		path: y
	};
	let [S, C] = (0, Z.useState)(null), w = (0, Z.useRef)(null), T = (0, Z.useRef)(null), ee = (0, Z.useRef)(null), E = X({
		queryKey: [
			"organize-example",
			d.file,
			d.dir
		],
		queryFn: ({ signal: e }) => ct(d.file, d.dir, e),
		enabled: !!n
	}), [te, O] = (0, Z.useState)("file"), k = (0, Z.useRef)(!1), A = (0, Z.useRef)(null);
	(0, Z.useLayoutEffect)(() => {
		let e = A.current;
		if (!e) return;
		A.current = null;
		let t = (e.field === "file" ? w : T).current;
		t?.focus(), t?.setSelectionRange(e.caret, e.caret);
	});
	let ne = () => ({
		location: s,
		path: y.trim(),
		file_template: d.file.trim(),
		dir_template: d.dir.trim()
	}), j = Qt({
		mutationFn: kt,
		onError: (e) => {
			let t = /整理路径/.test(G(e)) ? "path" : f.test(G(e)) ? "dir" : "file";
			C(t), (t === "path" ? ee : t === "dir" ? T : w).current?.focus();
		}
	}), M = Qt({
		mutationFn: ({ initial: e }) => Et(e),
		onSuccess: (e, t) => {
			e.path && t.location === b.current.location && t.path === b.current.path && (_({
				location: t.location,
				path: e.path
			}), C(null), j.reset(), ee.current?.focus());
		}
	}), N = Xt({
		queryKey: F,
		queryFn: ({ signal: e }) => st(e),
		start: Gt,
		jobOf: (e) => e,
		withJob: en,
		onStarted: () => j.reset(),
		onFinish: (n) => {
			if (q.invalidateQueries({
				queryKey: F,
				exact: !0
			}), n.status !== "complete") return;
			let { text: r, failed: i } = wt(n);
			i ? t(Y("cleanup:tools.organize"), Error(Y("cleanup:organize.rowsFailed", { count: i }))) : e(r.replace(/。$/, ""));
		}
	}), se = N.running || N.start.isPending, I = N.query.error, ce = JSON.stringify(j.variables) === JSON.stringify(ne()), le = ce ? j.data : void 0, L = Number(le?.counts?.change || 0), ue = D[s] || s, de = (e) => {
		p(e), C(null), j.reset();
	}, R = (e) => {
		let t = (te === "file" ? w : T).current, n = d[te], r = k.current ? t?.selectionStart ?? n.length : n.length, i = k.current ? t?.selectionEnd ?? r : r, a = `{${e}}`;
		A.current = {
			field: te,
			caret: r + a.length
		}, de({ [te]: n.slice(0, r) + a + n.slice(i) });
	}, fe = () => {
		j.isPending || se || !s || (N.dismiss(), N.start.reset(), C(null), j.mutate(ne()));
	}, pe = () => {
		let e = j.variables;
		e && le && L && Ue({
			title: Y("cleanup:tools.organize"),
			body: bn(ue, e.path),
			confirmLabel: Y("cleanup:tools.organize"),
			onConfirm: async () => {
				await N.start.mutateAsync({
					kind: "apply",
					request: e
				}), Pt({
					...n?.templates ?? {},
					[e.location]: {
						file: e.file_template,
						dir: e.dir_template
					}
				});
			}
		});
	}, me = () => void Ue({
		title: Y("cleanup:organize.rollbackTitle"),
		body: xn,
		confirmLabel: Y("cleanup:organize.rollbackConfirm"),
		onConfirm: () => N.start.mutateAsync({ kind: "rollback" })
	}), z = null, he = !!L && !se && !N.outcome && !I, B = N.job, ge = N.outcome;
	if (I) z = /* @__PURE__ */ (0, Q.jsx)(P, {
		tone: "error",
		title: /* @__PURE__ */ (0, Q.jsx)("span", {
			"data-copy-key": "cleanup.organize.statusUnavailable",
			children: Y("cleanup:organize.statusUnavailable")
		}),
		action: /* @__PURE__ */ (0, Q.jsx)(r, {
			size: "small",
			variant: "secondary",
			disabled: N.query.isFetching,
			onClick: () => void N.query.refetch(),
			children: Y("cleanup:shared.retry")
		}),
		children: G(I)
	});
	else if (B?.status === "running") {
		let e = K(B) || Ht(B) || Y("cleanup:organize.running");
		z = /* @__PURE__ */ (0, Q.jsx)(V, {
			embedded: !0,
			kind: H("organize", B.stage_code),
			label: e,
			value: Math.min(B.checked || 0, B.total || 0),
			total: B.total
		});
	} else if (ge?.status === "failed") z = /* @__PURE__ */ (0, Q.jsx)(P, {
		tone: "error",
		title: Y("cleanup:organize.incomplete"),
		children: K(ge, "error") || Y("cleanup:shared.checkTaskLogFiles")
	});
	else if (ge) {
		let { text: e, failed: t } = wt(ge);
		z = /* @__PURE__ */ (0, Q.jsx)(P, {
			tone: t ? "warning" : "success",
			title: Y(t ? "cleanup:shared.partiallyCompleted" : "cleanup:organize.result"),
			children: e
		});
	} else N.start.isError ? z = /* @__PURE__ */ (0, Q.jsx)(P, {
		tone: "error",
		title: Y("cleanup:organize.failed"),
		children: G(N.start.error)
	}) : j.isPending ? z = /* @__PURE__ */ (0, Q.jsx)(V, {
		embedded: !0,
		kind: H("organize", "organize.checkingPlan"),
		label: Y("cleanup:organize.checkingPlan")
	}) : j.isError && ce ? z = /* @__PURE__ */ (0, Q.jsx)(P, {
		tone: "error",
		title: Y("cleanup:organize.previewFailed"),
		children: G(j.error)
	}) : le && (z = /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(P, {
		tone: "neutral",
		title: Y("cleanup:organize.previewResult"),
		children: Ot(le)
	}), L ? /* @__PURE__ */ (0, Q.jsx)(Cn, { plan: le }) : null] }));
	return /* @__PURE__ */ (0, Q.jsxs)(h, {
		layout: "stack",
		id: "organize",
		labelledBy: "cleanup-organize-title",
		attributes: { "data-cleanup-organize": "" },
		footer: /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [
			n?.last_batch ? /* @__PURE__ */ (0, Q.jsx)(r, {
				variant: "secondary",
				disabled: !!I,
				...W(se),
				onClick: me,
				children: Y("cleanup:organize.rollbackLastBatch")
			}) : null,
			/* @__PURE__ */ (0, Q.jsx)(r, {
				variant: he ? "secondary" : "primary",
				disabled: !i.length || se || !!I,
				...W(j.isPending),
				onClick: fe,
				children: Y("cleanup:organize.preview")
			}),
			he ? /* @__PURE__ */ (0, Q.jsx)(r, {
				variant: "primary",
				onClick: pe,
				children: Y("cleanup:organize.apply")
			}) : null
		] }),
		children: [
			/* @__PURE__ */ (0, Q.jsx)(g, {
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
						children: [i.length ? /* @__PURE__ */ (0, Q.jsx)(xe, {
							"aria-label": Y("cleanup:organize.storageLabel"),
							prefix: Y("cleanup:organize.storagePrefix"),
							className: "w-fit min-w-25",
							selectedKey: s || null,
							onSelectionChange: (e) => {
								e !== null && (o(String(e)), _({
									location: String(e),
									path: ""
								}), C(null), j.reset(), M.reset(), k.current = !1);
							},
							children: i.map((e) => /* @__PURE__ */ (0, Q.jsxs)(Ce, {
								id: e.location,
								textValue: D[e.location] || e.location,
								children: [/* @__PURE__ */ (0, Q.jsx)(De, { mark: re[e.location] || "database" }), D[e.location] || e.location]
							}, e.location))
						}) : null, /* @__PURE__ */ (0, Q.jsxs)("div", {
							className: "flex min-w-0 basis-64 flex-1 items-start gap-2",
							children: [/* @__PURE__ */ (0, Q.jsx)(x, {
								"aria-label": Y("cleanup:organize.pathLabel"),
								className: "min-w-0 flex-1",
								placeholder: Y("cleanup:organize.pathPlaceholder"),
								name: "organize-path",
								autoComplete: "off",
								spellCheck: "false",
								value: y,
								ref: ee,
								isInvalid: S === "path",
								onChange: (e) => {
									_({
										location: s,
										path: e
									}), C(null), j.reset(), M.reset();
								}
							}), /* @__PURE__ */ (0, Q.jsx)(v, {
								icon: rn,
								"aria-label": Y("cleanup:organize.choosePath"),
								...W(M.isPending),
								onClick: () => M.mutate({
									initial: y || i.find((e) => e.location === s)?.roots[0] || "",
									location: s,
									path: y
								})
							})]
						})]
					}),
					/* @__PURE__ */ (0, Q.jsx)("p", {
						className: "text-caption-1-regular text-text-secondary",
						children: ae
					}),
					M.isError ? /* @__PURE__ */ (0, Q.jsxs)(P, {
						tone: "error",
						title: Y("cleanup:organize.pickerFailed"),
						children: [G(M.error), Y("cleanup:organize.pickerFallback")]
					}) : null,
					/* @__PURE__ */ (0, Q.jsx)(x, {
						label: Y("cleanup:organize.fileTemplate"),
						placeholder: "{code}[ {title}]",
						value: d.file,
						ref: w,
						spellCheck: "false",
						isInvalid: S === "file",
						onFocus: () => {
							O("file"), k.current = !0;
						},
						onChange: (e) => de({ file: e })
					}),
					/* @__PURE__ */ (0, Q.jsx)(x, {
						label: Y("cleanup:organize.dirTemplate"),
						placeholder: Y("cleanup:organize.dirTemplatePlaceholder"),
						value: d.dir,
						ref: T,
						spellCheck: "false",
						isInvalid: S === "dir",
						onFocus: () => {
							O("dir"), k.current = !0;
						},
						onChange: (e) => de({ dir: e })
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
								let t = He(e, "label");
								return /* @__PURE__ */ (0, Q.jsx)(r, {
									variant: "secondary",
									size: "small",
									title: e.example || t,
									className: "max-w-full [&>span]:min-w-0 [&>span]:shrink",
									onClick: () => {
										de({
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
						"aria-busy": E.isFetching,
						"data-organize-example": "",
						className: "text-caption-1-regular text-text-secondary",
						children: [Y("cleanup:organize.examplePath"), /* @__PURE__ */ (0, Q.jsx)("code", {
							className: "wrap-anywhere",
							children: E.data?.example || E.data?.error || (E.isError ? G(E.error) : Y("cleanup:organize.previewLoading"))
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
							}), Y("cleanup:organize.insertTarget", { target: Y(te === "file" ? "cleanup:organize.fileTemplate" : "cleanup:organize.dirTemplate") })]
						}), /* @__PURE__ */ (0, Q.jsx)("div", {
							className: "flex flex-wrap gap-1",
							children: n.placeholders.map((e) => {
								let t = Bt(`labels.organizeTemplates.placeholder.${e.key}`, e.label);
								return /* @__PURE__ */ (0, Q.jsx)(r, {
									variant: "ghost",
									size: "small",
									"aria-label": `${t} {${e.key}}`,
									onClick: () => R(e.key),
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
						className: "text-caption-1-regular leading-4.5 text-text-secondary",
						children: ie
					})
				]
			}),
			/* @__PURE__ */ (0, Q.jsx)("div", {
				"aria-live": "polite",
				className: "mt-3 flex flex-col gap-2 empty:hidden",
				children: z
			})
		]
	});
}
// src/react/data-cleanup/orphan-records-card.tsx
var Tn = J("play"), En = Object.fromEntries([
	...fe,
	["rating", Y("catalog:shared.rating")],
	["play_count", Y("catalog:catalogList.plays")],
	["last_played", Y("catalog:catalogList.lastWatched")],
	["o_count", Y("catalog:catalogList.climaxCount")]
]), Dn = () => q.invalidateQueries({
	queryKey: se,
	exact: !0
});
function On(e, t) {
	return Ue({
		title: Y("cleanup:orphans.deleteRecord"),
		holdToConfirm: !0,
		body: Nt(e.records) ? Y("cleanup:orphans.deleteBodyWithActivity", {
			name: e.name,
			records: Nt(e.records)
		}) : Y("cleanup:orphans.deleteBody", { name: e.name }),
		confirmLabel: Y("cleanup:orphans.deleteRecord"),
		danger: !0,
		onConfirm: t
	});
}
async function kn(e, t) {
	t((await Mt(e.id)).blocked.length ? Y("cleanup:orphans.fileRestored", { name: e.name }) : Y("cleanup:orphans.recordDeleted", { name: e.name })), Dn();
}
function An({ item: e, toast: t }) {
	let [n, i] = (0, Z.useState)(e.candidates[0]?.id ?? null), a = Qt({
		mutationFn: () => Le(e.id, Number(n)),
		onSuccess: () => {
			let r = e.candidates.find((e) => e.id === n);
			t(Y("cleanup:orphans.attached", {
				name: e.name,
				target: r?.name ?? Y("cleanup:orphans.selectedFile")
			})), Dn();
		},
		onError: (e) => t(G(e))
	}), o = Qt({ mutationFn: () => kn(e, t) }), s = () => {
		On(e, () => o.mutateAsync());
	}, c = a.isPending || o.isPending;
	return /* @__PURE__ */ (0, Q.jsxs)("span", {
		className: "flex min-w-0 flex-wrap items-center gap-2",
		children: [
			/* @__PURE__ */ (0, Q.jsx)(r, {
				variant: "secondary",
				size: "small",
				...W(c),
				onClick: s,
				children: Y("cleanup:orphans.deleteRecord")
			}),
			e.candidates.length ? /* @__PURE__ */ (0, Q.jsx)(xe, {
				"data-orphan-target": "",
				"aria-label": Y("cleanup:orphans.targetLabel", { name: e.name }),
				prefix: Y("cleanup:orphans.targetPrefix"),
				className: "w-52",
				selectedKey: n,
				onSelectionChange: (e) => {
					e !== null && i(Number(e));
				},
				children: e.candidates.map((e) => /* @__PURE__ */ (0, Q.jsx)(Ce, {
					id: e.id,
					textValue: ze(e),
					children: ze(e)
				}, e.id))
			}) : null,
			e.candidates.length ? /* @__PURE__ */ (0, Q.jsx)(r, {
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
function jn({ item: e }) {
	return /* @__PURE__ */ (0, Q.jsxs)("span", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, Q.jsxs)("span", {
			className: "relative inline-grid aspect-16/10 w-24 flex-none place-items-center max-cleanup-tight:hidden overflow-hidden rounded-lg border border-separator-border bg-media-placeholder text-text-tertiary",
			children: [/* @__PURE__ */ (0, Q.jsx)(Tn, {
				"aria-hidden": !0,
				className: "size-5"
			}), e.has_thumb ? /* @__PURE__ */ (0, Q.jsx)(y, {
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
					e.location ? /* @__PURE__ */ (0, Q.jsx)(Ee, {
						source: e.location,
						label: D[e.location] || e.location
					}) : null
				]
			})]
		})]
	});
}
function Mn({ toast: e }) {
	let [t, n] = (0, Z.useState)([]), r = X({
		queryKey: se,
		queryFn: ({ signal: e }) => lt(e)
	}), i = r.data?.items ?? [], a = { receipt: e }, o = (t) => {
		let n = [{
			id: "delete",
			label: Y("cleanup:orphans.deleteRecord"),
			icon: ne,
			danger: !0,
			run: () => {
				On(t, () => kn(t, e));
			}
		}];
		return t.candidates.length && n.unshift({
			id: "target",
			label: Y("cleanup:orphans.targetLabel", { name: t.name }),
			icon: xt,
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
				t = await Mt(e.map((e) => e.id));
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
			render: (e) => /* @__PURE__ */ (0, Q.jsx)(jn, { item: e })
		},
		{
			id: "records",
			label: Y("cleanup:orphans.columnActivity"),
			width: 176,
			min: 144,
			value: (e) => Nt(e.records),
			filter: {
				values: (e) => Object.keys(e.records).filter((t) => e.records[t]),
				option: (e) => ({ label: En[e] || e })
			},
			render: (e) => /* @__PURE__ */ (0, Q.jsx)("span", {
				className: "block min-w-0 whitespace-normal wrap-anywhere",
				children: Nt(e.records) || Y("cleanup:shared.none")
			})
		},
		{
			id: "target",
			label: Y("cleanup:shared.actions"),
			width: i.some((e) => e.candidates.length) ? 360 : 128,
			min: 128,
			value: (e) => e.candidates.length,
			render: (t) => /* @__PURE__ */ (0, Q.jsx)(An, {
				item: t,
				toast: e
			})
		}
	];
	return /* @__PURE__ */ (0, Q.jsx)("section", {
		id: "orphan-records",
		"aria-labelledby": "orphan-records-title",
		className: "flex scroll-mt-20 flex-col gap-4",
		children: r.isError ? /* @__PURE__ */ (0, Q.jsxs)(h, {
			layout: "stack",
			labelledBy: "orphan-records-title",
			children: [/* @__PURE__ */ (0, Q.jsx)(g, {
				id: "orphan-records-title",
				children: Y("cleanup:tools.orphanRecords")
			}), /* @__PURE__ */ (0, Q.jsx)(R, {
				titleKey: "cleanup:orphans.loadFailed",
				query: r
			})]
		}) : /* @__PURE__ */ (0, Q.jsx)(m, {
			preferenceId: "orphan-records",
			label: Y("cleanup:orphans.tableLabel"),
			items: i,
			columns: c,
			contextOperations: o,
			title: Y("cleanup:tools.orphanRecords"),
			titleId: "orphan-records-title",
			unit: Y("cleanup:orphans.unit"),
			description: I,
			rowId: (e) => String(e.id),
			rowLabel: (e) => e.name,
			selected: t,
			onSelected: n,
			actions: (e) => [{
				items: e,
				host: a,
				action: s(e.length),
				done: () => {
					n([]), Dn();
				}
			}]
		})
	});
}
// src/react/data-cleanup/performer-delete-card.tsx
function Nn({ person: e }) {
	let t = qe("performer", e.k, e.entity_id);
	return /* @__PURE__ */ (0, Q.jsxs)("a", {
		href: Ye("performer", e.k, e.entity_id),
		title: t,
		className: "flex min-w-0 items-center gap-3 text-text-primary",
		children: [/* @__PURE__ */ (0, Q.jsx)("span", {
			"aria-hidden": !0,
			className: We("relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium", w),
			dangerouslySetInnerHTML: { __html: `<span>${Xe(gt(t))}</span>` + Je({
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
function Pn(e, t, n) {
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
			size: _t(n.bytes)
		}),
		Y("cleanup:performerDelete.bodyWarning"),
		...n.shared ? [Y("cleanup:performerDelete.sharedFiles", { count: n.shared })] : [],
		Y("cleanup:performerDelete.bodyExamples", { examples: a })
	].join(Y("cleanup:shared.sentenceGap"));
}
function Fn({ toast: e }) {
	Zt();
	let n = X({
		queryKey: ce,
		queryFn: ({ signal: e }) => Ze(e)
	}), [i, a] = (0, Z.useState)([]), [o, s] = (0, Z.useState)(""), [c, l] = (0, Z.useState)(null), [u, f] = (0, Z.useState)(""), p = {
		receipt: e,
		failure: (e) => f(G(e))
	}, _ = (0, Z.useMemo)(() => [
		{
			id: "name",
			label: Y("cleanup:shared.actress"),
			width: 280,
			min: 160,
			value: (e) => e.k,
			filter: {
				values: (e) => e.k,
				option: (e, t) => ({
					label: qe("performer", e, t?.entity_id),
					searchTerms: t?.aliases,
					leading: t && /* @__PURE__ */ (0, Q.jsx)(d, { person: {
						...t,
						id: t.entity_id,
						name: e
					} })
				})
			},
			render: (e) => /* @__PURE__ */ (0, Q.jsx)(Nn, { person: e })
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
			render: (e) => _t(e.bytes)
		}
	], []), v = o.toLocaleLowerCase(), y = (n.data?.items || []).filter((e) => !v || [
		e.k,
		qe("performer", e.k, e.entity_id),
		...e.aliases
	].some((e) => e.toLocaleLowerCase().includes(v))), x = () => {
		let e = null, t = null;
		return {
			key: "performer-delete",
			label: Y("cleanup:performerDelete.deleteSelected"),
			reversal: "irreversible",
			danger: !0,
			holdToConfirm: !0,
			confirm: async (t) => {
				f("");
				let n = await Qe(t.map((e) => e.entity_id));
				if (!n.total) throw Error(Y("cleanup:performerDelete.nothingToDelete"));
				e = n;
				let r = n.performers.map((e) => qe("performer", e.name, e.id)), i = [...new Set(n.items.map((e) => e.code || e.name || `#${e.id}`))];
				return {
					title: Y("cleanup:performerDelete.confirmTitle"),
					confirmLabel: Y("cleanup:performerDelete.confirm"),
					danger: !0,
					body: Pn(r, i, n)
				};
			},
			run: async () => {
				t = await Ke(e), l(t), await Promise.all([q.invalidateQueries({
					queryKey: ce,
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
			reason: Bt(e.reason_code ?? "", e.reason, e.reason_params)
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
			n.isPending ? /* @__PURE__ */ (0, Q.jsx)("div", { dangerouslySetInnerHTML: { __html: Ve("batch-delete") } }) : n.isError ? /* @__PURE__ */ (0, Q.jsxs)(h, {
				layout: "stack",
				labelledBy: "batch-delete-title",
				children: [/* @__PURE__ */ (0, Q.jsx)(g, {
					id: "batch-delete-title",
					children: Y("cleanup:tools.bulkDelete")
				}), /* @__PURE__ */ (0, Q.jsx)(P, {
					tone: "error",
					title: Y("cleanup:performerDelete.loadFailed"),
					action: /* @__PURE__ */ (0, Q.jsx)(r, {
						variant: "secondary",
						size: "small",
						onClick: () => void n.refetch(),
						children: Y("cleanup:shared.retry")
					}),
					children: G(n.error)
				})]
			}) : /* @__PURE__ */ (0, Q.jsx)(m, {
				preferenceId: "performer-delete",
				label: Y("cleanup:performerDelete.tableLabel"),
				title: Y("cleanup:tools.bulkDelete"),
				titleId: "batch-delete-title",
				unit: Y("cleanup:performerDelete.unit"),
				description: t,
				items: y,
				columns: _,
				rowId: (e) => String(e.entity_id),
				rowLabel: (e) => qe("performer", e.k, e.entity_id),
				selected: i,
				onSelected: a,
				toolbarActions: /* @__PURE__ */ (0, Q.jsx)(b, {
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
						icon: ne
					}
				}]
			}),
			u ? /* @__PURE__ */ (0, Q.jsx)(P, {
				tone: "error",
				title: Y("cleanup:performerDelete.planFailed"),
				children: u
			}) : null,
			c ? /* @__PURE__ */ (0, Q.jsx)(P, {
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
var In = J("git-compare"), Ln = J("rotate-cw"), Rn = Y("cleanup:resourceSync.cleanUpDead"), zn = "px-6 py-3", Bn = "inline-grid w-full grid-flow-col auto-cols-fr gap-4 max-plain-stat-pair:grid-flow-row max-plain-stat-pair:grid-cols-2 max-plain-stat-single:grid-cols-1", Vn = (e) => Number(e || 0).toLocaleString();
function Hn({ scan: e, partial: t = !1 }) {
	let n = e.cache ?? {
		files: 0,
		bytes: 0
	};
	return /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)("div", {
		className: Bn,
		children: (e.sources ?? []).map((e) => /* @__PURE__ */ (0, Q.jsxs)("article", {
			className: Dt(),
			children: [/* @__PURE__ */ (0, Q.jsx)(L, {
				label: ye[e.location] || Y("cleanup:resourceSync.storageFallback"),
				mark: /* @__PURE__ */ (0, Q.jsx)(De, { mark: re[e.location] ?? "database" }),
				aside: /* @__PURE__ */ (0, Q.jsx)(an, {
					online: e.online,
					children: e.online ? Y("cleanup:resourceSync.online") : Y("cleanup:resourceSync.offline")
				}),
				figure: e.online ? Y("cleanup:resourceSync.missingCount", { count: Number(e.missing || 0) }) : "—",
				meta: e.online ? Vt(e) : Y("cleanup:resourceSync.skipped", { summary: Vt(e) }),
				wrapMeta: !0
			}), e.online && e.unreadable > 0 ? /* @__PURE__ */ (0, Q.jsx)("span", {
				className: "self-start",
				children: /* @__PURE__ */ (0, Q.jsxs)(Oe, {
					tone: "warning",
					children: [
						Vn(e.unreadable),
						" ",
						Y("cleanup:resourceSync.unreadableDirs")
					]
				})
			}) : null]
		}, e.location))
	}), !t && /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: Bn,
		children: [
			/* @__PURE__ */ (0, Q.jsx)("article", {
				className: Dt(),
				children: /* @__PURE__ */ (0, Q.jsx)(L, {
					label: Y("cleanup:resourceSync.toPurge"),
					figure: Y("cleanup:resourceSync.purgeCount", { count: Number(jt(e) || 0) }),
					meta: Y("cleanup:resourceSync.purgeHint")
				})
			}),
			/* @__PURE__ */ (0, Q.jsx)("article", {
				className: Dt(),
				children: /* @__PURE__ */ (0, Q.jsx)(L, {
					label: Y("cleanup:resourceSync.toVanish"),
					figure: Y("cleanup:resourceSync.vanishCount", { count: Number(e.vanish || 0) }),
					meta: Y("cleanup:resourceSync.vanishHint")
				})
			}),
			/* @__PURE__ */ (0, Q.jsx)("article", {
				className: Dt(),
				children: /* @__PURE__ */ (0, Q.jsx)(L, {
					label: Y("cleanup:resourceSync.emptyDirs"),
					figure: Y("cleanup:resourceSync.emptyDirCount", { count: Number(e.empty || 0) }),
					meta: Y("cleanup:resourceSync.emptyDirsHint")
				})
			}),
			/* @__PURE__ */ (0, Q.jsx)("article", {
				className: Dt(),
				children: /* @__PURE__ */ (0, Q.jsx)(L, {
					label: Y("cleanup:resourceSync.cache"),
					figure: Y("cleanup:resourceSync.cacheCount", { count: Number(n.files || 0) }),
					meta: n.files ? _t(n.bytes) : ""
				})
			})
		]
	})] });
}
function Un({ toast: t, writeAccess: n }) {
	let a = Xt({
		queryKey: z,
		queryFn: ({ signal: e }) => ft(e),
		start: Kt,
		onFinish: (e) => {
			if (q.invalidateQueries({
				queryKey: ke,
				exact: !0
			}), q.invalidateQueries({
				queryKey: he,
				exact: !0
			}), e.status !== "complete") return;
			let { done: n, left: r } = Pe(e);
			r ? t(Y("cleanup:resourceSync.applyLeftovers", {
				done: Vn(n),
				count: Number(r || 0)
			}), { warning: !0 }) : t(Y("cleanup:resourceSync.cleaned"));
		}
	}), o = Xt({
		queryKey: he,
		queryFn: ({ signal: e }) => pt(e),
		start: qt,
		onStarted: () => a.dismiss()
	}), s = o.start.isPending ? void 0 : o.job, c = o.running || o.start.isPending, l = a.running || a.start.isPending, u = !!o.job && !!a.job, d = u && n?.readOnly === !1, f = s?.status === "complete" || s?.status === "failed", p = Y(c ? "cleanup:resourceSync.scanning" : f ? "cleanup:resourceSync.scanAgain" : "cleanup:resourceSync.checkFiles"), m = (e) => void Ue({
		holdToConfirm: !0,
		title: Rn,
		body: Ne(e),
		confirmLabel: Rn,
		danger: !0,
		onConfirm: () => a.start.mutateAsync(e.scan_id || "")
	}), _ = o.start.isPending || o.start.isError ? null : a.outcome, v = (e) => {
		let t = Pe(e).left > 0;
		return /* @__PURE__ */ (0, Q.jsx)(P, {
			tone: t ? "warning" : "success",
			title: Y(t ? "cleanup:shared.partiallyCompleted" : "cleanup:resourceSync.cleanupResult"),
			children: Ie(e, _t)
		});
	}, y = null, b = null;
	if (_?.status === "failed") b = /* @__PURE__ */ (0, Q.jsx)(P, {
		tone: "error",
		title: Y("cleanup:resourceSync.cleanupIncomplete"),
		action: /* @__PURE__ */ (0, Q.jsx)(i, {
			href: "/tasks",
			size: "small",
			variant: "secondary",
			children: /* @__PURE__ */ (0, Q.jsx)("span", {
				"data-copy-key": "shell.routeTitle.tasks",
				children: Y("shell:routeTitle.tasks")
			})
		}),
		children: K(_, "error") || Y("cleanup:shared.checkTaskLogFiles")
	});
	else if (_) b = v(_);
	else if (a.running) y = /* @__PURE__ */ (0, Q.jsx)(V, {
		embedded: !0,
		kind: H("resource-apply"),
		label: K(a.job) || Y("cleanup:resourceSync.applying")
	});
	else if (o.start.isError) b = /* @__PURE__ */ (0, Q.jsx)(P, {
		tone: "error",
		title: Y("cleanup:resourceSync.scanFailed"),
		children: G(o.start.error)
	});
	else if (o.query.isError && s) b = /* @__PURE__ */ (0, Q.jsx)(R, {
		titleKey: "cleanup:resourceSync.scanStatusUnavailable",
		query: o.query,
		className: zn
	});
	else if (s?.status === "running") {
		let t = zt(s);
		y = /* @__PURE__ */ (0, Q.jsx)(V, {
			embedded: !0,
			kind: H("resource-scan"),
			label: t,
			labelContent: s.total_sources ? /* @__PURE__ */ (0, Q.jsx)(e, { value: t }) : t,
			value: s.completed_sources,
			total: s.total_sources
		}), s.sources?.length && (b = /* @__PURE__ */ (0, Q.jsx)(Hn, {
			scan: s,
			partial: !0
		}));
	} else if (s?.status === "failed") b = /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [s.sources?.length ? /* @__PURE__ */ (0, Q.jsx)(Hn, {
		scan: s,
		partial: !0
	}) : null, /* @__PURE__ */ (0, Q.jsx)(P, {
		tone: "error",
		title: Y("cleanup:resourceSync.scanFailed"),
		children: K(s, "error") || Y("cleanup:resourceSync.backgroundScanFailed")
	})] });
	else if (s?.status === "complete" && s.applied) b = a.job?.status === "complete" ? v(a.job) : /* @__PURE__ */ (0, Q.jsx)(P, {
		tone: "neutral",
		title: Y("cleanup:resourceSync.cleanupResult"),
		children: Y("cleanup:resourceSync.alreadyCleaned")
	});
	else if (s?.status === "complete") {
		let e = vt(s);
		b = /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(Hn, { scan: s }), e ? /* @__PURE__ */ (0, Q.jsx)(P, {
			tone: "neutral",
			title: Y("cleanup:resourceSync.toClean"),
			action: /* @__PURE__ */ (0, Q.jsx)(r, {
				variant: "secondary",
				disabled: !d,
				...W(l),
				onClick: () => {
					d && m(s);
				},
				children: l ? Y("cleanup:resourceSync.applyingButton") : Rn
			}),
			children: Fe(s)
		}) : /* @__PURE__ */ (0, Q.jsx)("p", {
			className: "mr-auto text-body-regular text-notification-success-foreground",
			children: Y("cleanup:resourceSync.nothingToClean")
		})] });
	}
	return a.start.isError && !_ && (b = /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [b, /* @__PURE__ */ (0, Q.jsx)(P, {
		tone: "error",
		title: Y("cleanup:resourceSync.cleanupFailed"),
		children: G(a.start.error)
	})] })), /* @__PURE__ */ (0, Q.jsxs)("section", {
		id: "resource-sync",
		"aria-labelledby": "resource-sync-title",
		className: "flex scroll-mt-20 flex-col gap-4",
		children: [
			n?.readOnly ? /* @__PURE__ */ (0, Q.jsx)(P, {
				tone: "warning",
				action: n.writerUrl ? /* @__PURE__ */ (0, Q.jsx)(i, {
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
			/* @__PURE__ */ (0, Q.jsxs)(h, {
				layout: "split",
				labelledBy: "resource-sync-title",
				footer: /* @__PURE__ */ (0, Q.jsx)(r, {
					"data-resource-scan": !0,
					leadingIcon: f && !c ? Ln : In,
					disabled: !u,
					...W(c),
					onClick: () => {
						u && !c && o.start.mutate();
					},
					children: p
				}),
				children: [
					/* @__PURE__ */ (0, Q.jsx)(g, {
						id: "resource-sync-title",
						gap: "small",
						children: Y("cleanup:tools.resourceSync")
					}),
					/* @__PURE__ */ (0, Q.jsx)("p", {
						className: "max-w-190 text-body-2-regular leading-5 text-text-secondary",
						children: B
					}),
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						"aria-live": "polite",
						className: "mt-4 flex flex-col gap-2 empty:hidden",
						children: [o.query.isPending || a.query.isPending ? /* @__PURE__ */ (0, Q.jsx)("div", {
							role: "status",
							"aria-label": Y("cleanup:resourceSync.statusLoading"),
							"data-skeleton": "",
							className: "skeleton-sheen h-6 rounded-md"
						}) : null, y]
					})
				]
			}),
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				"aria-live": "polite",
				className: "flex flex-col gap-4 empty:hidden",
				children: [
					!o.job && o.query.isError ? /* @__PURE__ */ (0, Q.jsx)(R, {
						titleKey: "cleanup:resourceSync.scanStatusUnavailable",
						query: o.query,
						className: zn
					}) : null,
					a.query.isError ? /* @__PURE__ */ (0, Q.jsx)(R, {
						titleKey: "cleanup:resourceSync.applyStatusUnavailable",
						query: a.query,
						className: zn
					}) : null,
					b
				]
			})
		]
	});
}
// src/react/data-cleanup/western-scrape-card.tsx
var Wn = ["western-scrape"], Gn = (e) => Me("/api/western-scrape", e), $ = (e) => Number(e || 0).toLocaleString();
function Kn({ toast: e }) {
	let t = X({
		queryKey: Wn,
		queryFn: ({ signal: e }) => Gn(e),
		refetchInterval: (e) => e.state.data?.job.status === "running" && 2e3
	}), [n, i] = (0, Z.useState)(""), [a, o] = (0, Z.useState)(!1), [s, c] = (0, Z.useState)(""), l = async (t, n) => {
		o(!0), c("");
		try {
			let r = await U("/api/western-scrape", t);
			return q.setQueryData(Wn, r), n && e(n), !0;
		} catch (e) {
			return c(G(e)), !1;
		} finally {
			o(!1);
		}
	}, u = t.data, d = u?.job, f = d?.status === "running";
	return /* @__PURE__ */ (0, Q.jsxs)(h, {
		layout: "stack",
		labelledBy: "western-scrape-title",
		children: [
			/* @__PURE__ */ (0, Q.jsx)(g, {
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
			t.isError ? /* @__PURE__ */ (0, Q.jsx)(P, {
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
					/* @__PURE__ */ (0, Q.jsx)(x, {
						type: "password",
						label: u?.configured ? "ThePornDB API Token（已保存，填新的可替换）" : "ThePornDB API Token",
						autoComplete: "off",
						value: n,
						onChange: i
					}),
					/* @__PURE__ */ (0, Q.jsx)("p", {
						className: "text-caption-1-regular text-text-secondary",
						children: "在 theporndb.net 免费注册后，从个人设置的 API Tokens 里复制。Token 只保存在本机 Peach 数据目录的 secrets 里。"
					}),
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, Q.jsx)(r, {
							size: "small",
							variant: "secondary",
							disabled: a || !n.trim(),
							onClick: () => void l({
								action: "token",
								token: n
							}, "Token 已验证并保存").then((e) => {
								e && i("");
							}),
							children: "验证并保存 Token"
						}), u?.configured ? /* @__PURE__ */ (0, Q.jsx)(r, {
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
				children: f ? /* @__PURE__ */ (0, Q.jsx)(r, {
					size: "small",
					variant: "secondary",
					disabled: a,
					onClick: () => void l({ action: "cancel" }, "正在停止"),
					children: "停止"
				}) : /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(r, {
					size: "small",
					variant: "primary",
					disabled: a || !u?.configured,
					onClick: () => void l({ action: "start" }, "已开始欧美资料刮削"),
					children: "开始刮削"
				}), /* @__PURE__ */ (0, Q.jsx)(r, {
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
			d && d.status !== "idle" ? /* @__PURE__ */ (0, Q.jsxs)(P, {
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
			s ? /* @__PURE__ */ (0, Q.jsx)(P, {
				tone: "error",
				title: "操作失败",
				children: s
			}) : null
		]
	});
}
// src/react/data-cleanup/jasna-card.tsx
var qn = {
	basicvsrpp: "BasicVSR++（免费，快）",
	"ltx-basic": "LTX 基础（需支持者许可）",
	ltx: "LTX 标准（需支持者许可，慢）",
	"ltx-4step": "LTX 较好（需支持者许可，更慢）",
	"ltx-8step": "LTX 高（需支持者许可，很慢）",
	"ltx-undistilled": "LTX 最高（需支持者许可，极慢）"
}, Jn = {
	queued: "排队中",
	running: "处理中",
	succeeded: "完成",
	failed: "失败",
	cancelled: "已取消",
	interrupted: "中断（可重新开始）"
};
function Yn({ toast: e }) {
	let t = X({
		queryKey: S,
		queryFn: ({ signal: e }) => et(e),
		refetchInterval: (e) => e.state.data && (e.state.data.queue.length || e.state.data.current.asset_id) ? 3e3 : !1
	}), n = t.data, [i, a] = (0, Z.useState)(""), [o, s] = (0, Z.useState)("basicvsrpp"), [c, u] = (0, Z.useState)(""), [d, f] = (0, Z.useState)(!1), [p, m] = (0, Z.useState)(!1), [_, v] = (0, Z.useState)(""), [y, b] = (0, Z.useState)("");
	(0, Z.useEffect)(() => {
		n && (a(n.config.exe), s(n.config.model), u(n.config.extra), f(!!n.config.trash_original));
	}, [
		n?.config.exe,
		n?.config.model,
		n?.config.extra,
		n?.config.trash_original
	]);
	let C = async (t, n) => {
		m(!0), v("");
		try {
			let r = await U("/api/jasna", t);
			q.setQueryData(S, r), r.version && b(r.version), e(n);
		} catch (e) {
			v(G(e));
		} finally {
			m(!1);
		}
	};
	return /* @__PURE__ */ (0, Q.jsxs)(h, {
		layout: "stack",
		labelledBy: "jasna-title",
		children: [
			/* @__PURE__ */ (0, Q.jsx)(g, {
				id: "jasna-title",
				children: "Jasna 去码"
			}),
			/* @__PURE__ */ (0, Q.jsx)("p", {
				className: "text-body-regular text-text-secondary",
				children: "调用本机安装的 Jasna 修复影片里的马赛克。在影片详情页点「用 Jasna 去码」排队，一次处理一部，进度在任务中心。 成品放在原文件夹，名字是「原文件名-去码.mkv」，原片保留，确认没问题后可在原片详情页永久删除。 需要 NVIDIA GTX 16 / RTX 20 系或更新的显卡；第一次使用会先花 15–60 分钟为显卡准备模型。"
			}),
			t.isError ? /* @__PURE__ */ (0, Q.jsx)(P, {
				tone: "error",
				title: "读取状态失败",
				children: G(t.error)
			}) : null,
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, Q.jsx)(x, {
						label: "Jasna 程序位置",
						placeholder: "D:\\Jasna\\jasna.exe",
						value: i,
						onChange: a
					}),
					/* @__PURE__ */ (0, Q.jsx)("p", {
						className: "text-caption-1-regular text-text-secondary",
						children: "从 Jasna 的 GitHub Releases 下载 Windows 版，解压到路径里没有中文和日文的文件夹，填其中 jasna.exe 的完整路径。"
					}),
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						className: "flex flex-col gap-1",
						children: [/* @__PURE__ */ (0, Q.jsx)(O, { children: "修复模型" }), /* @__PURE__ */ (0, Q.jsx)(Se, {
							"aria-label": "修复模型",
							selectedKey: o,
							onSelectionChange: (e) => s(String(e)),
							children: (n?.models || ["basicvsrpp"]).map((e) => /* @__PURE__ */ (0, Q.jsx)(we, {
								id: e,
								children: qn[e] || e
							}, e))
						})]
					}),
					/* @__PURE__ */ (0, Q.jsx)(x, {
						label: "附加参数（可不填）",
						placeholder: "例如 --max-clip-size 60",
						value: c,
						onChange: u
					}),
					/* @__PURE__ */ (0, Q.jsx)(l, {
						isSelected: d,
						onChange: f,
						children: "去码成功后把原片移入回收站（可在回收站还原；成品明显比原片小时保留原片）"
					}),
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, Q.jsx)(r, {
							size: "small",
							variant: "primary",
							disabled: p || !i.trim(),
							onClick: () => void C({
								action: "config",
								exe: i,
								model: o,
								extra: c,
								trash_original: d
							}, "已保存 Jasna 设置"),
							children: "保存"
						}), /* @__PURE__ */ (0, Q.jsx)(r, {
							size: "small",
							variant: "secondary",
							disabled: p || !n?.configured,
							onClick: () => void C({ action: "check" }, "Jasna 可以启动"),
							children: "试启动"
						})]
					}),
					y ? /* @__PURE__ */ (0, Q.jsx)(P, {
						tone: "success",
						title: "Jasna 可以启动",
						children: y
					}) : null,
					_ ? /* @__PURE__ */ (0, Q.jsx)(P, {
						tone: "error",
						title: "操作失败",
						children: _
					}) : null
				]
			}),
			n?.current.asset_id ? /* @__PURE__ */ (0, Q.jsx)(P, {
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
							children: `${Jn[e.status] || e.status} · ${e.name || e.id}`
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
var Xn = ["ai-subtitles"], Zn = {
	"large-v3": "large-v3（最准，推荐）",
	"large-v3-turbo": "large-v3-turbo（更快，略逊）",
	medium: "medium（快，准确度一般）"
}, Qn = {
	queued: "排队中",
	running: "处理中",
	succeeded: "完成",
	failed: "失败",
	cancelled: "已取消",
	interrupted: "中断（可重新开始）"
};
function $n({ toast: e }) {
	let t = X({
		queryKey: Xn,
		queryFn: ({ signal: e }) => Me("/api/ai-subtitles", e),
		refetchInterval: (e) => e.state.data && (e.state.data.queue.length || e.state.data.current.asset_id) ? 3e3 : !1
	}), n = t.data, [i, a] = (0, Z.useState)(""), [o, s] = (0, Z.useState)("large-v3"), [c, u] = (0, Z.useState)(!0), [d, f] = (0, Z.useState)(!1), [p, m] = (0, Z.useState)(""), [_, v] = (0, Z.useState)(""), [y, b] = (0, Z.useState)(!1), [S, C] = (0, Z.useState)("");
	(0, Z.useEffect)(() => {
		n && (a(n.config.exe), s(n.config.model), u(n.config.vocal), f(n.config.bilingual), m(n.config.extra));
	}, [
		n?.config.exe,
		n?.config.model,
		n?.config.vocal,
		n?.config.bilingual,
		n?.config.extra
	]);
	let w = async (t, n) => {
		b(!0), C("");
		try {
			let r = await U("/api/ai-subtitles", t);
			return q.setQueryData(Xn, r), e(n), !0;
		} catch (e) {
			return C(G(e)), !1;
		} finally {
			b(!1);
		}
	};
	return /* @__PURE__ */ (0, Q.jsxs)(h, {
		layout: "stack",
		labelledBy: "ai-subtitles-title",
		children: [
			/* @__PURE__ */ (0, Q.jsx)(g, {
				id: "ai-subtitles-title",
				children: "AI 字幕"
			}),
			/* @__PURE__ */ (0, Q.jsx)("p", {
				className: "text-body-regular text-text-secondary",
				children: "在影片详情页点「生成中文字幕」：先用本机的 Faster-Whisper-XXL 把日语听写成字幕，再交给 DeepSeek 翻成中文。 生成的「原文件名.ja.srt」和「原文件名.zh.srt」放在影片旁边，播放时在字幕菜单里选。一次处理一部，进度在任务中心。"
			}),
			t.isError ? /* @__PURE__ */ (0, Q.jsx)(P, {
				tone: "error",
				title: "读取状态失败",
				children: G(t.error)
			}) : null,
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, Q.jsx)(x, {
						label: "听写程序位置",
						placeholder: "C:\\Users\\你\\Apps\\Faster-Whisper-XXL\\faster-whisper-xxl.exe",
						value: i,
						onChange: a
					}),
					/* @__PURE__ */ (0, Q.jsx)("p", {
						className: "text-caption-1-regular text-text-secondary",
						children: "从 Purfview 的 whisper-standalone-win 的 GitHub Releases 下载 Faster-Whisper-XXL 的 Windows 版，解压后填其中 faster-whisper-xxl.exe 的完整路径。第一次听写会自动下载模型（约 3 GB）。"
					}),
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						className: "flex flex-col gap-1",
						children: [/* @__PURE__ */ (0, Q.jsx)(O, { children: "听写模型" }), /* @__PURE__ */ (0, Q.jsx)(Se, {
							"aria-label": "听写模型",
							selectedKey: o,
							onSelectionChange: (e) => s(String(e)),
							children: (n?.models || ["large-v3"]).map((e) => /* @__PURE__ */ (0, Q.jsx)(we, {
								id: e,
								children: Zn[e] || e
							}, e))
						})]
					}),
					/* @__PURE__ */ (0, Q.jsx)(l, {
						isSelected: c,
						onChange: u,
						children: "先分离人声再听写（背景音乐和杂音多时更准，稍慢）"
					}),
					/* @__PURE__ */ (0, Q.jsx)(l, {
						isSelected: d,
						onChange: f,
						children: "中日双语字幕（中文在上，日文在下）"
					}),
					/* @__PURE__ */ (0, Q.jsx)(x, {
						label: "附加参数（可不填）",
						placeholder: "例如 --vad_method pyannote_v3",
						value: p,
						onChange: m
					}),
					/* @__PURE__ */ (0, Q.jsx)("div", {
						className: "flex flex-wrap gap-2",
						children: /* @__PURE__ */ (0, Q.jsx)(r, {
							size: "small",
							variant: "primary",
							disabled: y || !i.trim(),
							onClick: () => void w({
								action: "config",
								exe: i,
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
					/* @__PURE__ */ (0, Q.jsx)(x, {
						type: "password",
						autoComplete: "off",
						value: _,
						onChange: v,
						label: n?.key_saved ? "DeepSeek API Key（已保存，填新的可替换）" : "DeepSeek API Key"
					}),
					/* @__PURE__ */ (0, Q.jsx)("p", {
						className: "text-caption-1-regular text-text-secondary",
						children: "在 platform.deepseek.com 的 API Keys 页面创建。Key 只保存在本机 Peach 数据目录的 secrets 里。"
					}),
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, Q.jsx)(r, {
							size: "small",
							variant: "secondary",
							disabled: y || !_.trim(),
							onClick: () => void w({
								action: "key",
								key: _
							}, "Key 已验证并保存").then((e) => {
								e && v("");
							}),
							children: "验证并保存 Key"
						}), n?.key_saved ? /* @__PURE__ */ (0, Q.jsx)(r, {
							size: "small",
							variant: "ghost",
							disabled: y,
							onClick: () => void w({
								action: "key",
								key: ""
							}, "已删除 Key"),
							children: "删除 Key"
						}) : null]
					})
				]
			}),
			S ? /* @__PURE__ */ (0, Q.jsx)(P, {
				tone: "error",
				title: "操作失败",
				children: S
			}) : null,
			n?.current.asset_id ? /* @__PURE__ */ (0, Q.jsx)(P, {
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
							children: `${Qn[e.status] || e.status} · ${e.name || e.id}`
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
var er = ["junk-rules"];
function tr({ toast: e }) {
	let t = X({
		queryKey: er,
		queryFn: ({ signal: e }) => Me("/api/junk-rules", e)
	}), n = t.data, [a, o] = (0, Z.useState)(""), [s, c] = (0, Z.useState)(!1), [l, u] = (0, Z.useState)("");
	(0, Z.useEffect)(() => {
		n && o(String(n.short_ad_minutes));
	}, [n?.short_ad_minutes]);
	let d = async () => {
		c(!0), u("");
		try {
			let t = await U("/api/junk-rules", { short_ad_minutes: Number(a) || 0 });
			q.setQueryData(er, t), await q.invalidateQueries({ queryKey: ["junk-queue"] }), await q.invalidateQueries({ queryKey: ["junk-summary"] }), e(t.short_ad_minutes ? `已保存：短于 ${t.short_ad_minutes} 分钟的视频按广告处理` : "已关闭短视频广告规则");
		} catch (e) {
			u(G(e));
		} finally {
			c(!1);
		}
	};
	return /* @__PURE__ */ (0, Q.jsxs)(h, {
		layout: "stack",
		labelledBy: "short-ads-title",
		children: [
			/* @__PURE__ */ (0, Q.jsx)(g, {
				id: "short-ads-title",
				children: "短视频广告"
			}),
			/* @__PURE__ */ (0, Q.jsx)("p", {
				className: "text-body-regular text-text-secondary",
				children: "时长短于设定分钟数的视频按广告处理：新扫描入库的自动移入回收站，在回收站里可以还原。 文件名自带番号的（可能是预告或没下完的正片）不自动移，只放进「垃圾文件」等你判断。 点过「不是垃圾」、标过喜欢或有字幕的视频不会被移走。填 0 关闭。"
			}),
			t.isError ? /* @__PURE__ */ (0, Q.jsx)(P, {
				tone: "error",
				title: "读取设置失败",
				children: G(t.error)
			}) : null,
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-wrap items-end gap-2",
				children: [/* @__PURE__ */ (0, Q.jsx)(x, {
					label: "短于多少分钟算广告",
					inputMode: "numeric",
					value: a,
					onChange: o,
					placeholder: "例如 5"
				}), /* @__PURE__ */ (0, Q.jsx)(r, {
					size: "small",
					variant: "primary",
					disabled: s || a.trim() === "",
					onClick: () => void d(),
					children: "保存"
				})]
			}),
			l ? /* @__PURE__ */ (0, Q.jsx)(P, {
				tone: "error",
				title: "保存失败",
				children: l
			}) : null,
			n && n.short_ad_minutes > 0 ? /* @__PURE__ */ (0, Q.jsxs)(P, {
				tone: "info",
				title: `库里现在有 ${n.matching.toLocaleString()} 个短于 ${n.short_ad_minutes} 分钟的视频`,
				children: ["已经在库里的不会自己消失：到「垃圾文件」页，它们排在最前面，确认后可以一键全部移入回收站。", /* @__PURE__ */ (0, Q.jsx)("span", {
					className: "mt-2 block",
					children: /* @__PURE__ */ (0, Q.jsx)(i, {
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
function nr({ toast: e }) {
	let [t, n] = (0, Z.useState)(null), [i, a] = (0, Z.useState)(!1), [o, s] = (0, Z.useState)(""), c = async (t) => {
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
	return /* @__PURE__ */ (0, Q.jsxs)(h, {
		layout: "stack",
		labelledBy: "filename-performers-title",
		children: [
			/* @__PURE__ */ (0, Q.jsx)(g, {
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
					/* @__PURE__ */ (0, Q.jsx)(r, {
						size: "small",
						variant: "secondary",
						disabled: i,
						onClick: () => void c("filename-preview"),
						children: "看看能认出多少"
					}),
					/* @__PURE__ */ (0, Q.jsx)(r, {
						size: "small",
						variant: "primary",
						disabled: i || !t?.count,
						onClick: () => void c("filename-apply"),
						children: t ? `全部认上（${t.count} 部）` : "全部认上"
					}),
					/* @__PURE__ */ (0, Q.jsx)(r, {
						size: "small",
						variant: "ghost",
						disabled: i,
						onClick: () => void c("filename-undo"),
						children: "撤回按文件名认的"
					})
				]
			}),
			o ? /* @__PURE__ */ (0, Q.jsx)(P, {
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
function rr({ toast: e }) {
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: "flex flex-col gap-6",
		children: [/* @__PURE__ */ (0, Q.jsx)(ir, { toast: e }), /* @__PURE__ */ (0, Q.jsx)(nr, { toast: e })]
	});
}
function ir({ toast: e }) {
	let [t, n] = (0, Z.useState)(""), [i, a] = (0, Z.useState)(null), [o, s] = (0, Z.useState)([]), [c, u] = (0, Z.useState)(!1), [d, f] = (0, Z.useState)(""), p = async (e) => {
		u(!0), f("");
		try {
			let n = await U("/api/folder-performers", {
				parent: t,
				...e
			});
			return a(n), s(n.folders), n;
		} catch (e) {
			return f(G(e)), null;
		} finally {
			u(!1);
		}
	}, m = (e, t) => s((n) => n.map((n, r) => r === e ? {
		...n,
		...t
	} : n)), _ = o.filter((e) => e.selected && e.name.trim()), v = _.reduce((e, t) => e + t.videos, 0), y = async () => {
		let t = await p({
			action: "apply",
			folders: _.map(({ folder: e, name: t }) => ({
				folder: e,
				name: t
			}))
		});
		t?.applied && (e(`已设好 ${t.applied.performers} 位艺人，关联 ${t.applied.videos} 部视频`), t.applied.skipped.length && f(`有 ${t.applied.skipped.length} 个没设上：${t.applied.skipped.join("；")}`));
	};
	return /* @__PURE__ */ (0, Q.jsxs)(h, {
		layout: "stack",
		labelledBy: "folder-performers-title",
		children: [
			/* @__PURE__ */ (0, Q.jsx)(g, {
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
					children: /* @__PURE__ */ (0, Q.jsx)(x, {
						label: "上一级目录",
						placeholder: "D:\\Downloads\\欧美",
						value: t,
						onChange: n
					})
				}), /* @__PURE__ */ (0, Q.jsx)(r, {
					size: "small",
					variant: "secondary",
					disabled: c || !t.trim(),
					onClick: () => void p({ action: "preview" }),
					children: "列出子文件夹"
				})]
			}),
			d ? /* @__PURE__ */ (0, Q.jsx)(P, {
				tone: "error",
				title: "操作失败",
				children: d
			}) : null,
			i && !o.length ? /* @__PURE__ */ (0, Q.jsx)(P, {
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
							/* @__PURE__ */ (0, Q.jsx)(l, {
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
								children: /* @__PURE__ */ (0, Q.jsx)(x, {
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
				i?.truncated ? /* @__PURE__ */ (0, Q.jsx)("p", {
					className: "text-caption-1-regular text-text-secondary",
					children: "子文件夹太多，只列出前 500 个。"
				}) : null,
				/* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, Q.jsx)(r, {
						size: "small",
						variant: "primary",
						disabled: c || !_.length,
						onClick: () => void y(),
						children: `设为 ${_.length} 位艺人的文件夹（${v} 部视频）`
					}), /* @__PURE__ */ (0, Q.jsx)(r, {
						size: "small",
						variant: "ghost",
						disabled: c,
						onClick: () => {
							Ue({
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
function ar({ toast: e, writeAccess: t }) {
	let n = X({
		queryKey: N,
		queryFn: ({ signal: e }) => ot(e)
	});
	return n.isError ? /* @__PURE__ */ (0, Q.jsx)(R, {
		titleKey: "cleanup:resourceSync.storageLoadFailed",
		query: n
	}) : n.isPending ? /* @__PURE__ */ (0, Q.jsx)("p", {
		role: "status",
		children: Y("cleanup:resourceSync.storageLoading")
	}) : yt(n.data) ? /* @__PURE__ */ (0, Q.jsx)(Un, {
		toast: e,
		writeAccess: t
	}) : /* @__PURE__ */ (0, Q.jsxs)(h, {
		layout: "stack",
		label: Y("cleanup:tools.resourceSync"),
		children: [
			/* @__PURE__ */ (0, Q.jsx)(g, { children: Y("cleanup:tools.resourceSync") }),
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
function or({ tool: e, toast: t, failure: n, writeAccess: r }) {
	let i = (e) => t(e), a;
	switch (e) {
		case "organize":
			a = /* @__PURE__ */ (0, Q.jsx)(wn, {
				toast: i,
				failure: n
			});
			break;
		case "resource-sync":
			a = /* @__PURE__ */ (0, Q.jsx)(ar, {
				toast: t,
				writeAccess: r
			});
			break;
		case "orphan-records":
			a = /* @__PURE__ */ (0, Q.jsx)(Mn, { toast: i });
			break;
		case "media-repair":
			a = /* @__PURE__ */ (0, Q.jsx)(un, { toast: i });
			break;
		case "links":
			a = /* @__PURE__ */ (0, Q.jsx)(yn, {});
			break;
		case "batch-delete":
			a = /* @__PURE__ */ (0, Q.jsx)(Fn, { toast: i });
			break;
		case "western-scrape":
			a = /* @__PURE__ */ (0, Q.jsx)(Kn, { toast: i });
			break;
		case "jasna":
			a = /* @__PURE__ */ (0, Q.jsx)(Yn, { toast: i });
			break;
		case "ai-subtitles":
			a = /* @__PURE__ */ (0, Q.jsx)($n, { toast: i });
			break;
		case "short-ads":
			a = /* @__PURE__ */ (0, Q.jsx)(tr, { toast: i });
			break;
		case "folder-performers": a = /* @__PURE__ */ (0, Q.jsx)(rr, { toast: i });
	}
	return /* @__PURE__ */ (0, Q.jsx)(tn, { children: a });
}
// src/react/data-cleanup/data-cleanup-page.tsx
function sr(e, t) {
	return e.data === void 0 ? e.isError ? {
		figure: Y("cleanup:overview.loadFailed"),
		state: "error"
	} : {
		figure: Y("cleanup:overview.loading"),
		state: "loading"
	} : t(e.data);
}
function cr({ section: e, label: t, icon: n, value: r, open: i }) {
	return /* @__PURE__ */ (0, Q.jsx)("button", {
		type: "button",
		className: Dt({ interactive: !0 }),
		"data-cleanup-go": e,
		"data-entry-state": r.state,
		"aria-busy": r.state === "loading" || void 0,
		onClick: () => i(e),
		children: /* @__PURE__ */ (0, Q.jsx)(L, {
			label: t,
			icon: n,
			figure: r.figure,
			meta: r.meta
		})
	});
}
function lr({ tool: e, navigate: t }) {
	let n = J(e.icon);
	return /* @__PURE__ */ (0, Q.jsx)(sn, {
		label: e.title,
		icon: n,
		summary: e.description,
		attributes: { "data-cleanup-tool": e.key },
		onOpen: () => t(e.path + location.search)
	});
}
var ur = J("square-check-big"), dr = J("sparkles"), fr = J("file-stack"), pr = J("file-archive"), mr = J("trash"), hr = () => {
	for (let e of [
		ve,
		de,
		p,
		C
	]) q.invalidateQueries({
		queryKey: e,
		exact: !0
	});
};
function gr({ toast: e, open: t, navigate: n }) {
	let r = X({
		queryKey: ve,
		queryFn: ({ signal: e }) => mt(e)
	}), i = X({
		queryKey: de,
		queryFn: ({ signal: e }) => ut(e)
	}), a = X({
		queryKey: p,
		queryFn: ({ signal: e }) => $e(e)
	}), l = X({
		queryKey: C,
		queryFn: ({ signal: e }) => tt(e)
	}), u = X({
		queryKey: ke,
		queryFn: ({ signal: e }) => ht(e)
	});
	return (0, Z.useEffect)(() => {
		let e = s[location.hash];
		e && Tt.replace(e + location.search);
	}, []), /* @__PURE__ */ (0, Q.jsxs)(tn, { children: [
		/* @__PURE__ */ (0, Q.jsxs)("section", {
			"aria-labelledby": "cleanup-pending",
			className: "flex flex-col gap-4",
			children: [/* @__PURE__ */ (0, Q.jsx)(be, {
				id: "cleanup-pending",
				children: Y("cleanup:overview.needsAttention")
			}), /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: le,
				children: [
					/* @__PURE__ */ (0, Q.jsx)(cr, {
						section: "review",
						label: Y("cleanup:overview.review"),
						icon: ur,
						open: t,
						value: sr(r, Lt)
					}),
					/* @__PURE__ */ (0, Q.jsx)(cr, {
						section: "duplicates",
						label: Y("cleanup:overview.duplicates"),
						icon: fr,
						open: t,
						value: sr(a, (e) => Number(e.total || 0) ? {
							figure: Y("cleanup:overview.duplicateGroups", {
								count: Number(e.total),
								files: Number(e.files || 0).toLocaleString()
							}),
							meta: Y("cleanup:overview.reclaimable", { size: _t(e.reclaimable || 0) })
						} : { figure: Y("cleanup:overview.noDuplicates") })
					}),
					/* @__PURE__ */ (0, Q.jsx)(cr, {
						section: "ads",
						label: Y("cleanup:overview.junkFiles"),
						icon: pr,
						open: t,
						value: sr(l, (e) => ({
							figure: Y("cleanup:overview.junkUndecided", { count: Number(e.pending_total || 0) }),
							meta: bt(e)
						}))
					}),
					/* @__PURE__ */ (0, Q.jsx)(cr, {
						section: "quality",
						label: Y("cleanup:overview.hdUpgrades"),
						icon: dr,
						open: t,
						value: sr(i, (e) => ({ figure: Y("cleanup:overview.upgradesPending", { count: Number(e.total || 0) }) }))
					}),
					/* @__PURE__ */ (0, Q.jsx)(cr, {
						section: "trash",
						label: Y("cleanup:overview.trash"),
						icon: mr,
						open: t,
						value: sr(u, (e) => ({
							figure: Y("cleanup:overview.trashCount", { count: Number(e.total || 0) }),
							meta: e.total ? Y("cleanup:overview.trashSize", { size: _t(e.bytes || 0) }) : Y("cleanup:overview.trashEmptyHint")
						}))
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, Q.jsx)("div", {
			id: "libraryProcessing",
			className: "scroll-mt-20",
			children: /* @__PURE__ */ (0, Q.jsx)(A, {
				toast: (t) => e(t),
				onComplete: hr
			})
		}),
		/* @__PURE__ */ (0, Q.jsxs)("section", {
			"aria-labelledby": "cleanup-maintenance",
			className: "flex flex-col gap-4",
			children: [/* @__PURE__ */ (0, Q.jsx)(be, {
				id: "cleanup-maintenance",
				children: Y("cleanup:overview.maintenanceSection")
			}), /* @__PURE__ */ (0, Q.jsx)("div", {
				className: o,
				children: c.filter((e) => e.key !== "batch-delete").map((e) => /* @__PURE__ */ (0, Q.jsx)(lr, {
					tool: e,
					navigate: n
				}, e.key))
			})]
		}),
		/* @__PURE__ */ (0, Q.jsxs)("section", {
			"aria-labelledby": "cleanup-deletion",
			className: "flex flex-col gap-4",
			children: [/* @__PURE__ */ (0, Q.jsx)(be, {
				id: "cleanup-deletion",
				children: Y("cleanup:overview.deletionSection")
			}), /* @__PURE__ */ (0, Q.jsx)("div", {
				className: o,
				children: c.filter((e) => e.key === "batch-delete").map((e) => /* @__PURE__ */ (0, Q.jsx)(lr, {
					tool: e,
					navigate: n
				}, e.key))
			})]
		})
	] });
}
export { gr as DataCleanupPage, or as DataCleanupToolPage };

//# debugId=02c356a5-6506-4ae2-a571-0ff928ec000b