frappe.ui.form.on("Job Card", {
	refresh(frm) {
		const helper = window.hfm_toggle_helper;
		if (!helper) return;

		const rules = [
			{
				fieldname: "enable_material_request",
				option_label: "Material Request",
				group_label: "Create",
				condition: (currentFrm) => !currentFrm.is_new() && currentFrm.doc.docstatus < 2,
			},
			{
				fieldname: "enable_stock_entry",
				option_label: "Material Transfer",
				group_label: "Create",
				condition: (currentFrm) => !currentFrm.is_new() && currentFrm.doc.docstatus < 2,
			},
		];

		helper.run(frm, rules);
	},
});
