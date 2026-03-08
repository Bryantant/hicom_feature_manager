frappe.ui.form.on('Supplier Quotation', {
    refresh(frm) {
        const helper = window.hfm_toggle_helper;
        if (!helper) return;

        const rules = [
            {
                fieldname: 'enable_material_request',
                option_label: 'Material Request',
                group_label: 'Get Items From',
                timing: 'draft',
            },
            {
                fieldname: 'enable_request_for_quotation',
                option_label: 'Request for Quotation',
                group_label: 'Get Items From',
                timing: 'draft',
            },
            {
                fieldname: 'enable_purchase_order',
                option_label: 'Purchase Order',
                group_label: 'Create',
                timing: 'submitted',
            },
            {
                fieldname: 'enable_quotation',
                option_label: 'Quotation',
                group_label: 'Create',
                timing: 'submitted',
            },
        ];

        helper.run(frm, rules);
    },
});
