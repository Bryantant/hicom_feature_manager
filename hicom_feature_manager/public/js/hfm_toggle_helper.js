(function () {
	if (window.hfm_toggle_helper) return;

	const RETRY_DELAYS = [0, 300, 800, 1500];
	const UNIQUE_FIELD_OWNERS = {
		enable_asset: "Assets Feature Manager",
		enable_asset_category: "Assets Feature Manager",
		enable_asset_maintenance: "Assets Feature Manager",
		enable_asset_movement: "Assets Feature Manager",
		enable_asset_repair: "Assets Feature Manager",
		enable_asset_value_adjustment: "Assets Feature Manager",
		enable_asset_capitalization: "Accounts Feature Manager",
		enable_credit_note: "Accounts Feature Manager",
		enable_debit_note: "Accounts Feature Manager",
		enable_delivery_note: "Selling Feature Manager",
		enable_delivery_trip: "Stock Feature Manager",
		enable_dunning: "Accounts Feature Manager",
		enable_lead: "CRM Feature Manager",
		enable_exchange_revaluation: "Accounts Feature Manager",
		enable_installation_note: "Selling Feature Manager",
		enable_bom: "Manufacturing Feature Manager",
		enable_internal_delivery_note: "Buying Feature Manager",
		enable_internal_purchase_invoice: "Selling Feature Manager",
		enable_internal_purchase_order: "Selling Feature Manager",
		enable_internal_purchase_receipt: "Selling Feature Manager",
		enable_internal_sales_invoice: "Buying Feature Manager",
		enable_internal_sales_order: "Buying Feature Manager",
		enable_invoice_discounting: "Accounts Feature Manager",
		enable_journal_entry: "Accounts Feature Manager",
		enable_landed_cost_voucher: "Stock Feature Manager",
		enable_maintenance_schedule: "Maintenance Feature Manager",
		enable_maintenance_visit: "Maintenance Feature Manager",
		enable_make_stock_entry: "Stock Feature Manager",
		enable_material_issue: "Stock Feature Manager",
		enable_material_receipt: "Stock Feature Manager",
		enable_material_request: "Buying Feature Manager",
		enable_material_transfer: "Stock Feature Manager",
		enable_job_card: "Manufacturing Feature Manager",
		enable_opportunity: "CRM Feature Manager",
		enable_packing_slip: "Stock Feature Manager",
		enable_pick_list: "Stock Feature Manager",
		enable_project: "Projects Feature Manager",
		enable_project_issue: "Projects Feature Manager",
		enable_project_template: "Projects Feature Manager",
		enable_project_update: "Projects Feature Manager",
		enable_production_plan: "Manufacturing Feature Manager",
		enable_prospect: "CRM Feature Manager",
		enable_purchase_invoice: "Buying Feature Manager",
		enable_purchase_order: "Buying Feature Manager",
		enable_purchase_receipt: "Buying Feature Manager",
		enable_purchase_return: "Buying Feature Manager",
		enable_payment_entry: "Accounts Feature Manager",
		enable_quality_inspection: "Stock Feature Manager",
		enable_quotation: "Selling Feature Manager",
		enable_request_for_quotation: "Buying Feature Manager",
		enable_sales_invoice: "Selling Feature Manager",
		enable_sales_order: "Selling Feature Manager",
		enable_sales_return: "Selling Feature Manager",
		enable_shipment: "Stock Feature Manager",
		enable_stock_entry: "Stock Feature Manager",
		enable_subcontracting_order: "Manufacturing Feature Manager",
		enable_supplier_quotation: "Buying Feature Manager",
		enable_issue: "Support Feature Manager",
		enable_service_level_agreement: "Support Feature Manager",
		enable_warranty_claim: "Support Feature Manager",
		enable_task: "Projects Feature Manager",
		enable_timesheet: "Projects Feature Manager",
		enable_work_order: "Manufacturing Feature Manager",
	};

	const AMBIGUOUS_FIELD_OWNERS = {
		enable_payment: [
			"Selling Feature Manager",
			"Buying Feature Manager",
		],
		enable_payment_request: [
			"Selling Feature Manager",
			"Buying Feature Manager",
			"Accounts Feature Manager",
		],
	};

	const cache = new Map();

	function debugLog(level, message, payload) {
		const prefix = "[HFM Toggle Helper]";
		if (payload !== undefined) {
			console[level](prefix, message, payload);
		} else {
			console[level](prefix, message);
		}
	}

	function getRuleLabel(rule) {
		return rule.option_label || rule.label;
	}

	function getRuleGroup(rule) {
		return rule.group_label || rule.group;
	}

	function getRuleOwner(rule, options) {
		return get_owner_doctype(rule.fieldname, {
			owner_doctype: rule.owner_doctype,
			default_owner_doctype: options && options.default_owner_doctype,
		});
	}

	function getRuleKey(rule, options) {
		const owner = getRuleOwner(rule, options) || "__unresolved__";
		return `${owner}::${rule.fieldname}`;
	}

	function matchesTiming(frm, timing) {
		if (!timing) return true;
		if (timing === "draft") return frm.doc.docstatus === 0;
		if (timing === "draft_saved") return frm.doc.docstatus === 0 && !frm.is_new();
		if (timing === "submitted") return frm.doc.docstatus === 1;
		return true;
	}

	function get_owner_doctype(fieldname, options) {
		const explicitOwner = options && options.owner_doctype;
		if (explicitOwner) return explicitOwner;

		if (UNIQUE_FIELD_OWNERS[fieldname]) {
			return UNIQUE_FIELD_OWNERS[fieldname];
		}

		if (AMBIGUOUS_FIELD_OWNERS[fieldname]) {
			debugLog("warn", `Ambiguous owner for ${fieldname}; explicit owner_doctype is required`, AMBIGUOUS_FIELD_OWNERS[fieldname]);
			return null;
		}

		const fallbackOwner = options && options.default_owner_doctype;
		if (fallbackOwner) {
			debugLog("warn", `Using default owner fallback for unmapped field ${fieldname}`, fallbackOwner);
			return fallbackOwner;
		}

		debugLog("warn", `No owner mapping found for ${fieldname}`);
		return null;
	}

	function fetchFieldValue(ownerDoctype, fieldname) {
		const cacheKey = `${ownerDoctype}::${fieldname}`;
		if (cache.has(cacheKey)) {
			return cache.get(cacheKey);
		}

		const request = frappe.db
			.get_single_value(ownerDoctype, fieldname)
			.then((value) => Number(value || 0))
			.catch((error) => {
				debugLog("warn", `Failed to fetch ${cacheKey}; falling back to 0`, error);
				return 0;
			});

		cache.set(cacheKey, request);
		return request;
	}

	function get_feature_values(rules, options) {
		const uniqueRequests = [];
		const seen = new Set();

		rules.forEach((rule) => {
			const owner = getRuleOwner(rule, options);
			const key = owner ? `${owner}::${rule.fieldname}` : `__unresolved__::${rule.fieldname}`;
			if (!seen.has(key)) {
				seen.add(key);
				uniqueRequests.push({ key, owner, fieldname: rule.fieldname });
			}
		});

		return Promise.all(
			uniqueRequests.map((item) => {
				if (!item.owner) {
					return Promise.resolve([item.key, 0]);
				}
				return fetchFieldValue(item.owner, item.fieldname).then((value) => [item.key, value]);
			})
		).then((entries) => {
			const values = {};
			entries.forEach(([key, value]) => {
				values[key] = value;
			});
			return values;
		});
	}

	function remove_button_with_retries(frm, option_label, group_label) {
		RETRY_DELAYS.forEach((delay) => {
			setTimeout(() => {
				frm.remove_custom_button(option_label, group_label);
				frm.remove_custom_button(__(option_label), group_label ? __(group_label) : group_label);
			}, delay);
		});
	}

	function apply_feature_rules(frm, rules, featureValues, options) {
		rules.forEach((rule) => {
			if (!matchesTiming(frm, rule.timing)) return;
			if (rule.condition && !rule.condition(frm)) return;

			const enabled = Number(featureValues[getRuleKey(rule, options)] || 0) === 1;
			if (enabled) return;

			remove_button_with_retries(frm, getRuleLabel(rule), getRuleGroup(rule));
		});
	}

	function run(frm, rules, options) {
		const normalizedOptions = options || {};
		return get_feature_values(rules, normalizedOptions).then((featureValues) => {
			apply_feature_rules(frm, rules, featureValues, normalizedOptions);
			return featureValues;
		});
	}

	function clear_cache() {
		cache.clear();
	}

	window.hfm_feature_owner_registry = {
		fields: UNIQUE_FIELD_OWNERS,
		ambiguous_fields: AMBIGUOUS_FIELD_OWNERS,
	};

	window.hfm_toggle_helper = {
		RETRY_DELAYS,
		get_owner_doctype,
		get_feature_values,
		remove_button_with_retries,
		apply_feature_rules,
		run,
		clear_cache,
	};
})();
