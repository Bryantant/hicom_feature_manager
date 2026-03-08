frappe.ui.form.on('Pick List', {
    refresh(frm) {
        const helper = window.hfm_toggle_helper;
        if (!helper) return;

        const rules = [
            {
                fieldname: 'enable_delivery_note',
                option_label: 'Create Delivery Note',
                group_label: 'Create',
                timing: 'submitted',
            },
            {
                fieldname: 'enable_stock_entry',
                option_label: 'Create Stock Entry',
                group_label: 'Create',
                timing: 'submitted',
            },
        ];

        helper.run(frm, rules);
    },
});
