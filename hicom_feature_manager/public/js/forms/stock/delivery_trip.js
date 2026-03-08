const RETRY_DELAYS = [0, 300, 800, 1500];
const DEFAULT_MANAGER = 'Stock Feature Manager';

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

frappe.ui.form.on('Delivery Trip', {
    refresh(frm) {
        const rules = frm.doc.docstatus === 0 ? [
            {
                manager_doctype: 'Selling Feature Manager',
                fieldname: 'enable_delivery_note',
                option_label: 'Delivery Note',
                group_label: 'Get stops from',
            },
        ] : [];

        if (!rules.length) return;

        get_feature_values(rules).then((feature_values) => {
            apply_feature_rules(frm, rules, feature_values);
        });
    },
});
