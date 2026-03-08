const RETRY_DELAYS = [0, 300, 800, 1500];
const DEFAULT_MANAGER = 'Buying Feature Manager';

function get_rule_key(rule) {
    return `${rule.manager_doctype || DEFAULT_MANAGER}::${rule.fieldname}`;
}

function remove_button(frm, option_label, group_label) {
    frm.remove_custom_button(__(option_label), __(group_label));
}

function remove_button_with_retries(frm, option_label, group_label) {
    RETRY_DELAYS.forEach((delay) => {
        setTimeout(() => {
            remove_button(frm, option_label, group_label);
        }, delay);
    });
}

function get_feature_values(rules) {
    const unique_rules = [];
    const seen = new Set();

    rules.forEach((rule) => {
        const key = get_rule_key(rule);
        if (!seen.has(key)) {
            seen.add(key);
            unique_rules.push(rule);
        }
    });

    const requests = unique_rules.map((rule) => {
        const manager_doctype = rule.manager_doctype || DEFAULT_MANAGER;
        return frappe.db.get_single_value(manager_doctype, rule.fieldname)
            .then((value) => ({ key: get_rule_key(rule), value: cint(value) }))
            .catch(() => ({ key: get_rule_key(rule), value: 0 }));
    });

    return Promise.all(requests).then((results) => {
        const map = {};
        results.forEach((row) => {
            map[row.key] = row.value;
        });
        return map;
    });
}

function apply_feature_rules(frm, rules, feature_values) {
    rules.forEach((rule) => {
        const enabled = cint(feature_values[get_rule_key(rule)]) === 1;
        if (!enabled) {
            remove_button_with_retries(frm, rule.option_label, rule.group_label);
        }
    });
}

frappe.ui.form.on('Purchase Receipt', {
    refresh(frm) {
        const get_items_from_rules = [
            {
                fieldname: 'enable_purchase_invoice',
                option_label: 'Purchase Invoice',
                group_label: 'Get Items From',
            },
            {
                fieldname: 'enable_purchase_order',
                option_label: 'Purchase Order',
                group_label: 'Get Items From',
            },
        ];

        const after_submit_create_rules = [
            {
                fieldname: 'enable_purchase_return',
                option_label: 'Purchase Return',
                group_label: 'Create',
            },
            {
                fieldname: 'enable_purchase_return',
                option_label: 'Debit Note',
                group_label: 'Create',
            },
            {
                fieldname: 'enable_purchase_invoice',
                option_label: 'Purchase Invoice',
                group_label: 'Create',
            },
            {
                fieldname: 'enable_internal_delivery_note',
                option_label: 'Delivery Note',
                group_label: 'Create',
            },
            {
                manager_doctype: 'Stock Feature Manager',
                fieldname: 'enable_landed_cost_voucher',
                option_label: 'Landed Cost Voucher',
                group_label: 'Create',
            },
            {
                manager_doctype: 'Stock Feature Manager',
                fieldname: 'enable_make_stock_entry',
                option_label: 'Make Stock Entry',
                group_label: 'Create',
            },
            {
                manager_doctype: 'Stock Feature Manager',
                fieldname: 'enable_retention_stock_entry',
                option_label: 'Retention Stock Entry',
                group_label: 'Create',
            },
            {
                manager_doctype: 'Stock Feature Manager',
                fieldname: 'enable_quality_inspection',
                option_label: 'Quality Inspection(s)',
                group_label: 'Create',
            },
        ];

        const rules = [
            ...(frm.doc.docstatus === 0 ? get_items_from_rules : []),
            ...(frm.doc.docstatus === 1 ? after_submit_create_rules : []),
        ];

        if (!rules.length) return;

        get_feature_values(rules).then((feature_values) => {
            apply_feature_rules(frm, rules, feature_values);
        });
    },
});
