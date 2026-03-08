frappe.ui.form.on("BOM", {
	refresh(frm) {
		const helper = window.hfm_toggle_helper;
		if (!helper) return;

		const rules = [
			{
				fieldname: "enable_work_order",
				option_label: "Work Order",
				group_label: "Create",
				timing: "submitted",
			},
			{
				fieldname: "enable_quality_inspection",
				option_label: "Quality Inspection",
				group_label: "Create",
				timing: "submitted",
			},
		];

		helper.run(frm, rules);
	},
});
