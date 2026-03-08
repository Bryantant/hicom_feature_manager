const RETRY_DELAYS = [0, 300, 800, 1500];
const DEFAULT_MANAGER = 'Selling Feature Manager';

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
            .then((value) => ({
                key: get_rule_key(rule),
                value: cint(value),
            }))
            .catch(() => ({
                key: get_rule_key(rule),
                value: 0,
            }));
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

frappe.ui.form.on('Delivery Note', {
    refresh(frm) {
        const get_items_from_rules = [
            {
                fieldname: 'enable_sales_order',
                option_label: 'Sales Order',
                group_label: 'Get Items From',
            },
            {
                manager_doctype: 'Stock Feature Manager',
                fieldname: 'enable_pick_list',
                option_label: 'Pick List',
                group_label: 'Get Items From',
            },
        ];

        const after_save_create_rules = [
            {
                manager_doctype: 'Stock Feature Manager',
                fieldname: 'enable_packing_slip',
                option_label: 'Packing Slip',
                group_label: 'Create',
            },
            {
                manager_doctype: 'Stock Feature Manager',
                fieldname: 'enable_quality_inspection',
                option_label: 'Quality Inspection(s)',
                group_label: 'Create',
            },
        ];

        const after_submit_create_rules = [
            {
                fieldname: 'enable_sales_invoice',
                option_label: 'Sales Invoice',
                group_label: 'Create',
            },
            {
                manager_doctype: 'Stock Feature Manager',
                fieldname: 'enable_shipment',
                option_label: 'Shipment',
                group_label: 'Create',
            },
            {
                fieldname: 'enable_installation_note',
                option_label: 'Installation Note',
                group_label: 'Create',
            },
            {
                fieldname: 'enable_sales_return',
                option_label: 'Sales Return',
                group_label: 'Create',
            },
            {
                manager_doctype: 'Stock Feature Manager',
                fieldname: 'enable_delivery_trip',
                option_label: 'Delivery Trip',
                group_label: 'Create',
            },
            {
                fieldname: 'enable_sales_return',
                option_label: 'Credit Note',
                group_label: 'Create',
            },
            {
                fieldname: 'enable_internal_purchase_receipt',
                option_label: 'Internal Purchase Receipt',
                group_label: 'Create',
            },
            {
                fieldname: 'enable_internal_purchase_receipt',
                option_label: 'Inter Company Purchase Receipt',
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
            ...get_items_from_rules,
            ...(frm.doc.docstatus === 0 && !frm.is_new() ? after_save_create_rules : []),
            ...(frm.doc.docstatus === 1 ? after_submit_create_rules : []),
        ];

        if (!rules.length) return;

        get_feature_values(rules).then((feature_values) => {
            apply_feature_rules(frm, rules, feature_values);
        });
    },
});
