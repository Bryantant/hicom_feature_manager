frappe.ui.form.on('Quotation', {
    refresh(frm) {
        const helper = window.hfm_toggle_helper;
        if (!helper) return;

        const rules = [
            {
                fieldname: 'enable_opportunity',
                option_label: 'Opportunity',
                group_label: 'Get Items From',
                timing: 'draft',
            },
            {
                fieldname: 'enable_sales_order',
                option_label: 'Sales Order',
                group_label: 'Create',
                timing: 'submitted',
            },
        ];

        helper.run(frm, rules);
    },
});
