(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "f50acccc-867e-4403-8c42-f729a212e633", e._sentryDebugIdIdentifier = "sentry-dbid-f50acccc-867e-4403-8c42-f729a212e633");
	} catch {}
})();
import { $ea3928288112382f$export$439d29a4e110a164 as e, $fe21c36db05242bb$export$d7b12c4107be0d61 as t, Button as n, ButtonLink as r, Checkbox as i, CheckboxGlyph as a, Chip as o, CollapseChevron as s, CollapseRegion as c, DEFAULT_CATEGORY as l, DataTable as u, DataTableFooter as d, ENTITY_REVIEW_KINDS as ee, Ea as te, EmptyState as f, ExternalLink as ne, FIELDSET_FOOT as re, FilterGlassRows as p, FilterSearch as m, Gg as h, InputBase as g, LEGACY_AVATAR_IMG as _, LinkButton as v, Note as y, REVIEW_CATEGORIES as b, REVIEW_DECISION_LABELS as ie, REVIEW_KEY as x, REVIEW_LABELS as S, REVIEW_QUEUES as C, REVIEW_QUEUE_LABELS as w, RadioDot as T, RadioGroup as E, Select as D, SelectItem as O, SelectionActions as k, SelectionDock as A, SortableBoardTabs as ae, TextField as j, Wt as M, Xf as oe, Yt as se, __toESM as N, apiGet as ce, apiSend as P, avatarInner as F, b1 as le, busyProps as I, canApprove as ue, cardClass as L, codedText as de, commonReviewSources as fe, composingKey as pe, confirmModal as me, currentReviewRow as he, cx as R, decisionPayload as ge, decisionReceipt as _e, defaultChoice as ve, enterPageSelection as ye, errorMessage as z, exitPageSelection as be, fetchReview as xe, filterReviewRows as Se, gB as B, groupReviewRows as Ce, isReviewCategory as we, joinList as Te, l7 as Ee, localTime as De, m7 as Oe, mirrorText as ke, pendingGenres as V, queryClient as Ae, quoted as H, recordGenre as U, reloadReview as je, require_jsx_runtime as Me, require_react as Ne, reviewGroupingOptions as Pe, reviewQueueData as Fe, reviewQueueOf as Ie, reviewWindow as Le, rowEvidence as Re, rowFieldName as ze, rowSelectionOperation as W, rowSubject as Be, rowTags as G, rowTitle as Ve, s7 as He, selectReviewRange as Ue, serverLabel as K, serverLabelList as We, settleReviewRows as Ge, submitDecision as Ke, t as q, useMutation as qe, useNavigationOrder as Je, useOverlayScrollbar as Ye, usePageSelection as Xe, useQuery as Ze, useRectangleSelection as Qe, useViewGlide as $e, useWorkContextMenu as et } from "./peach-app.js";
import { Page as tt } from "./peach-app.page-QAncjzM1.js";
import { ComparisonText as J } from "./peach-app.comparison-text-CyF--PA8.js";
// src/react/review/auto-landings.ts
var Y = /* @__PURE__ */ N(Ne(), 1), nt = "/api/review/auto-landings", rt = "/api/review/auto-landings/revert", it = ["review", "auto-landings"], X = (e) => K(e.field_code ?? "", e.field), at = (e) => K(e.label_code ?? "", e.label), ot = (e) => ce(nt, e), st = (e) => ce(`${nt}?items=${encodeURIComponent(e.join("\n"))}`), ct = (e, t) => P(rt, {
	items: e,
	token: t
}), lt = (e) => e.at === null ? "" : De((/* @__PURE__ */ new Date(e.at * 1e3)).toISOString()), Z = (e) => e.code || e.name || (e.asset_id ? `#${e.asset_id}` : q("manage:autoLandings.unknownVideo")), Q = (e) => e ? H(e) : q("manage:autoLandings.emptyValue"), ut = (e) => e.tags.length ? Te(e.tags) : e.value, dt = (e) => e.tags.length ? q("manage:autoLandings.existingTagsKept") : q("manage:autoLandings.previousValue", { value: e.previous.length ? Te(e.previous.map(Q)) : q("manage:autoLandings.emptyValue") });
function ft(e) {
	return [
		...e.restores.map((e) => q("manage:autoLandings.previewRestore", {
			video: Z(e),
			field: X(e),
			current: Q(e.current),
			previous: Q(e.previous)
		})),
		...e.tags.map((e) => q("manage:autoLandings.previewRemoveTag", {
			video: Z(e),
			tag: e.tag
		})),
		...e.changed.map((e) => e.gone ? q("manage:autoLandings.previewGone", {
			video: Z(e),
			field: X(e)
		}) : q("manage:autoLandings.previewEdited", {
			video: Z(e),
			field: X(e)
		}))
	];
}
function pt(e) {
	let t = [e.restores.length ? q("manage:autoLandings.previewRestoreCount", { count: e.restores.length }) : "", e.tags.length ? q("manage:autoLandings.previewRemoveTags", { count: e.tags.length }) : ""].filter(Boolean);
	return [
		t.length ? q("manage:autoLandings.previewRevert", {
			count: e.decisions,
			details: t.join(q("shell:format.clauseSeparator"))
		}) : q("manage:autoLandings.previewRevertNothing", { count: e.decisions }),
		e.changed.length ? q("manage:autoLandings.previewUnchanged", { count: e.changed.length }) : "",
		q("manage:autoLandings.revertBackupNote")
	].filter(Boolean).join(q("shell:format.sentenceGap"));
}
function mt(e) {
	let t = [e.restored ? q("manage:autoLandings.resultRestoreCount", { count: e.restored }) : "", e.removed_tags ? q("manage:autoLandings.resultRemovedTags", { count: e.removed_tags }) : ""].filter(Boolean);
	return t.length ? q("manage:autoLandings.resultSummaryDetails", {
		count: e.decisions,
		details: t.join(q("shell:format.clauseSeparator"))
	}) : q("manage:autoLandings.resultSummary", { count: e.decisions });
}
// src/react/review/auto-landings-card.tsx
var $ = Me(), ht = q("manage:autoLandings.description");
function gt({ item: t, openItem: n }) {
	let r = t.asset_id && !t.gone ? () => n(t.asset_id) : void 0;
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, $.jsxs)("button", {
			type: "button",
			disabled: !r,
			onClick: r,
			className: "flex aspect-card-cover w-16 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-media-placeholder outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring disabled:cursor-default",
			children: [t.preview_url ? /* @__PURE__ */ (0, $.jsx)("img", {
				src: t.preview_url,
				alt: "",
				loading: "lazy",
				className: "size-full object-cover"
			}) : /* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-caption-1-regular text-text-secondary",
				children: q("manage:shared.noCover")
			}), /* @__PURE__ */ (0, $.jsx)(e, { children: q("manage:autoLandings.openVideo", { name: Z(t) }) })]
		}), /* @__PURE__ */ (0, $.jsxs)("span", {
			className: "flex min-w-0 flex-1 flex-col gap-0.5",
			children: [/* @__PURE__ */ (0, $.jsxs)("span", {
				className: "truncate text-body-medium text-text-primary",
				children: [Z(t), t.assets > 1 ? /* @__PURE__ */ (0, $.jsx)("small", {
					className: "ml-1 text-caption-1-regular text-text-secondary",
					children: q("manage:autoLandings.fileCount", { count: t.assets })
				}) : null]
			}), /* @__PURE__ */ (0, $.jsx)("small", {
				title: t.name,
				className: "truncate text-caption-1-regular text-text-secondary",
				children: t.gone ? q("manage:autoLandings.videoGone") : t.name
			})]
		})]
	});
}
function _t({ item: e }) {
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 flex-col gap-0.5",
		children: [/* @__PURE__ */ (0, $.jsxs)("span", {
			title: ut(e),
			className: "truncate text-body-regular text-text-primary",
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-text-secondary",
				children: q("shell:format.labelPrefix", { label: X(e) })
			}), ut(e)]
		}), /* @__PURE__ */ (0, $.jsx)("small", {
			title: dt(e),
			className: "truncate text-caption-1-regular text-text-secondary",
			children: dt(e)
		})]
	});
}
function vt({ locked: e, openItem: t, toast: n }) {
	let [r, i] = (0, Y.useState)([]), [a, o] = (0, Y.useState)(null), s = Ze({
		queryKey: it,
		queryFn: ({ signal: e }) => ot(e)
	}), c = s.data?.items ?? [], l = (e) => {
		let t = null, n = null;
		return {
			key: "revert",
			label: q("manage:autoLandings.revertSelected", { count: e }),
			reversal: "irreversible",
			confirm: async (e) => (t = await st(e.map((e) => e.item_key)), {
				title: q("manage:autoLandings.revertTitle"),
				body: pt(t),
				items: ft(t),
				confirmLabel: q("manage:shared.revert")
			}),
			run: async () => {
				n = await ct(t.items, t.token), o(n), Ae.invalidateQueries({ queryKey: x });
			},
			receipt: () => n ? mt(n) : ""
		};
	}, d = {
		receipt: n,
		failure: (e) => n(z(e))
	};
	if (!c.length && !a && !s.isError) return null;
	let ee = [
		{
			id: "work",
			label: q("manage:shared.video"),
			width: 300,
			min: 240,
			value: (e) => Z(e),
			render: (e) => /* @__PURE__ */ (0, $.jsx)(gt, {
				item: e,
				openItem: t
			})
		},
		{
			id: "written",
			label: q("manage:autoLandings.columnWritten"),
			width: 320,
			min: 220,
			value: (e) => `${X(e)}${ut(e)}`,
			filter: { values: X },
			render: (e) => /* @__PURE__ */ (0, $.jsx)(_t, { item: e })
		},
		{
			id: "rule",
			label: q("manage:autoLandings.columnRule"),
			width: 142,
			min: 100,
			value: at,
			filter: { values: at },
			render: (e) => /* @__PURE__ */ (0, $.jsx)("span", {
				title: at(e),
				className: "block truncate text-body-2-regular text-text-secondary",
				children: at(e)
			})
		},
		{
			id: "at",
			label: q("manage:autoLandings.columnTime"),
			width: 152,
			min: 132,
			value: (e) => e.at ?? 0,
			filter: {
				range: "timestamp",
				value: (e) => e.at
			},
			render: (e) => /* @__PURE__ */ (0, $.jsx)("span", {
				title: e.batch,
				className: "whitespace-nowrap tabular-nums text-caption-1-regular text-text-secondary",
				children: lt(e) || q("manage:autoLandings.timeUnknown")
			})
		}
	];
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		"aria-labelledby": "auto-landings-title",
		className: "flex flex-col gap-4",
		children: [a ? /* @__PURE__ */ (0, $.jsxs)(y, {
			tone: "success",
			title: mt(a),
			children: [/* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-2-regular",
				children: q("manage:autoLandings.backupDone", { path: a.backup })
			}), a.changed.length ? /* @__PURE__ */ (0, $.jsxs)("p", {
				className: "flex flex-wrap items-center gap-x-2 gap-y-1 text-body-2-regular",
				children: [q("manage:autoLandings.leftUnchanged", { count: a.changed.length }), a.changed.map((e) => e.gone ? /* @__PURE__ */ (0, $.jsx)("span", {
					className: "text-text-secondary",
					children: q("manage:autoLandings.deletedAsset", { id: e.asset_id })
				}, `${e.asset_id}:${e.field}`) : /* @__PURE__ */ (0, $.jsx)(v, {
					size: "small",
					onClick: () => t(e.asset_id),
					children: Z(e)
				}, `${e.asset_id}:${e.field}`))]
			}) : null]
		}) : null, s.isError ? /* @__PURE__ */ (0, $.jsx)(y, {
			tone: "error",
			title: q("manage:autoLandings.loadFailed"),
			children: z(s.error)
		}) : c.length ? /* @__PURE__ */ (0, $.jsx)(u, {
			preferenceId: "auto-landings",
			label: q("manage:autoLandings.title"),
			items: c,
			columns: ee,
			title: q("manage:autoLandings.title"),
			titleId: "auto-landings-title",
			unit: q("manage:autoLandings.unit"),
			description: ht,
			rowId: (e) => e.item_key,
			rowLabel: (e) => `${Z(e)} ${X(e)}`,
			selected: r,
			onSelected: i,
			contextOperations: ({ asset_id: e, gone: n }) => e && !n ? [{
				id: "open",
				label: q("catalog:mediaActions.open"),
				icon: h,
				run: () => t(e)
			}] : [],
			actions: (t, n) => [{
				action: l(t.length),
				items: t,
				host: d,
				disabled: e,
				done: n,
				rowAction: {
					label: q("manage:shared.revert"),
					icon: le
				}
			}]
		}) : null]
	});
}
// src/react/review/bulk-toolbar.tsx
function yt(e) {
	let { groupOptions: t, groupBy: r, onGroupBy: i, groups: a, filter: o, onFilter: s, pageKeys: c, allKeys: l = c, selected: u, onSelected: d, selectedRows: ee, metadata: te, busy: f, feedback: ne, onUnifySource: re, actions: h, queueView: g = "pending", queueCounts: _, onQueueChange: v, locked: y, fields: b, fieldFilter: ie, onFieldFilter: x, onAdoptOfficial: S, search: T = "", onSearch: E } = e, k = c.length > 0 || !!E && !!T, ae = c.filter((e) => u.has(e)), j = ae.length > 0 && ae.length === c.length, M = l.length > c.length && l.every((e) => u.has(e)), oe = fe(ee), se = te && ee.some((e) => (e.candidates?.length || 0) > 1), N = oe.length ? q("manage:reviewToolbar.sourceForAll") : q("manage:reviewToolbar.noCommonSource"), ce = (0, Y.useRef)(null), P = (0, Y.useRef)(null), F = (0, Y.useRef)(null), [le, I] = (0, Y.useState)(!1), ue = $e(ce, P, "[data-entity-state][aria-pressed=\"true\"]", g);
	return (0, Y.useLayoutEffect)(() => {
		let e = P.current, t = F.current, n = e?.parentElement, r = e?.closest("[data-review-filter]");
		if (!e || !t || !n || !r) return;
		let i = () => I(t.offsetHeight > 0 && Math.abs(n.getBoundingClientRect().top - t.getBoundingClientRect().top) < 1), a = new ResizeObserver(i);
		for (let n of [
			r,
			e,
			t
		]) a.observe(n);
		return i(), () => a.disconnect();
	}, []), /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(p, {
		label: q("manage:reviewToolbar.filters"),
		topLabel: q("manage:reviewToolbar.processingStatus"),
		attrs: { "data-review-filter": "" },
		className: "mb-0 flex-row flex-wrap",
		topClassName: "max-w-full flex-none",
		bottomClassName: k ? "min-h-12 max-w-full flex-none [&>*]:shrink-0" : "hidden",
		bottomRef: F,
		panes: /* @__PURE__ */ (0, $.jsx)("span", {
			ref: ce,
			"data-view-glide": "",
			"aria-hidden": "true"
		}),
		top: /* @__PURE__ */ (0, $.jsxs)("div", {
			ref: P,
			role: "group",
			"aria-label": q("manage:reviewToolbar.reviewStatus"),
			"data-entity-states": "",
			onPointerLeave: ue.leave,
			children: [C.map((e) => /* @__PURE__ */ (0, $.jsxs)("button", {
				type: "button",
				"data-entity-state": e,
				"data-entity-press": "",
				disabled: f,
				"aria-pressed": g === e,
				onPointerEnter: ue.hover,
				onClick: () => {
					e !== g && v(e);
				},
				children: [
					/* @__PURE__ */ (0, $.jsx)("span", {
						"data-copy-key": `review.queue.${e}`,
						children: w[e]
					}),
					" ",
					/* @__PURE__ */ (0, $.jsx)("span", {
						className: "ms-1.5 tabular-nums text-caption-1-medium text-text-secondary",
						children: _ ? _[e].toLocaleString() : /* @__PURE__ */ (0, $.jsx)("span", {
							className: "skeleton-sheen inline-block h-3.5 w-4 rounded-md align-middle",
							"aria-hidden": !0
						})
					})
				]
			}, e)), /* @__PURE__ */ (0, $.jsx)("span", {
				"data-entity-sep": "",
				"aria-hidden": "true",
				className: le ? void 0 : "invisible"
			})]
		}),
		bottom: k ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [E ? /* @__PURE__ */ (0, $.jsx)(m, {
			compact: !0,
			label: q("manage:reviewPage.search"),
			value: T,
			onQuery: E
		}) : null, c.length ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
			te && b.length ? /* @__PURE__ */ (0, $.jsxs)(D, {
				"aria-label": q("manage:reviewToolbar.filterField"),
				size: "sm",
				prefix: /* @__PURE__ */ (0, $.jsx)("span", {
					"data-copy-key": "review.filter.field",
					className: "pointer-events-auto",
					children: q("manage:reviewToolbar.field")
				}),
				selectedKey: ie || "*",
				isDisabled: f,
				onSelectionChange: (e) => {
					e !== null && x(String(e) === "*" ? "" : String(e));
				},
				children: [/* @__PURE__ */ (0, $.jsx)(O, {
					id: "*",
					children: q("manage:shared.all")
				}), b.map((e) => /* @__PURE__ */ (0, $.jsx)(O, {
					id: e.key,
					children: `${e.title} · ${e.rows.length}`
				}, e.key))]
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(D, {
				"aria-label": q("manage:reviewToolbar.groupBy"),
				size: "sm",
				selectedKey: r,
				onSelectionChange: (e) => {
					e !== null && i(String(e));
				},
				children: t.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(O, {
					id: e,
					children: t
				}, e))
			}),
			a.length > 1 ? /* @__PURE__ */ (0, $.jsxs)(D, {
				"aria-label": q(r === "field" ? "manage:reviewToolbar.filterFieldGroup" : "manage:reviewToolbar.filterGroup"),
				size: "sm",
				prefix: q("manage:reviewToolbar.group"),
				selectedKey: o || "*",
				onSelectionChange: (e) => {
					e !== null && s(String(e) === "*" ? "" : String(e));
				},
				children: [/* @__PURE__ */ (0, $.jsx)(O, {
					id: "*",
					children: q("manage:shared.all")
				}), a.map((e) => /* @__PURE__ */ (0, $.jsx)(O, {
					id: e.key,
					children: `${e.title} · ${e.rows.length}`
				}, e.key))]
			}) : null,
			y ? null : /* @__PURE__ */ (0, $.jsx)(n, {
				variant: "secondary",
				size: "small",
				leadingIcon: Ee,
				"aria-pressed": j,
				disabled: f,
				onClick: () => {
					let e = new Set(u);
					for (let t of c) j ? e.delete(t) : e.add(t);
					d(e);
				},
				children: q(j ? "manage:reviewToolbar.clearSelection" : o ? "manage:reviewToolbar.selectGroup" : "manage:reviewToolbar.selectPage")
			}),
			!y && te && g === "pending" && S ? /* @__PURE__ */ (0, $.jsx)(n, {
				variant: "primary",
				size: "small",
				disabled: f,
				onClick: S,
				children: "全部采用官方资料"
			}) : null,
			y || l.length <= c.length || M ? null : /* @__PURE__ */ (0, $.jsx)(n, {
				variant: "secondary",
				size: "small",
				disabled: f,
				onClick: () => d(/* @__PURE__ */ new Set([...u, ...l])),
				children: q("manage:reviewToolbar.selectAll", { count: l.length })
			})
		] }) : null] }) : null
	}), /* @__PURE__ */ (0, $.jsxs)(A, {
		label: q("manage:reviewToolbar.selectedDock"),
		visible: !y && u.size > 0,
		count: q("manage:reviewToolbar.selectedCount", { count: u.size }),
		actions: h,
		leading: se && g !== "ignored" ? /* @__PURE__ */ (0, $.jsxs)(D, {
			"aria-label": q("manage:reviewToolbar.sourceForAll"),
			size: "sm",
			selectedKey: "",
			isDisabled: f || !oe.length,
			onSelectionChange: (e) => {
				e !== null && e !== "" && re(String(e));
			},
			children: [/* @__PURE__ */ (0, $.jsx)(O, {
				id: "",
				children: N
			}), oe.map((e) => /* @__PURE__ */ (0, $.jsx)(O, {
				id: e,
				children: e
			}, e))]
		}) : null,
		children: [/* @__PURE__ */ (0, $.jsx)(n, {
			variant: "ghost",
			size: "small",
			disabled: f,
			onClick: be,
			children: q("manage:reviewToolbar.deselect")
		}), ne ? /* @__PURE__ */ (0, $.jsx)("p", {
			role: "status",
			className: "w-full text-body-2-regular text-text-secondary",
			children: ne
		}) : null]
	})] });
}
// src/react/boardui/components/base/radio/radio-card.tsx
function bt({ className: e, title: n, description: r, ref: i, ...a }) {
	return /* @__PURE__ */ (0, $.jsx)(t, {
		ref: i,
		...a,
		className: (t) => R("group flex w-full items-center justify-between gap-3 rounded-2lg border border-border-button-default py-3 pe-5 ps-4 select-none", "transition-colors duration-150 ease", t.isHovered && !t.isDisabled ? "bg-background-primary-hover" : "bg-background-primary-default", t.isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer", typeof e == "function" ? e(t) : e),
		children: (e) => /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsxs)("span", {
			className: "flex min-w-0 flex-col gap-0.5",
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				className: "truncate text-body-medium text-text-primary",
				children: n
			}), r != null && /* @__PURE__ */ (0, $.jsx)("span", {
				className: "truncate text-body-regular text-text-secondary",
				children: r
			})]
		}), /* @__PURE__ */ (0, $.jsx)("span", {
			className: "flex shrink-0 items-center py-1",
			children: /* @__PURE__ */ (0, $.jsx)(T, {
				size: "md",
				selected: e.isSelected,
				focusVisible: e.isFocusVisible
			})
		})] })
	});
}
// src/react/review/candidate-form.tsx
var xt = {
	title: q("manage:shared.title"),
	original_title: q("manage:reviewCandidate.originalTitle"),
	runtime: q("manage:reviewCandidate.sourceRuntime"),
	director: q("manage:reviewCandidate.director"),
	label: "Label",
	poster_url: q("manage:reviewCandidate.poster"),
	cover_url: q("manage:shared.cover"),
	screenshot_urls: q("manage:reviewCandidate.screenshots"),
	trailer_url: q("manage:reviewCandidate.trailer")
}, St = "reviewgenretags";
function Ct({ tags: e }) {
	return e.length ? /* @__PURE__ */ (0, $.jsx)("datalist", {
		id: St,
		children: e.map((e) => /* @__PURE__ */ (0, $.jsx)("option", { value: e }, e))
	}) : null;
}
function wt({ candidate: e, row: t }) {
	let [r, i] = (0, Y.useState)(!1), a = (0, Y.useId)(), o = Object.entries(e.catalog_evidence || {}).filter(([, e]) => e && e.display_value);
	return o.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "min-w-0",
		children: [/* @__PURE__ */ (0, $.jsxs)(n, {
			variant: "secondary",
			size: "small",
			leadingIcon: s,
			"aria-expanded": r,
			"aria-controls": a,
			"aria-label": q(r ? "manage:reviewCandidate.collapseEvidence" : "manage:reviewCandidate.expandEvidence", { source: e.source || q("manage:reviewCandidate.thisSource") }),
			onClick: () => i(!r),
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				"data-copy-key": "review.card.source_evidence",
				children: q("manage:reviewCandidate.sourceEvidence")
			}), ` · ${o.length}`]
		}), /* @__PURE__ */ (0, $.jsx)(c, {
			id: a,
			open: r,
			children: /* @__PURE__ */ (0, $.jsx)("dl", {
				className: "flex min-w-0 flex-col gap-2 px-3 pt-2 pb-1",
				children: o.map(([n, r]) => /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex min-w-0 flex-wrap gap-x-2",
					children: [
						/* @__PURE__ */ (0, $.jsx)("dt", {
							className: "text-caption-1-regular text-text-tertiary",
							children: xt[n] || n
						}),
						/* @__PURE__ */ (0, $.jsx)("dd", {
							className: "min-w-0 text-body-2-regular break-words text-text-primary",
							children: /* @__PURE__ */ (0, $.jsx)(J, {
								value: de(r, "display_value"),
								reference: n === t.field && t.current_value ? t.current_value : de(t.candidates?.find((t) => t.candidate_key !== e.candidate_key && t.catalog_evidence?.[n]?.display_value)?.catalog_evidence?.[n], "display_value")
							})
						}),
						We(r.warnings, r.warning_codes, r.warning_params).map((e) => /* @__PURE__ */ (0, $.jsx)("small", {
							className: "w-full text-caption-1-regular text-status-yellow-text",
							children: e
						}, e))
					]
				}, n))
			})
		})]
	}) : null;
}
function Tt(e) {
	let t = e.content_id || e.provider_id;
	return `${e.source || q("manage:reviewQueue.unspecifiedSource")}${e.official ? ` · ${q("manage:reviewCandidate.officialFirst")}` : ""}${t ? ` · ID ${t}` : ""}`;
}
function Et({ candidate: e, reference: t }) {
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 flex-col gap-2 whitespace-normal wrap-anywhere",
		children: [/* @__PURE__ */ (0, $.jsx)("span", {
			className: "text-body-regular text-text-primary",
			children: /* @__PURE__ */ (0, $.jsx)(J, {
				value: e.display_value || "",
				reference: t
			})
		}), We(e.warnings, e.warning_codes, e.warning_params).map((e) => /* @__PURE__ */ (0, $.jsx)("span", {
			className: "text-body-2-regular text-status-yellow-text",
			children: e
		}, e))]
	});
}
function Dt({ row: e, fieldName: t, value: n, onChange: r, locked: i }) {
	let a = e.candidates || [];
	return a.length ? a.length === 1 ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 flex-col gap-2",
		children: [/* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col gap-2 rounded-2lg bg-background-primary-default px-4 py-3",
			children: [/* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-medium text-text-primary",
				children: Tt(a[0])
			}), /* @__PURE__ */ (0, $.jsx)(Et, {
				candidate: a[0],
				reference: e.current_value || void 0
			})]
		}), /* @__PURE__ */ (0, $.jsx)(wt, {
			candidate: a[0],
			row: e
		})]
	}) : /* @__PURE__ */ (0, $.jsx)(E, {
		"aria-label": q("manage:reviewCandidate.sourceFor", { field: t || q("manage:scanFetch.slowWhatMetadata") }),
		value: n,
		isDisabled: i,
		onChange: r,
		children: /* @__PURE__ */ (0, $.jsx)("div", {
			className: "flex min-w-0 flex-col gap-3",
			children: a.map((t) => /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex min-w-0 flex-col gap-1",
				children: [/* @__PURE__ */ (0, $.jsx)(bt, {
					value: t.candidate_key,
					className: "relative items-start",
					title: /* @__PURE__ */ (0, $.jsx)("span", {
						title: Tt(t),
						children: Tt(t)
					}),
					description: /* @__PURE__ */ (0, $.jsx)(Et, {
						candidate: t,
						reference: e.current_value || a.find((e) => e.candidate_key !== t.candidate_key)?.display_value
					})
				}), /* @__PURE__ */ (0, $.jsx)(wt, {
					candidate: t,
					row: e
				})]
			}, t.candidate_key))
		})
	}) : null;
}
function Ot({ genre: e, tags: t, locked: r, toast: i }) {
	let [a, o] = (0, Y.useState)(""), [s, c] = (0, Y.useState)(""), l = qe({
		mutationFn: (t) => U(e, t),
		onSuccess: async (t, n) => {
			t.ok ? (i(n ? q("manage:reviewCandidate.mapped", {
				genre: e,
				tag: n
			}) : q("manage:reviewCandidate.markedNonContent", { genre: e })), await je()) : c(t.error || q("manage:reviewCandidate.mapRejected"));
		},
		onError: (e) => c(z(e))
	}), u = () => {
		let e = a.trim();
		e ? (c(""), l.mutate(e)) : c(q("manage:reviewCandidate.tagRequired"));
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-wrap items-center gap-2",
		children: [
			/* @__PURE__ */ (0, $.jsx)("b", {
				lang: "ja",
				className: "text-body-medium text-text-primary",
				children: e
			}),
			/* @__PURE__ */ (0, $.jsx)(j, {
				"aria-label": q("manage:reviewCandidate.tagFor", { genre: e }),
				value: a,
				onChange: o,
				maxLength: 40,
				isDisabled: r || l.isPending,
				className: "min-w-40 flex-1",
				children: /* @__PURE__ */ (0, $.jsx)(g, {
					size: "small",
					list: t.length ? St : void 0,
					autoComplete: "off",
					placeholder: q("manage:reviewCandidate.tagPlaceholder"),
					onKeyDown: (e) => {
						e.key !== "Enter" || pe(e.nativeEvent) || (e.preventDefault(), u());
					}
				})
			}),
			/* @__PURE__ */ (0, $.jsx)(n, {
				variant: "secondary",
				size: "small",
				disabled: r || l.isPending,
				onClick: u,
				children: q("manage:reviewCandidate.map")
			}),
			/* @__PURE__ */ (0, $.jsx)(n, {
				variant: "secondary",
				size: "small",
				disabled: r || l.isPending,
				onClick: () => {
					c(""), l.mutate("");
				},
				children: q("manage:reviewCandidate.notContent")
			}),
			s ? /* @__PURE__ */ (0, $.jsx)("p", {
				role: "status",
				className: "w-full text-body-2-regular text-text-error-primary",
				children: s
			}) : null
		]
	});
}
function kt({ row: e, tags: t, locked: n, toast: r }) {
	let i = V(e);
	return i.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
		role: "group",
		"aria-label": q("manage:reviewCandidate.unmappedGenres"),
		className: "flex flex-col gap-2 border-t border-separator-border pt-4",
		children: [/* @__PURE__ */ (0, $.jsx)("h5", {
			className: "text-body-2-medium text-text-secondary",
			children: q("manage:reviewCandidate.unmappedGenresCount", { count: i.length })
		}), /* @__PURE__ */ (0, $.jsx)("div", {
			role: "list",
			className: "flex flex-col",
			children: i.map((e, i) => /* @__PURE__ */ (0, $.jsx)("div", {
				role: "listitem",
				className: `py-3 first:pt-0 last:pb-0 ${i ? "border-t border-separator-border" : ""}`,
				children: /* @__PURE__ */ (0, $.jsx)(Ot, {
					genre: e,
					tags: t,
					locked: n,
					toast: r
				})
			}, e))
		})]
	}) : null;
}
// src/react/review/review-evidence.tsx
var At = (e = "") => /^https?:\/\//i.test(e) ? e : "", jt = (e = "") => At(e) || (e.startsWith("/") && !e.startsWith("//") ? e : "");
function Mt({ url: e }) {
	let t = jt(e || "");
	return /* @__PURE__ */ (0, $.jsx)(Nt, { source: t }, t);
}
function Nt({ source: e }) {
	let [t, r] = (0, Y.useState)("idle");
	return (0, Y.useEffect)(() => {
		if (t !== "loading") return;
		let e = setTimeout(() => r("failed"), 3e4);
		return () => clearTimeout(e);
	}, [t]), /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "relative flex h-review-image items-center justify-center overflow-hidden rounded-surface bg-background-secondary-default",
		children: [t === "loading" ? /* @__PURE__ */ (0, $.jsx)("span", {
			role: "status",
			"aria-busy": "true",
			"aria-label": q("manage:reviewEvidence.loadingImage"),
			"data-skeleton": "",
			className: "absolute inset-0 skeleton-sheen"
		}) : null, e && (t === "loading" || t === "ready") ? /* @__PURE__ */ (0, $.jsx)("img", {
			src: e,
			alt: q("manage:reviewEvidence.candidateImageAlt"),
			referrerPolicy: "no-referrer",
			decoding: "async",
			className: `size-full object-contain ${t === "loading" ? "invisible" : ""}`,
			onLoad: () => r("ready"),
			onError: () => r("failed")
		}) : e ? /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex flex-col items-center gap-2",
			children: [t === "failed" ? /* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-body-2-regular text-text-secondary",
				children: q("manage:reviewEvidence.imageNotFound")
			}) : null, /* @__PURE__ */ (0, $.jsx)(n, {
				variant: "secondary",
				size: "small",
				"aria-label": t === "failed" ? q("manage:reviewEvidence.retryImage") : void 0,
				onClick: () => r("loading"),
				children: q(t === "failed" ? "manage:shared.retryNow" : "manage:reviewEvidence.viewImage")
			})]
		}) : /* @__PURE__ */ (0, $.jsx)("span", {
			className: "text-body-2-regular text-text-secondary",
			children: q("manage:reviewEvidence.imageNotFound")
		})]
	});
}
function Pt({ asset: t, openItem: r }) {
	let i = t.name || "";
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, $.jsxs)("button", {
			type: "button",
			onClick: () => r(t.id),
			className: "flex aspect-card-cover w-20 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-2lg bg-media-placeholder outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring",
			children: [t.preview_url ? /* @__PURE__ */ (0, $.jsx)("img", {
				src: t.preview_url,
				alt: "",
				loading: "lazy",
				className: "size-full object-cover"
			}) : /* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-caption-1-regular text-text-secondary",
				children: q("manage:shared.noCover")
			}), /* @__PURE__ */ (0, $.jsx)(e, { children: q("manage:reviewEvidence.openOriginalNamed", { name: i }) })]
		}), /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col items-start gap-1",
			children: [/* @__PURE__ */ (0, $.jsx)("b", {
				title: i,
				className: "w-full truncate text-body-medium text-text-primary",
				children: t.code || i || q("manage:reviewEvidence.originalVideo")
			}), /* @__PURE__ */ (0, $.jsx)(n, {
				variant: "secondary",
				size: "small",
				leadingIcon: h,
				onClick: () => r(t.id),
				children: q("manage:reviewEvidence.openOriginal")
			})]
		})]
	});
}
function Ft({ kind: e, name: t, works: n, avatar: r, openEntity: i }) {
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, $.jsx)("button", {
			type: "button",
			"aria-label": q("manage:reviewEvidence.openCreator", { name: t }),
			onClick: () => i(e, t),
			className: `relative inline-grid size-11 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium text-text-secondary outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring ${_}`,
			dangerouslySetInnerHTML: { __html: r }
		}), /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col items-start",
			children: [/* @__PURE__ */ (0, $.jsx)("button", {
				type: "button",
				onClick: () => i(e, t),
				"data-inline-action": "",
				className: "max-w-full cursor-pointer truncate text-body-medium text-text-primary",
				children: t
			}), n ? /* @__PURE__ */ (0, $.jsx)("small", {
				className: "tabular-nums text-body-2-regular text-text-secondary",
				children: q("manage:reviewEvidence.videoCount", { count: n })
			}) : null]
		})]
	});
}
function It({ row: e, openItem: t, openEntity: i, onReveal: a, revealing: o, note: s }) {
	let c = At(e.profile_url || ""), l = (e.preview_assets || []).slice(0, 6), u = Math.max(0, Number(e.video_count || e.videos || 0));
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, $.jsx)("h5", {
				className: "text-body-medium text-text-primary",
				children: q("manage:reviewEvidence.pendingPerson", { name: e.babepedia_name || q("manage:reviewEvidence.unlabeled") })
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [c ? /* @__PURE__ */ (0, $.jsx)(r, {
					"data-button-link": "",
					variant: "secondary",
					size: "small",
					trailingIcon: M,
					href: c,
					target: "_blank",
					rel: "noopener noreferrer",
					children: /* @__PURE__ */ (0, $.jsx)("span", {
						"data-external-link-label": "",
						children: q("manage:reviewEvidence.sourceProfile")
					})
				}) : null, /* @__PURE__ */ (0, $.jsx)(n, {
					variant: "secondary",
					size: "small",
					onClick: () => i("creator", e.creator || ""),
					children: q("manage:reviewEvidence.viewAllVideos", { count: u })
				})]
			}),
			/* @__PURE__ */ (0, $.jsx)(Mt, { url: e.preview_url }),
			l.length ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("h5", {
				className: "text-body-medium text-text-primary",
				children: q("manage:reviewEvidence.localSamples")
			}), /* @__PURE__ */ (0, $.jsx)("ul", {
				className: "flex flex-col gap-1",
				children: l.map((e) => /* @__PURE__ */ (0, $.jsxs)("li", {
					className: "flex min-w-0 items-center gap-2",
					children: [/* @__PURE__ */ (0, $.jsx)(n, {
						variant: "ghost",
						size: "small",
						className: "min-w-0",
						onClick: () => t(e.id),
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							title: e.name,
							className: "block max-w-full truncate",
							children: e.name
						})
					}), /* @__PURE__ */ (0, $.jsx)(n, {
						variant: "ghost",
						size: "small",
						"aria-label": q("manage:reviewEvidence.revealNamed", { name: e.name }),
						...I(o === e.id),
						onClick: () => a(e.id),
						children: q("manage:reviewEvidence.fileLocation")
					})]
				}, e.id))
			})] }) : /* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-2-regular text-text-secondary",
				children: q("manage:reviewEvidence.noLocalSamples")
			}),
			s ? /* @__PURE__ */ (0, $.jsx)("p", {
				role: "status",
				className: "text-body-2-regular text-text-error-primary",
				children: s
			}) : null
		]
	});
}
function Lt({ assets: t, picked: n, onPicked: r, locked: i }) {
	let [o, s] = (0, Y.useState)(null), c = new Set(n), l = (e, n) => {
		if (i) return;
		let a = new Set(c);
		if (n && o !== null) {
			let [n, r] = [Math.min(o, e), Math.max(o, e)];
			for (let e = n; e <= r; e++) a.add(t[e].id);
		} else {
			let n = t[e].id;
			a.has(n) ? a.delete(n) : a.add(n);
		}
		s(e), r(t.filter((e) => a.has(e.id)).map((e) => e.id));
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ (0, $.jsx)(k, {
			prefix: /* @__PURE__ */ (0, $.jsx)("span", {
				className: "tabular-nums text-body-2-regular text-text-secondary",
				children: q("manage:reviewEvidence.selectedOfTotal", {
					count: c.size,
					total: t.length
				})
			}),
			actions: [{
				label: q("manage:shared.selectAll"),
				disabled: i,
				onPress: () => r(t.map((e) => e.id))
			}, {
				label: q("manage:reviewEvidence.clearSelection"),
				disabled: i,
				onPress: () => r([])
			}]
		}), /* @__PURE__ */ (0, $.jsx)("div", {
			className: "review-asset-grid gap-1.5",
			children: t.map((t, n) => {
				let r = c.has(t.id);
				return /* @__PURE__ */ (0, $.jsxs)("button", {
					type: "button",
					"aria-pressed": r,
					title: t.name,
					onClick: (e) => l(n, e.shiftKey),
					className: `relative aspect-card-cover cursor-pointer overflow-hidden rounded-surface bg-media-placeholder outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-border-focus-ring ${r ? "opacity-100 ring-2 ring-border-button-active ring-inset" : "opacity-50"}`,
					children: [
						/* @__PURE__ */ (0, $.jsx)("img", {
							src: `/poster?id=${t.id}&c=4`,
							alt: "",
							loading: "lazy",
							className: "size-full object-cover"
						}),
						/* @__PURE__ */ (0, $.jsx)("span", {
							className: "absolute top-1 right-1",
							children: /* @__PURE__ */ (0, $.jsx)(a, {
								size: "sm",
								state: {
									isSelected: r,
									isIndeterminate: !1,
									isFocusVisible: !1,
									isDisabled: i,
									isHovered: !1
								}
							})
						}),
						/* @__PURE__ */ (0, $.jsx)(e, { children: q(r ? "manage:reviewEvidence.assetSelected" : "manage:reviewEvidence.assetUnselected", { name: t.name || t.id }) })
					]
				}, t.id);
			})
		})]
	});
}
// src/react/review/review-card.tsx
var Rt = L({
	variant: "filled",
	padding: "none",
	className: "flex flex-col overflow-hidden"
}), zt = "flex min-h-6 min-w-0 items-center", Bt = 2, Vt = (e) => e === "western_identity" ? "h-review-card-tall" : "h-review-card";
function Ht(e) {
	let { category: t, row: r, choice: a, onChoice: s, selected: c, onSelect: l, locked: u, busy: d, problem: ne, genreTags: p, onDecide: m, handlers: g, queueView: _ = "pending" } = e, v = (0, Y.useRef)(!1), y = Ye(), b = t === "metadata_fields", x = ee[t] || "", S = String(r.creator || "").trim(), C = !!x && !!S, w = Ve(t, r), T = ze(t, r), E = Be(t, r), D = Re(r), O = G(r), k = ue(t, r), A = r.comparison_assets || [], ae = r.preview_assets || [], j = ie[r.decision || ""], M = A.length > 1 ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [A.slice(0, Bt).map((e) => /* @__PURE__ */ (0, $.jsx)(Pt, {
			asset: e,
			openItem: g.openItem
		}, e.id)), A.length > Bt ? /* @__PURE__ */ (0, $.jsx)("p", {
			className: "text-body-2-regular text-text-secondary",
			children: q("manage:reviewCard.moreComparison", { count: A.length - Bt })
		}) : null]
	}) : C ? /* @__PURE__ */ (0, $.jsx)(Ft, {
		kind: x,
		name: S,
		works: Number(r.video_count || r.videos || 0),
		openEntity: g.openEntity,
		avatar: F(S, r.entity_id ? {
			id: r.entity_id,
			has_image: !!r.has_image,
			image_version: r.image_version,
			avatar_focus: r.avatar_focus
		} : null, null, x)
	}) : r.asset_id ? /* @__PURE__ */ (0, $.jsx)(Pt, {
		openItem: g.openItem,
		asset: {
			id: r.asset_id,
			name: r.asset_name,
			code: r.code,
			preview_url: r.asset_preview_url
		}
	}) : null, N = b ? /* @__PURE__ */ (0, $.jsx)(Dt, {
		row: r,
		fieldName: T,
		value: a.candidateKey,
		onChange: (e) => s({
			...a,
			candidateKey: e
		}),
		locked: u
	}) : t === "creator_tags" ? ae.length ? /* @__PURE__ */ (0, $.jsx)(Lt, {
		assets: ae,
		picked: a.assets,
		locked: u,
		onPicked: (e) => s({
			...a,
			assets: e
		})
	}) : /* @__PURE__ */ (0, $.jsx)(f, {
		size: "compact",
		icon: te,
		title: q("manage:reviewCard.noFramesTitle"),
		children: r.video_count ? q("manage:reviewCard.noFramesBody", { count: r.video_count }) : q("manage:reviewCard.noFramesBodyUncounted")
	}) : t === "fc2_similarity" ? null : t === "western_identity" ? /* @__PURE__ */ (0, $.jsx)(It, {
		row: r,
		openItem: g.openItem,
		openEntity: g.openEntity,
		onReveal: g.onReveal,
		revealing: g.revealing,
		note: g.revealNote
	}) : /* @__PURE__ */ (0, $.jsx)(Mt, { url: r.preview_url }), ce = C ? M : T ? /* @__PURE__ */ (0, $.jsxs)("h4", {
		className: R(zt, "flex-wrap gap-2"),
		children: [/* @__PURE__ */ (0, $.jsx)("span", {
			title: T,
			className: "flex max-w-full min-w-0 overflow-hidden rounded-md",
			children: /* @__PURE__ */ (0, $.jsx)(o, {
				variant: "caption",
				color: "neutral",
				children: T
			})
		}), /* @__PURE__ */ (0, $.jsx)("span", {
			title: E,
			className: "min-w-0 truncate text-body-medium text-text-primary",
			children: E
		})]
	}) : /* @__PURE__ */ (0, $.jsx)("h4", {
		className: zt,
		children: /* @__PURE__ */ (0, $.jsx)("span", {
			title: w,
			className: "min-w-0 truncate text-body-medium text-text-primary",
			children: w
		})
	}), P = et(), L = [];
	if (A.length <= 1) {
		if (C) L.push({
			id: "entity",
			label: S,
			icon: oe,
			run: () => g.openEntity(x, S)
		});
		else if (r.asset_id) {
			let e = r.asset_id;
			L.push({
				id: "open",
				label: q("catalog:mediaActions.open"),
				icon: h,
				run: () => g.openItem(e)
			});
		}
	}
	u || (L.push(W(c, () => l(!1, !c))), _ !== "ignored" && L.push({
		id: "approve",
		label: q("manage:reviewDecision.approve"),
		icon: He,
		disabled: d || !k,
		run: () => m("approved")
	}), L.push(_ === "pending" ? {
		id: "later",
		label: q("manage:reviewDecision.later"),
		icon: B,
		disabled: d,
		run: () => m("skipped")
	} : {
		id: "restore",
		label: q("manage:reviewDecision.moveToPending"),
		icon: le,
		disabled: d,
		run: () => m("restore")
	}), _ !== "ignored" && L.push({
		id: "ignore",
		label: q("manage:shared.ignore"),
		icon: se,
		disabled: d,
		run: () => m("rejected")
	}));
	let de = {
		key: r.item_key,
		operations: L
	};
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		"aria-label": w,
		"data-review-key": r.item_key,
		"data-rectangle-key": r.item_key,
		tabIndex: -1,
		className: R(Rt, Vt(t)),
		onContextMenu: (e) => {
			e.target.closest("input, textarea, select, [contenteditable]") || P.onContextMenu(e, de);
		},
		onKeyDown: (e) => {
			e.target.closest("input, textarea, select, [contenteditable]") || P.onKeyDown(e, de);
		},
		children: [
			P.menu,
			/* @__PURE__ */ (0, $.jsxs)("header", {
				className: "flex min-w-0 shrink-0 items-center gap-2 border-b border-separator-border px-5 py-4",
				children: [
					u ? null : /* @__PURE__ */ (0, $.jsx)("span", {
						className: R(zt, "shrink-0"),
						onPointerDownCapture: (e) => {
							v.current = e.shiftKey;
						},
						onKeyDownCapture: (e) => {
							v.current = e.shiftKey;
						},
						children: /* @__PURE__ */ (0, $.jsx)(i, {
							isSelected: c,
							"aria-label": q("manage:reviewCard.selectItem", { title: w }),
							onChange: (e) => l(v.current, e)
						})
					}),
					/* @__PURE__ */ (0, $.jsx)("div", {
						className: "min-w-0 flex-1",
						children: ce
					}),
					j ? /* @__PURE__ */ (0, $.jsx)(o, {
						variant: "caption",
						color: "neutral",
						children: j
					}) : null
				]
			}),
			/* @__PURE__ */ (0, $.jsx)("div", {
				className: "relative mx-5 flex min-w-0 min-h-0 flex-1 flex-col",
				children: /* @__PURE__ */ (0, $.jsxs)("div", {
					ref: y,
					className: "flex min-w-0 min-h-0 flex-1 flex-col gap-4 overflow-y-auto py-4",
					children: [
						r.source_name ? /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary",
							children: q("manage:reviewCard.sourceSpelling", { name: r.source_name })
						}) : null,
						!C && (r.board || r.assets) ? /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary",
							children: q("manage:reviewCard.comparisonFiles", { count: Number(r.video_count || r.assets || 0) })
						}) : null,
						!C && M ? M : null,
						b && (D || r.current_value !== void 0) ? /* @__PURE__ */ (0, $.jsxs)("div", {
							role: "region",
							"aria-label": q("manage:reviewCard.currentInfo"),
							className: "flex min-w-0 flex-col gap-1 border-b border-separator-border pb-4",
							children: [
								/* @__PURE__ */ (0, $.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, $.jsx)("h5", {
										"data-copy-key": "review.card.current_value",
										className: "text-caption-1-medium text-text-secondary",
										children: q("manage:reviewCard.currentValue")
									}), r.current_owner?.startsWith("user:") || r.current_owner?.startsWith("review:") ? /* @__PURE__ */ (0, $.jsx)(o, {
										variant: "caption",
										color: "neutral",
										children: q("manage:reviewCard.manuallyConfirmed")
									}) : null]
								}),
								/* @__PURE__ */ (0, $.jsx)("p", {
									className: "text-body-2-regular text-text-primary wrap-anywhere",
									children: r.current_value === void 0 ? D : r.current_value ? /* @__PURE__ */ (0, $.jsx)(J, {
										value: r.current_value,
										reference: (r.candidates?.find((e) => e.candidate_key === a.candidateKey) || r.candidates?.[0])?.display_value
									}) : q("manage:reviewCard.noMetadata")
								}),
								r.videos === void 0 ? null : /* @__PURE__ */ (0, $.jsx)("p", {
									className: "text-caption-1-regular text-text-secondary",
									children: q(r.asset_path ? "manage:reviewCard.matchingFiles" : "manage:reviewCard.sameCodeFiles", { count: Number(r.videos) })
								})
							]
						}) : null,
						O.length || t === "creator_tags" ? /* @__PURE__ */ (0, $.jsx)("div", {
							className: "flex flex-wrap gap-1",
							children: O.length ? O.map((e) => /* @__PURE__ */ (0, $.jsx)(o, {
								variant: "caption",
								color: "soft",
								children: e
							}, e)) : /* @__PURE__ */ (0, $.jsx)("small", {
								className: "text-body-2-regular text-text-secondary",
								children: q("manage:reviewCard.noPendingTags")
							})
						}) : null,
						b ? /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, $.jsxs)("h5", {
								className: "text-caption-1-medium text-text-secondary",
								children: [/* @__PURE__ */ (0, $.jsx)("span", {
									"data-copy-key": "review.card.candidate_sources",
									children: q("manage:reviewCard.candidateSources")
								}), ` · ${r.candidates?.length || 0}`]
							}), r.current_value || (r.candidates?.length || 0) > 1 ? /* @__PURE__ */ (0, $.jsx)("span", {
								"data-copy-key": r.current_value ? "review.card.compare_current" : "review.card.compare_sources",
								className: "text-caption-1-regular text-text-tertiary",
								children: r.current_value ? q("manage:reviewCard.comparedToCurrent") : q("manage:reviewCard.sourceDifferences")
							}) : null]
						}) : null,
						N,
						/* @__PURE__ */ (0, $.jsx)(kt, {
							row: r,
							tags: p,
							locked: u,
							toast: g.toast
						}),
						!b && D ? /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary wrap-anywhere",
							children: D
						}) : null
					]
				})
			}),
			/* @__PURE__ */ (0, $.jsxs)("footer", {
				className: R(re.stack, "shrink-0"),
				children: [
					_ === "ignored" ? null : /* @__PURE__ */ (0, $.jsx)(n, {
						variant: "ghost",
						size: "small",
						className: "me-auto",
						disabled: u,
						...I(d),
						onClick: () => m("rejected"),
						children: q("manage:shared.ignore")
					}),
					_ === "pending" ? /* @__PURE__ */ (0, $.jsx)(n, {
						variant: "secondary",
						size: "small",
						disabled: u,
						...I(d),
						onClick: () => m("skipped"),
						children: q("manage:reviewDecision.later")
					}) : /* @__PURE__ */ (0, $.jsx)(n, {
						variant: _ === "ignored" ? "primary" : "secondary",
						size: "small",
						disabled: u,
						...I(d),
						onClick: () => m("restore"),
						children: q("manage:reviewDecision.moveToPending")
					}),
					_ === "ignored" ? null : /* @__PURE__ */ (0, $.jsx)(n, {
						variant: "primary",
						size: "small",
						disabled: u || !k,
						...I(d),
						title: k ? void 0 : q("manage:reviewCard.cannotApproveHint"),
						onClick: () => m("approved"),
						children: q(k ? "manage:reviewDecision.approve" : "manage:reviewCard.cannotApprove")
					}),
					ne ? /* @__PURE__ */ (0, $.jsx)("p", {
						role: "status",
						className: "w-full text-body-2-regular text-text-error-primary",
						children: ne
					}) : null
				]
			})
		]
	});
}
// src/react/review/review-page.tsx
var Ut = "flex cursor-pointer items-center justify-between gap-2";
function Wt(e) {
	let t = Je("review").keys.filter(we), [r, i] = (0, Y.useState)(() => matchMedia("(max-width:900px)").matches);
	(0, Y.useEffect)(() => {
		let e = matchMedia("(max-width:900px)"), t = () => i(e.matches);
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []);
	let { route: a, openItem: o, openEntity: s, revealSource: c, toast: u, readOnly: ee, readOnlyMessage: te, writerUrl: re } = e, [p, m] = (0, Y.useState)(we(e.category) ? e.category : l), [h, g] = (0, Y.useState)(() => Ie(e.queue)), [_, v] = (0, Y.useState)("candidates"), [ie, w] = (0, Y.useState)(""), [T, E] = (0, Y.useState)(""), [D, O] = (0, Y.useState)(1), [k, A] = (0, Y.useState)(20), [j, M] = (0, Y.useState)(/* @__PURE__ */ new Set()), oe = Xe(() => M(/* @__PURE__ */ new Set()));
	(0, Y.useEffect)(() => {
		j.size && ye();
	}, [j]);
	let [se, N] = (0, Y.useState)(/* @__PURE__ */ new Map()), [ce, F] = (0, Y.useState)(/* @__PURE__ */ new Map()), [le, I] = (0, Y.useState)(""), L = (0, Y.useRef)(null), [de, fe] = (0, Y.useState)(0), [pe, R] = (0, Y.useState)(""), be = (0, Y.useRef)(!0);
	(0, Y.useEffect)(() => () => {
		be.current = !1;
	}, []);
	let B = Ze({
		queryKey: x,
		queryFn: ({ signal: e }) => xe(e)
	}), Te = B.data || {
		sections: {},
		counts: {},
		queues: {
			later: {
				sections: {},
				counts: {}
			},
			ignored: {
				sections: {},
				counts: {}
			}
		}
	}, Ee = Fe(Te, h), De = B.data ? Object.fromEntries(C.map((e) => [e, b.reduce((t, n) => t + Number(Fe(Te, e).counts[n] || 0), 0)])) : void 0, V = Ee.sections[p] || [], H = p === "metadata_fields", U = ee;
	(0, Y.useEffect)(() => {
		let e = new Set(V.map((e) => e.item_key));
		M((t) => {
			let n = [...t].filter((t) => e.has(t));
			return n.length === t.size ? t : new Set(n);
		}), N((t) => {
			let n = [...t].filter(([t]) => e.has(t));
			return n.length === t.size ? t : new Map(n);
		}), F((t) => {
			let n = [...t].filter(([t]) => e.has(t));
			return n.length === t.size ? t : new Map(n);
		});
	}, [V]);
	let [je, Me] = (0, Y.useState)(""), Ne = (0, Y.useMemo)(() => {
		let e = je.toLocaleLowerCase();
		return e ? V.filter((t) => Object.values(t).some((t) => typeof t == "string" && t.toLocaleLowerCase().includes(e))) : V;
	}, [V, je]), Re = (0, Y.useMemo)(() => H ? Ce(Ne, "field") : [], [Ne, H]), ze = Re.some((e) => e.key === T) ? T : "", W = (0, Y.useMemo)(() => H ? Se(Ne, "field", ze) : Ne, [
		Ne,
		H,
		ze
	]), Be = (0, Y.useMemo)(() => Pe(W, H), [W, H]), G = Be.some(([e]) => e === _) ? _ : "candidates", Ve = (0, Y.useMemo)(() => Ce(W, G), [W, G]), He = Ve.some((e) => e.key === ie) ? ie : "", K = (0, Y.useMemo)(() => Se(W, G, He), [
		W,
		G,
		He
	]), We = (0, Y.useMemo)(() => Le(K, D, k), [
		K,
		D,
		k
	]), Ye = We.rows.map((e) => e.item_key), $e = new Set(Ye), et = Ve.map((e) => ({
		...e,
		rows: e.rows.filter((e) => $e.has(e.item_key))
	})).filter((e) => e.rows.length), J = (0, Y.useRef)(null), nt = (0, Y.useRef)(null), rt = Qe(U ? void 0 : (e, t) => M((n) => /* @__PURE__ */ new Set([...t ? n : [], ...e])), {
		selecting: oe,
		items: "[data-review-key]",
		start: ".review-grid"
	});
	(0, Y.useLayoutEffect)(() => {
		let e = nt.current;
		if (!e || e.card.isConnected || (nt.current = null, document.activeElement !== document.body)) return;
		let t = [...J.current?.querySelectorAll("[data-review-key]") ?? []];
		(e.following.map((e) => t.find((t) => t.dataset.reviewKey === e)).find(Boolean) ?? t[0] ?? J.current)?.focus();
	});
	let it = (e) => se.get(e.item_key) || ve(e), X = (0, Y.useMemo)(() => V.filter((e) => j.has(e.item_key)), [V, j]), at = (e) => {
		let t = new Set(e);
		M((e) => new Set([...e].filter((e) => !t.has(e)))), N((e) => new Map([...e].filter(([e]) => !t.has(e)))), F((e) => new Map([...e].filter(([e]) => !t.has(e))));
	}, ot = (e, t) => F((n) => new Map(n).set(e, t)), st = () => {
		nt.current = null, v("candidates"), w(""), E(""), O(1), M(/* @__PURE__ */ new Set()), N(/* @__PURE__ */ new Map()), F(/* @__PURE__ */ new Map()), I(""), L.current = null;
	}, ct = (e) => {
		m(e), st(), a({
			category: e === "metadata_fields" ? "" : e,
			queue: h === "pending" ? "" : h
		});
	}, lt = (e) => {
		g(e), st(), a({
			category: p === "metadata_fields" ? "" : p,
			queue: e === "pending" ? "" : e
		});
	}, Z = qe({
		mutationFn: ({ row: e, status: t, category: n }) => Ke(ge(n, he(n, e), t, it(e))),
		onSuccess: (e, { row: t, status: n, category: r }) => {
			if (!e.ok) {
				ot(t.item_key, e.error || q("manage:reviewPage.decisionRejected"));
				return;
			}
			let i = document.activeElement?.closest("[data-review-key]");
			if (i?.dataset.reviewKey === t.item_key && J.current?.contains(i)) {
				let e = [...J.current.querySelectorAll("[data-review-key]")], t = e.indexOf(i), n = [...e.slice(t + 1), ...e.slice(0, t).reverse()].map((e) => e.dataset.reviewKey);
				nt.current = {
					card: i,
					following: n
				};
			}
			Ge(r, [t.item_key], n), at([t.item_key]), u(_e(n));
		},
		onError: (e, { row: t }) => ot(t.item_key, z(e))
	}), Q = qe({
		mutationFn: async ({ status: e, category: t, rows: n }) => {
			let r = [], i = [];
			for (let [a, o] of n.entries()) {
				if (!be.current) break;
				I(q("manage:reviewPage.processingProgress", {
					current: a,
					total: n.length
				}));
				try {
					let n = await Ke(ge(t, he(t, o), e, it(o)));
					if (!n.ok) throw Error(n.error || q("manage:reviewPage.itemNotAccepted"));
					r.push(o.item_key);
				} catch (e) {
					i.push([o.item_key, z(e)]);
				}
			}
			return {
				status: e,
				category: t,
				done: r,
				failures: i
			};
		},
		onSuccess: ({ status: e, category: t, done: n, failures: r }) => {
			Ge(t, n, e), at(n), r.forEach(([e, t]) => ot(e, t)), I("");
		},
		onError: (e) => {
			I(z(e));
		}
	}), ut = {
		receipt: u,
		failure: (e) => I(z(e))
	}, dt = {
		ignored: "rejected",
		later: "skipped"
	}, ft = (e, t) => {
		let n = {
			done: [],
			failures: []
		};
		return {
			key: e,
			label: t,
			reversal: e === "approved" ? "irreversible" : "undo",
			danger: !1,
			confirm: (n) => {
				if (e === "approved" && H && n.some((e) => !it(e).candidateKey)) throw Error(q("manage:reviewPage.chooseSourceFirst"));
				return I(""), {
					title: t,
					body: q(`manage:reviewPage.confirm.${e}`, { count: n.length })
				};
			},
			run: async (t) => {
				n = await Q.mutateAsync({
					status: e,
					category: p,
					rows: [...t]
				});
				let { done: r } = n;
				if (e === "approved") return;
				let i = p, a = t.filter((e) => r.includes(e.item_key)), o = e === "restore" ? dt[h] : "restore";
				return async () => {
					for (let e of a) await Ke(ge(i, he(i, e), o, it(e)));
					await Ae.invalidateQueries({ queryKey: x });
				};
			},
			receipt: () => q({
				approved: "manage:reviewPage.approvedCount",
				rejected: "manage:reviewPage.ignoredCount",
				skipped: "manage:reviewPage.laterCount",
				restore: "manage:reviewPage.pendingCount"
			}[e], { count: n.done.length }) + (n.failures.length ? q("manage:reviewPage.notCompletedSuffix", { count: n.failures.length }) : "")
		};
	}, pt = X.every((e) => ue(p, e)), mt = [
		...h === "ignored" ? [] : [ft("rejected", q("manage:reviewToolbar.ignoreSelected"))],
		h === "pending" ? ft("skipped", q("manage:reviewToolbar.laterSelected")) : ft("restore", q("manage:reviewToolbar.restoreSelected")),
		...h === "ignored" ? [] : [ft("approved", q("manage:reviewToolbar.approveSelected"))]
	].map((e) => ({
		action: e,
		items: X,
		host: ut,
		variant: e.key === "approved" || h === "ignored" && e.key === "restore" ? "primary" : void 0,
		disabled: Q.isPending || Z.isPending || e.key === "approved" && !pt
	})), ht = () => {
		me({
			title: "全部采用官方资料",
			body: "待处理里凡是有官方来源（如 r18dev、DMM、片商官网）的字段，都改成官方的值；只有社区来源的留下给你判断。",
			confirmLabel: "全部采用",
			onConfirm: async () => {
				I("正在采用官方资料…");
				try {
					let e = await P("/api/review/adopt-official", {});
					await Ae.invalidateQueries({ queryKey: x }), M(/* @__PURE__ */ new Set()), I(`已采用官方资料 ${e.adopted} 条，剩 ${e.left} 条需要你判断` + (e.failures.length ? `；未能采用：${e.failures.join("；")}` : ""));
				} catch (e) {
					I(z(e));
				}
			}
		});
	}, gt = (e) => {
		N((t) => {
			let n = new Map(t);
			for (let t of X) {
				let r = t.candidates?.find((t) => t.source === e);
				r && n.set(t.item_key, {
					...it(t),
					candidateKey: r.candidate_key
				});
			}
			return n;
		}), I(q("manage:reviewPage.sourceChosen", { source: e }));
	}, _t = async (e) => {
		if (de) return;
		fe(e), R("");
		let t = await c(e);
		be.current && (fe(0), R(t));
	}, bt = ke(Te.mirror, te), xt = Te.genre_tags || [], St = {
		openItem: o,
		openEntity: s,
		onReveal: _t,
		revealing: de,
		revealNote: pe,
		toast: u
	};
	return /* @__PURE__ */ (0, $.jsx)(tt, { children: /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-5 pb-10",
		children: [
			U ? /* @__PURE__ */ (0, $.jsx)(y, {
				tone: "warning",
				title: q("manage:reviewPage.readOnly"),
				extra: re ? /* @__PURE__ */ (0, $.jsx)("p", {
					className: "text-body-2-regular",
					children: /* @__PURE__ */ (0, $.jsx)(ne, {
						href: re,
						children: q("manage:reviewPage.goToPrimary")
					})
				}) : void 0,
				children: bt
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(Ct, { tags: xt }),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-5 review-split:flex-row review-split:items-start review-split:gap-6",
				children: [/* @__PURE__ */ (0, $.jsxs)("div", {
					"data-section-nav": !0,
					className: "w-full min-w-0 review-split:sticky review-split:top-topbar review-split:w-review-tabs review-split:shrink-0",
					children: [/* @__PURE__ */ (0, $.jsx)("h2", {
						id: "reviewcategories",
						children: q("manage:reviewPage.categories")
					}), /* @__PURE__ */ (0, $.jsx)(ae, {
						group: "review",
						label: q("manage:reviewPage.categories"),
						value: p,
						onChange: ct,
						orientation: r ? "horizontal" : "vertical",
						panelPrefix: "review",
						sectionItems: !0,
						className: "",
						itemClassName: Ut,
						disabled: Z.isPending || Q.isPending,
						tabs: b.map((e) => {
							let t = Number(Ee.counts[e] || 0);
							return {
								value: e,
								label: S[e],
								badge: t ? /* @__PURE__ */ (0, $.jsx)("span", {
									className: "tabular-nums text-caption-1-medium text-text-secondary",
									children: t.toLocaleString()
								}) : null
							};
						})
					})]
				}), /* @__PURE__ */ (0, $.jsxs)("div", {
					ref: J,
					role: "tabpanel",
					id: `review-panel-${p}`,
					"aria-labelledby": `review-tab-${p}`,
					tabIndex: -1,
					className: "flex min-w-0 flex-1 flex-col gap-5",
					children: [
						/* @__PURE__ */ (0, $.jsx)(yt, {
							search: je,
							onSearch: (e) => {
								Me(e), w(""), O(1);
							},
							queueView: h,
							queueCounts: De,
							onQueueChange: lt,
							locked: U,
							fields: Re,
							fieldFilter: ze,
							onFieldFilter: (e) => {
								E(e), w(""), O(1);
							},
							groupOptions: Be,
							groupBy: G,
							onGroupBy: (e) => {
								v(e), w(""), O(1);
							},
							groups: Ve,
							filter: He,
							onFilter: (e) => {
								w(e), O(1);
							},
							pageKeys: Ye,
							allKeys: K.map((e) => e.item_key),
							selected: j,
							onSelected: M,
							selectedRows: X,
							metadata: H,
							busy: Q.isPending || Z.isPending,
							feedback: le,
							onUnifySource: gt,
							actions: mt,
							onAdoptOfficial: p === "metadata_fields" ? ht : void 0
						}),
						We.rows.length ? /* @__PURE__ */ (0, $.jsx)("div", {
							"data-rectangle-gutter": "",
							...rt,
							className: "flex flex-col gap-5",
							children: et.map((e) => /* @__PURE__ */ (0, $.jsxs)("section", {
								"data-rectangle-gap": "",
								className: "flex flex-col gap-3",
								children: [et.length > 1 || G !== "candidates" ? /* @__PURE__ */ (0, $.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, $.jsx)("h3", {
										className: "text-body-medium text-text-primary",
										children: `${e.title} · ${e.rows.length}`
									}), U ? null : /* @__PURE__ */ (0, $.jsx)(n, {
										variant: "ghost",
										size: "small",
										onClick: () => {
											let t = e.rows.map((e) => e.item_key), n = t.every((e) => j.has(e)), r = new Set(j);
											for (let e of t) n ? r.delete(e) : r.add(e);
											M(r);
										},
										children: e.rows.every((e) => j.has(e.item_key)) ? q("manage:reviewPage.clearGroup") : q("manage:reviewPage.selectGroup")
									})]
								}) : null, /* @__PURE__ */ (0, $.jsx)("div", {
									className: "review-grid gap-5",
									children: e.rows.map((e) => /* @__PURE__ */ (0, $.jsx)(Ht, {
										category: p,
										row: e,
										queueView: h,
										choice: it(e),
										onChoice: (t) => N((n) => new Map(n).set(e.item_key, t)),
										selected: j.has(e.item_key),
										onSelect: (t, n) => M((r) => {
											let i = new Set(r);
											return L.current = Ue(i, Ye, L.current, e.item_key, t, n), i;
										}),
										locked: U,
										busy: Q.isPending || Z.isPending && Z.variables?.row.item_key === e.item_key,
										problem: ce.get(e.item_key) || "",
										genreTags: xt,
										onDecide: (t) => {
											Z.isPending || Q.isPending || (F((t) => new Map([...t].filter(([t]) => t !== e.item_key))), Z.mutate({
												row: e,
												status: t,
												category: p
											}));
										},
										handlers: St
									}, e.item_key))
								})]
							}, e.key))
						}) : B.isError && !B.data ? /* @__PURE__ */ (0, $.jsx)(y, {
							tone: "error",
							title: q("manage:reviewPage.queueLoadFailed"),
							action: /* @__PURE__ */ (0, $.jsx)(n, {
								variant: "secondary",
								size: "small",
								disabled: B.isFetching,
								onClick: () => void B.refetch(),
								children: q("manage:shared.retryNow")
							}),
							children: z(B.error)
						}) : /* @__PURE__ */ (0, $.jsx)(f, {
							icon: Oe,
							title: q({
								pending: "manage:reviewPage.emptyPending",
								later: "manage:reviewPage.emptyLater",
								ignored: "manage:reviewPage.emptyIgnored"
							}[h]),
							actions: b.some((e) => e !== p && Number(Ee.counts[e] || 0) > 0) ? /* @__PURE__ */ (0, $.jsx)(n, {
								size: "small",
								onClick: () => {
									let e = t.find((e) => e !== p && Number(Ee.counts[e] || 0) > 0);
									e && ct(e);
								},
								children: q("manage:reviewPage.viewOtherCategories")
							}) : void 0,
							children: q(h === "pending" ? "manage:reviewPage.switchCategoryHint" : h === "later" ? "manage:reviewPage.laterKeptHint" : "manage:reviewPage.ignoredKeptHint")
						}),
						K.length ? /* @__PURE__ */ (0, $.jsx)(d, {
							label: q("manage:reviewPage.footerLabel"),
							total: K.length,
							pagination: {
								pageIndex: We.page - 1,
								pageSize: k
							},
							onChange: (e) => {
								O(e.pageIndex + 1), A(e.pageSize);
							}
						}) : null,
						H && h === "pending" ? /* @__PURE__ */ (0, $.jsx)(vt, {
							locked: U,
							openItem: o,
							toast: u
						}) : null
					]
				})]
			})
		]
	}) });
}
export { Wt as ReviewPage };

//# debugId=f50acccc-867e-4403-8c42-f729a212e633