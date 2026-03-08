const RETRY_DELAYS = [0, 300, 800, 1500];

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

function get_feature_values(fieldnames) {
    const requests = fieldnames.map((fieldname) =>
        frappe.db.get_single_value('Selling Feature Manager', fieldname)
            .then((value) => ({
                fieldname,
                value: cint(value)
            }))
            .catch(() => ({
                fieldname,
                value: 0
            }))
    );

    return Promise.all(requests).then((results) => {
        const map = {};
        results.forEach((row) => {
            map[row.fieldname] = row.value;
        });
        return map;
    });
}

function apply_feature_rules(frm, rules, feature_values) {
    rules.forEach((rule) => {
        const enabled = cint(feature_values[rule.fieldname]) === 1;

        if (!enabled) {
            remove_button_with_retries(frm, rule.option_label, rule.group_label);
        }
    });
}

frappe.ui.form.on('POS Invoice', {
    refresh(frm) {
        const get_items_from_rules = [];

        const after_save_create_rules = [];

        const after_submit_create_rules = [
            {
                fieldname: 'enable_sales_return',
                option_label: 'Return',
                group_label: 'Create',
            },
        ];

        const rules = [
            ...get_items_from_rules,
            ...(frm.doc.docstatus === 0 && !frm.is_new() ? after_save_create_rules : []),
            ...(frm.doc.docstatus === 1 ? after_submit_create_rules : []),
        ];

        if (!rules.length) return;

        const fieldnames = [...new Set(rules.map((r) => r.fieldname))];

        get_feature_values(fieldnames).then((feature_values) => {
            apply_feature_rules(frm, rules, feature_values);
        });
    },
});
