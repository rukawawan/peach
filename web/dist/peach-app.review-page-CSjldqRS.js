(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "3615a10c-1f3c-4fe3-8f41-3084948e4730", e._sentryDebugIdIdentifier = "sentry-dbid-3615a10c-1f3c-4fe3-8f41-3084948e4730");
	} catch {}
})();
import { $d1116acdf220c2da$export$35a3bebf7ef2d934 as e, $ea3928288112382f$export$439d29a4e110a164 as t, $fe21c36db05242bb$export$d7b12c4107be0d61 as n, Button as r, ButtonLink as i, Checkbox as a, CheckboxGlyph as o, Chip as s, CollapseChevron as c, CollapseRegion as l, DEFAULT_CATEGORY as u, DataTable as d, DataTableFooter as f, ENTITY_REVIEW_KINDS as ee, Ea as p, EmptyState as te, ExternalLink as ne, FIELDSET_FOOT as m, FilterGlassRows as re, FilterSearch as h, InputBase as g, LEGACY_AVATAR_IMG as _, LinkButton as v, Note as y, OpenDetailsIcon as b, REVIEW_CATEGORIES as ie, REVIEW_DECISION_LABELS as x, REVIEW_KEY as S, REVIEW_LABELS as C, REVIEW_QUEUES as w, REVIEW_QUEUE_LABELS as T, RadioDot as E, RadioGroup as D, Select as O, SelectItem as k, SelectItemsIcon as ae, SelectionActions as A, SelectionDock as j, SortableBoardTabs as oe, TextField as se, Tooltip as ce, TooltipTrigger as M, Wt as le, Xf as N, Yt as ue, __toESM as P, apiGet as F, apiSend as de, avatarInner as fe, b1 as pe, busyProps as me, canApprove as he, cardClass as I, codedText as L, commonReviewSources as R, composingKey as ge, confirmModal as _e, currentReviewRow as ve, cx as z, decisionPayload as ye, decisionReceipt as be, defaultChoice as xe, enterPageSelection as Se, errorMessage as B, exitPageSelection as Ce, fetchReview as we, filterReviewRows as Te, gB as V, groupReviewRows as Ee, isReviewCategory as De, joinList as H, localTime as U, m7 as Oe, mirrorText as ke, pendingGenres as Ae, queryClient as je, quoted as Me, radioGroupKeys as Ne, radioKey as Pe, recordGenre as Fe, reloadReview as W, require_jsx_runtime as Ie, require_react as Le, reviewGroupingOptions as Re, reviewQueueData as ze, reviewQueueOf as Be, reviewWindow as Ve, rowEvidence as He, rowFieldName as Ue, rowSelectionOperation as We, rowSubject as Ge, rowTags as Ke, rowTitle as qe, s7 as Je, selectReviewRange as Ye, serverLabel as G, serverLabelList as Xe, settleReviewRows as Ze, submitDecision as Qe, t as K, useMutation as $e, useNavigationOrder as et, useOverlayScrollbar as tt, usePageSelection as nt, useQuery as rt, useRectangleSelection as it, useViewGlide as q, useWorkContextMenu as at } from "./peach-app.js";
import { Page as ot } from "./peach-app.page-QAncjzM1.js";
import { ComparisonText as st } from "./peach-app.comparison-text-CyF--PA8.js";
// src/react/review/auto-landings.ts
var J = /* @__PURE__ */ P(Le(), 1), ct = "/api/review/auto-landings", lt = "/api/review/auto-landings/revert", ut = ["review", "auto-landings"], Y = (e) => G(e.field_code ?? "", e.field), X = (e) => G(e.label_code ?? "", e.label), Z = (e) => F(ct, e), dt = (e) => F(`${ct}?items=${encodeURIComponent(e.join("\n"))}`), ft = (e, t) => de(lt, {
	items: e,
	token: t
}), pt = (e) => e.at === null ? "" : U((/* @__PURE__ */ new Date(e.at * 1e3)).toISOString()), Q = (e) => e.code || e.name || (e.asset_id ? `#${e.asset_id}` : K("manage:autoLandings.unknownVideo")), mt = (e) => e ? Me(e) : K("manage:autoLandings.emptyValue"), ht = (e) => e.tags.length ? H(e.tags) : e.value, gt = (e) => e.tags.length ? K("manage:autoLandings.existingTagsKept") : K("manage:autoLandings.previousValue", { value: e.previous.length ? H(e.previous.map(mt)) : K("manage:autoLandings.emptyValue") });
function _t(e) {
	return [
		...e.restores.map((e) => K("manage:autoLandings.previewRestore", {
			video: Q(e),
			field: Y(e),
			current: mt(e.current),
			previous: mt(e.previous)
		})),
		...e.tags.map((e) => K("manage:autoLandings.previewRemoveTag", {
			video: Q(e),
			tag: e.tag
		})),
		...e.changed.map((e) => e.gone ? K("manage:autoLandings.previewGone", {
			video: Q(e),
			field: Y(e)
		}) : K("manage:autoLandings.previewEdited", {
			video: Q(e),
			field: Y(e)
		}))
	];
}
function vt(e) {
	let t = [e.restores.length ? K("manage:autoLandings.previewRestoreCount", { count: e.restores.length }) : "", e.tags.length ? K("manage:autoLandings.previewRemoveTags", { count: e.tags.length }) : ""].filter(Boolean);
	return [
		t.length ? K("manage:autoLandings.previewRevert", {
			count: e.decisions,
			details: t.join(K("shell:format.clauseSeparator"))
		}) : K("manage:autoLandings.previewRevertNothing", { count: e.decisions }),
		e.changed.length ? K("manage:autoLandings.previewUnchanged", { count: e.changed.length }) : "",
		K("manage:autoLandings.revertBackupNote")
	].filter(Boolean).join(K("shell:format.sentenceGap"));
}
function yt(e) {
	let t = [e.restored ? K("manage:autoLandings.resultRestoreCount", { count: e.restored }) : "", e.removed_tags ? K("manage:autoLandings.resultRemovedTags", { count: e.removed_tags }) : ""].filter(Boolean);
	return t.length ? K("manage:autoLandings.resultSummaryDetails", {
		count: e.decisions,
		details: t.join(K("shell:format.clauseSeparator"))
	}) : K("manage:autoLandings.resultSummary", { count: e.decisions });
}
// src/react/review/auto-landings-card.tsx
var $ = Ie(), bt = K("manage:autoLandings.description");
function xt({ item: e, openItem: n }) {
	let r = e.asset_id && !e.gone ? () => n(e.asset_id) : void 0;
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, $.jsxs)("button", {
			type: "button",
			disabled: !r,
			onClick: r,
			className: "flex aspect-card-cover w-16 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-media-placeholder outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring disabled:cursor-default",
			children: [e.preview_url ? /* @__PURE__ */ (0, $.jsx)("img", {
				src: e.preview_url,
				alt: "",
				loading: "lazy",
				className: "size-full object-cover"
			}) : /* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-caption-1-regular text-text-secondary",
				children: K("manage:shared.noCover")
			}), /* @__PURE__ */ (0, $.jsx)(t, { children: K("manage:autoLandings.openVideo", { name: Q(e) }) })]
		}), /* @__PURE__ */ (0, $.jsxs)("span", {
			className: "flex min-w-0 flex-1 flex-col gap-0.5",
			children: [/* @__PURE__ */ (0, $.jsxs)("span", {
				className: "truncate text-body-medium text-text-primary",
				children: [Q(e), e.assets > 1 ? /* @__PURE__ */ (0, $.jsx)("small", {
					className: "ml-1 text-caption-1-regular text-text-secondary",
					children: K("manage:autoLandings.fileCount", { count: e.assets })
				}) : null]
			}), /* @__PURE__ */ (0, $.jsx)("small", {
				title: e.name,
				className: "truncate text-caption-1-regular text-text-secondary",
				children: e.gone ? K("manage:autoLandings.videoGone") : e.name
			})]
		})]
	});
}
function St({ item: e }) {
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 flex-col gap-0.5",
		children: [/* @__PURE__ */ (0, $.jsxs)("span", {
			title: ht(e),
			className: "truncate text-body-regular text-text-primary",
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-text-secondary",
				children: K("shell:format.labelPrefix", { label: Y(e) })
			}), ht(e)]
		}), /* @__PURE__ */ (0, $.jsx)("small", {
			title: gt(e),
			className: "truncate text-caption-1-regular text-text-secondary",
			children: gt(e)
		})]
	});
}
function Ct({ locked: e, openItem: t, toast: n }) {
	let [r, i] = (0, J.useState)([]), [a, o] = (0, J.useState)(null), s = rt({
		queryKey: ut,
		queryFn: ({ signal: e }) => Z(e)
	}), c = s.data?.items ?? [], l = (e) => {
		let t = null, n = null;
		return {
			key: "revert",
			label: K("manage:autoLandings.revertSelected", { count: e }),
			reversal: "irreversible",
			confirm: async (e) => (t = await dt(e.map((e) => e.item_key)), {
				title: K("manage:autoLandings.revertTitle"),
				body: vt(t),
				items: _t(t),
				confirmLabel: K("manage:shared.revert")
			}),
			run: async () => {
				n = await ft(t.items, t.token), o(n), je.invalidateQueries({ queryKey: S });
			},
			receipt: () => n ? yt(n) : ""
		};
	}, u = {
		receipt: n,
		failure: (e) => n(B(e))
	};
	if (!c.length && !a && !s.isError) return null;
	let f = [
		{
			id: "work",
			label: K("manage:shared.video"),
			width: 300,
			min: 240,
			value: (e) => Q(e),
			render: (e) => /* @__PURE__ */ (0, $.jsx)(xt, {
				item: e,
				openItem: t
			})
		},
		{
			id: "written",
			label: K("manage:autoLandings.columnWritten"),
			width: 320,
			min: 220,
			value: (e) => `${Y(e)}${ht(e)}`,
			filter: { values: Y },
			render: (e) => /* @__PURE__ */ (0, $.jsx)(St, { item: e })
		},
		{
			id: "rule",
			label: K("manage:autoLandings.columnRule"),
			width: 142,
			min: 100,
			value: X,
			filter: { values: X },
			render: (e) => /* @__PURE__ */ (0, $.jsx)("span", {
				title: X(e),
				className: "block truncate text-body-2-regular text-text-secondary",
				children: X(e)
			})
		},
		{
			id: "at",
			label: K("manage:autoLandings.columnTime"),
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
				children: pt(e) || K("manage:autoLandings.timeUnknown")
			})
		}
	];
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		"aria-labelledby": "auto-landings-title",
		className: "flex flex-col gap-4",
		children: [a ? /* @__PURE__ */ (0, $.jsxs)(y, {
			tone: "success",
			title: yt(a),
			children: [/* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-2-regular",
				children: K("manage:autoLandings.backupDone", { path: a.backup })
			}), a.changed.length ? /* @__PURE__ */ (0, $.jsxs)("p", {
				className: "flex flex-wrap items-center gap-x-2 gap-y-1 text-body-2-regular",
				children: [K("manage:autoLandings.leftUnchanged", { count: a.changed.length }), a.changed.map((e) => e.gone ? /* @__PURE__ */ (0, $.jsx)("span", {
					className: "text-text-secondary",
					children: K("manage:autoLandings.deletedAsset", { id: e.asset_id })
				}, `${e.asset_id}:${e.field}`) : /* @__PURE__ */ (0, $.jsx)(v, {
					size: "small",
					onClick: () => t(e.asset_id),
					children: Q(e)
				}, `${e.asset_id}:${e.field}`))]
			}) : null]
		}) : null, s.isError ? /* @__PURE__ */ (0, $.jsx)(y, {
			tone: "error",
			title: K("manage:autoLandings.loadFailed"),
			children: B(s.error)
		}) : c.length ? /* @__PURE__ */ (0, $.jsx)(d, {
			preferenceId: "auto-landings",
			label: K("manage:autoLandings.title"),
			items: c,
			columns: f,
			title: K("manage:autoLandings.title"),
			titleId: "auto-landings-title",
			unit: K("manage:autoLandings.unit"),
			description: bt,
			searchText: (e) => [
				Q(e),
				Y(e),
				ht(e),
				X(e)
			].join(" "),
			rowId: (e) => e.item_key,
			rowLabel: (e) => `${Q(e)} ${Y(e)}`,
			selected: r,
			onSelected: i,
			contextOperations: ({ asset_id: e, gone: n }) => e && !n ? [{
				id: "open",
				label: K("catalog:mediaActions.open"),
				icon: b,
				run: () => t(e)
			}] : [],
			actions: (t, n) => [{
				action: l(t.length),
				items: t,
				host: u,
				disabled: e,
				done: n,
				rowAction: {
					label: K("manage:shared.revert"),
					icon: pe
				}
			}]
		}) : null]
	});
}
// src/react/review/bulk-toolbar.tsx
function wt(e) {
	let { groupOptions: t, groupBy: n, onGroupBy: i, groups: a, filter: o, onFilter: s, pageKeys: c, allKeys: l = c, selected: u, onSelected: d, selectedRows: f, metadata: ee, busy: p, feedback: te, onUnifySource: ne, actions: m, queueView: g = "pending", queueCounts: _, onQueueChange: v, locked: y, fields: b, fieldFilter: ie, onFieldFilter: x, onAdoptOfficial: S, search: C = "", onSearch: E } = e, D = c.length > 0 || !!E && !!C, A = c.filter((e) => u.has(e)), oe = A.length > 0 && A.length === c.length, se = l.length > c.length && l.every((e) => u.has(e)), ce = R(f), M = ee && f.some((e) => (e.candidates?.length || 0) > 1), le = ce.length ? K("manage:reviewToolbar.sourceForAll") : K("manage:reviewToolbar.noCommonSource"), N = (0, J.useRef)(null), ue = (0, J.useRef)(null), P = (0, J.useRef)(null), [F, de] = (0, J.useState)(!1), fe = q(N, ue, "[data-entity-state][aria-checked=\"true\"]", g);
	return (0, J.useLayoutEffect)(() => {
		let e = ue.current, t = P.current, n = e?.parentElement, r = e?.closest("[data-review-filter]");
		if (!e || !t || !n || !r) return;
		let i = () => de(t.offsetHeight > 0 && Math.abs(n.getBoundingClientRect().top - t.getBoundingClientRect().top) < 1), a = new ResizeObserver(i);
		for (let n of [
			r,
			e,
			t
		]) a.observe(n);
		return i(), () => a.disconnect();
	}, []), /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(re, {
		label: K("manage:reviewToolbar.filters"),
		topLabel: K("manage:reviewToolbar.processingStatus"),
		attrs: { "data-review-filter": "" },
		className: "mb-0 flex-row flex-wrap",
		topClassName: "max-w-full flex-none",
		bottomClassName: D ? "min-h-12 max-w-full flex-none [&>*]:shrink-0" : "hidden",
		bottomRef: P,
		panes: /* @__PURE__ */ (0, $.jsx)("span", {
			ref: N,
			"data-view-glide": "",
			"aria-hidden": "true"
		}),
		top: /* @__PURE__ */ (0, $.jsxs)("div", {
			ref: ue,
			role: "radiogroup",
			"aria-label": K("manage:reviewToolbar.reviewStatus"),
			"data-entity-states": "",
			onPointerLeave: fe.leave,
			onKeyDown: Ne,
			children: [w.map((e) => /* @__PURE__ */ (0, $.jsxs)("button", {
				type: "button",
				"data-entity-state": e,
				"data-entity-press": "",
				disabled: p,
				...Pe(g === e),
				onPointerEnter: fe.hover,
				onClick: () => {
					e !== g && v(e);
				},
				children: [
					/* @__PURE__ */ (0, $.jsx)("span", {
						"data-copy-key": `review.queue.${e}`,
						children: T[e]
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
				className: F ? void 0 : "invisible"
			})]
		}),
		bottom: D ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [E ? /* @__PURE__ */ (0, $.jsx)(h, {
			compact: !0,
			label: K("manage:reviewPage.search"),
			value: C,
			onQuery: E
		}) : null, c.length ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
			ee && b.length ? /* @__PURE__ */ (0, $.jsxs)(O, {
				"aria-label": K("manage:reviewToolbar.filterField"),
				size: "sm",
				prefix: /* @__PURE__ */ (0, $.jsx)("span", {
					"data-copy-key": "review.filter.field",
					className: "pointer-events-auto",
					children: K("manage:reviewToolbar.field")
				}),
				selectedKey: ie || "*",
				isDisabled: p,
				onSelectionChange: (e) => {
					e !== null && x(String(e) === "*" ? "" : String(e));
				},
				children: [/* @__PURE__ */ (0, $.jsx)(k, {
					id: "*",
					children: K("manage:shared.all")
				}), b.map((e) => /* @__PURE__ */ (0, $.jsx)(k, {
					id: e.key,
					children: `${e.title} · ${e.rows.length}`
				}, e.key))]
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(O, {
				"aria-label": K("manage:reviewToolbar.groupBy"),
				size: "sm",
				selectedKey: n,
				onSelectionChange: (e) => {
					e !== null && i(String(e));
				},
				children: t.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(k, {
					id: e,
					children: t
				}, e))
			}),
			a.length > 1 ? /* @__PURE__ */ (0, $.jsxs)(O, {
				"aria-label": K(n === "field" ? "manage:reviewToolbar.filterFieldGroup" : "manage:reviewToolbar.filterGroup"),
				size: "sm",
				prefix: K("manage:reviewToolbar.group"),
				selectedKey: o || "*",
				onSelectionChange: (e) => {
					e !== null && s(String(e) === "*" ? "" : String(e));
				},
				children: [/* @__PURE__ */ (0, $.jsx)(k, {
					id: "*",
					children: K("manage:shared.all")
				}), a.map((e) => /* @__PURE__ */ (0, $.jsx)(k, {
					id: e.key,
					children: `${e.title} · ${e.rows.length}`
				}, e.key))]
			}) : null,
			y ? null : /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				leadingIcon: ae,
				disabled: p,
				onClick: () => {
					let e = new Set(u);
					for (let t of c) oe ? e.delete(t) : e.add(t);
					d(e);
				},
				children: K(oe ? "manage:reviewToolbar.clearSelection" : o ? "manage:reviewToolbar.selectGroup" : "manage:reviewToolbar.selectPage")
			}),
			!y && ee && g === "pending" && S ? /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "primary",
				size: "small",
				disabled: p,
				onClick: S,
				children: "全部采用官方资料"
			}) : null,
			y || l.length <= c.length || se ? null : /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				disabled: p,
				onClick: () => d(/* @__PURE__ */ new Set([...u, ...l])),
				children: K("manage:reviewToolbar.selectAll", { count: l.length })
			})
		] }) : null] }) : null
	}), /* @__PURE__ */ (0, $.jsxs)(j, {
		label: K("manage:reviewToolbar.selectedDock"),
		visible: !y && u.size > 0,
		count: K("manage:reviewToolbar.selectedCount", { count: u.size }),
		actions: m,
		leading: M && g !== "ignored" ? /* @__PURE__ */ (0, $.jsxs)(O, {
			"aria-label": K("manage:reviewToolbar.sourceForAll"),
			size: "sm",
			selectedKey: "",
			isDisabled: p || !ce.length,
			onSelectionChange: (e) => {
				e !== null && e !== "" && ne(String(e));
			},
			children: [/* @__PURE__ */ (0, $.jsx)(k, {
				id: "",
				children: le
			}), ce.map((e) => /* @__PURE__ */ (0, $.jsx)(k, {
				id: e,
				children: e
			}, e))]
		}) : null,
		children: [/* @__PURE__ */ (0, $.jsx)(r, {
			variant: "ghost",
			size: "small",
			disabled: p,
			onClick: Ce,
			children: K("manage:reviewToolbar.deselect")
		}), te ? /* @__PURE__ */ (0, $.jsx)("p", {
			role: "status",
			className: "w-full text-body-2-regular text-text-secondary",
			children: te
		}) : null]
	})] });
}
// src/react/boardui/components/base/radio/radio-card.tsx
function Tt({ className: e, title: t, description: r, ref: i, ...a }) {
	return /* @__PURE__ */ (0, $.jsx)(n, {
		ref: i,
		...a,
		className: (t) => z("group flex w-full items-center justify-between gap-3 rounded-2lg border border-border-button-default py-3 pe-5 ps-4 select-none", "transition-colors duration-150 ease", t.isHovered && !t.isDisabled ? "bg-background-primary-hover" : "bg-background-primary-default", t.isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer", typeof e == "function" ? e(t) : e),
		children: (e) => /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsxs)("span", {
			className: "flex min-w-0 flex-col gap-0.5",
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				className: "truncate text-body-medium text-text-primary",
				children: t
			}), r != null && /* @__PURE__ */ (0, $.jsx)("span", {
				className: "truncate text-body-regular text-text-secondary",
				children: r
			})]
		}), /* @__PURE__ */ (0, $.jsx)("span", {
			className: "flex shrink-0 items-center py-1",
			children: /* @__PURE__ */ (0, $.jsx)(E, {
				size: "md",
				selected: e.isSelected,
				focusVisible: e.isFocusVisible
			})
		})] })
	});
}
// src/react/review/candidate-form.tsx
var Et = {
	title: K("manage:shared.title"),
	original_title: K("manage:reviewCandidate.originalTitle"),
	runtime: K("manage:reviewCandidate.sourceRuntime"),
	director: K("manage:reviewCandidate.director"),
	label: "Label",
	poster_url: K("manage:reviewCandidate.poster"),
	cover_url: K("manage:shared.cover"),
	screenshot_urls: K("manage:reviewCandidate.screenshots"),
	trailer_url: K("manage:reviewCandidate.trailer")
}, Dt = "reviewgenretags";
function Ot({ tags: e }) {
	return e.length ? /* @__PURE__ */ (0, $.jsx)("datalist", {
		id: Dt,
		children: e.map((e) => /* @__PURE__ */ (0, $.jsx)("option", { value: e }, e))
	}) : null;
}
function kt({ candidate: e, row: t }) {
	let [n, i] = (0, J.useState)(!1), a = (0, J.useId)(), o = Object.entries(e.catalog_evidence || {}).filter(([, e]) => e && e.display_value);
	return o.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "min-w-0",
		children: [/* @__PURE__ */ (0, $.jsxs)(r, {
			variant: "secondary",
			size: "small",
			leadingIcon: c,
			"aria-expanded": n,
			"aria-controls": a,
			"aria-label": K(n ? "manage:reviewCandidate.collapseEvidence" : "manage:reviewCandidate.expandEvidence", { source: e.source || K("manage:reviewCandidate.thisSource") }),
			onClick: () => i(!n),
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				"data-copy-key": "review.card.source_evidence",
				children: K("manage:reviewCandidate.sourceEvidence")
			}), ` · ${o.length}`]
		}), /* @__PURE__ */ (0, $.jsx)(l, {
			id: a,
			open: n,
			children: /* @__PURE__ */ (0, $.jsx)("dl", {
				className: "flex min-w-0 flex-col gap-2 px-3 pt-2 pb-1",
				children: o.map(([n, r]) => /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex min-w-0 flex-wrap gap-x-2",
					children: [
						/* @__PURE__ */ (0, $.jsx)("dt", {
							className: "text-caption-1-regular text-text-tertiary",
							children: Et[n] || n
						}),
						/* @__PURE__ */ (0, $.jsx)("dd", {
							className: "min-w-0 text-body-2-regular break-words text-text-primary",
							children: /* @__PURE__ */ (0, $.jsx)(st, {
								value: L(r, "display_value"),
								reference: n === t.field && t.current_value ? t.current_value : L(t.candidates?.find((t) => t.candidate_key !== e.candidate_key && t.catalog_evidence?.[n]?.display_value)?.catalog_evidence?.[n], "display_value")
							})
						}),
						Xe(r.warnings, r.warning_codes, r.warning_params).map((e) => /* @__PURE__ */ (0, $.jsx)("small", {
							className: "w-full text-caption-1-regular text-status-yellow-text",
							children: e
						}, e))
					]
				}, n))
			})
		})]
	}) : null;
}
function At(e) {
	let t = e.content_id || e.provider_id;
	return `${e.source || K("manage:reviewQueue.unspecifiedSource")}${e.official ? ` · ${K("manage:reviewCandidate.officialFirst")}` : ""}${t ? ` · ID ${t}` : ""}`;
}
function jt({ candidate: e, reference: t }) {
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 flex-col gap-2 whitespace-normal wrap-anywhere",
		children: [/* @__PURE__ */ (0, $.jsx)("span", {
			className: "text-body-regular text-text-primary",
			children: /* @__PURE__ */ (0, $.jsx)(st, {
				value: e.display_value || "",
				reference: t
			})
		}), Xe(e.warnings, e.warning_codes, e.warning_params).map((e) => /* @__PURE__ */ (0, $.jsx)("span", {
			className: "text-body-2-regular text-status-yellow-text",
			children: e
		}, e))]
	});
}
function Mt({ row: e, fieldName: t, value: n, onChange: r, locked: i }) {
	let a = e.candidates || [];
	return a.length ? a.length === 1 ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 flex-col gap-2",
		children: [/* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col gap-2 rounded-2lg bg-background-primary-default px-4 py-3",
			children: [/* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-medium text-text-primary",
				children: At(a[0])
			}), /* @__PURE__ */ (0, $.jsx)(jt, {
				candidate: a[0],
				reference: e.current_value || void 0
			})]
		}), /* @__PURE__ */ (0, $.jsx)(kt, {
			candidate: a[0],
			row: e
		})]
	}) : /* @__PURE__ */ (0, $.jsx)(D, {
		"aria-label": K("manage:reviewCandidate.sourceFor", { field: t || K("manage:scanFetch.slowWhatMetadata") }),
		value: n,
		isDisabled: i,
		onChange: r,
		children: /* @__PURE__ */ (0, $.jsx)("div", {
			className: "flex min-w-0 flex-col gap-3",
			children: a.map((t) => /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex min-w-0 flex-col gap-1",
				children: [/* @__PURE__ */ (0, $.jsx)(Tt, {
					value: t.candidate_key,
					className: "relative items-start",
					title: /* @__PURE__ */ (0, $.jsx)("span", {
						title: At(t),
						children: At(t)
					}),
					description: /* @__PURE__ */ (0, $.jsx)(jt, {
						candidate: t,
						reference: e.current_value || a.find((e) => e.candidate_key !== t.candidate_key)?.display_value
					})
				}), /* @__PURE__ */ (0, $.jsx)(kt, {
					candidate: t,
					row: e
				})]
			}, t.candidate_key))
		})
	}) : null;
}
function Nt({ genre: e, tags: t, locked: n, toast: i }) {
	let [a, o] = (0, J.useState)(""), [s, c] = (0, J.useState)(""), l = $e({
		mutationFn: (t) => Fe(e, t),
		onSuccess: async (t, n) => {
			t.ok ? (i(n ? K("manage:reviewCandidate.mapped", {
				genre: e,
				tag: n
			}) : K("manage:reviewCandidate.markedNonContent", { genre: e })), await W()) : c(t.error || K("manage:reviewCandidate.mapRejected"));
		},
		onError: (e) => c(B(e))
	}), u = () => {
		let e = a.trim();
		e ? (c(""), l.mutate(e)) : c(K("manage:reviewCandidate.tagRequired"));
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-wrap items-center gap-2",
		children: [
			/* @__PURE__ */ (0, $.jsx)("b", {
				lang: "ja",
				className: "text-body-medium text-text-primary",
				children: e
			}),
			/* @__PURE__ */ (0, $.jsx)(se, {
				"aria-label": K("manage:reviewCandidate.tagFor", { genre: e }),
				value: a,
				onChange: o,
				maxLength: 40,
				isDisabled: n || l.isPending,
				className: "min-w-40 flex-1",
				children: /* @__PURE__ */ (0, $.jsx)(g, {
					size: "small",
					list: t.length ? Dt : void 0,
					autoComplete: "off",
					placeholder: K("manage:reviewCandidate.tagPlaceholder"),
					onKeyDown: (e) => {
						e.key !== "Enter" || ge(e.nativeEvent) || (e.preventDefault(), u());
					}
				})
			}),
			/* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				disabled: n || l.isPending,
				onClick: u,
				children: K("manage:reviewCandidate.map")
			}),
			/* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				disabled: n || l.isPending,
				onClick: () => {
					c(""), l.mutate("");
				},
				children: K("manage:reviewCandidate.notContent")
			}),
			s ? /* @__PURE__ */ (0, $.jsx)(y, {
				tone: "error",
				className: "w-full",
				children: s
			}) : null
		]
	});
}
function Pt({ row: e, tags: t, locked: n, toast: r }) {
	let i = Ae(e);
	return i.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
		role: "group",
		"aria-label": K("manage:reviewCandidate.unmappedGenres"),
		className: "flex flex-col gap-2 border-t border-separator-border pt-4",
		children: [/* @__PURE__ */ (0, $.jsx)("h5", {
			className: "text-body-2-medium text-text-secondary",
			children: K("manage:reviewCandidate.unmappedGenresCount", { count: i.length })
		}), /* @__PURE__ */ (0, $.jsx)("div", {
			role: "list",
			className: "flex flex-col",
			children: i.map((e, i) => /* @__PURE__ */ (0, $.jsx)("div", {
				role: "listitem",
				className: z("py-3 first:pt-0 last:pb-0", i && "border-t border-separator-border"),
				children: /* @__PURE__ */ (0, $.jsx)(Nt, {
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
var Ft = (e = "") => /^https?:\/\//i.test(e) ? e : "", It = (e = "") => Ft(e) || (e.startsWith("/") && !e.startsWith("//") ? e : "");
function Lt({ url: e }) {
	let t = It(e || "");
	return /* @__PURE__ */ (0, $.jsx)(Rt, { source: t }, t);
}
function Rt({ source: e }) {
	let [t, n] = (0, J.useState)("idle");
	return (0, J.useEffect)(() => {
		if (t !== "loading") return;
		let e = setTimeout(() => n("failed"), 3e4);
		return () => clearTimeout(e);
	}, [t]), /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "relative flex h-review-image items-center justify-center overflow-hidden rounded-surface bg-background-secondary-default",
		children: [t === "loading" ? /* @__PURE__ */ (0, $.jsx)("span", {
			role: "status",
			"aria-busy": "true",
			"aria-label": K("manage:reviewEvidence.loadingImage"),
			"data-skeleton": "",
			className: "absolute inset-0 skeleton-sheen"
		}) : null, e && (t === "loading" || t === "ready") ? /* @__PURE__ */ (0, $.jsx)("img", {
			src: e,
			alt: K("manage:reviewEvidence.candidateImageAlt"),
			referrerPolicy: "no-referrer",
			decoding: "async",
			className: z("size-full object-contain", t === "loading" && "invisible"),
			onLoad: () => n("ready"),
			onError: () => n("failed")
		}) : e ? /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex flex-col items-center gap-2",
			children: [t === "failed" ? /* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-body-2-regular text-text-secondary",
				children: K("manage:reviewEvidence.imageNotFound")
			}) : null, /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				"aria-label": t === "failed" ? K("manage:reviewEvidence.retryImage") : void 0,
				onClick: () => n("loading"),
				children: K(t === "failed" ? "manage:shared.retryNow" : "manage:reviewEvidence.viewImage")
			})]
		}) : /* @__PURE__ */ (0, $.jsx)("span", {
			className: "text-body-2-regular text-text-secondary",
			children: K("manage:reviewEvidence.imageNotFound")
		})]
	});
}
function zt({ asset: e, openItem: n }) {
	let i = e.name || "";
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, $.jsxs)("button", {
			type: "button",
			onClick: () => n(e.id),
			className: "flex aspect-card-cover w-20 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-2lg bg-media-placeholder outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring",
			children: [e.preview_url ? /* @__PURE__ */ (0, $.jsx)("img", {
				src: e.preview_url,
				alt: "",
				loading: "lazy",
				className: "size-full object-cover"
			}) : /* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-caption-1-regular text-text-secondary",
				children: K("manage:shared.noCover")
			}), /* @__PURE__ */ (0, $.jsx)(t, { children: K("manage:reviewEvidence.openOriginalNamed", { name: i }) })]
		}), /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col items-start gap-1",
			children: [/* @__PURE__ */ (0, $.jsx)("b", {
				title: i,
				className: "w-full truncate text-body-medium text-text-primary",
				children: e.code || i || K("manage:reviewEvidence.originalVideo")
			}), /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				leadingIcon: b,
				onClick: () => n(e.id),
				children: K("manage:reviewEvidence.openOriginal")
			})]
		})]
	});
}
function Bt({ kind: e, name: t, works: n, avatar: r, openEntity: i }) {
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, $.jsx)("button", {
			type: "button",
			"aria-label": K("manage:reviewEvidence.openCreator", { name: t }),
			onClick: () => i(e, t),
			className: z("relative inline-grid size-11 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium text-text-secondary outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring", _),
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
				children: K("manage:reviewEvidence.videoCount", { count: n })
			}) : null]
		})]
	});
}
function Vt({ row: e, openItem: t, openEntity: n, onReveal: a, revealing: o, note: s }) {
	let c = Ft(e.profile_url || ""), l = (e.preview_assets || []).slice(0, 6), u = Math.max(0, Number(e.video_count || e.videos || 0));
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, $.jsx)("h5", {
				className: "text-body-medium text-text-primary",
				children: K("manage:reviewEvidence.pendingPerson", { name: e.babepedia_name || K("manage:reviewEvidence.unlabeled") })
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [c ? /* @__PURE__ */ (0, $.jsx)(i, {
					"data-button-link": "",
					variant: "secondary",
					size: "small",
					trailingIcon: le,
					href: c,
					target: "_blank",
					rel: "noopener noreferrer",
					children: /* @__PURE__ */ (0, $.jsx)("span", {
						"data-external-link-label": "",
						children: K("manage:reviewEvidence.sourceProfile")
					})
				}) : null, /* @__PURE__ */ (0, $.jsx)(r, {
					variant: "secondary",
					size: "small",
					onClick: () => n("creator", e.creator || ""),
					children: K("manage:reviewEvidence.viewAllVideos", { count: u })
				})]
			}),
			/* @__PURE__ */ (0, $.jsx)(Lt, { url: e.preview_url }),
			l.length ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("h5", {
				className: "text-body-medium text-text-primary",
				children: K("manage:reviewEvidence.localSamples")
			}), /* @__PURE__ */ (0, $.jsx)("ul", {
				className: "flex flex-col gap-1",
				children: l.map((e) => /* @__PURE__ */ (0, $.jsxs)("li", {
					className: "flex min-w-0 items-center gap-2",
					children: [/* @__PURE__ */ (0, $.jsx)(r, {
						variant: "ghost",
						size: "small",
						className: "min-w-0",
						onClick: () => t(e.id),
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							title: e.name,
							className: "block max-w-full truncate",
							children: e.name
						})
					}), /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "ghost",
						size: "small",
						"aria-label": K("manage:reviewEvidence.revealNamed", { name: e.name }),
						...me(o === e.id),
						onClick: () => a(e.id),
						children: K("manage:reviewEvidence.fileLocation")
					})]
				}, e.id))
			})] }) : /* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-2-regular text-text-secondary",
				children: K("manage:reviewEvidence.noLocalSamples")
			}),
			s ? /* @__PURE__ */ (0, $.jsx)(y, {
				tone: "error",
				children: s
			}) : null
		]
	});
}
function Ht({ assets: e, picked: n, onPicked: r, locked: i }) {
	let [a, s] = (0, J.useState)(null), c = new Set(n), l = (t, n) => {
		if (i) return;
		let o = new Set(c);
		if (n && a !== null) {
			let [n, r] = [Math.min(a, t), Math.max(a, t)];
			for (let t = n; t <= r; t++) o.add(e[t].id);
		} else {
			let n = e[t].id;
			o.has(n) ? o.delete(n) : o.add(n);
		}
		s(t), r(e.filter((e) => o.has(e.id)).map((e) => e.id));
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ (0, $.jsx)(A, {
			prefix: /* @__PURE__ */ (0, $.jsx)("span", {
				className: "tabular-nums text-body-2-regular text-text-secondary",
				children: K("manage:reviewEvidence.selectedOfTotal", {
					count: c.size,
					total: e.length
				})
			}),
			actions: [{
				label: K("manage:shared.selectAll"),
				disabled: i,
				onPress: () => r(e.map((e) => e.id))
			}, {
				label: K("manage:reviewEvidence.clearSelection"),
				disabled: i,
				onPress: () => r([])
			}]
		}), /* @__PURE__ */ (0, $.jsx)("div", {
			className: "review-asset-grid gap-1.5",
			children: e.map((e, n) => {
				let r = c.has(e.id);
				return /* @__PURE__ */ (0, $.jsxs)("button", {
					type: "button",
					"aria-pressed": r,
					title: e.name,
					onClick: (e) => l(n, e.shiftKey),
					className: z("relative aspect-card-cover cursor-pointer overflow-hidden rounded-surface bg-media-placeholder outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-border-focus-ring", r ? "opacity-100 ring-2 ring-border-button-active ring-inset" : "opacity-50"),
					children: [
						/* @__PURE__ */ (0, $.jsx)("img", {
							src: `/poster?id=${e.id}&c=4`,
							alt: "",
							loading: "lazy",
							className: "size-full object-cover"
						}),
						/* @__PURE__ */ (0, $.jsx)("span", {
							className: "absolute top-1 right-1",
							children: /* @__PURE__ */ (0, $.jsx)(o, {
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
						/* @__PURE__ */ (0, $.jsx)(t, { children: K(r ? "manage:reviewEvidence.assetSelected" : "manage:reviewEvidence.assetUnselected", { name: e.name || e.id }) })
					]
				}, e.id);
			})
		})]
	});
}
// src/react/review/review-card.tsx
var Ut = I({
	variant: "filled",
	padding: "none",
	className: "flex flex-col overflow-hidden"
}), Wt = "flex min-h-6 min-w-0 items-center", Gt = 2, Kt = (e) => e === "western_identity" ? "sm:h-review-card-tall" : "sm:h-review-card";
function qt(t) {
	let { category: n, row: i, choice: o, onChoice: c, selected: l, onSelect: u, locked: d, busy: f, problem: ne, genreTags: re, onDecide: h, handlers: g, queueView: _ = "pending" } = t, v = (0, J.useRef)(!1), ie = tt(), S = n === "metadata_fields", C = ee[n] || "", w = String(i.creator || "").trim(), T = !!C && !!w, E = qe(n, i), D = Ue(n, i), O = Ge(n, i), k = He(i), ae = Ke(i), A = he(n, i), j = i.comparison_assets || [], oe = i.preview_assets || [], se = x[i.decision || ""], le = j.length > 1 ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [j.slice(0, Gt).map((e) => /* @__PURE__ */ (0, $.jsx)(zt, {
			asset: e,
			openItem: g.openItem
		}, e.id)), j.length > Gt ? /* @__PURE__ */ (0, $.jsx)("p", {
			className: "text-body-2-regular text-text-secondary",
			children: K("manage:reviewCard.moreComparison", { count: j.length - Gt })
		}) : null]
	}) : T ? /* @__PURE__ */ (0, $.jsx)(Bt, {
		kind: C,
		name: w,
		works: Number(i.video_count || i.videos || 0),
		openEntity: g.openEntity,
		avatar: fe(w, i.entity_id ? {
			id: i.entity_id,
			has_image: !!i.has_image,
			image_version: i.image_version,
			avatar_focus: i.avatar_focus
		} : null, null, C)
	}) : i.asset_id ? /* @__PURE__ */ (0, $.jsx)(zt, {
		openItem: g.openItem,
		asset: {
			id: i.asset_id,
			name: i.asset_name,
			code: i.code,
			preview_url: i.asset_preview_url
		}
	}) : null, P = S ? /* @__PURE__ */ (0, $.jsx)(Mt, {
		row: i,
		fieldName: D,
		value: o.candidateKey,
		onChange: (e) => c({
			...o,
			candidateKey: e
		}),
		locked: d
	}) : n === "creator_tags" ? oe.length ? /* @__PURE__ */ (0, $.jsx)(Ht, {
		assets: oe,
		picked: o.assets,
		locked: d,
		onPicked: (e) => c({
			...o,
			assets: e
		})
	}) : /* @__PURE__ */ (0, $.jsx)(te, {
		size: "compact",
		icon: p,
		title: K("manage:reviewCard.noFramesTitle"),
		children: i.video_count ? K("manage:reviewCard.noFramesBody", { count: i.video_count }) : K("manage:reviewCard.noFramesBodyUncounted")
	}) : n === "fc2_similarity" ? null : n === "western_identity" ? /* @__PURE__ */ (0, $.jsx)(Vt, {
		row: i,
		openItem: g.openItem,
		openEntity: g.openEntity,
		onReveal: g.onReveal,
		revealing: g.revealing,
		note: g.revealNote
	}) : /* @__PURE__ */ (0, $.jsx)(Lt, { url: i.preview_url }), F = T ? le : D ? /* @__PURE__ */ (0, $.jsxs)("h4", {
		className: z(Wt, "flex-wrap gap-2"),
		children: [/* @__PURE__ */ (0, $.jsx)("span", {
			title: D,
			className: "flex max-w-full min-w-0 overflow-hidden rounded-md",
			children: /* @__PURE__ */ (0, $.jsx)(s, {
				variant: "caption",
				color: "neutral",
				children: D
			})
		}), /* @__PURE__ */ (0, $.jsx)("span", {
			title: O,
			className: "min-w-0 wrap-anywhere text-body-medium text-text-primary sm:truncate",
			children: O
		})]
	}) : /* @__PURE__ */ (0, $.jsx)("h4", {
		className: Wt,
		children: /* @__PURE__ */ (0, $.jsx)("span", {
			title: E,
			className: "min-w-0 wrap-anywhere text-body-medium text-text-primary sm:truncate",
			children: E
		})
	}), de = at(), I = [];
	if (j.length <= 1) {
		if (T) I.push({
			id: "entity",
			label: w,
			icon: N,
			run: () => g.openEntity(C, w)
		});
		else if (i.asset_id) {
			let e = i.asset_id;
			I.push({
				id: "open",
				label: K("catalog:mediaActions.open"),
				icon: b,
				run: () => g.openItem(e)
			});
		}
	}
	d || (I.push(We(l, () => u(!1, !l))), _ !== "ignored" && I.push({
		id: "approve",
		label: K("manage:reviewDecision.approve"),
		icon: Je,
		disabled: f || !A,
		run: () => h("approved")
	}), I.push(_ === "pending" ? {
		id: "later",
		label: K("manage:reviewDecision.later"),
		icon: V,
		disabled: f,
		run: () => h("skipped")
	} : {
		id: "restore",
		label: K("manage:reviewDecision.moveToPending"),
		icon: pe,
		disabled: f,
		run: () => h("restore")
	}), _ !== "ignored" && I.push({
		id: "ignore",
		label: K("manage:shared.ignore"),
		icon: ue,
		disabled: f,
		run: () => h("rejected")
	}));
	let L = {
		key: i.item_key,
		operations: I
	};
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		"aria-label": E,
		"data-review-key": i.item_key,
		"data-rectangle-key": i.item_key,
		tabIndex: -1,
		className: z(Ut, Kt(n)),
		onContextMenu: (e) => {
			e.target.closest("input, textarea, select, [contenteditable]") || de.onContextMenu(e, L);
		},
		onKeyDown: (e) => {
			e.target.closest("input, textarea, select, [contenteditable]") || de.onKeyDown(e, L);
		},
		children: [
			de.menu,
			/* @__PURE__ */ (0, $.jsxs)("header", {
				className: "flex min-w-0 shrink-0 items-center gap-2 border-b border-separator-border px-5 py-4",
				children: [
					d ? null : /* @__PURE__ */ (0, $.jsx)("span", {
						className: z(Wt, "shrink-0"),
						onPointerDownCapture: (e) => {
							v.current = e.shiftKey;
						},
						onKeyDownCapture: (e) => {
							v.current = e.shiftKey;
						},
						children: /* @__PURE__ */ (0, $.jsx)(a, {
							isSelected: l,
							"aria-label": K("manage:reviewCard.selectItem", { title: E }),
							onChange: (e) => u(v.current, e)
						})
					}),
					/* @__PURE__ */ (0, $.jsx)("div", {
						className: "min-w-0 flex-1",
						children: F
					}),
					se ? /* @__PURE__ */ (0, $.jsx)(s, {
						variant: "caption",
						color: "neutral",
						children: se
					}) : null
				]
			}),
			/* @__PURE__ */ (0, $.jsx)("div", {
				className: "relative mx-5 flex min-w-0 min-h-0 flex-1 flex-col",
				children: /* @__PURE__ */ (0, $.jsxs)("div", {
					ref: ie,
					className: "flex min-w-0 min-h-0 flex-1 flex-col gap-4 py-4 sm:overflow-y-auto",
					children: [
						i.source_name ? /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary",
							children: K("manage:reviewCard.sourceSpelling", { name: i.source_name })
						}) : null,
						!T && (i.board || i.assets) ? /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary",
							children: K("manage:reviewCard.comparisonFiles", { count: Number(i.video_count || i.assets || 0) })
						}) : null,
						!T && le ? le : null,
						S && (k || i.current_value !== void 0) ? /* @__PURE__ */ (0, $.jsxs)("div", {
							role: "region",
							"aria-label": K("manage:reviewCard.currentInfo"),
							className: "flex min-w-0 flex-col gap-1 border-b border-separator-border pb-4",
							children: [
								/* @__PURE__ */ (0, $.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, $.jsx)("h5", {
										"data-copy-key": "review.card.current_value",
										className: "text-caption-1-medium text-text-secondary",
										children: K("manage:reviewCard.currentValue")
									}), i.current_owner?.startsWith("user:") || i.current_owner?.startsWith("review:") ? /* @__PURE__ */ (0, $.jsx)(s, {
										variant: "caption",
										color: "neutral",
										children: K("manage:reviewCard.manuallyConfirmed")
									}) : null]
								}),
								/* @__PURE__ */ (0, $.jsx)("p", {
									className: "text-body-2-regular text-text-primary wrap-anywhere",
									children: i.current_value === void 0 ? k : i.current_value ? /* @__PURE__ */ (0, $.jsx)(st, {
										value: i.current_value,
										reference: (i.candidates?.find((e) => e.candidate_key === o.candidateKey) || i.candidates?.[0])?.display_value
									}) : K("manage:reviewCard.noMetadata")
								}),
								i.videos === void 0 ? null : /* @__PURE__ */ (0, $.jsx)("p", {
									className: "text-caption-1-regular text-text-secondary",
									children: K(i.asset_path ? "manage:reviewCard.matchingFiles" : "manage:reviewCard.sameCodeFiles", { count: Number(i.videos) })
								})
							]
						}) : null,
						ae.length || n === "creator_tags" ? /* @__PURE__ */ (0, $.jsx)("div", {
							className: "flex flex-wrap gap-1",
							children: ae.length ? ae.map((e) => /* @__PURE__ */ (0, $.jsx)(s, {
								variant: "caption",
								color: "soft",
								children: e
							}, e)) : /* @__PURE__ */ (0, $.jsx)("small", {
								className: "text-body-2-regular text-text-secondary",
								children: K("manage:reviewCard.noPendingTags")
							})
						}) : null,
						S ? /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, $.jsxs)("h5", {
								className: "text-caption-1-medium text-text-secondary",
								children: [/* @__PURE__ */ (0, $.jsx)("span", {
									"data-copy-key": "review.card.candidate_sources",
									children: K("manage:reviewCard.candidateSources")
								}), ` · ${i.candidates?.length || 0}`]
							}), i.current_value || (i.candidates?.length || 0) > 1 ? /* @__PURE__ */ (0, $.jsx)("span", {
								"data-copy-key": i.current_value ? "review.card.compare_current" : "review.card.compare_sources",
								className: "text-caption-1-regular text-text-tertiary",
								children: i.current_value ? K("manage:reviewCard.comparedToCurrent") : K("manage:reviewCard.sourceDifferences")
							}) : null]
						}) : null,
						P,
						/* @__PURE__ */ (0, $.jsx)(Pt, {
							row: i,
							tags: re,
							locked: d,
							toast: g.toast
						}),
						!S && k ? /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary wrap-anywhere",
							children: k
						}) : null
					]
				})
			}),
			/* @__PURE__ */ (0, $.jsxs)("footer", {
				className: z(m.stack, "shrink-0"),
				children: [
					_ === "ignored" ? null : /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "ghost",
						size: "small",
						className: "me-auto",
						disabled: d,
						...me(f),
						onClick: () => h("rejected"),
						children: K("manage:shared.ignore")
					}),
					_ === "pending" ? /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "secondary",
						size: "small",
						disabled: d,
						...me(f),
						onClick: () => h("skipped"),
						children: K("manage:reviewDecision.later")
					}) : /* @__PURE__ */ (0, $.jsx)(r, {
						variant: _ === "ignored" ? "primary" : "secondary",
						size: "small",
						disabled: d,
						...me(f),
						onClick: () => h("restore"),
						children: K("manage:reviewDecision.moveToPending")
					}),
					_ === "ignored" ? null : A ? /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "primary",
						size: "small",
						disabled: d,
						...me(f),
						onClick: () => h("approved"),
						children: K("manage:reviewDecision.approve")
					}) : /* @__PURE__ */ (0, $.jsxs)(M, { children: [/* @__PURE__ */ (0, $.jsx)(e, { children: /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "primary",
						size: "small",
						"aria-disabled": !0,
						disabled: d,
						children: K("manage:reviewCard.cannotApprove")
					}) }), /* @__PURE__ */ (0, $.jsx)(ce, {
						size: "md",
						children: K("manage:reviewCard.cannotApproveHint")
					})] }),
					ne ? /* @__PURE__ */ (0, $.jsx)(y, {
						tone: "error",
						className: "w-full",
						children: ne
					}) : null
				]
			})
		]
	});
}
// src/react/review/review-page.tsx
var Jt = "flex cursor-pointer items-center justify-between gap-2";
function Yt(e) {
	let t = et("review").keys.filter(De), [n, i] = (0, J.useState)(() => matchMedia("(max-width:900px)").matches);
	(0, J.useEffect)(() => {
		let e = matchMedia("(max-width:900px)"), t = () => i(e.matches);
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []);
	let { route: a, openItem: o, openEntity: s, revealSource: c, toast: l, readOnly: d, readOnlyMessage: ee, writerUrl: p } = e, [m, re] = (0, J.useState)(De(e.category) ? e.category : u), [h, g] = (0, J.useState)(() => Be(e.queue)), [_, v] = (0, J.useState)("candidates"), [b, x] = (0, J.useState)(""), [T, E] = (0, J.useState)(""), [D, O] = (0, J.useState)(1), [k, ae] = (0, J.useState)(20), [A, j] = (0, J.useState)(/* @__PURE__ */ new Set()), se = nt(() => j(/* @__PURE__ */ new Set()));
	(0, J.useEffect)(() => {
		A.size && Se();
	}, [A]);
	let [ce, M] = (0, J.useState)(/* @__PURE__ */ new Map()), [le, N] = (0, J.useState)(/* @__PURE__ */ new Map()), [ue, P] = (0, J.useState)(""), F = (0, J.useRef)(null), [fe, pe] = (0, J.useState)(0), [me, I] = (0, J.useState)(""), L = (0, J.useRef)(!0);
	(0, J.useEffect)(() => () => {
		L.current = !1;
	}, []);
	let R = rt({
		queryKey: S,
		queryFn: ({ signal: e }) => we(e)
	}), ge = R.data || {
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
	}, z = ze(ge, h), Ce = R.data ? Object.fromEntries(w.map((e) => [e, ie.reduce((t, n) => t + Number(ze(ge, e).counts[n] || 0), 0)])) : void 0, V = z.sections[m] || [], H = m === "metadata_fields", U = d;
	(0, J.useEffect)(() => {
		let e = new Set(V.map((e) => e.item_key));
		j((t) => {
			let n = [...t].filter((t) => e.has(t));
			return n.length === t.size ? t : new Set(n);
		}), M((t) => {
			let n = [...t].filter(([t]) => e.has(t));
			return n.length === t.size ? t : new Map(n);
		}), N((t) => {
			let n = [...t].filter(([t]) => e.has(t));
			return n.length === t.size ? t : new Map(n);
		});
	}, [V]);
	let [Ae, Me] = (0, J.useState)(""), Ne = (0, J.useMemo)(() => {
		let e = Ae.toLocaleLowerCase();
		return e ? V.filter((t) => Object.values(t).some((t) => typeof t == "string" && t.toLocaleLowerCase().includes(e))) : V;
	}, [V, Ae]), Pe = (0, J.useMemo)(() => H ? Ee(Ne, "field") : [], [Ne, H]), Fe = Pe.some((e) => e.key === T) ? T : "", W = (0, J.useMemo)(() => H ? Te(Ne, "field", Fe) : Ne, [
		Ne,
		H,
		Fe
	]), Ie = (0, J.useMemo)(() => Re(W, H), [W, H]), Le = Ie.some(([e]) => e === _) ? _ : "candidates", He = (0, J.useMemo)(() => Ee(W, Le), [W, Le]), Ue = He.some((e) => e.key === b) ? b : "", We = (0, J.useMemo)(() => Te(W, Le, Ue), [
		W,
		Le,
		Ue
	]), Ge = (0, J.useMemo)(() => Ve(We, D, k), [
		We,
		D,
		k
	]), Ke = Ge.rows.map((e) => e.item_key), qe = new Set(Ke), Je = He.map((e) => ({
		...e,
		rows: e.rows.filter((e) => qe.has(e.item_key))
	})).filter((e) => e.rows.length), G = (0, J.useRef)(null), Xe = (0, J.useRef)(null), tt = it(U ? void 0 : (e, t) => j((n) => /* @__PURE__ */ new Set([...t ? n : [], ...e])), {
		selecting: se,
		items: "[data-review-key]",
		start: ".review-grid"
	});
	(0, J.useLayoutEffect)(() => {
		let e = Xe.current;
		if (!e || e.card.isConnected || (Xe.current = null, document.activeElement !== document.body)) return;
		let t = [...G.current?.querySelectorAll("[data-review-key]") ?? []];
		(e.following.map((e) => t.find((t) => t.dataset.reviewKey === e)).find(Boolean) ?? t[0] ?? G.current)?.focus();
	});
	let q = (e) => ce.get(e.item_key) || xe(e), at = (0, J.useMemo)(() => V.filter((e) => A.has(e.item_key)), [V, A]), st = (e) => {
		let t = new Set(e);
		j((e) => new Set([...e].filter((e) => !t.has(e)))), M((e) => new Map([...e].filter(([e]) => !t.has(e)))), N((e) => new Map([...e].filter(([e]) => !t.has(e))));
	}, ct = (e, t) => N((n) => new Map(n).set(e, t)), lt = () => {
		Xe.current = null, v("candidates"), x(""), E(""), O(1), j(/* @__PURE__ */ new Set()), M(/* @__PURE__ */ new Map()), N(/* @__PURE__ */ new Map()), P(""), F.current = null;
	}, ut = (e) => {
		re(e), lt(), a({
			category: e === "metadata_fields" ? "" : e,
			queue: h === "pending" ? "" : h
		});
	}, Y = (e) => {
		g(e), lt(), a({
			category: m === "metadata_fields" ? "" : m,
			queue: e === "pending" ? "" : e
		});
	}, X = $e({
		mutationFn: ({ row: e, status: t, category: n }) => Qe(ye(n, ve(n, e), t, q(e))),
		onSuccess: (e, { row: t, status: n, category: r }) => {
			if (!e.ok) {
				ct(t.item_key, e.error || K("manage:reviewPage.decisionRejected"));
				return;
			}
			let i = document.activeElement?.closest("[data-review-key]");
			if (i?.dataset.reviewKey === t.item_key && G.current?.contains(i)) {
				let e = [...G.current.querySelectorAll("[data-review-key]")], t = e.indexOf(i), n = [...e.slice(t + 1), ...e.slice(0, t).reverse()].map((e) => e.dataset.reviewKey);
				Xe.current = {
					card: i,
					following: n
				};
			}
			Ze(r, [t.item_key], n), st([t.item_key]), l(be(n));
		},
		onError: (e, { row: t }) => ct(t.item_key, B(e))
	}), Z = $e({
		mutationFn: async ({ status: e, category: t, rows: n }) => {
			let r = [], i = [];
			for (let [a, o] of n.entries()) {
				if (!L.current) break;
				P(K("manage:reviewPage.processingProgress", {
					current: a,
					total: n.length
				}));
				try {
					let n = await Qe(ye(t, ve(t, o), e, q(o)));
					if (!n.ok) throw Error(n.error || K("manage:reviewPage.itemNotAccepted"));
					r.push(o.item_key);
				} catch (e) {
					i.push([o.item_key, B(e)]);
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
			Ze(t, n, e), st(n), r.forEach(([e, t]) => ct(e, t)), P("");
		},
		onError: (e) => {
			P(B(e));
		}
	}), dt = {
		receipt: l,
		failure: (e) => P(B(e))
	}, ft = {
		ignored: "rejected",
		later: "skipped"
	}, pt = (e, t) => {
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
				if (e === "approved" && H && n.some((e) => !q(e).candidateKey)) throw Error(K("manage:reviewPage.chooseSourceFirst"));
				return P(""), {
					title: t,
					body: K(`manage:reviewPage.confirm.${e}`, { count: n.length })
				};
			},
			run: async (t) => {
				n = await Z.mutateAsync({
					status: e,
					category: m,
					rows: [...t]
				});
				let { done: r } = n;
				if (e === "approved") return;
				let i = m, a = t.filter((e) => r.includes(e.item_key)), o = e === "restore" ? ft[h] : "restore";
				return async () => {
					for (let e of a) await Qe(ye(i, ve(i, e), o, q(e)));
					await je.invalidateQueries({ queryKey: S });
				};
			},
			receipt: () => K({
				approved: "manage:reviewPage.approvedCount",
				rejected: "manage:reviewPage.ignoredCount",
				skipped: "manage:reviewPage.laterCount",
				restore: "manage:reviewPage.pendingCount"
			}[e], { count: n.done.length }) + (n.failures.length ? K("manage:reviewPage.notCompletedSuffix", { count: n.failures.length }) : "")
		};
	}, Q = at.every((e) => he(m, e)), mt = [
		...h === "ignored" ? [] : [pt("rejected", K("manage:reviewToolbar.ignoreSelected"))],
		h === "pending" ? pt("skipped", K("manage:reviewToolbar.laterSelected")) : pt("restore", K("manage:reviewToolbar.restoreSelected")),
		...h === "ignored" ? [] : [pt("approved", K("manage:reviewToolbar.approveSelected"))]
	].map((e) => ({
		action: e,
		items: at,
		host: dt,
		variant: e.key === "approved" || h === "ignored" && e.key === "restore" ? "primary" : void 0,
		disabled: Z.isPending || X.isPending || e.key === "approved" && !Q
	})), ht = () => {
		_e({
			title: "全部采用官方资料",
			body: "待处理里凡是有官方来源（如 r18dev、DMM、片商官网）的字段，都改成官方的值；只有社区来源的留下给你判断。",
			confirmLabel: "全部采用",
			onConfirm: async () => {
				P("正在采用官方资料…");
				try {
					let e = await de("/api/review/adopt-official", {});
					await je.invalidateQueries({ queryKey: S }), j(/* @__PURE__ */ new Set()), P(`已采用官方资料 ${e.adopted} 条，剩 ${e.left} 条需要你判断` + (e.failures.length ? `；未能采用：${e.failures.join("；")}` : ""));
				} catch (e) {
					P(B(e));
				}
			}
		});
	}, gt = (e) => {
		M((t) => {
			let n = new Map(t);
			for (let t of at) {
				let r = t.candidates?.find((t) => t.source === e);
				r && n.set(t.item_key, {
					...q(t),
					candidateKey: r.candidate_key
				});
			}
			return n;
		}), P(K("manage:reviewPage.sourceChosen", { source: e }));
	}, _t = async (e) => {
		if (fe) return;
		pe(e), I("");
		let t = await c(e);
		L.current && (pe(0), I(t));
	}, vt = ke(ge.mirror, ee), yt = ge.genre_tags || [], bt = {
		openItem: o,
		openEntity: s,
		onReveal: _t,
		revealing: fe,
		revealNote: me,
		toast: l
	};
	return /* @__PURE__ */ (0, $.jsx)(ot, { children: /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-5 pb-10",
		children: [
			U ? /* @__PURE__ */ (0, $.jsx)(y, {
				tone: "warning",
				title: K("manage:reviewPage.readOnly"),
				extra: p ? /* @__PURE__ */ (0, $.jsx)("p", {
					className: "text-body-2-regular",
					children: /* @__PURE__ */ (0, $.jsx)(ne, {
						href: p,
						children: K("manage:reviewPage.goToPrimary")
					})
				}) : void 0,
				children: vt
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(Ot, { tags: yt }),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-5 review-split:flex-row review-split:items-start review-split:gap-6",
				children: [/* @__PURE__ */ (0, $.jsxs)("div", {
					"data-section-nav": !0,
					className: "w-full min-w-0 review-split:sticky review-split:top-topbar review-split:w-review-tabs review-split:shrink-0",
					children: [/* @__PURE__ */ (0, $.jsx)("h2", {
						id: "reviewcategories",
						"data-copy-key": "manage.reviewPage.categories",
						children: K("manage:reviewPage.categories")
					}), /* @__PURE__ */ (0, $.jsx)(oe, {
						group: "review",
						label: K("manage:reviewPage.categories"),
						value: m,
						onChange: ut,
						orientation: n ? "horizontal" : "vertical",
						panelPrefix: "review",
						sectionItems: !0,
						className: "",
						itemClassName: Jt,
						disabled: X.isPending || Z.isPending,
						tabs: ie.map((e) => {
							let t = Number(z.counts[e] || 0);
							return {
								value: e,
								label: C[e],
								badge: t ? /* @__PURE__ */ (0, $.jsx)("span", {
									className: "tabular-nums text-caption-1-medium text-text-secondary",
									children: t.toLocaleString()
								}) : null
							};
						})
					})]
				}), /* @__PURE__ */ (0, $.jsxs)("div", {
					ref: G,
					role: "tabpanel",
					id: `review-panel-${m}`,
					"aria-labelledby": `review-tab-${m}`,
					tabIndex: -1,
					className: "flex min-w-0 flex-1 flex-col gap-5",
					children: [
						/* @__PURE__ */ (0, $.jsx)(wt, {
							search: Ae,
							onSearch: (e) => {
								Me(e), x(""), O(1);
							},
							queueView: h,
							queueCounts: Ce,
							onQueueChange: Y,
							locked: U,
							fields: Pe,
							fieldFilter: Fe,
							onFieldFilter: (e) => {
								E(e), x(""), O(1);
							},
							groupOptions: Ie,
							groupBy: Le,
							onGroupBy: (e) => {
								v(e), x(""), O(1);
							},
							groups: He,
							filter: Ue,
							onFilter: (e) => {
								x(e), O(1);
							},
							pageKeys: Ke,
							allKeys: We.map((e) => e.item_key),
							selected: A,
							onSelected: j,
							selectedRows: at,
							metadata: H,
							busy: Z.isPending || X.isPending,
							feedback: ue,
							onUnifySource: gt,
							actions: mt,
							onAdoptOfficial: m === "metadata_fields" ? ht : void 0
						}),
						Ge.rows.length ? /* @__PURE__ */ (0, $.jsx)("div", {
							"data-rectangle-gutter": "",
							...tt,
							className: "flex flex-col gap-5",
							children: Je.map((e) => /* @__PURE__ */ (0, $.jsxs)("section", {
								"data-rectangle-gap": "",
								className: "flex flex-col gap-3",
								children: [Je.length > 1 || Le !== "candidates" ? /* @__PURE__ */ (0, $.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, $.jsx)("h3", {
										className: "text-body-medium text-text-primary",
										children: `${e.title} · ${e.rows.length}`
									}), U ? null : /* @__PURE__ */ (0, $.jsx)(r, {
										variant: "ghost",
										size: "small",
										onClick: () => {
											let t = e.rows.map((e) => e.item_key), n = t.every((e) => A.has(e)), r = new Set(A);
											for (let e of t) n ? r.delete(e) : r.add(e);
											j(r);
										},
										children: e.rows.every((e) => A.has(e.item_key)) ? K("manage:reviewPage.clearGroup") : K("manage:reviewPage.selectGroup")
									})]
								}) : null, /* @__PURE__ */ (0, $.jsx)("div", {
									className: "review-grid gap-5",
									children: e.rows.map((e) => /* @__PURE__ */ (0, $.jsx)(qt, {
										category: m,
										row: e,
										queueView: h,
										choice: q(e),
										onChoice: (t) => M((n) => new Map(n).set(e.item_key, t)),
										selected: A.has(e.item_key),
										onSelect: (t, n) => j((r) => {
											let i = new Set(r);
											return F.current = Ye(i, Ke, F.current, e.item_key, t, n), i;
										}),
										locked: U,
										busy: Z.isPending || X.isPending && X.variables?.row.item_key === e.item_key,
										problem: le.get(e.item_key) || "",
										genreTags: yt,
										onDecide: (t) => {
											X.isPending || Z.isPending || (N((t) => new Map([...t].filter(([t]) => t !== e.item_key))), X.mutate({
												row: e,
												status: t,
												category: m
											}));
										},
										handlers: bt
									}, e.item_key))
								})]
							}, e.key))
						}) : R.isError && !R.data ? /* @__PURE__ */ (0, $.jsx)(y, {
							tone: "error",
							title: K("manage:reviewPage.queueLoadFailed"),
							action: /* @__PURE__ */ (0, $.jsx)(r, {
								variant: "secondary",
								size: "small",
								disabled: R.isFetching,
								onClick: () => void R.refetch(),
								children: K("manage:shared.retryNow")
							}),
							children: B(R.error)
						}) : /* @__PURE__ */ (0, $.jsx)(te, {
							icon: Oe,
							title: K({
								pending: "manage:reviewPage.emptyPending",
								later: "manage:reviewPage.emptyLater",
								ignored: "manage:reviewPage.emptyIgnored"
							}[h]),
							actions: ie.some((e) => e !== m && Number(z.counts[e] || 0) > 0) ? /* @__PURE__ */ (0, $.jsx)(r, {
								size: "small",
								onClick: () => {
									let e = t.find((e) => e !== m && Number(z.counts[e] || 0) > 0);
									e && ut(e);
								},
								children: K("manage:reviewPage.viewOtherCategories")
							}) : void 0,
							children: K(h === "pending" ? "manage:reviewPage.switchCategoryHint" : h === "later" ? "manage:reviewPage.laterKeptHint" : "manage:reviewPage.ignoredKeptHint")
						}),
						We.length ? /* @__PURE__ */ (0, $.jsx)(f, {
							label: K("manage:reviewPage.footerLabel"),
							total: We.length,
							pagination: {
								pageIndex: Ge.page - 1,
								pageSize: k
							},
							onChange: (e) => {
								O(e.pageIndex + 1), ae(e.pageSize);
							}
						}) : null,
						H && h === "pending" ? /* @__PURE__ */ (0, $.jsx)(Ct, {
							locked: U,
							openItem: o,
							toast: l
						}) : null
					]
				})]
			})
		]
	}) });
}
export { Yt as ReviewPage };

//# debugId=3615a10c-1f3c-4fe3-8f41-3084948e4730