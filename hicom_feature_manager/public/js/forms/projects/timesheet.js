frappe.ui.form.on("Timesheet", {
	refresh(frm) {
		const helper = window.hfm_toggle_helper;
		if (!helper) return;

		const rules = [
			{
				fieldname: "enable_sales_invoice",
				option_label: "Create Sales Invoice",
				timing: "submitted",
				condition: (currentFrm) =>
					currentFrm.doc.per_billed < 100 &&
					currentFrm.doc.total_billable_hours &&
					currentFrm.doc.total_billable_hours > currentFrm.doc.total_billed_hours,
			},
		];

		helper.run(frm, rules);
	},
});

