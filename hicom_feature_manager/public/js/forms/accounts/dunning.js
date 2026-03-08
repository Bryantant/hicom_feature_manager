frappe.ui.form.on('Dunning', {
    refresh(frm) {
        const helper = window.hfm_toggle_helper;
        if (!helper) return;

        const rules = [
            {
                fieldname: 'enable_payment_entry',
                option_label: 'Payment',
                group_label: 'Create',
                timing: 'submitted',
                condition: (currentFrm) => currentFrm.doc.status !== 'Resolved',
            },
        ];

        helper.run(frm, rules);
    },
});
